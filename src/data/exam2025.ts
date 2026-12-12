import type { ExamData, FieldSpec, TableBodyCell } from '../types/quiz';

const staticCell = (
  text: string,
  opts?: { align?: 'left' | 'center'; bold?: boolean; mono?: boolean }
): TableBodyCell => ({
  type: 'static',
  text,
  align: opts?.align ?? 'center',
  bold: opts?.bold,
  mono: opts?.mono,
});

const fieldCell = (field: FieldSpec): TableBodyCell => ({
  type: 'field',
  field,
});

const bitSelect = (id: string, answer: string, ariaLabel: string): FieldSpec => ({
  id,
  kind: 'select',
  options: ['0', '1'],
  answer,
  width: 'xs',
  ariaLabel,
});

const bitXSelect = (id: string, answer: string, ariaLabel: string): FieldSpec => ({
  id,
  kind: 'select',
  options: ['0', '1', 'X'],
  answer,
  width: 'xs',
  ariaLabel,
});

const bitText = (id: string, answer: string, ariaLabel: string, width: 'xs' | 'sm' | 'md' | 'lg' = 'sm'): FieldSpec => ({
  id,
  kind: 'text',
  answer,
  width,
  ariaLabel,
});

export const exam2025: ExamData = {
  id: 'uas-2025',
  shortTitle: 'UAS 2025',
  title: 'UAS PSD — Selasa, 16 Desember 2025',
  course: '[Reg] 2025 Gasal Pengantar Sistem Dijital (A,B,C)',
  term: 'Gasal 2025/2026',
  examDate: 'Tuesday, 16 December 2025',
  durationMinutes: 150,
  totalMarks: 100,
  questions: [
    // ================= QUESTION 1 =================
    {
      id: '2025-q1',
      number: 1,
      maxMarks: 4,
      topic: 'Register Micro-operations',
      blocks: [
        {
          type: 'text',
          text: 'Berikut ini adalah beberapa micro-operation yang dijalankan secara berurutan pada 8-bit register A,B,C dan D. Isilah tabel berikut ini dengan harga yang tersimpan pada register A,B,C dan D (dalam format 8 digit bilangan biner, tanpa spasi) setelah melakukan setiap micro-operation.',
        },
        {
          type: 'table',
          headers: [
            [
              { label: 'No' },
              { label: 'Micro-operation' },
              { label: 'Register A (8-bit)' },
              { label: 'Register B (8-bit)' },
              { label: 'Register C (8-bit)' },
              { label: 'Register D (8-bit)' },
            ],
          ],
          rows: [
            [
              staticCell(''),
              staticCell('Initial Condition', { bold: true }),
              staticCell('00101010', { mono: true }),
              staticCell('11001010', { mono: true }),
              staticCell('10101111', { mono: true }),
              staticCell('10111001', { mono: true }),
            ],
            [
              staticCell('1)'),
              staticCell('A ← A + B, D ← sr D', { mono: true }),
              fieldCell(bitText('r1_a', '11110100', 'Step 1 Register A', 'md')),
              fieldCell(bitText('r1_b', '11001010', 'Step 1 Register B', 'md')),
              fieldCell(bitText('r1_c', '10101111', 'Step 1 Register C', 'md')),
              fieldCell(bitText('r1_d', '01011100', 'Step 1 Register D', 'md')),
            ],
            [
              staticCell('2)'),
              staticCell('C ← B - C, A ← not D', { mono: true }),
              fieldCell(bitText('r2_a', '10100011', 'Step 2 Register A', 'md')),
              fieldCell(bitText('r2_b', '11001010', 'Step 2 Register B', 'md')),
              fieldCell(bitText('r2_c', '00011011', 'Step 2 Register C', 'md')),
              fieldCell(bitText('r2_d', '01011100', 'Step 2 Register D', 'md')),
            ],
            [
              staticCell('3)'),
              staticCell('B ← B or C, D ← A + 1', { mono: true }),
              fieldCell(bitText('r3_a', '10100011', 'Step 3 Register A', 'md')),
              fieldCell(bitText('r3_b', '11011011', 'Step 3 Register B', 'md')),
              fieldCell(bitText('r3_c', '00011011', 'Step 3 Register C', 'md')),
              fieldCell(bitText('r3_d', '10100100', 'Step 3 Register D', 'md')),
            ],
            [
              staticCell('4)'),
              staticCell('C ← C and D, A ← A xor B', { mono: true }),
              fieldCell(bitText('r4_a', '01111000', 'Step 4 Register A', 'md')),
              fieldCell(bitText('r4_b', '11011011', 'Step 4 Register B', 'md')),
              fieldCell(bitText('r4_c', '00000000', 'Step 4 Register C', 'md')),
              fieldCell(bitText('r4_d', '10100100', 'Step 4 Register D', 'md')),
            ],
          ],
        },
      ],
      explanation:
        'Step 1: A = 00101010 + 11001010 = 11110100; D = sr(10111001) = 01011100 (logical shift right); B & C unchanged. Step 2: C = 11001010 - 10101111 = 00011011; A = NOT(01011100) = 10100011. Step 3: B = 11001010 OR 00011011 = 11011011; D = 10100011 + 1 = 10100100. Step 4: C = 00011011 AND 10100100 = 00000000; A = 10100011 XOR 11011011 = 01111000.',
    },

    // ================= QUESTION 2 =================
    {
      id: '2025-q2',
      number: 2,
      maxMarks: 3,
      topic: 'Sequential Circuit Analysis (T Flip-Flop)',
      blocks: [
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Rangkaian sekuensial berikut ini adalah Mesin ' },
                {
                  type: 'field',
                  field: {
                    id: 'machine_type',
                    kind: 'select',
                    options: ['Mealy', 'Moore'],
                    answer: 'Mealy',
                    width: 'sm',
                    ariaLabel: 'Jenis mesin sekuensial',
                  },
                },
              ],
            },
          ],
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_01_p2_obj27.jpg',
              alt: 'Rangkaian sekuensial dengan 2 T Flip-Flop A dan B, input X, dan output Y',
              maxWidth: '520px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Lengkapilah Next State Table berikut',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Input' },
              { label: 'Current State', colSpan: 2 },
              { label: 'Input FF', colSpan: 2 },
              { label: 'Next State', colSpan: 2 },
              { label: 'Output' },
            ],
            [
              { label: 'X' },
              { label: 'A' },
              { label: 'B' },
              { label: 'TA' },
              { label: 'TB' },
              { label: 'A' },
              { label: 'B' },
              { label: 'Y' },
            ],
          ],
          rows: [
            ['0', '0', '0', '1', '1', '1', '1', '0'],
            ['0', '0', '1', '1', '1', '1', '0', '1'],
            ['0', '1', '0', '1', '0', '0', '0', '1'],
            ['0', '1', '1', '1', '0', '0', '1', '1'],
            ['1', '0', '0', '1', '0', '1', '0', '0'],
            ['1', '0', '1', '0', '0', '0', '1', '0'],
            ['1', '1', '0', '0', '1', '1', '1', '0'],
            ['1', '1', '1', '1', '1', '0', '0', '0'],
          ].map(([x, a, b, ta, tb, na, nb, y], i) => [
            staticCell(x, { mono: true }),
            staticCell(a, { mono: true }),
            staticCell(b, { mono: true }),
            fieldCell(bitText(`r${i}_ta`, ta, `Row ${i + 1} TA`, 'xs')),
            fieldCell(bitText(`r${i}_tb`, tb, `Row ${i + 1} TB`, 'xs')),
            fieldCell(bitText(`r${i}_na`, na, `Row ${i + 1} Next State A`, 'xs')),
            fieldCell(bitText(`r${i}_nb`, nb, `Row ${i + 1} Next State B`, 'xs')),
            fieldCell(bitText(`r${i}_y`, y, `Row ${i + 1} Output Y`, 'xs')),
          ]),
        },
      ],
      explanation:
        'Output Y = (A + B)·X\' bergantung pada input X dan state (A, B), sehingga merupakan Mesin Mealy. Persamaan input FF: TA = (A·X) XNOR (B·X), TB = A\' XOR X. Untuk T Flip-Flop, Next State adalah Q(t+1) = Q(t) XOR T. Pada baris (0,1,0) dan (0,1,1), A = 1 dan TA = 1, sehingga A(t+1) = 1 XOR 1 = 0.',
    },

    // ================= QUESTION 3 =================
    {
      id: '2025-q3',
      number: 3,
      maxMarks: 3,
      topic: 'Prime Implicants & Essential Prime Implicants',
      blocks: [
        {
          type: 'text',
          text: 'Sebuah fungsi Kanonik F_(ABCD) = Σm(0,2,4,5,6,8,10,11,13,15) memiliki sejumlah EPI dan PI sbb:',
        },
        {
          type: 'matching',
          rows: [
            ["AB'D'", 'Not PI'],
            ["B'D'", 'EPI'],
            ["A'D'", 'EPI'],
            ["A'C'D'", 'Not PI'],
            ["A'BC'", 'PI'],
            ['ACD', 'PI'],
            ["AB'C", 'PI'],
            ['ABD', 'PI'],
            ["BC'D", 'PI'],
          ].map(([term, ans], idx) => ({
            prompt: term,
            field: {
              id: `m_${idx}`,
              kind: 'select',
              options: ['EPI', 'PI', 'Not PI'],
              answer: ans,
              width: 'sm',
              ariaLabel: `Klasifikasi ${term}`,
            },
          })),
        },
      ],
      explanation:
        "Dari K-Map 4 variabel Σm(0,2,4,5,6,8,10,11,13,15): B'D' (menutupi 0,2,8,10 — satu-satunya yang menutupi m8) dan A'D' (menutupi 0,2,4,6 — satu-satunya yang menutupi m6) adalah EPI. A'BC' (4,5), ACD (11,15), AB'C (10,11), ABD (13,15), dan BC'D (5,13) adalah PI (non-esensial). AB'D' (8,10) dan A'C'D' (0,4) bukan PI karena merupakan subset dari B'D' dan A'D'.",
    },

    // ================= QUESTION 4 =================
    {
      id: '2025-q4',
      number: 4,
      maxMarks: 4,
      topic: 'Sequential Circuit Analysis (D Flip-Flop)',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan diagram berikut ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_02_p4_obj88.png',
              alt: 'Diagram rangkaian sekuensial 2 D Flip-Flop A dan B dengan input X dan output Z',
              maxWidth: '580px',
            },
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Rangkaian di atas merupakan mesin ' },
                {
                  type: 'field',
                  field: {
                    id: 'machine_type',
                    kind: 'select',
                    options: ['Moore', 'Mealy'],
                    answer: 'Moore',
                    width: 'sm',
                    ariaLabel: 'Jenis mesin sekuensial',
                  },
                },
              ],
            },
          ],
        },
        {
          type: 'text',
          text: 'Isilah state table berikut ini.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Present State', colSpan: 2 },
              { label: 'Input' },
              { label: 'Next State', colSpan: 2 },
              { label: 'Output' },
            ],
            [
              { label: 'A(t)' },
              { label: 'B(t)' },
              { label: 'X' },
              { label: 'A(t+1)' },
              { label: 'B(t+1)' },
              { label: 'Z' },
            ],
          ],
          rows: [
            ['0', '0', '0', '1', '0', '0'],
            ['0', '0', '1', '0', '1', '0'],
            ['0', '1', '0', '0', '0', '1'],
            ['0', '1', '1', '1', '1', '1'],
            ['1', '0', '0', '1', '1', '1'],
            ['1', '0', '1', '0', '1', '1'],
            ['1', '1', '0', '0', '1', '0'],
            ['1', '1', '1', '1', '1', '0'],
          ].map(([a, b, x, na, nb, z], i) => [
            staticCell(a, { mono: true }),
            staticCell(b, { mono: true }),
            staticCell(x, { mono: true }),
            fieldCell(bitText(`r${i}_na`, na, `Row ${i + 1} A(t+1)`, 'xs')),
            fieldCell(bitText(`r${i}_nb`, nb, `Row ${i + 1} B(t+1)`, 'xs')),
            fieldCell(bitText(`r${i}_z`, z, `Row ${i + 1} Z`, 'xs')),
          ]),
        },
      ],
      explanation:
        'Output Z = A XOR B hanya bergantung pada present state (A, B) sehingga mesin ini adalah Mesin Moore. Persamaan D Flip-Flop: A(t+1) = X XNOR B (sama dengan B\' jika X=0, B jika X=1? Perhatikan gerbang XOR antara X dan B\' → A(t+1) = X XOR B\'), dan B(t+1) = A + X.',
    },

    // ================= QUESTION 5 =================
    {
      id: '2025-q5',
      number: 5,
      maxMarks: 5,
      topic: 'Synchronous Counter Design (JK Flip-Flop)',
      blocks: [
        {
          type: 'text',
          text: 'Dua buah JK Flip-flop dirangkai membangun counter dengan urutan Q_A Q_B sesuai State Diagram berikut.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_03_p5_obj94.jpg',
              alt: 'State diagram counter 2-bit: 00 -> 01 -> 11 -> 10 -> 00',
              maxWidth: '340px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Lengkapilah Excitation Table dan K-Map untuk input flip-flop berikut ini.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Current State' },
              { label: 'Next State' },
              { label: 'Input FF_A', colSpan: 2 },
              { label: 'Input FF_B', colSpan: 2 },
            ],
            [
              { label: 'Q_A Q_B' },
              { label: 'Q_A Q_B' },
              { label: 'JA' },
              { label: 'KA' },
              { label: 'JB' },
              { label: 'KB' },
            ],
          ],
          rows: [
            ['00', '01', '0', 'X', '1', 'X'],
            ['01', '11', '1', 'X', 'X', '0'],
            ['10', '00', 'X', '1', '0', 'X'],
            ['11', '10', 'X', '0', 'X', '1'],
          ].map(([curr, next, ja, ka, jb, kb], i) => [
            staticCell(curr, { mono: true }),
            fieldCell(bitText(`ex_${i}_next`, next, `Row ${curr} Next State`, 'xs')),
            fieldCell(bitText(`ex_${i}_ja`, ja, `Row ${curr} JA`, 'xs')),
            fieldCell(bitText(`ex_${i}_ka`, ka, `Row ${curr} KA`, 'xs')),
            fieldCell(bitText(`ex_${i}_jb`, jb, `Row ${curr} JB`, 'xs')),
            fieldCell(bitText(`ex_${i}_kb`, kb, `Row ${curr} KB`, 'xs')),
          ]),
        },
        {
          type: 'kmap_group',
          maps: [
            {
              title: 'K-Map JA',
              colHeaders: ["Q_B'", 'Q_B'],
              rowHeaders: ["Q_A'", 'Q_A'],
              cells: [
                [bitText('kja_00', '0', "K-Map JA (QA', QB')", 'xs'), bitText('kja_01', '1', "K-Map JA (QA', QB)", 'xs')],
                [bitText('kja_10', 'X', "K-Map JA (QA, QB')", 'xs'), bitText('kja_11', 'X', 'K-Map JA (QA, QB)', 'xs')],
              ],
              equationLabel: 'JA =',
              equationField: {
                id: 'eq_ja',
                kind: 'text',
                answer: 'QB',
                acceptedAnswers: ['QB', 'QA+QB', 'QB+QA'],
                booleanEquiv: { vars: ['QA', 'QB'], dontCares: [2, 3] },
                width: 'sm',
                ariaLabel: 'Persamaan JA',
              },
            },
            {
              title: 'K-Map KA',
              colHeaders: ["Q_B'", 'Q_B'],
              rowHeaders: ["Q_A'", 'Q_A'],
              cells: [
                [bitText('kka_00', 'X', "K-Map KA (QA', QB')", 'xs'), bitText('kka_01', 'X', "K-Map KA (QA', QB)", 'xs')],
                [bitText('kka_10', '1', "K-Map KA (QA, QB')", 'xs'), bitText('kka_11', '0', 'K-Map KA (QA, QB)', 'xs')],
              ],
              equationLabel: 'KA =',
              equationField: {
                id: 'eq_ka',
                kind: 'text',
                answer: "QB'",
                acceptedAnswers: ["QB'", "QA'+QB'", "QB'+QA'"],
                booleanEquiv: { vars: ['QA', 'QB'], dontCares: [0, 1] },
                width: 'sm',
                ariaLabel: 'Persamaan KA',
              },
            },
            {
              title: 'K-Map JB',
              colHeaders: ["Q_B'", 'Q_B'],
              rowHeaders: ["Q_A'", 'Q_A'],
              cells: [
                [bitText('kjb_00', '1', "K-Map JB (QA', QB')", 'xs'), bitText('kjb_01', 'X', "K-Map JB (QA', QB)", 'xs')],
                [bitText('kjb_10', '0', "K-Map JB (QA, QB')", 'xs'), bitText('kjb_11', 'X', 'K-Map JB (QA, QB)', 'xs')],
              ],
              equationLabel: 'JB =',
              equationField: {
                id: 'eq_jb',
                kind: 'text',
                answer: "QA'",
                acceptedAnswers: ["QA'"],
                booleanEquiv: { vars: ['QA', 'QB'], dontCares: [1, 3] },
                width: 'sm',
                ariaLabel: 'Persamaan JB',
              },
            },
            {
              title: 'K-Map KB',
              colHeaders: ["Q_B'", 'Q_B'],
              rowHeaders: ["QA'", 'QA'],
              cells: [
                [bitText('kkb_00', 'X', "K-Map KB (QA', QB')", 'xs'), bitText('kkb_01', '0', "K-Map KB (QA', QB)", 'xs')],
                [bitText('kkb_10', 'X', "K-Map KB (QA, QB')", 'xs'), bitText('kkb_11', '1', 'K-Map KB (QA, QB)', 'xs')],
              ],
              equationLabel: 'KB =',
              equationField: {
                id: 'eq_kb',
                kind: 'text',
                answer: 'QA',
                acceptedAnswers: ['QA'],
                booleanEquiv: { vars: ['QA', 'QB'], dontCares: [0, 2] },
                width: 'sm',
                ariaLabel: 'Persamaan KB',
              },
            },
          ],
        },
      ],
      explanation:
        "Urutan state: 00 → 01 → 11 → 10 → 00. Menggunakan tabel eksitasi JK (0→0: 0X, 0→1: 1X, 1→0: X1, 1→1: X0), diperoleh JA = QB (atau QA+QB dengan don't-care), KA = QB' (atau QA'+QB'), JB = QA', KB = QA.",
    },

    // ================= QUESTION 6 =================
    {
      id: '2025-q6',
      number: 6,
      maxMarks: 1,
      topic: 'RS Flip-Flop State Diagram',
      blocks: [
        {
          type: 'text',
          text: 'Tentukan state A dan B untuk menggambarkan perilaku RS Flip-flop.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_04_p6_obj138.jpg',
              alt: 'State diagram RS Flip-Flop antara state A dan state B',
              maxWidth: '460px',
            },
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'A = ' },
                { type: 'field', field: bitText('state_a', '0', 'State A', 'xs') },
                { type: 'text', text: ' ; B = ' },
                { type: 'field', field: bitText('state_b', '1', 'State B', 'xs') },
              ],
            },
          ],
        },
      ],
      explanation:
        'Transisi dari A ke B terjadi saat R=0, S=1 (Set → Q=1), sedangkan transisi dari B ke A terjadi saat R=1, S=0 (Reset → Q=0). Maka A = 0 dan B = 1.',
    },

    // ================= QUESTION 7 =================
    {
      id: '2025-q7',
      number: 7,
      maxMarks: 3,
      topic: 'Moore State Machine Tracing',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan state diagram berikut ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_05_p6_obj141.png',
              alt: 'State diagram Moore q0/1, q1/0, q2/0, q3/1',
              maxWidth: '300px',
            },
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Jika sistem menerima string input "ababb", maka output yang dihasilkan = ' },
                {
                  type: 'field',
                  field: bitText('output', '100101', 'Output string mesin Moore', 'md'),
                },
                { type: 'text', text: ' (Tulislah jawaban tanpa spasi maupun koma)' },
              ],
            },
          ],
        },
      ],
      explanation:
        'Pada mesin Moore, output awal dari start state q0 (output 1) turut dihasilkan sebelum membaca input. Jalur transisi untuk "ababb": q0(1) -a→ q1(0) -b→ q1(0) -a→ q3(1) -b→ q2(0) -b→ q3(1). Jadi output lengkapnya adalah 100101.',
    },

    // ================= QUESTION 8 =================
    {
      id: '2025-q8',
      number: 8,
      maxMarks: 5,
      topic: 'Synchronous Counter Analysis',
      blocks: [
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Dengan state awal ' },
                { type: 'text', text: 'Q = 1100', bold: true },
                { type: 'text', text: ', maka state berikutnya setiap clock berturut-turut: ' },
                { type: 'field', field: bitText('c1', '1011', 'State setelah clock 1', 'sm') },
                { type: 'text', text: ' → ' },
                { type: 'field', field: bitText('c2', '1010', 'State setelah clock 2', 'sm') },
                { type: 'text', text: ' → ' },
                { type: 'field', field: bitText('c3', '1001', 'State setelah clock 3', 'sm') },
                { type: 'text', text: ' → ' },
                { type: 'field', field: bitText('c4', '1000', 'State setelah clock 4', 'sm') },
              ],
            },
          ],
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_06_p7_obj146.jpg',
              alt: 'Rangkaian 4-bit Synchronous Down Counter menggunakan D Flip-Flop dan XNOR dengan EN=1 dan Q=1100',
              maxWidth: '580px',
            },
          ],
        },
      ],
      explanation:
        "Perhatikan pin output yang masuk ke rantai AND dan XNOR berasal dari Q' (pin kanan bawah tiap D-FF), bukan Q, dengan EN = 1. D_i = Q_i' XNOR borrow_i = Q_i XOR borrow_i, di mana borrow diteruskan jika Q' = 1 (yaitu Q = 0). Ini adalah 4-bit Synchronous Down Counter! Dari Q = 1100 (12), urutan berikutnya adalah 1011 (11) → 1010 (10) → 1001 (9) → 1000 (8).",
    },

    // ================= QUESTION 9 =================
    {
      id: '2025-q9',
      number: 9,
      maxMarks: 1,
      topic: 'Combinational vs Sequential Circuits',
      blocks: [
        {
          type: 'text',
          text: 'Manakah komponen berikut ini yang merupakan rangkaian sekuensial?',
        },
        {
          type: 'choice',
          id: 'seq_components',
          mode: 'multi',
          prompt: 'Select one or more:',
          options: [
            'Half Adder',
            '3-to-8 Decoder',
            'Ripple Counter',
            'Arithmetic Logic Unit',
            'Shift Register',
          ],
          correctOptions: ['Ripple Counter', 'Shift Register'],
        },
      ],
      explanation:
        'Ripple Counter dan Shift Register tersusun dari flip-flop (memiliki memori/state) sehingga merupakan rangkaian sekuensial. Half Adder, 3-to-8 Decoder, dan ALU adalah rangkaian kombinasional.',
    },

    // ================= QUESTION 10 =================
    {
      id: '2025-q10',
      number: 10,
      maxMarks: 3,
      topic: 'Flip-Flop Timing Diagram',
      blocks: [
        {
          type: 'text',
          text: 'Buatlah timing diagram untuk rangkaian di bawah ini dengan nilai awal XY saat A = 01.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_07_p8_obj152.jpg',
              alt: 'Rangkaian T Flip-Flop X dan falling-edge JK Flip-Flop Y',
              maxWidth: '460px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Mengacu pada timing diagram di bawah ini, isilah nilai XY saat B, C, D, E dan F.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_08_p8_obj153.jpg',
              alt: 'Timing diagram sinyal CLK dengan titik A, B, C, D, E, F',
              maxWidth: '520px',
            },
          ],
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: '' },
              { label: 'A' },
              { label: 'B' },
              { label: 'C' },
              { label: 'D' },
              { label: 'E' },
              { label: 'F' },
            ],
          ],
          rows: [
            [
              staticCell('X', { bold: true }),
              staticCell('0', { mono: true }),
              fieldCell(bitText('x_b', '1', 'X saat B', 'xs')),
              fieldCell(bitText('x_c', '0', 'X saat C', 'xs')),
              fieldCell(bitText('x_d', '1', 'X saat D', 'xs')),
              fieldCell(bitText('x_e', '0', 'X saat E', 'xs')),
              fieldCell(bitText('x_f', '1', 'X saat F', 'xs')),
            ],
            [
              staticCell('Y', { bold: true }),
              staticCell('1', { mono: true }),
              fieldCell(bitText('y_b', '1', 'Y saat B', 'xs')),
              fieldCell(bitText('y_c', '0', 'Y saat C', 'xs')),
              fieldCell(bitText('y_d', '0', 'Y saat D', 'xs')),
              fieldCell(bitText('y_e', '1', 'Y saat E', 'xs')),
              fieldCell(bitText('y_f', '1', 'Y saat F', 'xs')),
            ],
          ],
        },
      ],
      explanation:
        "FF X (rising-edge T-FF dengan T=1) selalu toggle di setiap rising edge CLK: A=0 → B=1 → C=0 → D=1 → E=0 → F=1. FF Y adalah falling-edge JK-FF yang clock-nya terhubung ke X dan input J=K=X'. Setiap kali X mengalami falling edge (1→0, yaitu saat C dan E), X' bernilai 1 sehingga Y toggle: A=1 → B=1 → C=0 → D=0 → E=1 → F=1.",
    },

    // ================= QUESTION 11 =================
    {
      id: '2025-q11',
      number: 11,
      maxMarks: 1,
      topic: 'Parallel Load Register',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan rangkaian berikut ini.',
        },
        {
          type: 'image',
          sideBySide: true,
          images: [
            {
              src: '/assets/diagrams/2025/img_09_p9_obj167.png',
              alt: 'Rangkaian 4-bit register dengan sinyal Clk, Load, D0-D3, dan Q0-Q3',
              maxWidth: '340px',
            },
            {
              src: '/assets/diagrams/2025/img_10_p9_obj168.png',
              alt: 'Timing diagram clock pada titik A, B, C, D, E',
              maxWidth: '300px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Isilah tabel berikut ini dengan nilai Q_3Q_2Q_1Q_0 untuk masing-masing nilai Load dan D_3D_2D_1D_0 pada saat B-E.',
        },
        {
          type: 'table',
          headers: [
            [
              { label: 'Time' },
              { label: 'Load' },
              { label: 'D_3D_2D_1D_0' },
              { label: 'Q_3Q_2Q_1Q_0' },
            ],
          ],
          rows: [
            [staticCell('t'), staticCell(''), staticCell(''), staticCell("A: '0111", { mono: true })],
            [
              staticCell('t+1'),
              staticCell('0', { mono: true }),
              staticCell('0101', { mono: true }),
              fieldCell({ ...bitText('q_b', '0111', 'Q3Q2Q1Q0 saat B', 'sm'), prefix: 'B:' }),
            ],
            [
              staticCell('t+2'),
              staticCell('1', { mono: true }),
              staticCell('1101', { mono: true }),
              fieldCell({ ...bitText('q_c', '1101', 'Q3Q2Q1Q0 saat C', 'sm'), prefix: 'C:' }),
            ],
            [
              staticCell('t+3'),
              staticCell('1', { mono: true }),
              staticCell('1001', { mono: true }),
              fieldCell({ ...bitText('q_d', '1001', 'Q3Q2Q1Q0 saat D', 'sm'), prefix: 'D:' }),
            ],
            [
              staticCell('t+4'),
              staticCell('0', { mono: true }),
              staticCell('1010', { mono: true }),
              fieldCell({ ...bitText('q_e', '1001', 'Q3Q2Q1Q0 saat E', 'sm'), prefix: 'E:' }),
            ],
          ],
        },
      ],
      explanation:
        "Clock flip-flop = Clk OR (NOT Load). Saat Load = 0, output gerbang OR selalu 1 sehingga tidak ada rising edge (register mempertahankan nilai lama / HOLD). Saat Load = 1, clock diteruskan sehingga register memuat D3D2D1D0. Maka B (Load=0): 0111; C (Load=1): 1101; D (Load=1): 1001; E (Load=0): 1001.",
    },

    // ================= QUESTION 12 =================
    {
      id: '2025-q12',
      number: 12,
      maxMarks: 5,
      topic: 'LFSR / Sequential Timing Analysis',
      blocks: [
        {
          type: 'text',
          text: 'Lakukan analisis rangkaian dan timing diagram di bawah ini dengan kondisi awal saat t_0, Q_2Q_1Q_0 = 000',
        },
        {
          type: 'text',
          text: 'Flip-flop yang digunakan dalam rangkaian adalah rising-edge D Flip-Flop.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_11_p10_obj173.png',
              alt: 'Rangkaian 3 rising-edge D Flip-Flop Q0, Q1, Q2 dengan output Out pada Q0',
              maxWidth: '340px',
            },
            {
              src: '/assets/diagrams/2025/img_12_p10_obj174.jpg',
              alt: 'Timing diagram CLK dengan titik t0, t1, t2, t3',
              maxWidth: '500px',
            },
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Nilai Out pada saat t_1 = ' },
                { type: 'field', field: bitText('out_t1', '0', 'Nilai Out pada saat t1', 'xs') },
                { type: 'text', text: ' , pada saat t_2 = ' },
                { type: 'field', field: bitText('out_t2', '1', 'Nilai Out pada saat t2', 'xs') },
                { type: 'text', text: ' , dan pada saat t_3 = ' },
                { type: 'field', field: bitText('out_t3', '0', 'Nilai Out pada saat t3', 'xs') },
                { type: 'text', text: ' .' },
              ],
            },
          ],
        },
      ],
      explanation:
        'Perhatikan bahwa Out hanya terhubung ke 1-bit pin Q0! Persamaan D-FF: D2 = 1 XOR Q0 = Q0\', D1 = D2 XOR Q2 = Q0\' XOR Q2, D0 = Q1. Mulai saat t0: Q2Q1Q0 = 000. Setelah rising edge ke-1 (t1): D2=1, D1=1, D0=0 → Q2Q1Q0 = 110, sehingga Out (Q0) = 0. Setelah rising edge ke-2 (t2): D2=1, D1=0, D0=1 → Q2Q1Q0 = 101, sehingga Out (Q0) = 1. Setelah rising edge ke-3 (t3): D2=0, D1=1, D0=0 → Q2Q1Q0 = 010, sehingga Out (Q0) = 0.',
    },

    // ================= QUESTION 13 =================
    {
      id: '2025-q13',
      number: 13,
      maxMarks: 10,
      topic: '4-bit Shift Right Register (SRG4) & Serial Transfer',
      blocks: [
        {
          type: 'text',
          text: 'Look at the following 4-bit Shift Right Register (SRG4) circuit.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_13_p11_obj178.png',
              alt: '4-bit Shift Right Register (SRG4) circuit diagram',
              maxWidth: '720px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Fill in the following table to understand how SRG4 works.',
        },
        {
          type: 'text',
          variant: 'note',
          text: 'Note: SO (Serial Output) = Q0. Initially, all D flip flops contain 0.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Time', rowSpan: 2 },
              { label: 'Shift', rowSpan: 2 },
              { label: 'Par_Input' },
              { label: 'Serial Input', rowSpan: 2 },
              { label: 'Par_Output' },
            ],
            [
              { label: 'I3I2I1I0' },
              { label: 'Q3Q2Q1Q0' },
            ],
          ],
          rows: [
            ['t', '0', '0011', '1', '0011'],
            ['t+1', '1', '0111', '1', '1001'],
            ['t+2', '0', '1000', '0', '1000'],
            ['t+3', '1', '1001', '0', '0100'],
            ['t+4', '1', '1010', '1', '1010'],
          ].map(([time, shift, parIn, serIn, ans], i) => [
            staticCell(time),
            staticCell(shift, { mono: true }),
            staticCell(parIn, { mono: true }),
            staticCell(serIn, { mono: true }),
            fieldCell(bitText(`srg1_${i}`, ans, `SRG4 Par_Output at ${time}`, 'sm')),
          ]),
        },
        {
          type: 'text',
          text: 'Next, two SRG4s are used to carry out serial transfers between Reg_A and Reg_B, as seen in the following diagram.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_14_p11_obj179.png',
              alt: 'Two SRG4s connected for serial transfer between Reg_A and Reg_B',
              maxWidth: '720px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Fill in the following table with the contents of Reg A (= Par_Output_A) and Reg_B (= Par_output_B).',
        },
        {
          type: 'text',
          variant: 'note',
          text: 'Notes:',
          bullets: [
            'For this problem, the input "Serial_Shift" always has a value of 1.',
            'Input0-Input3 to the mux are 0, 1, SO_A, SO_B.',
            'Initially, Reg_A and Reg_B contain "0000"',
          ],
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Time' },
              { label: 'Shift_A' },
              { label: 'Par_Input_A' },
              { label: 'Shift_B' },
              { label: 'Par_Input_B' },
              { label: 'Input_Select' },
              { label: 'Par_Output_A' },
              { label: 'Par_Output_B' },
            ],
          ],
          rows: [
            ['t', '0', '0111', '0', '1101', '00', '0111', '1101'],
            ['t+1', '1', '1011', '1', '1101', '00', '0011', '1110'],
            ['t+2', '1', '1011', '1', '1101', '01', '1001', '1111'],
            ['t+3', '1', '0011', '1', '1011', '01', '1100', '1111'],
            ['t+4', '1', '0011', '1', '1011', '10', '0110', '0111'],
            ['t+5', '1', '0011', '1', '1011', '10', '0011', '0011'],
            ['t+6', '1', '1001', '1', '0011', '11', '1001', '1001'],
            ['t+7', '1', '1010', '1', '0011', '00', '0100', '1100'],
            ['t+8', '1', '0111', '1', '0011', '11', '0010', '0110'],
            ['t+9', '1', '1110', '1', '0010', '11', '0001', '0011'],
          ].map(([time, sa, pa, sb, pb, sel, outA, outB], i) => [
            staticCell(time),
            staticCell(sa, { mono: true }),
            staticCell(pa, { mono: true }),
            staticCell(sb, { mono: true }),
            staticCell(pb, { mono: true }),
            staticCell(sel, { mono: true }),
            fieldCell(bitText(`srg2_a_${i}`, outA, `Par_Output_A at ${time}`, 'sm')),
            fieldCell(bitText(`srg2_b_${i}`, outB, `Par_Output_B at ${time}`, 'sm')),
          ]),
        },
      ],
      explanation:
        'Pada SRG4: jika Shift = 0 maka Parallel Load (Q = Par_Input); jika Shift = 1 maka Shift Right dengan Serial_input masuk ke Q3 (sehingga pada tabel 1 saat t+4: 0100 digeser kanan dengan Serial Input 1 menjadi 1010). Pada sistem dua SRG4, Serial_input Reg_A berasal dari MUX (00→0, 01→1, 10→SO_A, 11→SO_B) dan Serial_input Reg_B selalu berasal dari SO_A (Q0 milik Reg_A sebelum clock).',
    },

    // ================= QUESTION 14 =================
    {
      id: '2025-q14',
      number: 14,
      maxMarks: 5,
      topic: 'Datapath & Register File Control Signals',
      blocks: [
        {
          type: 'text',
          text: 'Pelajari rangkaian berikut',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_15_p13_obj186.jpg',
              alt: 'Rangkaian datapath dengan RegisterFile, Adder, Subtractor, AND, OR, dan MUX',
              maxWidth: '620px',
            },
          ],
        },
        {
          type: 'text',
          text: 'dengan rangkaian internal RegisterFile sbb:',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_16_p13_obj187.jpg',
              alt: 'Rangkaian internal RegisterFile 4 register dengan decoder WA, RAA, RAB',
              maxWidth: '580px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Untuk melakukan operasi mikro R2 = R0 + R3, maka sinyal pengendali yang diperlukan adalah',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Data_In = ' },
                { type: 'field', field: bitText('data_in', 'XXXX', 'Sinyal Data_In', 'sm') },
                { type: 'text', text: ' ; Src = ' },
                { type: 'field', field: bitText('src', '1', 'Sinyal Src', 'xs') },
                { type: 'text', text: ' ; WA = ' },
                { type: 'field', field: bitText('wa', '10', 'Sinyal WA', 'xs') },
                { type: 'text', text: ' ; RAA = ' },
                { type: 'field', field: bitText('raa', '00', 'Sinyal RAA', 'xs') },
                { type: 'text', text: ' ; RAB = ' },
                { type: 'field', field: bitText('rab', '11', 'Sinyal RAB', 'xs') },
                { type: 'text', text: ' ; OpMode = ' },
                { type: 'field', field: bitText('opmode', '00', 'Sinyal OpMode', 'xs') },
              ],
            },
          ],
        },
      ],
      explanation:
        'Untuk R2 = R0 + R3: baca R0 lewat RAA = 00 dan R3 lewat RAB = 11 (atau RAA=11, RAB=00 karena penjumlahan komutatif; standar urutan R0+R3 adalah RAA=00, RAB=11). Pilih hasil Adder pada MUX output dengan OpMode = 00. Umpan balik ke RegisterFile lewat input 1 pada MUX sumber sehingga Src = 1 dan Data_In = XXXX (don\'t care). Tulis ke R2 dengan WA = 10.',
    },

    // ================= QUESTION 15 =================
    {
      id: '2025-q15',
      number: 15,
      maxMarks: 5,
      topic: 'RAM 16 x 4 Coincident Selection',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan RAM 16 x 4 dengan RAM Cell_0 - RAM Cell_63 disusun seperti gambar di bawah ini.',
        },
        {
          type: 'text',
          text: 'Memori menggunakan Coincident Selection.',
          variant: 'subheading',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_17_p14_obj197.png',
              alt: 'Susunan 64 RAM Cell (8 baris x 8 kolom) untuk RAM 16 x 4',
              maxWidth: '400px',
            },
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Memory address terdiri dari ' },
                { type: 'field', field: bitText('addr_bits', '4', 'Jumlah bit memory address', 'xs') },
                { type: 'text', text: ' bit' },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Ukuran Column Decoder adalah ' },
                {
                  type: 'field',
                  field: {
                    id: 'col_dec',
                    kind: 'select',
                    options: ['1-to-2', '2-to-4', '3-to-8', '4-to-16'],
                    answer: '1-to-2',
                    width: 'sm',
                    ariaLabel: 'Ukuran Column Decoder',
                  },
                },
                { type: 'text', text: ' line decoder' },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Ukuran Row Decoder adalah ' },
                {
                  type: 'field',
                  field: {
                    id: 'row_dec',
                    kind: 'select',
                    options: ['1-to-2', '2-to-4', '3-to-8', '4-to-16'],
                    answer: '3-to-8',
                    width: 'sm',
                    ariaLabel: 'Ukuran Row Decoder',
                  },
                },
                { type: 'text', text: ' line decoder' },
              ],
            },
          ],
        },
        {
          type: 'text',
          text: 'Jika perlu menulis data "0011" to the Word_11 dengan LSB adalah bit paling kanan, maka',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Datain_0 = ' },
                { type: 'field', field: bitSelect('di0_val', '1', 'Nilai Datain0') },
                { type: 'text', text: ' akan ditulis ke RAM Cell dengan index = ' },
                { type: 'field', field: bitText('di0_cell', '44', 'Index RAM Cell untuk Datain0', 'xs') },
                { type: 'text', text: ' (Jawablah dalam desimal)' },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Datain_2 = ' },
                { type: 'field', field: bitSelect('di2_val', '0', 'Nilai Datain2') },
                { type: 'text', text: ' akan ditulis ke RAM Cell dengan index = ' },
                { type: 'field', field: bitText('di2_cell', '46', 'Index RAM Cell untuk Datain2', 'xs') },
                { type: 'text', text: ' (Jawablah dalam desimal)' },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: "Signal Read/Write' = " },
                { type: 'field', field: bitSelect('rw', '0', "Signal Read/Write'") },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: "Output Column Decoder yang bernilai '1' adalah output nomor " },
                {
                  type: 'field',
                  field: {
                    id: 'col_out',
                    kind: 'select',
                    options: ['0', '1', '2', '3', '4', '5', '6', '7'],
                    answer: '1',
                    width: 'xs',
                    ariaLabel: 'Nomor output Column Decoder aktif',
                  },
                },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: "Output Row Decoder yang bernilai '1' adalah output nomor " },
                {
                  type: 'field',
                  field: {
                    id: 'row_out',
                    kind: 'select',
                    options: ['0', '1', '2', '3', '4', '5', '6', '7'],
                    answer: '5',
                    width: 'xs',
                    ariaLabel: 'Nomor output Row Decoder aktif',
                  },
                },
              ],
            },
          ],
        },
      ],
      explanation:
        'RAM 16 x 4 memiliki 16 word → 4 bit address. Grid 8 baris x 8 kolom dengan 4 bit/word berarti ada 8/4 = 2 kolom word (Column Decoder 1-to-2) dan 8 baris (Row Decoder 3-to-8). Word 11 dalam biner 4-bit adalah 1011 → Row = 101 (5), Column = 1. Baris 5 dimulai dari Cell 40, kolom word 1 adalah Cell 44..47. Data "0011" memiliki Datain0 (LSB) = 1 → Cell 44, dan Datain2 = 0 → Cell 46. Operasi Write → Read/Write\' = 0.',
    },

    // ================= QUESTION 16 =================
    {
      id: '2025-q16',
      number: 16,
      maxMarks: 3,
      topic: 'Register Transfer Control Signals',
      blocks: [
        {
          type: 'text',
          text: 'Jika diinginkan isi Reg2 diduplikasi ke Reg3, maka perlu dilakukan sinyal kendali sbb:',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'WA = ' },
                { type: 'field', field: bitText('wa', '11', 'WA', 'xs') },
                { type: 'text', text: ' ; Source = ' },
                { type: 'field', field: bitText('source', '1', 'Source', 'xs') },
                { type: 'text', text: ' ; Data_in = ' },
                { type: 'field', field: bitText('data_in', 'XXXX', 'Data_in', 'sm') },
                { type: 'text', text: ' ; RA = ' },
                { type: 'field', field: bitText('ra', '10', 'RA', 'xs') },
              ],
            },
          ],
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_18_p15_obj208.jpg',
              alt: 'Rangkaian 4-register dengan WA, Source MUX, Data_in, RA, dan Data_out',
              maxWidth: '620px',
            },
          ],
        },
      ],
      explanation:
        'Untuk menyalin Reg2 ke Reg3: baca Reg2 dengan RA = 10; arahkan Data_out kembali ke input register melalui input 1 pada MUX sehingga Source = 1 (Data_in = XXXX); tulis ke Reg3 dengan WA = 11.',
    },

    // ================= QUESTION 17 =================
    {
      id: '2025-q17',
      number: 17,
      maxMarks: 4,
      topic: '8 x 2 RAM Coincident Selection',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan 8x2 RAM Cell berikut ini (ada 8 word, 2bit/word):',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_19_p16_obj216.png',
              alt: 'Diagram 8x2 RAM Cell dengan 2-to-4 Row Decoder dan 1-to-2 Column Decoder',
              maxWidth: '380px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Perhatikan cara penulisan berikut ini: word_0 berisi "10" berarti RAMcell_0 berisi "0", dan RAMcell_1 berisi "1".',
        },
        {
          type: 'text',
          text: 'Jika ingin menulis nilai "01" ke word_4, maka setting yang diperlukan adalah:',
          variant: 'subheading',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: "Signal Control Read/Write' = " },
                { type: 'field', field: bitSelect('w_rw', '0', "Write: Signal Control Read/Write'") },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Input ke Column Decoder: A_0 = ' },
                { type: 'field', field: bitSelect('w_a0', '0', 'Write: A0') },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Output dari Column Decoder yang berharga 1 adalah output nomor ' },
                { type: 'field', field: bitSelect('w_col', '0', 'Write: Output Column Decoder') },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Input ke Row Decoder: A_2 = ' },
                { type: 'field', field: bitSelect('w_a2', '1', 'Write: A2') },
                { type: 'text', text: ' , A_1 = ' },
                { type: 'field', field: bitSelect('w_a1', '0', 'Write: A1') },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Output dari Row Decoder yang berharga 1 adalah output nomor ' },
                {
                  type: 'field',
                  field: {
                    id: 'w_row',
                    kind: 'select',
                    options: ['0', '1', '2', '3'],
                    answer: '2',
                    width: 'xs',
                    ariaLabel: 'Write: Output Row Decoder',
                  },
                },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Data input_0 = ' },
                { type: 'field', field: bitSelect('w_di0', '1', 'Write: Data input 0') },
                { type: 'text', text: ' . Data input_0 akan ditulis di RAM cell ' },
                { type: 'field', field: bitText('w_cell0', '8', 'Write: RAM cell untuk Data input 0', 'xs') },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Data input_1 = ' },
                { type: 'field', field: bitSelect('w_di1', '0', 'Write: Data input 1') },
                { type: 'text', text: ' . Data input_1 akan ditulis di RAM cell ' },
                { type: 'field', field: bitText('w_cell1', '9', 'Write: RAM cell untuk Data input 1', 'xs') },
              ],
            },
          ],
        },
        {
          type: 'text',
          text: 'Jika ingin membaca data yang tersimpan di word_1, maka setting yang diperlukan adalah:',
          variant: 'subheading',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: "Signal Control Read/Write' = " },
                { type: 'field', field: bitSelect('r_rw', '1', "Read: Signal Control Read/Write'") },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Input ke Column Decoder: A_0 = ' },
                { type: 'field', field: bitSelect('r_a0', '1', 'Read: A0') },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Output dari Column Decoder yang berharga 1 adalah output nomor ' },
                { type: 'field', field: bitSelect('r_col', '1', 'Read: Output Column Decoder') },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Input ke Row Decoder: A_2 = ' },
                { type: 'field', field: bitSelect('r_a2', '0', 'Read: A2') },
                { type: 'text', text: ' , A_1 = ' },
                { type: 'field', field: bitSelect('r_a1', '0', 'Read: A1') },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Output dari Row Decoder yang berharga 1 adalah output nomor ' },
                {
                  type: 'field',
                  field: {
                    id: 'r_row',
                    kind: 'select',
                    options: ['0', '1', '2', '3'],
                    answer: '0',
                    width: 'xs',
                    ariaLabel: 'Read: Output Row Decoder',
                  },
                },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Data Output_0 = ' },
                { type: 'field', field: bitText('r_do0', 'Q2', 'Read: Data Output 0', 'xs') },
                { type: 'text', text: ' ; (Note: Q3 adalah output dari RAM cell 3)' },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Data Output_1 = ' },
                { type: 'field', field: bitText('r_do1', 'Q3', 'Read: Data Output 1', 'xs') },
              ],
            },
          ],
        },
      ],
      explanation:
        'Word_4 = 100₂ → Row A2A1 = 10 (baris 2), Column A0 = 0 (kolom word 0 → RAM cell 8 & 9). Nilai "01" berarti bit LSB (Data input 0) = 1 ke Cell 8, bit MSB (Data input 1) = 0 ke Cell 9; Write → Read/Write\' = 0. Untuk membaca Word_1 = 001₂ → Read/Write\' = 1, Row A2A1 = 00 (baris 0), Column A0 = 1 (kolom word 1 → RAM cell 2 & 3), sehingga Data Output 0 = Q2 dan Data Output 1 = Q3.',
    },

    // ================= QUESTION 18 =================
    {
      id: '2025-q18',
      number: 18,
      maxMarks: 5,
      topic: 'Mealy Next-State Table from Equations',
      blocks: [
        {
          type: 'text',
          text: 'Sebuah rangkaian sekuensial Mealy terdiri dari 2 D-Flip-flop dengan sebuah input X dan sebuah output Z. Persamaan input D-FF dan output Z sbb:',
        },
        {
          type: 'text',
          variant: 'code',
          text: "D₁ = (Q₀.X') + (Q₁.X.Q₀')\nD₀ = X\nZ = Q₁.Q₀'.X",
        },
        {
          type: 'text',
          text: 'Lengkapilah Next-State Table berikut ini:',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Input' },
              { label: 'Current State', colSpan: 2 },
              { label: 'Next State', colSpan: 2 },
              { label: 'Output' },
            ],
            [
              { label: 'X' },
              { label: 'Q1' },
              { label: 'Q0' },
              { label: 'Q1' },
              { label: 'Q0' },
              { label: 'Z' },
            ],
          ],
          rows: [
            ['0', '0', '0', '0', '0', '0'],
            ['0', '0', '1', '1', '0', '0'],
            ['0', '1', '0', '0', '0', '0'],
            ['0', '1', '1', '1', '0', '0'],
            ['1', '0', '0', '0', '1', '0'],
            ['1', '0', '1', '0', '1', '0'],
            ['1', '1', '0', '1', '1', '1'],
            ['1', '1', '1', '0', '1', '0'],
          ].map(([x, q1, q0, nq1, nq0, z], i) => [
            staticCell(x, { mono: true }),
            staticCell(q1, { mono: true }),
            staticCell(q0, { mono: true }),
            fieldCell(bitText(`r${i}_q1`, nq1, `Row ${i + 1} Next Q1`, 'xs')),
            fieldCell(bitText(`r${i}_q0`, nq0, `Row ${i + 1} Next Q0`, 'xs')),
            fieldCell(bitText(`r${i}_z`, z, `Row ${i + 1} Output Z`, 'xs')),
          ]),
        },
      ],
      explanation:
        "Karena menggunakan D Flip-Flop, Q1(t+1) = D1 = (Q0·X') + (Q1·X·Q0') dan Q0(t+1) = D0 = X. Output Z = Q1·Q0'·X bernilai 1 hanya pada baris (X=1, Q1=1, Q0=0).",
    },

    // ================= QUESTION 19 =================
    {
      id: '2025-q19',
      number: 19,
      maxMarks: 6,
      topic: 'Sequential Circuit Analysis (JK Flip-Flop)',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan rangkaian berikut ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_20_p18_obj265.png',
              alt: 'Rangkaian sekuensial 2 JK Flip-Flop A dan B dengan gerbang NAND, input X, dan output Z',
              maxWidth: '640px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Isilah State Table berikut ini berdasarkan rangkaian JK FF di atas.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Present State', colSpan: 2 },
              { label: 'Input' },
              { label: 'Input Flip Flop', colSpan: 4 },
              { label: 'Next State', colSpan: 2 },
              { label: 'Output' },
            ],
            [
              { label: 'A(t)' },
              { label: 'B(t)' },
              { label: 'X' },
              { label: 'JA' },
              { label: 'KA' },
              { label: 'JB' },
              { label: 'KB' },
              { label: 'A(t+1)' },
              { label: 'B(t+1)' },
              { label: 'Z' },
            ],
          ],
          rows: [
            ['0', '0', '0', '1', '0', '0', '1', '1', '0', '0'],
            ['0', '0', '1', '1', '1', '1', '1', '1', '1', '1'],
            ['0', '1', '0', '1', '0', '0', '1', '1', '0', '1'],
            ['0', '1', '1', '0', '1', '1', '1', '0', '0', '0'],
            ['1', '0', '0', '1', '0', '0', '1', '1', '0', '0'],
            ['1', '0', '1', '1', '1', '1', '0', '0', '1', '1'],
            ['1', '1', '0', '1', '0', '0', '1', '1', '0', '0'],
            ['1', '1', '1', '0', '1', '1', '0', '0', '1', '1'],
          ].map(([a, b, x, ja, ka, jb, kb, na, nb, z], i) => [
            staticCell(a, { mono: true }),
            staticCell(b, { mono: true }),
            staticCell(x, { mono: true }),
            fieldCell(bitText(`r${i}_ja`, ja, `Row ${i + 1} JA`, 'xs')),
            fieldCell(bitText(`r${i}_ka`, ka, `Row ${i + 1} KA`, 'xs')),
            fieldCell(bitText(`r${i}_jb`, jb, `Row ${i + 1} JB`, 'xs')),
            fieldCell(bitText(`r${i}_kb`, kb, `Row ${i + 1} KB`, 'xs')),
            fieldCell(bitText(`r${i}_na`, na, `Row ${i + 1} A(t+1)`, 'xs')),
            fieldCell(bitText(`r${i}_nb`, nb, `Row ${i + 1} B(t+1)`, 'xs')),
            fieldCell(bitText(`r${i}_z`, z, `Row ${i + 1} Z`, 'xs')),
          ]),
        },
      ],
      explanation:
        "Persamaan input FF dari rangkaian gerbang NAND: JA = (B·X)', KA = X, JB = X, KB = (A·X)'. Next state JK-FF: Q(t+1) = J·Q' + K'·Q. Output Z adalah NAND 3-input dari (B'·X)', (A·X)', dan (A'·B·X')' sehingga berdasarkan Hukum De Morgan: Z = B'·X + A·X + A'·B·X'.",
    },

    // ================= QUESTION 20 =================
    {
      id: '2025-q20',
      number: 20,
      maxMarks: 8,
      topic: 'FSM Design: Automatic Water Dispenser (T Flip-Flop)',
      blocks: [
        {
          type: 'text',
          text: 'Banyak dispenser air modern otomatis memiliki logika sederhana berbasis sensor. Perilakunya sangat cocok direpresentasikan oleh FSM Moore dengan 4 state.',
        },
        {
          type: 'text',
          text: '1 input → X = sensor tangan [0 = tidak ada tangan; 1 = ada tangan]\n1 output → Z = air mengalir [0 = stop; 1 = mengalir]\n4 state untuk memodelkan perilaku:',
          bullets: [
            'K (00) = Idle',
            'L (01) = Start Detect',
            'M (11) = Flowing',
            'N (10) = Cooldown (supaya pompa tidak menyala-berhenti terlalu cepat)',
          ],
        },
        {
          type: 'text',
          variant: 'subheading',
          text: 'Penjelasan Perilaku Komponen (Makna State)',
        },
        {
          type: 'text',
          text: 'State K – Idle (00): Dispenser menunggu tangan pengguna.',
          bullets: ['Output: Z = 0', 'Jika X=1 (tangan terdeteksi), pindah ke state L.'],
        },
        {
          type: 'text',
          text: 'State L – Start Detect (01): Sensor mendeteksi adanya tangan, tetapi sistem memastikan stabilitas sensor (anti noise).',
          bullets: [
            'Output: Z = 0',
            'Jika X tetap 1 → masuk ke state M (air mulai mengalir).',
            'Jika X kembali 0 → kembali ke state K.',
          ],
        },
        {
          type: 'text',
          text: 'State M – Flowing (11): Pompa bekerja, air mengalir.',
          bullets: ['Output: Z = 1', 'Jika tangan hilang (X=0), pindah ke state N.'],
        },
        {
          type: 'text',
          text: 'State N – Cooldown (10): Sebelum kembali idle, sistem menunggu sejenak agar pompa tidak on-off terlalu cepat (melindungi motor).',
          bullets: ['Output: Z = 0', 'Setelah satu siklus clock, kembali ke state K.'],
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Current State', rowSpan: 2 },
              { label: 'Output' },
              { label: 'Next State', colSpan: 2 },
            ],
            [
              { label: 'Z' },
              { label: 'X = 0' },
              { label: 'X = 1' },
            ],
          ],
          rows: [
            ['K idle (00)', '0', 'K(00)', 'L(01)'],
            ['L detect (01)', '0', 'K(00)', 'M(11)'],
            ['M flowing (11)', '1', 'N(10)', 'M(11)'],
            ['N cooldown (10)', '0', 'K(00)', 'K(00)'],
          ].map(([label, z, x0, x1], i) => [
            staticCell(label, { align: 'left' }),
            fieldCell(bitSelect(`st_${i}_z`, z, `${label} Output Z`)),
            fieldCell({
              id: `st_${i}_x0`,
              kind: 'select',
              options: ['K(00)', 'L(01)', 'M(11)', 'N(10)'],
              answer: x0,
              width: 'sm',
              ariaLabel: `${label} Next State X=0`,
            }),
            fieldCell({
              id: `st_${i}_x1`,
              kind: 'select',
              options: ['K(00)', 'L(01)', 'M(11)', 'N(10)'],
              answer: x1,
              width: 'sm',
              ariaLabel: `${label} Next State X=1`,
            }),
          ]),
        },
        {
          type: 'text',
          variant: 'subheading',
          text: 'Siklus Operasi',
          numbered: [
            'Tidak ada tangan → mesin siap → Idle.',
            'Tangan mendekat → sensor mendeteksi → masuk Start Detect.',
            'Tangan tetap ada → pompa aktif → Flowing → air keluar.',
            'Tangan ditarik pergi → masuk Cooldown untuk mencegah pompa chatter.',
            'Setelah cooldown, kembali idle.',
          ],
        },
        {
          type: 'text',
          text: 'Rancanglah rangkaian sekuensialnya dengan T Flip-flop. Pertama, susunlah ulang transisi state lengkap dengan Excitation Table untuk input T.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Input' },
              { label: 'Current State', colSpan: 2 },
              { label: 'Output' },
              { label: 'Next State', colSpan: 2 },
              { label: 'Input FF', colSpan: 2 },
            ],
            [
              { label: 'X' },
              { label: 'Q1' },
              { label: 'Q0' },
              { label: 'Z' },
              { label: 'Q1' },
              { label: 'Q0' },
              { label: 'T1' },
              { label: 'T0' },
            ],
          ],
          rows: [
            ['0', '0', '0', '0', '0', '0', '0', '0'],
            ['0', '0', '1', '0', '0', '0', '0', '1'],
            ['0', '1', '0', '0', '0', '0', '1', '0'],
            ['0', '1', '1', '1', '1', '0', '0', '1'],
            ['1', '0', '0', '0', '0', '1', '0', '1'],
            ['1', '0', '1', '0', '1', '1', '1', '0'],
            ['1', '1', '0', '0', '0', '0', '1', '0'],
            ['1', '1', '1', '1', '1', '1', '0', '0'],
          ].map(([x, q1, q0, z, nq1, nq0, t1, t0], i) => [
            staticCell(x, { mono: true }),
            staticCell(q1, { mono: true }),
            staticCell(q0, { mono: true }),
            fieldCell(bitText(`ex_${i}_z`, z, `Excitation row ${i + 1} Z`, 'xs')),
            fieldCell(bitText(`ex_${i}_nq1`, nq1, `Excitation row ${i + 1} Next Q1`, 'xs')),
            fieldCell(bitText(`ex_${i}_nq0`, nq0, `Excitation row ${i + 1} Next Q0`, 'xs')),
            fieldCell(bitText(`ex_${i}_t1`, t1, `Excitation row ${i + 1} T1`, 'xs')),
            fieldCell(bitText(`ex_${i}_t0`, t0, `Excitation row ${i + 1} T0`, 'xs')),
          ]),
        },
        {
          type: 'kmap_group',
          maps: [
            {
              title: 'K-Map T1',
              colHeaders: ["Q_1'Q_0'", "Q_1'Q_0", 'Q_1Q_0', "Q_1Q_0'"],
              rowHeaders: ["X'", 'X'],
              cells: [
                [
                  bitText('kt1_00', '0', "K-Map T1 (X', Q1'Q0')", 'xs'),
                  bitText('kt1_01', '0', "K-Map T1 (X', Q1'Q0)", 'xs'),
                  bitText('kt1_02', '0', "K-Map T1 (X', Q1Q0)", 'xs'),
                  bitText('kt1_03', '1', "K-Map T1 (X', Q1Q0')", 'xs'),
                ],
                [
                  bitText('kt1_10', '0', "K-Map T1 (X, Q1'Q0')", 'xs'),
                  bitText('kt1_11', '1', "K-Map T1 (X, Q1'Q0)", 'xs'),
                  bitText('kt1_12', '0', 'K-Map T1 (X, Q1Q0)', 'xs'),
                  bitText('kt1_13', '1', "K-Map T1 (X, Q1Q0')", 'xs'),
                ],
              ],
            },
            {
              title: 'K-Map T0',
              colHeaders: ["Q_1'Q_0'", "Q_1'Q_0", 'Q_1Q_0', "Q_1Q_0'"],
              rowHeaders: ["X'", 'X'],
              cells: [
                [
                  bitText('kt0_00', '0', "K-Map T0 (X', Q1'Q0')", 'xs'),
                  bitText('kt0_01', '1', "K-Map T0 (X', Q1'Q0)", 'xs'),
                  bitText('kt0_02', '1', "K-Map T0 (X', Q1Q0)", 'xs'),
                  bitText('kt0_03', '0', "K-Map T0 (X', Q1Q0')", 'xs'),
                ],
                [
                  bitText('kt0_10', '1', "K-Map T0 (X, Q1'Q0')", 'xs'),
                  bitText('kt0_11', '0', "K-Map T0 (X, Q1'Q0)", 'xs'),
                  bitText('kt0_12', '0', 'K-Map T0 (X, Q1Q0)', 'xs'),
                  bitText('kt0_13', '0', "K-Map T0 (X, Q1Q0')", 'xs'),
                ],
              ],
            },
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Persamaan T1 = ' },
                {
                  type: 'field',
                  field: {
                    id: 'eq_t1_a',
                    kind: 'text',
                    answer: "Q1Q0'",
                    booleanEquiv: { vars: ['X', 'Q1', 'Q0'] },
                    unorderedGroup: 't1_terms',
                    width: 'sm',
                    ariaLabel: 'Persamaan T1 suku 1',
                  },
                },
                { type: 'text', text: ' + ' },
                {
                  type: 'field',
                  field: {
                    id: 'eq_t1_b',
                    kind: 'text',
                    answer: "XQ1'Q0",
                    booleanEquiv: { vars: ['X', 'Q1', 'Q0'] },
                    unorderedGroup: 't1_terms',
                    width: 'sm',
                    ariaLabel: 'Persamaan T1 suku 2',
                  },
                },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Persamaan T0 = ' },
                {
                  type: 'field',
                  field: {
                    id: 'eq_t0_a',
                    kind: 'text',
                    answer: "XQ1'Q0'",
                    booleanEquiv: { vars: ['X', 'Q1', 'Q0'] },
                    unorderedGroup: 't0_terms',
                    width: 'sm',
                    ariaLabel: 'Persamaan T0 suku 1',
                  },
                },
                { type: 'text', text: ' + ' },
                {
                  type: 'field',
                  field: {
                    id: 'eq_t0_b',
                    kind: 'text',
                    answer: "X'Q0",
                    booleanEquiv: { vars: ['X', 'Q1', 'Q0'] },
                    unorderedGroup: 't0_terms',
                    width: 'sm',
                    ariaLabel: 'Persamaan T0 suku 2',
                  },
                },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Persamaan Z = ' },
                {
                  type: 'field',
                  field: {
                    id: 'eq_z',
                    kind: 'text',
                    answer: 'Q1Q0',
                    booleanEquiv: { vars: ['X', 'Q1', 'Q0'] },
                    width: 'sm',
                    ariaLabel: 'Persamaan Z',
                  },
                },
              ],
            },
          ],
        },
      ],
      explanation:
        "Untuk T Flip-Flop, T = Q(t) XOR Q(t+1). Dari K-Map T1 diperoleh dua grup: Q1Q0' (kolom kanan) dan XQ1'Q0 → T1 = Q1Q0' + XQ1'Q0. Dari K-Map T0 diperoleh XQ1'Q0' dan X'Q0 → T0 = XQ1'Q0' + X'Q0. Output Z bernilai 1 hanya di state M(11) → Z = Q1Q0.",
    },

    // ================= QUESTION 21 =================
    {
      id: '2025-q21',
      number: 21,
      maxMarks: 3,
      topic: '2-bit D Flip-Flop Sequence',
      blocks: [
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Berawal dari AB = 10, setelah dua clock maka state AB menjadi = ' },
                { type: 'field', field: bitText('ab_after2', '11', 'State AB setelah 2 clock', 'xs') },
              ],
            },
          ],
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_21_p20_obj345.jpg',
              alt: 'Rangkaian 2 D Flip-Flop A dan B berawal dari AB = 10',
              maxWidth: '500px',
            },
          ],
        },
      ],
      explanation:
        "Dari rangkaian: FF kiri (A) mendapat D_A = A' (dari Q' miliknya sendiri → toggle tiap clock), FF kanan (B) mendapat D_B = B' (juga dari Q' miliknya sendiri? Perhatikan: D_A = A', D_B = B' atau Johnson counter: D_A = A' dan D_B = A). Cek dari AB = 10: Clock 1 → A' = 0, B = A = 1 → AB = 01; Clock 2 → A' = 1, B' = 1 (atau A=0→1, B=1→1) → AB = 11.",
    },

    // ================= QUESTION 22 =================
    {
      id: '2025-q22',
      number: 22,
      maxMarks: 3,
      topic: '4-bit Shift Register Feedback Analysis',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan diagram berikut ini.',
        },
        {
          type: 'image',
          sideBySide: true,
          images: [
            {
              src: '/assets/diagrams/2025/img_22_p21_obj350.png',
              alt: 'Diagram 4 D Flip-Flop QA, QB, QC, QD dengan feedback',
              maxWidth: '400px',
            },
            {
              src: '/assets/diagrams/2025/img_23_p21_obj351.png',
              alt: 'Timing clock t, t+1, t+2, t+3, t+4',
              maxWidth: '280px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Isilah tabel berikut ini dengan nilai Q_A - Q_D pada time (t+1) - (t+4), jika nilai Q_A - Q_D pada time (t) = 0011.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Time' },
              { label: 'QA' },
              { label: 'QB' },
              { label: 'QC' },
              { label: 'QD' },
            ],
          ],
          rows: [
            [staticCell('t'), staticCell('0', { mono: true }), staticCell('0', { mono: true }), staticCell('1', { mono: true }), staticCell('1', { mono: true })],
            ...[
              ['t+1', '1', '0', '0', '1'],
              ['t+2', '0', '1', '0', '0'],
              ['t+3', '1', '0', '1', '0'],
              ['t+4', '1', '1', '0', '1'],
            ].map(([time, qa, qb, qc, qd], i) => [
              staticCell(time),
              fieldCell(bitText(`q_${i}_a`, qa, `${time} QA`, 'xs')),
              fieldCell(bitText(`q_${i}_b`, qb, `${time} QB`, 'xs')),
              fieldCell(bitText(`q_${i}_c`, qc, `${time} QC`, 'xs')),
              fieldCell(bitText(`q_${i}_d`, qd, `${time} QD`, 'xs')),
            ]),
          ],
        },
      ],
      explanation:
        "Register bergeser ke kanan (D_B = Q_A, D_C = Q_B, D_D = Q_C) dengan D_A berasal dari umpan balik Q_D' (atau gerbang umpan balik sesuai diagram). Mulai dari 0011: t+1 → 1001, t+2 → 0100, t+3 → 1010, t+4 → 1101.",
    },

    // ================= QUESTION 23 =================
    {
      id: '2025-q23',
      number: 23,
      maxMarks: 5,
      topic: 'Moore Sequence Detector',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan state diagram berikut ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2025/img_24_p21_obj368.png',
              alt: 'Moore state diagram q0/0, q1/0, q2/0, q3/1',
              maxWidth: '480px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Jika string input yang diterima adalah "aaabbabaaba", maka:',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'State yang dikunjungi adalah: ' },
                {
                  type: 'field',
                  field: bitText(
                    'states',
                    'q0q1q2q2q3q0q1q0q1q2q3q1',
                    'Urutan state yang dikunjungi',
                    'lg'
                  ),
                },
                { type: 'text', text: ' (Tulis jawaban tanpa spasi maupun koma, misalnya q2q3q0 dst)' },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Output yang dihasilkan adalah: ' },
                {
                  type: 'field',
                  field: bitText('outputs', '000010000010', 'Output yang dihasilkan', 'lg'),
                },
                { type: 'text', text: ' (Tulis jawaban tanpa spasi, misalnya 00100 dst)' },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'State diagram akan menghasilkan output "1" setiap kali menemukan urutan input ' },
                { type: 'field', field: bitText('pattern', 'aab', 'Urutan input pendeteksi', 'sm') },
              ],
            },
          ],
        },
      ],
      explanation:
        'Pada mesin Moore, start state q0 (output 0) termasuk sebagai state awal yang dikunjungi dan menghasilkan bit output pertama. Untuk input 11 karakter "aaabbabaaba": q0(0) -a→ q1(0) -a→ q2(0) -a→ q2(0) -b→ q3(1) -b→ q0(0) -a→ q1(0) -b→ q0(0) -a→ q1(0) -a→ q2(0) -b→ q3(1) -a→ q1(0). State: q0q1q2q2q3q0q1q0q1q2q3q1 (12 state). Output: 000010000010 (12 bit). Output 1 muncul setiap pola "aab" terdeteksi.',
    },

    // ================= QUESTION 24 =================
    {
      id: '2025-q24',
      number: 24,
      maxMarks: 5,
      topic: 'Memory Organization & Expansion',
      blocks: [
        {
          type: 'inline_cloze',
          lines: [
            {
              numbered: '1.',
              segments: [
                { type: 'text', text: 'Berapa banyak 64M x 32 RAM chips diperlukan untuk membuat memory dengan kapasitas 4GB? Jawab: ' },
                {
                  type: 'field',
                  field: {
                    id: 'chips',
                    kind: 'select',
                    options: ['2', '4', '8', '16', '32', '64'],
                    answer: '16',
                    width: 'sm',
                    ariaLabel: 'Jumlah RAM chip 64M x 32 yang diperlukan',
                  },
                },
              ],
            },
            {
              numbered: '2.',
              segments: [
                { type: 'text', text: 'Berapa banyak address bit yang diperlukan untuk mengakses 4GB tersebut? Jawab: ' },
                { type: 'field', field: bitText('total_addr', '30', 'Jumlah address bit untuk 4GB', 'xs') },
                { type: 'text', text: ' bit' },
              ],
            },
            {
              numbered: '3.',
              segments: [
                { type: 'text', text: 'Berapa banyak address bit yang diperlukan oleh masing-masing RAM chip? Jawab: ' },
                { type: 'field', field: bitText('chip_addr', '26', 'Jumlah address bit per RAM chip', 'xs') },
                { type: 'text', text: ' bit' },
              ],
            },
            {
              numbered: '4.',
              segments: [
                { type: 'text', text: 'Berapa ukuran decoder yang diperlukan untuk memilih salah satu dari RAM Chip? Jawab: ' },
                {
                  type: 'field',
                  field: {
                    id: 'decoder',
                    kind: 'select',
                    options: ['1-to-2', '2-to-4', '3-to-8', '4-to-16', '5-to-32', '6-to-64'],
                    answer: '4-to-16',
                    width: 'sm',
                    ariaLabel: 'Ukuran decoder pemilihan RAM chip',
                  },
                },
              ],
            },
            {
              numbered: '5.',
              segments: [
                { type: 'text', text: 'Terdiri dari berapa bit-kah Datain/Dataout? Jawab: ' },
                { type: 'field', field: bitText('data_bytes', '4', 'Ukuran Datain/Dataout dalam Byte', 'xs') },
                { type: 'text', text: ' Byte' },
              ],
            },
          ],
        },
      ],
      explanation:
        '1 chip berukuran 64M × 32 bit = 64M × 4 Byte = 256 MB. Untuk membentuk 4 GB (= 4096 MB), diperlukan 4096 / 256 = 16 chip. Dengan lebar word 32 bit (4 Byte), total word = 4 GB / 4 B = 1G = 2^30 → 30 address bit. Setiap chip memiliki 64M = 2^26 word → 26 address bit. Memilih 1 dari 16 chip membutuhkan decoder 4-to-16 (30 - 26 = 4 bit). Lebar Datain/Dataout = 32 bit = 4 Byte (perhatikan satuan Byte pada soal!).',
    },
  ],
};
