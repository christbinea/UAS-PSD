import type { ExamData, FieldSpec, TableBodyCell } from '../types/quiz';

const BIN_OPTS = ['0', '1'];
const JK_OPTS = ['0', '1', 'X'];
const STATE2_OPTS = ['00', '01', '10', '11'];
const ARITH_OPTS = [
  'Transfer A',
  'Increment A',
  'Add',
  'Add with Carry',
  'Subtract with Borrow',
  'Subtract',
  'Decrement A',
];
const DECODER_OPTS = ['1-to-2', '2-to-4', '3-to-8', '4-to-16'];
const KMAP_EQ_OPTS_2VAR = ['0', '1', 'QA', "QA'", 'QB', "QB'", 'QA+QB', "QA'+QB", "QA+QB'", "QA'+QB'"];
const KMAP_EQ_OPTS_QY = ['0', '1', 'Q', "Q'", 'Y', "Y'", 'Q+Y', "Q'+Y", "Q+Y'", "Q'+Y'"];

const s = (text: string, opts?: { bold?: boolean; mono?: boolean; align?: 'left' | 'center' | 'right' }): TableBodyCell => ({
  type: 'static',
  text,
  bold: opts?.bold,
  mono: opts?.mono ?? true,
  align: opts?.align,
});

const sel = (
  id: string,
  answer: string,
  options: string[],
  ariaLabel: string,
  extra?: Partial<FieldSpec>
): TableBodyCell => ({
  type: 'field',
  field: {
    id,
    kind: 'select',
    options,
    answer,
    width: extra?.width ?? 'xs',
    ariaLabel,
    ...extra,
  },
});

const txt = (
  id: string,
  answer: string,
  ariaLabel: string,
  extra?: Partial<FieldSpec>
): TableBodyCell => ({
  type: 'field',
  field: {
    id,
    kind: 'text',
    answer,
    width: extra?.width ?? 'sm',
    ariaLabel,
    ...extra,
  },
});

export const exam2022: ExamData = {
  id: 'uas-2022',
  shortTitle: 'UAS 2022',
  title: 'UAS PSD Bagian A — Selasa, 20 Desember 2022',
  course: '[Reg] PSD Kelas A,B,C - 2022-Gasal',
  term: '2022/2023 Gasal',
  examDate: 'Tuesday, 20 December 2022',
  durationMinutes: 120,
  totalMarks: 90,
  questions: [
    // Question 1 (10.00 marks)
    {
      id: '2022-q1',
      number: 1,
      maxMarks: 10,
      topic: 'Counter Design (JK Flip-Flops & K-Maps)',
      blocks: [
        {
          type: 'text',
          text: 'Dua buah JK Flip-flop dirangkai membangun counter dengan urutan Q_AQ_B sesuai State Diagram berikut.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p01_obj9_567x541.jpg',
              alt: 'State diagram of 2-bit counter 00 -> 01 -> 11 -> 10 -> 00',
              maxWidth: '300px',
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
              { label: 'Q_AQ_B' },
              { label: 'Q_AQ_B' },
              { label: 'J_A' },
              { label: 'K_A' },
              { label: 'J_B' },
              { label: 'K_B' },
            ],
          ],
          rows: [
            [
              s('00'),
              sel('r0_ns', '01', STATE2_OPTS, 'Next state for 00'),
              sel('r0_ja', '0', JK_OPTS, 'JA for 00'),
              sel('r0_ka', 'X', JK_OPTS, 'KA for 00'),
              sel('r0_jb', '1', JK_OPTS, 'JB for 00'),
              sel('r0_kb', 'X', JK_OPTS, 'KB for 00'),
            ],
            [
              s('01'),
              sel('r1_ns', '11', STATE2_OPTS, 'Next state for 01'),
              sel('r1_ja', '1', JK_OPTS, 'JA for 01'),
              sel('r1_ka', 'X', JK_OPTS, 'KA for 01'),
              sel('r1_jb', 'X', JK_OPTS, 'JB for 01'),
              sel('r1_kb', '0', JK_OPTS, 'KB for 01'),
            ],
            [
              s('10'),
              sel('r2_ns', '00', STATE2_OPTS, 'Next state for 10'),
              sel('r2_ja', 'X', JK_OPTS, 'JA for 10'),
              sel('r2_ka', '1', JK_OPTS, 'KA for 10'),
              sel('r2_jb', '0', JK_OPTS, 'JB for 10'),
              sel('r2_kb', 'X', JK_OPTS, 'KB for 10'),
            ],
            [
              s('11'),
              sel('r3_ns', '10', STATE2_OPTS, 'Next state for 11'),
              sel('r3_ja', 'X', JK_OPTS, 'JA for 11'),
              sel('r3_ka', '0', JK_OPTS, 'KA for 11'),
              sel('r3_jb', 'X', JK_OPTS, 'JB for 11'),
              sel('r3_kb', '1', JK_OPTS, 'KB for 11'),
            ],
          ],
        },
        {
          type: 'kmap_group',
          maps: [
            {
              title: 'K-Map JA',
              colHeaders: ["Q_B'", 'Q_B'],
              rowHeaders: ["Q_A'", 'Q_A'],
              cells: [
                [
                  { id: 'km_ja_00', kind: 'select', options: JK_OPTS, answer: '0', width: 'xs', ariaLabel: "K-Map JA (QA', QB')" },
                  { id: 'km_ja_01', kind: 'select', options: JK_OPTS, answer: '1', width: 'xs', ariaLabel: "K-Map JA (QA', QB)" },
                ],
                [
                  { id: 'km_ja_10', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: "K-Map JA (QA, QB')" },
                  { id: 'km_ja_11', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: 'K-Map JA (QA, QB)' },
                ],
              ],
              equationLabel: 'JA =',
              equationField: {
                id: 'eq_ja',
                kind: 'select',
                options: KMAP_EQ_OPTS_2VAR,
                answer: 'QA+QB',
                booleanEquiv: { vars: ['QA', 'QB'], dontCares: [2, 3] },
                width: 'md',
                ariaLabel: 'Equation for JA',
              },
            },
            {
              title: 'K-Map KA',
              colHeaders: ["Q_B'", 'Q_B'],
              rowHeaders: ["Q_A'", 'Q_A'],
              cells: [
                [
                  { id: 'km_ka_00', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: "K-Map KA (QA', QB')" },
                  { id: 'km_ka_01', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: "K-Map KA (QA', QB)" },
                ],
                [
                  { id: 'km_ka_10', kind: 'select', options: JK_OPTS, answer: '1', width: 'xs', ariaLabel: "K-Map KA (QA, QB')" },
                  { id: 'km_ka_11', kind: 'select', options: JK_OPTS, answer: '0', width: 'xs', ariaLabel: 'K-Map KA (QA, QB)' },
                ],
              ],
              equationLabel: 'KA =',
              equationField: {
                id: 'eq_ka',
                kind: 'select',
                options: KMAP_EQ_OPTS_2VAR,
                answer: "QA'+QB'",
                booleanEquiv: { vars: ['QA', 'QB'], dontCares: [0, 1] },
                width: 'md',
                ariaLabel: 'Equation for KA',
              },
            },
            {
              title: 'K-Map JB',
              colHeaders: ["Q_B'", 'Q_B'],
              rowHeaders: ["Q_A'", 'Q_A'],
              cells: [
                [
                  { id: 'km_jb_00', kind: 'select', options: JK_OPTS, answer: '1', width: 'xs', ariaLabel: "K-Map JB (QA', QB')" },
                  { id: 'km_jb_01', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: "K-Map JB (QA', QB)" },
                ],
                [
                  { id: 'km_jb_10', kind: 'select', options: JK_OPTS, answer: '0', width: 'xs', ariaLabel: "K-Map JB (QA, QB')" },
                  { id: 'km_jb_11', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: 'K-Map JB (QA, QB)' },
                ],
              ],
              equationLabel: 'JB =',
              equationField: {
                id: 'eq_jb',
                kind: 'select',
                options: KMAP_EQ_OPTS_2VAR,
                answer: "QA'",
                booleanEquiv: { vars: ['QA', 'QB'], dontCares: [1, 3] },
                width: 'md',
                ariaLabel: 'Equation for JB',
              },
            },
            {
              title: 'K-Map KB',
              colHeaders: ["Q_B'", 'Q_B'],
              rowHeaders: ["Q_A'", 'Q_A'],
              cells: [
                [
                  { id: 'km_kb_00', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: "K-Map KB (QA', QB')" },
                  { id: 'km_kb_01', kind: 'select', options: JK_OPTS, answer: '0', width: 'xs', ariaLabel: "K-Map KB (QA', QB)" },
                ],
                [
                  { id: 'km_kb_10', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: "K-Map KB (QA, QB')" },
                  { id: 'km_kb_11', kind: 'select', options: JK_OPTS, answer: '1', width: 'xs', ariaLabel: 'K-Map KB (QA, QB)' },
                ],
              ],
              equationLabel: 'KB =',
              equationField: {
                id: 'eq_kb',
                kind: 'select',
                options: KMAP_EQ_OPTS_2VAR,
                answer: 'QA',
                booleanEquiv: { vars: ['QA', 'QB'], dontCares: [0, 2] },
                width: 'md',
                ariaLabel: 'Equation for KB',
              },
            },
          ],
        },
      ],
      explanation:
        "Counter sequence 00 → 01 → 11 → 10 → 00 gives JA = QB (or QA+QB using don't-cares), KA = QB' (or QA'+QB' using don't-cares), JB = QA', and KB = QA.",
    },

    // Question 2 (3.00 marks)
    {
      id: '2022-q2',
      number: 2,
      maxMarks: 3,
      topic: 'Sequential Circuit Analysis (JK & D Flip-Flops)',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan rangkaian JK dan D flip flop di bawah ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p02_obj65_661x250.png',
              alt: 'Sequential circuit with JK flip-flop Q1 and D flip-flop Q2',
              maxWidth: '520px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Isilah state table berikut ini dengan nilai next state Q_1(t+1) dan Q_2(t+1).',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Present State', colSpan: 2 },
              { label: 'Input' },
              { label: 'Next State', colSpan: 2 },
            ],
            [
              { label: 'Q1(t)' },
              { label: 'Q2(t)' },
              { label: 'X' },
              { label: 'Q1(t+1)' },
              { label: 'Q2(t+1)' },
            ],
          ],
          rows: [
            [s('0'), s('0'), s('0'), sel('r0_q1', '0', BIN_OPTS, 'Q1(t+1) for 000'), sel('r0_q2', '0', BIN_OPTS, 'Q2(t+1) for 000')],
            [s('0'), s('1'), s('1'), sel('r1_q1', '1', BIN_OPTS, 'Q1(t+1) for 011'), sel('r1_q2', '0', BIN_OPTS, 'Q2(t+1) for 011')],
            [s('1'), s('0'), s('0'), sel('r2_q1', '1', BIN_OPTS, 'Q1(t+1) for 100'), sel('r2_q2', '0', BIN_OPTS, 'Q2(t+1) for 100')],
            [s('1'), s('0'), s('1'), sel('r3_q1', '0', BIN_OPTS, 'Q1(t+1) for 101'), sel('r3_q2', '0', BIN_OPTS, 'Q2(t+1) for 101')],
            [s('1'), s('1'), s('0'), sel('r4_q1', '1', BIN_OPTS, 'Q1(t+1) for 110'), sel('r4_q2', '1', BIN_OPTS, 'Q2(t+1) for 110')],
            [s('1'), s('1'), s('1'), sel('r5_q1', '0', BIN_OPTS, 'Q1(t+1) for 111'), sel('r5_q2', '1', BIN_OPTS, 'Q2(t+1) for 111')],
          ],
        },
      ],
      explanation:
        'J1 = K1 = X so Q1(t+1) = Q1(t) ⊕ X; D2 = Q1(t)·Q2(t) so Q2(t+1) = Q1(t)·Q2(t).',
    },

    // Question 3 (3.00 marks)
    {
      id: '2022-q3',
      number: 3,
      maxMarks: 3,
      topic: 'Timing Diagram (Falling-Edge JK & Rising-Edge T FF)',
      blocks: [
        {
          type: 'text',
          text: 'Lengkapilah Timing Diagram di bawah ini untuk output falling-edge JK Flip-flop (Q_JK) dan output rising-edge T Flip-flop (Q_T).',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p02_obj66_2167x1690.jpg',
              alt: 'Falling-edge JK flip-flop, rising-edge T flip-flop, and CLK/J/K/T timing diagram A through F',
              maxWidth: '580px',
            },
          ],
        },
        {
          type: 'table',
          compact: true,
          headers: [[{ label: '' }, { label: 't_A' }, { label: 't_B' }, { label: 't_C' }, { label: 't_D' }, { label: 't_E' }, { label: 't_F' }]],
          rows: [
            [
              s('Q_JK', { bold: true }),
              s('1'),
              sel('jk_b', '1', BIN_OPTS, 'Q_JK at tB'),
              sel('jk_c', '1', BIN_OPTS, 'Q_JK at tC'),
              sel('jk_d', '1', BIN_OPTS, 'Q_JK at tD'),
              sel('jk_e', '0', BIN_OPTS, 'Q_JK at tE'),
              sel('jk_f', '0', BIN_OPTS, 'Q_JK at tF'),
            ],
            [
              s('Q_T', { bold: true }),
              s('1'),
              sel('t_b', '1', BIN_OPTS, 'Q_T at tB'),
              sel('t_c', '0', BIN_OPTS, 'Q_T at tC'),
              sel('t_d', '0', BIN_OPTS, 'Q_T at tD'),
              sel('t_e', '1', BIN_OPTS, 'Q_T at tE'),
              sel('t_f', '1', BIN_OPTS, 'Q_T at tF'),
            ],
          ],
        },
      ],
      explanation:
        'Q_JK updates only on CLK falling edges (1 → 1 → 1 → 1 → 0 → 0). Q_T toggles on CLK rising edges whenever T=1 (1 → 1 → 0 → 0 → 1 → 1).',
    },

    // Question 4 (5.00 marks)
    {
      id: '2022-q4',
      number: 4,
      maxMarks: 5,
      topic: 'Sequential Circuit & Timing Analysis',
      blocks: [
        {
          type: 'text',
          text: 'Analisis rangkaian circuit dan timing diagram di bawah ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p03_obj91_1719x1126.jpg',
              alt: '3-stage D flip-flop feedback circuit with XOR gates',
              maxWidth: '500px',
            },
            {
              src: '/assets/diagrams/2022/p03_obj92_567x130.jpg',
              alt: 'Clock waveform marking t0, t1, t2, t3',
              maxWidth: '480px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Kondisi awal saat t0, Q_2Q_1Q_0 = 001',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Kondisi Q_2Q_1Q_0 pada saat t_1 adalah' },
                { type: 'field', field: { id: 'state_t1', kind: 'text', answer: '010', width: 'sm', ariaLabel: 'State Q2Q1Q0 at t1' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Kondisi Q_2Q_1Q_0 pada saat t_2 adalah' },
                { type: 'field', field: { id: 'state_t2', kind: 'text', answer: '010', width: 'sm', ariaLabel: 'State Q2Q1Q0 at t2' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Kondisi Q_2Q_1Q_0 pada saat t_3 adalah' },
                { type: 'field', field: { id: 'state_t3', kind: 'text', answer: '001', width: 'sm', ariaLabel: 'State Q2Q1Q0 at t3' } },
              ],
            },
          ],
        },
      ],
      explanation:
        'Each rising clock edge updates D2 = 1 ⊕ (Q1 ⊕ Q2), D1 = Q2, D0 = Q1 (with t1 and t2 separated by no rising edge between them). Tracing from 001 at t0 yields 010 at t1, 010 at t2, and 001 at t3.',
    },

    // Question 5 (10.00 marks)
    {
      id: '2022-q5',
      number: 5,
      maxMarks: 10,
      topic: 'Arithmetic Circuit Micro-Operations',
      blocks: [
        {
          type: 'text',
          text: 'Rangkaian berikut ini dipakai untuk melaksanakan Arithmetic Micro operation.\nRangkaian terdiri dari 4 buah Full Adder, 4-bit input A, 4-bit input B, 4 bit output D, 4-to-1 MUX untuk memilih arithmetic operation, S1 dan S0 merupakan select line untuk MUX, 1-bit Cin dan 1-bit Cout.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p04_obj95_687x820.png',
              alt: '4-bit arithmetic circuit with four 4-to-1 MUXes and four Full Adders',
              maxWidth: '460px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Arithmetic microoperation yang dilakukan apabila:',
          variant: 'subheading',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'S1, S0 = 00 dan Cin = 1 adalah' },
                { type: 'field', field: { id: 'op_00', kind: 'select', options: ARITH_OPTS, answer: 'Add with Carry', width: 'md', ariaLabel: 'Operation for S1,S0=00, Cin=1' } },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'S1, S0 = 01 dan Cin = 1 adalah' },
                { type: 'field', field: { id: 'op_01', kind: 'select', options: ARITH_OPTS, answer: 'Subtract', width: 'md', ariaLabel: 'Operation for S1,S0=01, Cin=1' } },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'S1, S0 = 10 dan Cin = 1 adalah' },
                { type: 'field', field: { id: 'op_10', kind: 'select', options: ARITH_OPTS, answer: 'Increment A', width: 'md', ariaLabel: 'Operation for S1,S0=10, Cin=1' } },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'S1, S0 = 11 dan Cin = 1 adalah' },
                { type: 'field', field: { id: 'op_11', kind: 'select', options: ARITH_OPTS, answer: 'Transfer A', width: 'md', ariaLabel: 'Operation for S1,S0=11, Cin=1' } },
              ],
            },
          ],
        },
        {
          type: 'text',
          text: 'Apabila nilai:',
          bullets: ['A3,A2,A1,A0 = 0111', 'B3,B2,B1,B0 = 0100', 'S1,S0 = 01', 'Cin = 0'],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'maka nilai output D0 =' },
                { type: 'field', field: { id: 'd0', kind: 'select', options: BIN_OPTS, answer: '0', width: 'xs', ariaLabel: 'Output D0' } },
                { type: 'text', text: ', D1 =' },
                { type: 'field', field: { id: 'd1', kind: 'select', options: BIN_OPTS, answer: '1', width: 'xs', ariaLabel: 'Output D1' } },
                { type: 'text', text: ', D2 =' },
                { type: 'field', field: { id: 'd2', kind: 'select', options: BIN_OPTS, answer: '0', width: 'xs', ariaLabel: 'Output D2' } },
                { type: 'text', text: ', D3 =' },
                { type: 'field', field: { id: 'd3', kind: 'select', options: BIN_OPTS, answer: '0', width: 'xs', ariaLabel: 'Output D3' } },
                { type: 'text', text: ', Cout =' },
                { type: 'field', field: { id: 'cout', kind: 'select', options: BIN_OPTS, answer: '1', width: 'xs', ariaLabel: 'Output Cout' } },
              ],
            },
          ],
        },
      ],
      explanation:
        "MUX selects Y = B (00), B' (01), 0 (10), or 1111 (11). With Cin=1: A+B+1 (Add with Carry), A+B'+1 (Subtract), A+0+1 (Increment A), A+1111+1 = A (Transfer A). For A=0111, B=0100, S1S0=01, Cin=0: 0111 + 1011 + 0 = 1_0010, so D3D2D1D0 = 0010 (D0=0, D1=1, D2=0, D3=0) and Cout = 1.",
    },

    // Question 6 (3.00 marks)
    {
      id: '2022-q6',
      number: 6,
      maxMarks: 3,
      topic: 'RAM Expansion & Address Decoding',
      blocks: [
        {
          type: 'inline_cloze',
          lines: [
            {
              numbered: '1.',
              segments: [
                { type: 'text', text: 'Berapa banyak RAM chip ukuran 128 x 8 yang diperlukan untuk membangun memory dengan ukuran 4096 x 16? Jawab:' },
                { type: 'field', field: { id: 'chips', kind: 'text', answer: '64', width: 'sm', ariaLabel: 'Number of 128x8 RAM chips' } },
                { type: 'text', text: 'buah' },
              ],
            },
            {
              numbered: '2.',
              segments: [
                { type: 'text', text: 'Berapa bit address yang diperlukan oleh memory 4096 x 16? Jawab:' },
                { type: 'field', field: { id: 'addr_bits', kind: 'text', answer: '12', width: 'sm', ariaLabel: 'Total address bits for 4096x16 memory' } },
                { type: 'text', text: 'bit' },
              ],
            },
            {
              numbered: '3.',
              segments: [
                { type: 'text', text: 'Berapa bit address (dari jawaban nomor 2) yang perlu di masukkan ke decoder untuk menghasilkan chip select? Jawab:' },
                { type: 'field', field: { id: 'dec_bits', kind: 'text', answer: '5', width: 'sm', ariaLabel: 'Address bits for chip-select decoder' } },
                { type: 'text', text: 'bit' },
              ],
            },
          ],
        },
      ],
      explanation:
        'Chips needed = (4096 / 128) × (16 / 8) = 32 × 2 = 64. Total address bits = log2(4096) = 12. Each 128-word chip uses 7 address bits, leaving 12 - 7 = 5 bits for the 5-to-32 chip-select decoder.',
    },

    // Question 7 (3.00 marks)
    {
      id: '2022-q7',
      number: 7,
      maxMarks: 3,
      topic: 'Register Bank & Common Bus System',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan gambar register berikut ini:',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p05_obj107_1079x716.png',
              alt: 'Four 4-bit registers A, B, C, D connected to four 4-to-1 MUX bus outputs Out0..Out3',
              maxWidth: '540px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Jika nilai:',
          bullets: [
            'A3, A2, A1, A0 adalah 1100',
            'B3, B2, B1, B0 adalah 0110',
            'C3, C2, C1, C0 adalah 1101',
            'D3, D2, D1, D0 adalah 0011',
            'S1, S0 adalah 01',
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'maka setelah clock, isi Out_0 =' },
                { type: 'field', field: { id: 'out0', kind: 'select', options: BIN_OPTS, answer: '0', width: 'xs', ariaLabel: 'Out0 value' } },
                { type: 'text', text: '; Out_1 =' },
                { type: 'field', field: { id: 'out1', kind: 'select', options: BIN_OPTS, answer: '1', width: 'xs', ariaLabel: 'Out1 value' } },
                { type: 'text', text: '; Out_2 =' },
                { type: 'field', field: { id: 'out2', kind: 'select', options: BIN_OPTS, answer: '1', width: 'xs', ariaLabel: 'Out2 value' } },
              ],
            },
          ],
        },
      ],
      explanation:
        'With select lines S1S0 = 01, the MUXes route Register B (B3B2B1B0 = 0110) onto the bus, so Out0 = B0 = 0, Out1 = B1 = 1, and Out2 = B2 = 1.',
    },

    // Question 8 (10.00 marks) — Verified correction for student's 2 errors on Row X (t2 & t5)
    {
      id: '2022-q8',
      number: 8,
      maxMarks: 10,
      topic: 'Timing Diagram (D-Latch, Master-Slave SR FF, Falling-Edge JK FF)',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan timing diagram di bawah ini.\nTerdapat clock (CLK), 2 buah input A dan B, 3 buah komponen dengan output W,X Y secara berturut-turut. Pada t_0, output W=X=Y=0.\nNote: Propagation delay diabaikan',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p05_obj108_533x523.png',
              alt: 'Timing diagram for D-latch W, Master-Slave SR flip-flop X, and falling-edge JK flip-flop Y',
              maxWidth: '520px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Isilah tabel berikut ini dengan nilai W,X dan Y pada t_1 s/d t_5.',
        },
        {
          type: 'table',
          compact: true,
          headers: [[{ label: 'Output' }, { label: 't1' }, { label: 't2' }, { label: 't3' }, { label: 't4' }, { label: 't5' }]],
          rows: [
            [
              s('W', { bold: true }),
              sel('w_t1', '1', BIN_OPTS, 'W at t1'),
              sel('w_t2', '1', BIN_OPTS, 'W at t2'),
              sel('w_t3', '0', BIN_OPTS, 'W at t3'),
              sel('w_t4', '0', BIN_OPTS, 'W at t4'),
              sel('w_t5', '1', BIN_OPTS, 'W at t5'),
            ],
            [
              s('X', { bold: true }),
              sel('x_t1', '0', ['0', '1', 'Indeterminate'], 'X at t1', { width: 'md' }),
              sel('x_t2', '1', ['0', '1', 'Indeterminate'], 'X at t2', { width: 'md' }),
              sel('x_t3', '1', ['0', '1', 'Indeterminate'], 'X at t3', { width: 'md' }),
              sel('x_t4', '1', ['0', '1', 'Indeterminate'], 'X at t4', { width: 'md' }),
              sel('x_t5', 'Indeterminate', ['0', '1', 'Indeterminate'], 'X at t5', { width: 'md' }),
            ],
            [
              s('Y', { bold: true }),
              sel('y_t1', '0', BIN_OPTS, 'Y at t1'),
              sel('y_t2', '1', BIN_OPTS, 'Y at t2'),
              sel('y_t3', '1', BIN_OPTS, 'Y at t3'),
              sel('y_t4', '0', BIN_OPTS, 'Y at t4'),
              sel('y_t5', '1', BIN_OPTS, 'Y at t5'),
            ],
          ],
        },
      ],
      explanation:
        "W (level-sensitive D-latch, D=A) follows A while CLK=1: 1, 1, 0, 0, 1. X (Master-Slave SR FF, S=A, R=B) captures while CLK=1 and transfers on CLK falling edges: t1=0 (before falling edge 1), t2=1 (set during pulse 1), t3=1 (reset happens at falling edge 3, after t3), t4=1 (1's-catching set during pulse 4), t5=Indeterminate (both S=A=1 and R=B=1 during pulse 5 and its falling edge). Y (falling-edge JK FF) samples J=A, K=B at falling edges: 0, 1, 1, 0, 1.",
    },

    // Question 9 (3.00 marks)
    {
      id: '2022-q9',
      number: 9,
      maxMarks: 3,
      topic: 'D-Latch vs Rising-Edge D Flip-Flop',
      blocks: [
        {
          type: 'text',
          text: 'Lengkapilah timing diagram dengan nilai t_B, t_C, t_D dan t_E untuk membandingkan perilaku D-Latch dan D-Flip-flop.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p06_obj129_1772x1482.jpg',
              alt: 'D-Latch and rising-edge D-Flip-flop symbols with C and D timing waveforms A..E',
              maxWidth: '540px',
            },
          ],
        },
        {
          type: 'table',
          compact: true,
          headers: [[{ label: '' }, { label: 't_A' }, { label: 't_B' }, { label: 't_C' }, { label: 't_D' }, { label: 't_E' }]],
          rows: [
            [
              s('Q-Latch', { bold: true }),
              s('0'),
              sel('l_b', '1', BIN_OPTS, 'Q-Latch at tB'),
              sel('l_c', '1', BIN_OPTS, 'Q-Latch at tC'),
              sel('l_d', '0', BIN_OPTS, 'Q-Latch at tD'),
              sel('l_e', '1', BIN_OPTS, 'Q-Latch at tE'),
            ],
            [
              s('Q-Flip-flop', { bold: true }),
              s('0'),
              sel('ff_b', '0', BIN_OPTS, 'Q-Flip-flop at tB'),
              sel('ff_c', '1', BIN_OPTS, 'Q-Flip-flop at tC'),
              sel('ff_d', '0', BIN_OPTS, 'Q-Flip-flop at tD'),
              sel('ff_e', '1', BIN_OPTS, 'Q-Flip-flop at tE'),
            ],
          ],
        },
      ],
      explanation:
        'Q-Latch is transparent whenever C=1 (1, 1, 0, 1). Q-Flip-flop samples D strictly on rising edges of C (0 at tB because D rose after the first rising edge, then 1, 0, 1).',
    },

    // Question 10 (5.00 marks)
    {
      id: '2022-q10',
      number: 10,
      maxMarks: 5,
      topic: 'Sequential Circuit Synthesis (T & JK Flip-Flops)',
      blocks: [
        {
          type: 'text',
          text: 'Anda diminta untuk merancang rangkaian dengan spesifikasi seperti State Table berikut ini:',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p06_obj130_689x220.png',
              alt: 'Specification State Table for Y1(t), Y2(t), X=0/X=1 next states, and output Z(t)',
              maxWidth: '480px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Flip flop 1 (Y1) akan diimplementasi dengan menggunakan T flip flop, sedangkan flip flop 2 (Y2) dengan JK flip flop.',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              numbered: '1.',
              segments: [
                { type: 'text', text: 'Apa tipe sequential circuit tsb? Jawab:' },
                { type: 'field', field: { id: 'fsm_type', kind: 'select', options: ['Moore', 'Mealy'], answer: 'Moore', width: 'sm', ariaLabel: 'Sequential circuit type' } },
              ],
            },
            {
              numbered: '2.',
              segments: [
                { type: 'text', text: 'Apa persamaan untuk output Z(t)? Jawab: Z(t) =' },
                { type: 'field', field: { id: 'z_eq', kind: 'select', options: ['Y1(t)', 'Y2(t)', "Y1(t)'", "Y2(t)'", 'Y1(t)+Y2(t)', 'Y1(t)Y2(t)', 'X'], answer: 'Y2(t)', width: 'md', ariaLabel: 'Output equation Z(t)' } },
              ],
            },
          ],
        },
        {
          type: 'text',
          text: '3. Lengkapi tabel berikut ini dengan nilai Input Flip Flop yang diperlukan untuk membuat rangkaian yang diperlukan:',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Present State', colSpan: 2 },
              { label: 'Input' },
              { label: 'Next State', colSpan: 2 },
              { label: 'Flip Flop Input', colSpan: 3 },
            ],
            [
              { label: 'Y1(t)' },
              { label: 'Y2(t)' },
              { label: 'X' },
              { label: 'Y1(t+1)' },
              { label: 'Y2(t+1)' },
              { label: 'T' },
              { label: 'J' },
              { label: 'K' },
            ],
          ],
          rows: [
            [s('0'), s('0'), s('0'), s('1'), s('0'), sel('r0_t', '1', BIN_OPTS, 'T row 0'), sel('r0_j', '0', JK_OPTS, 'J row 0'), sel('r0_k', 'X', JK_OPTS, 'K row 0')],
            [s('0'), s('0'), s('1'), s('1'), s('1'), sel('r1_t', '1', BIN_OPTS, 'T row 1'), sel('r1_j', '1', JK_OPTS, 'J row 1'), sel('r1_k', 'X', JK_OPTS, 'K row 1')],
            [s('1'), s('0'), s('0'), s('0'), s('0'), sel('r2_t', '1', BIN_OPTS, 'T row 2'), sel('r2_j', '0', JK_OPTS, 'J row 2'), sel('r2_k', 'X', JK_OPTS, 'K row 2')],
            [s('1'), s('0'), s('1'), s('1'), s('0'), sel('r3_t', '0', BIN_OPTS, 'T row 3'), sel('r3_j', '0', JK_OPTS, 'J row 3'), sel('r3_k', 'X', JK_OPTS, 'K row 3')],
          ],
        },
      ],
      explanation:
        'Output Z(t) depends solely on Present State (Moore) and equals Y2(t). Using T = Y1(t) ⊕ Y1(t+1) and JK excitation for Y2: (0→0 ⇒ 0,X), (0→1 ⇒ 1,X).',
    },

    // Question 11 (3.00 marks)
    {
      id: '2022-q11',
      number: 11,
      maxMarks: 3,
      topic: 'Flip-Flop Conversion (JK from D Flip-Flop)',
      blocks: [
        {
          type: 'text',
          text: 'Sebuah JK flip flop dapat dibangun dari D flip flop yang dirangkai sedemikian rupa sehingga:',
        },
        {
          type: 'choice',
          id: 'jk_from_d',
          mode: 'single',
          prompt: 'Select one:',
          options: ["D = JQ' + KQ'", "D = J'Q + KQ'", "D = JQ' + K'Q", "D = J'Q' + KQ"],
          correctOptions: ["D = JQ' + K'Q"],
        },
      ],
      explanation:
        "The characteristic equation of a JK flip-flop is Q(t+1) = JQ' + K'Q, so connecting D = JQ' + K'Q to a D flip-flop reproduces exact JK behavior.",
    },

    // Question 12 (5.00 marks)
    {
      id: '2022-q12',
      number: 12,
      maxMarks: 5,
      topic: 'Moore & Mealy State Tables and State Equivalence',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan State Diagram di bawah ini:',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p07_obj159_569x219.png',
              alt: '4-state Moore diagram S0/0, S1/0, S2/0, S3/1 with x=0 self-loops and x=1 cyclic transitions',
              maxWidth: '480px',
            },
          ],
        },
        {
          type: 'text',
          text: 'State Table tipe Moore dari State Diagram di atas adalah:',
          variant: 'subheading',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Present State', rowSpan: 2 },
              { label: 'Next State', colSpan: 2 },
              { label: 'Output', rowSpan: 2 },
            ],
            [{ label: 'x = 0' }, { label: 'x = 1' }],
          ],
          rows: [
            [s('S0'), txt('m_s0_0', 'S0', 'Moore S0 x=0', { width: 'xs' }), txt('m_s0_1', 'S1', 'Moore S0 x=1', { width: 'xs' }), txt('m_s0_o', '0', 'Moore S0 output', { width: 'xs' })],
            [s('S1'), txt('m_s1_0', 'S1', 'Moore S1 x=0', { width: 'xs' }), txt('m_s1_1', 'S2', 'Moore S1 x=1', { width: 'xs' }), txt('m_s1_o', '0', 'Moore S1 output', { width: 'xs' })],
            [s('S2'), txt('m_s2_0', 'S2', 'Moore S2 x=0', { width: 'xs' }), txt('m_s2_1', 'S3', 'Moore S2 x=1', { width: 'xs' }), txt('m_s2_o', '0', 'Moore S2 output', { width: 'xs' })],
            [s('S3'), txt('m_s3_0', 'S3', 'Moore S3 x=0', { width: 'xs' }), txt('m_s3_1', 'S0', 'Moore S3 x=1', { width: 'xs' }), txt('m_s3_o', '1', 'Moore S3 output', { width: 'xs' })],
          ],
        },
        {
          type: 'text',
          text: 'State Table tipe Mealy dari State Diagram di atas adalah:',
          variant: 'subheading',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Present State', rowSpan: 2 },
              { label: 'Next State', colSpan: 2 },
              { label: 'Output', colSpan: 2 },
            ],
            [{ label: 'x = 0' }, { label: 'x = 1' }, { label: 'x = 0' }, { label: 'x = 1' }],
          ],
          rows: [
            [
              s('S0'),
              txt('ml_s0_0', 'S0', 'Mealy S0 next x=0', { width: 'xs' }),
              txt('ml_s0_1', 'S1', 'Mealy S0 next x=1', { width: 'xs' }),
              txt('ml_s0_o0', '0', 'Mealy S0 out x=0', { width: 'xs' }),
              txt('ml_s0_o1', '0', 'Mealy S0 out x=1', { width: 'xs' }),
            ],
            [
              s('S1'),
              txt('ml_s1_0', 'S1', 'Mealy S1 next x=0', { width: 'xs' }),
              txt('ml_s1_1', 'S2', 'Mealy S1 next x=1', { width: 'xs' }),
              txt('ml_s1_o0', '0', 'Mealy S1 out x=0', { width: 'xs' }),
              txt('ml_s1_o1', '0', 'Mealy S1 out x=1', { width: 'xs' }),
            ],
            [
              s('S2'),
              txt('ml_s2_0', 'S2', 'Mealy S2 next x=0', { width: 'xs' }),
              txt('ml_s2_1', 'S3', 'Mealy S2 next x=1', { width: 'xs' }),
              txt('ml_s2_o0', '0', 'Mealy S2 out x=0', { width: 'xs' }),
              txt('ml_s2_o1', '1', 'Mealy S2 out x=1', { width: 'xs' }),
            ],
            [
              s('S3'),
              txt('ml_s3_0', 'S3', 'Mealy S3 next x=0', { width: 'xs' }),
              txt('ml_s3_1', 'S0', 'Mealy S3 next x=1', { width: 'xs' }),
              txt('ml_s3_o0', '1', 'Mealy S3 out x=0', { width: 'xs' }),
              txt('ml_s3_o1', '0', 'Mealy S3 out x=1', { width: 'xs' }),
            ],
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Menurut State Table Mealy' },
                {
                  type: 'field',
                  field: {
                    id: 'equiv_state',
                    kind: 'select',
                    options: [
                      'Tidak ada equivalent state',
                      'S0 dan S1 equivalent',
                      'S1 dan S2 equivalent',
                      'S2 dan S3 equivalent',
                      'S0 dan S3 equivalent',
                    ],
                    answer: 'Tidak ada equivalent state',
                    width: 'lg',
                    ariaLabel: 'Equivalent state conclusion from Mealy table',
                  },
                },
              ],
            },
          ],
        },
      ],
      explanation:
        'Converting Moore to Mealy places the destination state output on each transition: S2→S3 (x=1) outputs 1 and S3→S3 (x=0) outputs 1. S0 and S1 share outputs (0,0) but transition to non-equivalent states (S1 vs S2), so no equivalent states exist.',
    },

    // Question 13 (5.00 marks)
    {
      id: '2022-q13',
      number: 13,
      maxMarks: 5,
      topic: '4-Bit Universal Shift Register',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan rangkaian 4-bit register berikut ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p08_obj163_1223x424.png',
              alt: '4-bit register circuit with four 4-to-1 MUXes and four D flip-flops F3..F0',
              maxWidth: '620px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Isilah tabel berikut ini dengan isi register (F3,F2,F1,F0) setelah 5 operasi yang dilakukan secara berurutan.',
        },
        {
          type: 'table',
          compact: true,
          headers: [[{ label: 'Time' }, { label: 'S1S0' }, { label: 'I3 I2 I1 I0' }, { label: 'F3' }, { label: 'F2' }, { label: 'F1' }, { label: 'F0' }]],
          rows: [
            [s('t'), s(''), s('0 1 1 0'), s('1'), s('1'), s('0'), s('0')],
            [s('t+1'), s('01'), s('0 1 1 0'), sel('t1_f3', '0', BIN_OPTS, 'F3 at t+1'), sel('t1_f2', '1', BIN_OPTS, 'F2 at t+1'), sel('t1_f1', '1', BIN_OPTS, 'F1 at t+1'), sel('t1_f0', '0', BIN_OPTS, 'F0 at t+1')],
            [s('t+2'), s('01'), s('0 1 1 0'), sel('t2_f3', '0', BIN_OPTS, 'F3 at t+2'), sel('t2_f2', '0', BIN_OPTS, 'F2 at t+2'), sel('t2_f1', '1', BIN_OPTS, 'F1 at t+2'), sel('t2_f0', '1', BIN_OPTS, 'F0 at t+2')],
            [s('t+3'), s('11'), s('0 1 1 0'), sel('t3_f3', '0', BIN_OPTS, 'F3 at t+3'), sel('t3_f2', '1', BIN_OPTS, 'F2 at t+3'), sel('t3_f1', '1', BIN_OPTS, 'F1 at t+3'), sel('t3_f0', '0', BIN_OPTS, 'F0 at t+3')],
            [s('t+4'), s('10'), s('0 1 1 0'), sel('t4_f3', '1', BIN_OPTS, 'F3 at t+4'), sel('t4_f2', '1', BIN_OPTS, 'F2 at t+4'), sel('t4_f1', '0', BIN_OPTS, 'F1 at t+4'), sel('t4_f0', '0', BIN_OPTS, 'F0 at t+4')],
            [s('t+5'), s('10'), s('0 1 1 0'), sel('t5_f3', '1', BIN_OPTS, 'F3 at t+5'), sel('t5_f2', '0', BIN_OPTS, 'F2 at t+5'), sel('t5_f1', '0', BIN_OPTS, 'F1 at t+5'), sel('t5_f0', '1', BIN_OPTS, 'F0 at t+5')],
          ],
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p08_obj164_956x152.png',
              alt: 'Clock cycle timing reference t, t+1, t+2, t+3, t+4',
              maxWidth: '340px',
            },
          ],
        },
      ],
      explanation:
        'S1S0=01 rotates right (1100 → 0110 → 0011), S1S0=11 parallel-loads I=0110, and S1S0=10 rotates left (0110 → 1100 → 1001).',
    },

    // Question 14 (5.00 marks)
    {
      id: '2022-q14',
      number: 14,
      maxMarks: 5,
      topic: 'JK Flip-Flop Excitation & K-Map Synthesis',
      blocks: [
        {
          type: 'text',
          text: 'Diinginkan sebuah rangkaian sekuensial menggunakan JK Flip-flop dengan perilaku sesuai State Table berikut. Lengkapilah Input J dan K dari JK Flip-flop agar tercapai transisi dalam State Table.',
        },
        {
          type: 'table',
          compact: true,
          headers: [[{ label: 'Q(t)' }, { label: 'Input Y' }, { label: 'Q(t+1)' }, { label: 'J' }, { label: 'K' }]],
          rows: [
            [s('0'), s('1'), s('0'), sel('r0_j', '0', JK_OPTS, 'J row 0'), sel('r0_k', 'X', JK_OPTS, 'K row 0')],
            [s('0'), s('0'), s('1'), sel('r1_j', '1', JK_OPTS, 'J row 1'), sel('r1_k', 'X', JK_OPTS, 'K row 1')],
            [s('1'), s('1'), s('1'), sel('r2_j', 'X', JK_OPTS, 'J row 2'), sel('r2_k', '0', JK_OPTS, 'K row 2')],
            [s('1'), s('0'), s('0'), sel('r3_j', 'X', JK_OPTS, 'J row 3'), sel('r3_k', '1', JK_OPTS, 'K row 3')],
          ],
        },
        {
          type: 'text',
          text: 'Untuk mengimplementasikan ke rangkaian, lengkapilah K-Map untuk input J dan K berikut ini:',
        },
        {
          type: 'kmap_group',
          maps: [
            {
              title: 'K-Map untuk input J',
              cornerLabel: 'Q \\ Y',
              colHeaders: ['Y = 0', 'Y = 1'],
              rowHeaders: ['Q = 0', 'Q = 1'],
              cells: [
                [
                  { id: 'km_j_00', kind: 'select', options: JK_OPTS, answer: '1', width: 'xs', ariaLabel: 'K-Map J (Q=0, Y=0)' },
                  { id: 'km_j_01', kind: 'select', options: JK_OPTS, answer: '0', width: 'xs', ariaLabel: 'K-Map J (Q=0, Y=1)' },
                ],
                [
                  { id: 'km_j_10', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: 'K-Map J (Q=1, Y=0)' },
                  { id: 'km_j_11', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: 'K-Map J (Q=1, Y=1)' },
                ],
              ],
              equationLabel: 'J =',
              equationField: {
                id: 'eq_j',
                kind: 'select',
                options: KMAP_EQ_OPTS_QY,
                answer: "Y'",
                booleanEquiv: { vars: ['Q', 'Y'], dontCares: [2, 3] },
                width: 'sm',
                ariaLabel: 'Equation for J',
              },
            },
            {
              title: 'K-Map untuk input K',
              cornerLabel: 'Q \\ Y',
              colHeaders: ['Y = 0', 'Y = 1'],
              rowHeaders: ['Q = 0', 'Q = 1'],
              cells: [
                [
                  { id: 'km_k_00', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: 'K-Map K (Q=0, Y=0)' },
                  { id: 'km_k_01', kind: 'select', options: JK_OPTS, answer: 'X', width: 'xs', ariaLabel: 'K-Map K (Q=0, Y=1)' },
                ],
                [
                  { id: 'km_k_10', kind: 'select', options: JK_OPTS, answer: '1', width: 'xs', ariaLabel: 'K-Map K (Q=1, Y=0)' },
                  { id: 'km_k_11', kind: 'select', options: JK_OPTS, answer: '0', width: 'xs', ariaLabel: 'K-Map K (Q=1, Y=1)' },
                ],
              ],
              equationLabel: 'K =',
              equationField: {
                id: 'eq_k',
                kind: 'select',
                options: KMAP_EQ_OPTS_QY,
                answer: "Y'",
                booleanEquiv: { vars: ['Q', 'Y'], dontCares: [0, 1] },
                width: 'sm',
                ariaLabel: 'Equation for K',
              },
            },
          ],
        },
      ],
      explanation:
        "The flip-flop toggles whenever Y=0 and holds whenever Y=1, so both K-Maps simplify to J = Y' and K = Y'.",
    },

    // Question 15 (3.00 marks)
    {
      id: '2022-q15',
      number: 15,
      maxMarks: 3,
      topic: 'T & JK Flip-Flop Sequential Trace',
      blocks: [
        {
          type: 'text',
          text: 'Diawali saat t_A State Q_TQ_JK = 11, tentukan state rangkaian saat t_B, t_C dan t_D berdasarkan rangkaian di bawah ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p09_obj205_1150x1535.jpg',
              alt: 'T flip-flop and JK flip-flop connected via XOR gate with clock timing A, B, C, D',
              maxWidth: '400px',
            },
          ],
        },
        {
          type: 'table',
          compact: true,
          headers: [[{ label: '' }, { label: 't_A' }, { label: 't_B' }, { label: 't_C' }, { label: 't_D' }]],
          rows: [
            [
              s('Q_TQ_JK', { bold: true }),
              s('11'),
              sel('st_b', '10', STATE2_OPTS, 'QTQJK at tB'),
              sel('st_c', '01', STATE2_OPTS, 'QTQJK at tC'),
              sel('st_d', '00', STATE2_OPTS, 'QTQJK at tD'),
            ],
          ],
        },
      ],
      explanation:
        "T = Q_JK', J = Q_T ⊕ Q_JK, K = 1. Starting from 11: at edge 1 (T=0, J=0, K=1) → 10; at edge 2 (T=1, J=1, K=1) → 01; at edge 3 (T=0, J=1, K=1) → 00.",
    },

    // Question 16 (3.00 marks)
    {
      id: '2022-q16',
      number: 16,
      maxMarks: 3,
      topic: 'Parallel Load Counter',
      blocks: [
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p09_obj206_623x446.png',
              alt: '3-bit parallel load counter with Load, Count, D0..D2, and Q0..Q2',
              maxWidth: '540px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Pada saat t, register atau parallel load counter di atas (Q_2Q_1Q_0 secara berturut-turut) memiliki nilai 000. Tentukan nilai dari register di atas, jika pada 2 periode clock berikutnya diset input masing-masing sebagai berikut:',
        },
        {
          type: 'table',
          compact: true,
          headers: [[{ label: 'Time' }, { label: 'Count' }, { label: 'Load' }, { label: 'D_2D_1D_0' }, { label: 'Q_2Q_1Q_0' }]],
          rows: [
            [s('t+1'), s('1'), s('1'), s('101'), txt('q_t1', '101', 'Q2Q1Q0 at t+1', { width: 'sm' })],
            [s('t+2'), s('1'), s('0'), s('111'), txt('q_t2', '100', 'Q2Q1Q0 at t+2', { width: 'sm' })],
          ],
        },
      ],
      explanation:
        'Load has priority over Count: at t+1 (Load=1), Q loads D = 101. At t+2 (Load=0, Count=1), the counter decrements (down-counter) from 101 to 100.',
    },

    // Question 17 (5.00 marks)
    {
      id: '2022-q17',
      number: 17,
      maxMarks: 5,
      topic: 'RAM Coincident Selection (16 × 4 RAM)',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan 16 x 4 RAM dengan RAM Cell_0 - RAM Cell_63 tersusun seperti gambar berikut ini. Memory menggunakan Coincident Selection.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p10_obj212_781x612.png',
              alt: '8x8 grid of RAM Cell0 through RAM Cell63',
              maxWidth: '460px',
            },
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Address yang diperlukan berjumlah' },
                { type: 'field', field: { id: 'addr_bits', kind: 'text', answer: '4', width: 'xs', ariaLabel: 'Address bit count' } },
                { type: 'text', text: 'bit' },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Ukuran Column Decoder adalah' },
                { type: 'field', field: { id: 'col_dec', kind: 'select', options: DECODER_OPTS, answer: '1-to-2', width: 'sm', ariaLabel: 'Column decoder size' } },
                { type: 'text', text: 'line decoder' },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Ukuran Row Decoder adalah' },
                { type: 'field', field: { id: 'row_dec', kind: 'select', options: DECODER_OPTS, answer: '3-to-8', width: 'sm', ariaLabel: 'Row decoder size' } },
                { type: 'text', text: 'line decoder' },
              ],
            },
          ],
        },
        {
          type: 'text',
          text: 'Jika ingin menulis "0101" ke Word_9, maka',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Datain_0 berisi' },
                { type: 'field', field: { id: 'din0', kind: 'select', options: BIN_OPTS, answer: '1', width: 'xs', ariaLabel: 'Datain0 value' } },
                { type: 'text', text: 'dan akan menulis ke RAM Cell dengan index =' },
                { type: 'field', field: { id: 'cell0', kind: 'text', answer: '36', width: 'xs', ariaLabel: 'RAM cell index for Datain0' } },
                { type: 'text', text: '(Jawab dalam bilang desimal)' },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Datain_1 berisi' },
                { type: 'field', field: { id: 'din1', kind: 'select', options: BIN_OPTS, answer: '0', width: 'xs', ariaLabel: 'Datain1 value' } },
                { type: 'text', text: 'dan akan menulis ke RAM Cell dengan index =' },
                { type: 'field', field: { id: 'cell1', kind: 'text', answer: '37', width: 'xs', ariaLabel: 'RAM cell index for Datain1' } },
                { type: 'text', text: '(Jawab dalam bilang desimal)' },
              ],
            },
            {
              segments: [
                { type: 'text', text: "Output Column Decoder yang berharga '1' adalah output nomor" },
                { type: 'field', field: { id: 'col_out', kind: 'select', options: ['0', '1', '2', '3', '4', '5', '6', '7'], answer: '1', width: 'xs', ariaLabel: 'Active column decoder output' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: "Output Row Decoder yang berharga '1' adalah output nomor" },
                { type: 'field', field: { id: 'row_out', kind: 'select', options: ['0', '1', '2', '3', '4', '5', '6', '7'], answer: '4', width: 'xs', ariaLabel: 'Active row decoder output' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: "Signal Read/Write' berharga =" },
                { type: 'field', field: { id: 'rw', kind: 'select', options: BIN_OPTS, answer: '0', width: 'xs', ariaLabel: "Read/Write' signal value" } },
              ],
            },
          ],
        },
      ],
      explanation:
        "16 words need 4 address bits split across 8 rows (3-to-8 Row Decoder) and 2 word-columns of 4 cells each (1-to-2 Column Decoder). Word 9 = 1001_2 → row 4 (100_2), column 1 (1_2), occupying cells 36..39. Writing '0101' sets Datain0=1 (Cell 36), Datain1=0 (Cell 37), and Read/Write'=0.",
    },

    // Question 18 (3.00 marks)
    {
      id: '2022-q18',
      number: 18,
      maxMarks: 3,
      topic: 'Sequential Circuit State Table (XOR/XNOR D-FF)',
      blocks: [
        {
          type: 'text',
          text: 'Lakukan analisa terhadap rangkaian sekuensial berikut ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p11_obj222_672x499.jpg',
              alt: 'Sequential circuit with two D flip-flops A and B, XOR gate, XNOR gate, and inverter',
              maxWidth: '460px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Lengkapilah State Table sesuai perilaku rangkaian tersebut.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Input' },
              { label: 'Current', colSpan: 2 },
              { label: 'Next', colSpan: 2 },
            ],
            [{ label: 'X' }, { label: 'A' }, { label: 'B' }, { label: 'A' }, { label: 'B' }],
          ],
          rows: [
            [s('0'), s('0'), s('0'), sel('r0_a', '1', BIN_OPTS, 'Next A for 000'), sel('r0_b', '0', BIN_OPTS, 'Next B for 000')],
            [s('0'), s('0'), s('1'), sel('r1_a', '0', BIN_OPTS, 'Next A for 001'), sel('r1_b', '0', BIN_OPTS, 'Next B for 001')],
            [s('0'), s('1'), s('0'), sel('r2_a', '1', BIN_OPTS, 'Next A for 010'), sel('r2_b', '1', BIN_OPTS, 'Next B for 010')],
            [s('0'), s('1'), s('1'), sel('r3_a', '0', BIN_OPTS, 'Next A for 011'), sel('r3_b', '1', BIN_OPTS, 'Next B for 011')],
            [s('1'), s('0'), s('0'), sel('r4_a', '0', BIN_OPTS, 'Next A for 100'), sel('r4_b', '1', BIN_OPTS, 'Next B for 100')],
            [s('1'), s('0'), s('1'), sel('r5_a', '1', BIN_OPTS, 'Next A for 101'), sel('r5_b', '1', BIN_OPTS, 'Next B for 101')],
            [s('1'), s('1'), s('0'), sel('r6_a', '0', BIN_OPTS, 'Next A for 110'), sel('r6_b', '0', BIN_OPTS, 'Next B for 110')],
            [s('1'), s('1'), s('1'), sel('r7_a', '1', BIN_OPTS, 'Next A for 111'), sel('r7_b', '0', BIN_OPTS, 'Next B for 111')],
          ],
        },
      ],
      explanation:
        "From the schematic: D_A = X ⊕ B' (equivalently X XNOR B) and D_B = X ⊕ A.",
    },

    // Question 19 (3.00 marks)
    {
      id: '2022-q19',
      number: 19,
      maxMarks: 3,
      topic: 'Mealy Sequential Circuit Analysis',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan rangkaian sequential berikut ini:',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2022/p12_obj241_925x325.png',
              alt: 'Mealy sequential circuit with D flip-flops Q1, Q2, input X, and output Z',
              maxWidth: '560px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Lengkapilah sebagian dari state tabel berikut ini dengan harga Q_1(t+1), Q_2(t+1), dan Z.',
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
              { label: 'Q1(t)' },
              { label: 'Q2(t)' },
              { label: 'X' },
              { label: 'Q1(t+1)' },
              { label: 'Q2(t+1)' },
              { label: 'Z' },
            ],
          ],
          rows: [
            [s('0'), s('0'), s('0'), sel('r0_q1', '0', BIN_OPTS, 'Q1(t+1) row 0'), sel('r0_q2', '0', BIN_OPTS, 'Q2(t+1) row 0'), sel('r0_z', '0', BIN_OPTS, 'Z row 0')],
            [s('0'), s('0'), s('1'), sel('r1_q1', '1', BIN_OPTS, 'Q1(t+1) row 1'), sel('r1_q2', '1', BIN_OPTS, 'Q2(t+1) row 1'), sel('r1_z', '0', BIN_OPTS, 'Z row 1')],
            [s('1'), s('0'), s('0'), sel('r2_q1', '0', BIN_OPTS, 'Q1(t+1) row 2'), sel('r2_q2', '0', BIN_OPTS, 'Q2(t+1) row 2'), sel('r2_z', '0', BIN_OPTS, 'Z row 2')],
            [s('1'), s('0'), s('1'), sel('r3_q1', '1', BIN_OPTS, 'Q1(t+1) row 3'), sel('r3_q2', '0', BIN_OPTS, 'Q2(t+1) row 3'), sel('r3_z', '1', BIN_OPTS, 'Z row 3')],
            [s('1'), s('1'), s('0'), sel('r4_q1', '0', BIN_OPTS, 'Q1(t+1) row 4'), sel('r4_q2', '0', BIN_OPTS, 'Q2(t+1) row 4'), sel('r4_z', '0', BIN_OPTS, 'Z row 4')],
            [s('1'), s('1'), s('1'), sel('r5_q1', '1', BIN_OPTS, 'Q1(t+1) row 5'), sel('r5_q2', '0', BIN_OPTS, 'Q2(t+1) row 5'), sel('r5_z', '1', BIN_OPTS, 'Z row 5')],
          ],
        },
      ],
      explanation:
        "From the schematic: D1 = X·Q1 + X·Q1' = X, D2 = X·Q1'·Q2', and Z = X·Q1. Evaluating each row yields 000, 110, 000, 101, 000, 101.",
    },
  ],
};
