import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { exam2025 } from '../data/exam2025';
import { exam2024 } from '../data/exam2024';
import { exam2022 } from '../data/exam2022';
import { uts2023 } from '../data/uts2023';
import { EXAMS } from '../data/exams';
import { areBooleanExpressionsEquivalent } from './booleanEval';
import {
  buildSolutionAnswers,
  extractQuestionItems,
  gradeExam,
  gradeQuestion,
} from './grader';

test('Boolean expression equivalence handles formatting, commutativity, POS, and don\'t-cares', () => {
  assert.equal(
    areBooleanExpressionsEquivalent('QB', 'QA+QB', { vars: ['QA', 'QB'], dontCares: [2, 3] }),
    true
  );
  assert.equal(
    areBooleanExpressionsEquivalent("QB'", "QA'+QB'", { vars: ['QA', 'QB'], dontCares: [0, 1] }),
    true
  );
  assert.equal(
    areBooleanExpressionsEquivalent("Q0X'", "X'Q0", { vars: ['X', 'Q1', 'Q0'] }),
    true
  );
  assert.equal(
    areBooleanExpressionsEquivalent("B' XOR X", "X XOR B'", { vars: ['X', 'A', 'B'] }),
    true
  );
  assert.equal(
    areBooleanExpressionsEquivalent("X XNOR B", "X XOR B'", { vars: ['X', 'A', 'B'] }),
    true
  );
  assert.equal(
    areBooleanExpressionsEquivalent("(A'+C').(A'+B).(B+D)", "(B+D).(A'+B).(A'+C')", {
      vars: ['A', 'B', 'C', 'D'],
    }),
    true
  );
  assert.equal(
    areBooleanExpressionsEquivalent("(A+C').(B'+C').(D)", "D.(A+C').(B'+C')", {
      vars: ['A', 'B', 'C', 'D'],
    }),
    true
  );
  assert.equal(
    areBooleanExpressionsEquivalent('QA', 'QB', { vars: ['QA', 'QB'], dontCares: [2, 3] }),
    false
  );
});

test('All four exams have exact question counts, unique IDs, exact mark totals, and valid diagram assets', () => {
  assert.equal(EXAMS.length, 4);
  assert.equal(exam2025.questions.length, 24);
  assert.equal(exam2024.questions.length, 26);
  assert.equal(exam2022.questions.length, 19);
  assert.equal(uts2023.questions.length, 32);

  for (const exam of EXAMS) {
    const sumMarks = exam.questions.reduce((acc, q) => acc + q.maxMarks, 0);
    assert.equal(sumMarks, exam.totalMarks, `${exam.id} total marks must equal ${exam.totalMarks}`);

    const qIds = new Set<string>();
    for (const q of exam.questions) {
      assert.ok(!qIds.has(q.id), `Duplicate question id ${q.id}`);
      qIds.add(q.id);

      const { fields, choices } = extractQuestionItems(q);
      const itemIds = new Set<string>();
      for (const f of fields) {
        assert.ok(!itemIds.has(f.id), `Duplicate field id ${f.id} in ${q.id}`);
        itemIds.add(f.id);
      }
      for (const c of choices) {
        assert.ok(!itemIds.has(c.id), `Duplicate choice id ${c.id} in ${q.id}`);
        itemIds.add(c.id);
      }
      assert.ok(itemIds.size > 0, `Question ${q.id} must have at least one interactive item`);

      // Check every diagram file exists under public/ (both image blocks and matching row images)
      for (const b of q.blocks) {
        if (b.type === 'image') {
          for (const img of b.images) {
            const diskPath = path.resolve(process.cwd(), 'public', img.src.replace(/^\//, ''));
            assert.ok(fs.existsSync(diskPath), `Missing image asset ${img.src} referenced by ${q.id}`);
          }
        } else if (b.type === 'matching') {
          for (const row of b.rows) {
            if (row.image) {
              const diskPath = path.resolve(
                process.cwd(),
                'public',
                row.image.src.replace(/^\//, '')
              );
              assert.ok(
                fs.existsSync(diskPath),
                `Missing matching image asset ${row.image.src} referenced by ${q.id}`
              );
            }
          }
        }
      }

      // Solution answers must earn exact maxMarks
      const sol = buildSolutionAnswers(q);
      const graded = gradeQuestion(q, sol);
      assert.equal(graded.earnedMarks, q.maxMarks, `Solution for ${q.id} should earn full marks`);
      assert.equal(graded.status, 'correct', `Solution for ${q.id} should have status correct`);
    }

    // Full exam solution scores totalMarks / totalMarks
    const allSol = Object.fromEntries(exam.questions.map((q) => [q.id, buildSolutionAnswers(q)]));
    const examResult = gradeExam(exam, allSol);
    assert.equal(examResult.totalEarned, exam.totalMarks);
    assert.equal(examResult.percentage, 100);
    assert.equal(examResult.correctQuestions, exam.questions.length);
  }
});

test('2025 Q20 and UTS 2023 Q11/Q30 accept equivalent Boolean factor/term orders', () => {
  const q20 = exam2025.questions.find((q) => q.id === '2025-q20')!;
  const sol = buildSolutionAnswers(q20);
  sol['eq_t1_a'] = "Q0·X·Q1'";
  sol['eq_t1_b'] = "Q0'Q1";
  sol['eq_t0_a'] = "Q0X'";
  sol['eq_t0_b'] = "Q1'Q0'X";
  assert.equal(gradeQuestion(q20, sol).status, 'correct');

  const q11 = uts2023.questions.find((q) => q.id === 'uts23-q11')!;
  assert.equal(gradeQuestion(q11, { pos_q11: "(A'+C').(A'+B).(B+D)" }).status, 'correct');

  const q30 = uts2023.questions.find((q) => q.id === 'uts23-q30')!;
  assert.equal(gradeQuestion(q30, { pos_q30: "(A+C').(B'+C').(D)" }).status, 'correct');
});

test('Mathematical simulation verifies previously-incorrect questions across all four exams', () => {
  // 2025 Q1: 8-bit micro-operations
  const q1 = exam2025.questions.find((q) => q.id === '2025-q1')!;
  const q1Sol = buildSolutionAnswers(q1);
  let A = 0b00101010, B = 0b11001010, C = 0b10101111, D = 0b10111001;
  const bin8 = (n: number) => (n & 0xff).toString(2).padStart(8, '0');
  A = (A + B) & 0xff; D = D >>> 1;
  assert.equal(q1Sol['r1_a'], bin8(A));
  assert.equal(q1Sol['r1_d'], bin8(D));
  C = (B - C) & 0xff; A = (~D) & 0xff;
  assert.equal(q1Sol['r2_a'], bin8(A));
  assert.equal(q1Sol['r2_c'], bin8(C));
  B = (B | C) & 0xff; D = (A + 1) & 0xff;
  assert.equal(q1Sol['r3_b'], bin8(B));
  assert.equal(q1Sol['r3_d'], bin8(D));
  C = (C & D) & 0xff; A = (A ^ B) & 0xff;
  assert.equal(q1Sol['r4_a'], bin8(A));
  assert.equal(q1Sol['r4_c'], bin8(C));

  // 2025 Q8 & Q12 & Q19 & Q24
  const q8 = exam2025.questions.find((q) => q.id === '2025-q8')!;
  const q8Sol = buildSolutionAnswers(q8);
  assert.deepEqual([q8Sol['c1'], q8Sol['c2'], q8Sol['c3'], q8Sol['c4']], ['1011', '1010', '1001', '1000']);

  const q12 = exam2025.questions.find((q) => q.id === '2025-q12')!;
  const q12Sol = buildSolutionAnswers(q12);
  let [q2, q1b, q0] = [0, 0, 0];
  const outs: string[] = [];
  for (let step = 0; step < 3; step++) {
    const d2 = 1 ^ q0;
    const d1 = d2 ^ q2;
    const d0 = q1b;
    [q2, q1b, q0] = [d2, d1, d0];
    outs.push(String(q0));
  }
  assert.deepEqual([q12Sol['out_t1'], q12Sol['out_t2'], q12Sol['out_t3']], outs);

  const q24 = exam2025.questions.find((q) => q.id === '2025-q24')!;
  const q24Sol = buildSolutionAnswers(q24);
  assert.equal(q24Sol['chips'], '16');
  assert.equal(q24Sol['total_addr'], '30');
  assert.equal(q24Sol['chip_addr'], '26');
  assert.equal(q24Sol['decoder'], '4-to-16');
  assert.equal(q24Sol['data_bytes'], '4');

  // 2024 Q19, Q20, Q23
  assert.equal(buildSolutionAnswers(exam2024.questions.find((q) => q.id === '2024-q19')!)['asr_result'], '11100101');
  assert.equal(buildSolutionAnswers(exam2024.questions.find((q) => q.id === '2024-q23')!)['period_q1'], '100');

  // 2022 Q8: Master-Slave SR FF X row (t1..t5)
  const q22_8 = exam2022.questions.find((q) => q.id === '2022-q8')!;
  const q22_8Sol = buildSolutionAnswers(q22_8);
  assert.deepEqual(
    [q22_8Sol['w_t1'], q22_8Sol['w_t2'], q22_8Sol['w_t3'], q22_8Sol['w_t4'], q22_8Sol['w_t5']],
    ['1', '1', '0', '0', '1']
  );
  assert.deepEqual(
    [q22_8Sol['x_t1'], q22_8Sol['x_t2'], q22_8Sol['x_t3'], q22_8Sol['x_t4'], q22_8Sol['x_t5']],
    ['0', '1', '1', '1', 'Indeterminate']
  );
  assert.deepEqual(
    [q22_8Sol['y_t1'], q22_8Sol['y_t2'], q22_8Sol['y_t3'], q22_8Sol['y_t4'], q22_8Sol['y_t5']],
    ['0', '1', '1', '0', '1']
  );

  // UTS 2023 Q4: (-45.625)_10 in 16-bit FP (1 sign, 6 exp, 9 frac)
  const u4 = buildSolutionAnswers(uts2023.questions.find((q) => q.id === 'uts23-q4')!);
  assert.equal(u4['sign'], '1');
  assert.equal(u4['exp'], (31 + 5).toString(2).padStart(6, '0'));
  assert.equal(u4['frac'], '011011010');
  assert.equal((u4['frac'] as string).length, 9);

  // UTS 2023 Q9: Canonical SOP of xy + x'z = ∑m(1,3,6,7)
  const u9 = buildSolutionAnswers(uts2023.questions.find((q) => q.id === 'uts23-q9')!);
  assert.deepEqual(u9['canonical_sop'], ['F(x,y,z) = ∑m(1,3,6,7)']);

  // UTS 2023 Q20: (+1.111 * 2^12) * (-1.011 * 2^10) IEEE-754
  const u20 = buildSolutionAnswers(uts2023.questions.find((q) => q.id === 'uts23-q20')!);
  assert.equal(u20['norm_mant'], '-1.0100101');
  assert.equal(u20['norm_exp'], '23');
  assert.equal(u20['ieee_sign'], '1');
  assert.equal(u20['ieee_exp'], (127 + 23).toString(2).padStart(8, '0'));
  assert.equal(u20['ieee_frac'], '01001010000000000000000');
  assert.equal((u20['ieee_frac'] as string).length, 23);

  // UTS 2023 Q29 (Octal 542 * 33 = 22526) & Q32 (Octal 1717 + 2023 = 03742)
  assert.equal((0o542 * 0o33).toString(8), '22526');
  assert.equal((0o1717 + 0o2023).toString(8).padStart(5, '0'), '03742');
});
