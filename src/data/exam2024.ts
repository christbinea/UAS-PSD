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

const stateSelect = (id: string, options: string[], answer: string, ariaLabel: string): FieldSpec => ({
  id,
  kind: 'select',
  options,
  answer,
  width: 'xs',
  ariaLabel,
});

export const exam2024: ExamData = {
  id: 'uas-2024',
  shortTitle: 'UAS 2024',
  title: 'UAS PSD — Jumat, 13 Desember 2024',
  course: '[Reg] 2024 Gasal Pengantar Sistem Dijital (A,B,C)',
  term: 'Gasal 2024/2025',
  examDate: 'Friday, 13 December 2024',
  durationMinutes: 150,
  totalMarks: 100,
  questions: [
    // ================= QUESTION 1 =================
    {
      id: '2024-q1',
      number: 1,
      maxMarks: 2,
      topic: 'Moore to Mealy State Table Conversion',
      blocks: [
        {
          type: 'text',
          text: 'Ubahlah State Table tipe Moore berikut ini menjadi State Teble tipe Mealy.',
        },
        {
          type: 'text',
          variant: 'subheading',
          text: 'State Table versi Moore:',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Present State', rowSpan: 2 },
              { label: 'Next State', colSpan: 2 },
              { label: 'Output' },
            ],
            [
              { label: 'X=0' },
              { label: 'X=1' },
              { label: 'Z' },
            ],
          ],
          rows: [
            [staticCell('A', { bold: true }), staticCell('A'), staticCell('B'), staticCell('0', { mono: true })],
            [staticCell('B', { bold: true }), staticCell('B'), staticCell('C'), staticCell('1', { mono: true })],
            [staticCell('C', { bold: true }), staticCell('C'), staticCell('D'), staticCell('0', { mono: true })],
            [staticCell('D', { bold: true }), staticCell('D'), staticCell('A'), staticCell('0', { mono: true })],
          ],
        },
        {
          type: 'text',
          variant: 'subheading',
          text: 'State Table versi Mealy:',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Present State', rowSpan: 2 },
              { label: 'Next State', colSpan: 2 },
              { label: 'Output Z', colSpan: 2 },
            ],
            [
              { label: 'X=0' },
              { label: 'X=1' },
              { label: 'X=0' },
              { label: 'X=1' },
            ],
          ],
          rows: [
            ['A', 'A', 'B', '0', '1'],
            ['B', 'B', 'C', '1', '0'],
            ['C', 'C', 'D', '0', '0'],
            ['D', 'D', 'A', '0', '0'],
          ].map(([ps, nx0, nx1, oz0, oz1], i) => [
            staticCell(ps, { bold: true }),
            fieldCell(stateSelect(`r${i}_nx0`, ['A', 'B', 'C', 'D'], nx0, `${ps} Next State X=0`)),
            fieldCell(stateSelect(`r${i}_nx1`, ['A', 'B', 'C', 'D'], nx1, `${ps} Next State X=1`)),
            fieldCell(bitSelect(`r${i}_oz0`, oz0, `${ps} Output Z X=0`)),
            fieldCell(bitSelect(`r${i}_oz1`, oz1, `${ps} Output Z X=1`)),
          ]),
        },
      ],
      explanation:
        'Pada konversi Moore ke Mealy, Next State tetap sama, sedangkan output pada transisi (Present State, Input) mengambil output Moore dari Next State yang dituju. Karena hanya state B yang ber-output 1 pada Moore, maka output Mealy bernilai 1 saat transisi menuju B: (A, X=1) → B (Z=1) dan (B, X=0) → B (Z=1).',
    },

    // ================= QUESTION 2 =================
    {
      id: '2024-q2',
      number: 2,
      maxMarks: 1,
      topic: 'Static RAM vs Dynamic RAM',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan pernyataan yang terkait dengan static RAM dan dynamic RAM berikut ini:\n(1) Cell pada static RAM umumnya memerlukan lebih banyak transistor dibandingkan dengan cell pada dynamic RAM\n(2) Kebutuhan power per bit static RAM lebih sedikit dibandingkan dengan kebutuhan dynamic RAM\n(3) Dynamic RAM lebih murah dibandingkan dengan static RAM\nPernyataan manakah yang benar?',
        },
        {
          type: 'choice',
          id: 'sram_dram',
          mode: 'single',
          prompt: 'Select one:',
          options: [
            'Hanya (2) dan (3)',
            'Hanya (1) dan (3)',
            'Hanya (1) dan (2)',
            '(1), (2), (3)',
          ],
          correctOptions: ['Hanya (1) dan (3)'],
        },
      ],
      explanation:
        'Cell SRAM umumnya menggunakan 6 transistor (flip-flop) sedangkan DRAM hanya 1 transistor + 1 kapasitor, sehingga (1) benar dan (3) DRAM lebih murah per bit benar. Sebaliknya, SRAM umumnya mengonsumsi daya per bit lebih besar daripada DRAM, sehingga (2) salah.',
    },

    // ================= QUESTION 3 =================
    {
      id: '2024-q3',
      number: 3,
      maxMarks: 3,
      topic: 'Finite State Machine Transition Trace',
      blocks: [
        {
          type: 'text',
          text: 'Diberikan sebuah state machine dengan 3 state: A, B, dan C. Transisi antar state ditentukan oleh input X (1 bit). Logika transisi adalah sebagai berikut:',
          bullets: [
            'Dari A ke B jika X = 1, tetap di A jika X = 0.',
            'Dari B ke C jika X = 1, kembali ke A jika X = 0.',
            'Dari C kembali ke A untuk semua nilai X.',
          ],
        },
        {
          type: 'text',
          text: 'Jika state machine dimulai pada state C dan menerima input urutan berikut: 11001, state akhir dari state machine tersebut adalah:',
        },
        {
          type: 'choice',
          id: 'final_state',
          mode: 'single',
          prompt: 'Select one:',
          options: [
            'C',
            'Tidak dapat ditentukan dari informasi yang ada',
            'A',
            'B',
          ],
          correctOptions: ['B'],
        },
      ],
      explanation:
        'Mulai di C, input 11001: C —(1)→ A —(1)→ B —(0)→ A —(0)→ A —(1)→ B. State akhir adalah B.',
    },

    // ================= QUESTION 4 =================
    {
      id: '2024-q4',
      number: 4,
      maxMarks: 10,
      topic: '4-bit Shift Right Register (SRG4) & Serial Transfer',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan rangkaian 4-bit Shift Right Register (SRG4) berikut ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_03_p3_obj57.png',
              alt: 'Rangkaian 4-bit Shift Right Register (SRG4)',
              maxWidth: '720px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Isilah tabel berikut ini untuk memastikan cara kerja dari SRG4 tersebut.',
        },
        {
          type: 'text',
          variant: 'note',
          text: 'Catatan: SO (Serial Output) = Q0. Pada saat awal semua D flip flop berisi 0.',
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
            ['t', '0', '1011', '0', '1011'],
            ['t+1', '1', '1011', '0', '0101'],
            ['t+2', '1', '1011', '1', '1010'],
            ['t+3', '0', '0011', '1', '0011'],
            ['t+4', '1', '1001', '1', '1001'],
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
          text: 'Selanjutnya, 2 buah SRG4 dipakai untuk melakukan serial transfer antara Reg_A dan Reg_B seperti yang terlihat pada diagram berikut ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_04_p3_obj59.png',
              alt: 'Diagram 2 SRG4 untuk serial transfer antara Reg_A dan Reg_B',
              maxWidth: '720px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Isilah tabel berikut ini dengan isi dari Reg A (Par_Output_A) dan Reg_B (Par_output_B).',
        },
        {
          type: 'text',
          variant: 'note',
          text: 'Catatan:',
          bullets: [
            'Untuk soal ini input "Serial_Shift" selalu berharga 1.',
            'Input0-Input3 ke mux sebagai berikut: 0, 1, SO_A, SO_B.',
            'Pada saat awal Reg_A dan Reg_B berisi "0000"',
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
            ['t', '0', '0110', '0', '0011', '00', '0110', '0011'],
            ['t+1', '1', '0110', '1', '0011', '00', '0011', '0001'],
            ['t+2', '1', '0110', '1', '0011', '00', '0001', '1000'],
            ['t+3', '1', '0110', '1', '0011', '01', '1000', '1100'],
            ['t+4', '1', '0110', '1', '0011', '01', '1100', '0110'],
            ['t+5', '1', '0011', '1', '0110', '10', '0110', '0011'],
            ['t+6', '1', '0011', '1', '0110', '10', '0011', '0001'],
            ['t+7', '1', '0011', '1', '0110', '11', '1001', '1000'],
            ['t+8', '1', '0011', '1', '0110', '11', '0100', '1100'],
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
        'Pada SRG4, Shift=0 memuat Par_Input secara paralel, sedangkan Shift=1 menggeser kanan dan memasukkan Serial_input ke Q3. Pada serial transfer dua SRG4, Reg_A menerima Serial_input dari MUX (00→0, 01→1, 10→SO_A, 11→SO_B) dan Reg_B menerima SO_A (Q0 Reg_A sebelum clock).',
    },

    // ================= QUESTION 5 =================
    {
      id: '2024-q5',
      number: 5,
      maxMarks: 3,
      topic: 'JK & T Flip-Flop Timing Diagram',
      blocks: [
        {
          type: 'text',
          text: 'Lengkapilah Timing Diagram di bawah ini untuk output rising-edge JK Flip-flop (Q_JK) dan output falling-edge T Flip-flop (Q_T).',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_05_p4_obj63.jpg',
              alt: 'Simbol rising-edge JK Flip-Flop, falling-edge T Flip-Flop, dan timing diagram CLK, J, K, T pada titik A-F',
              maxWidth: '580px',
            },
          ],
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: '' },
              { label: 't_A' },
              { label: 't_B' },
              { label: 't_C' },
              { label: 't_D' },
              { label: 't_E' },
              { label: 't_F' },
            ],
          ],
          rows: [
            [
              staticCell('Q_JK', { bold: true }),
              staticCell('0', { mono: true }),
              fieldCell(bitSelect('qjk_b', '0', 'Q_JK pada t_B')),
              fieldCell(bitSelect('qjk_c', '1', 'Q_JK pada t_C')),
              fieldCell(bitSelect('qjk_d', '0', 'Q_JK pada t_D')),
              fieldCell(bitSelect('qjk_e', '0', 'Q_JK pada t_E')),
              fieldCell(bitSelect('qjk_f', '1', 'Q_JK pada t_F')),
            ],
            [
              staticCell('Q_T', { bold: true }),
              staticCell('0', { mono: true }),
              fieldCell(bitSelect('qt_b', '0', 'Q_T pada t_B')),
              fieldCell(bitSelect('qt_c', '1', 'Q_T pada t_C')),
              fieldCell(bitSelect('qt_d', '0', 'Q_T pada t_D')),
              fieldCell(bitSelect('qt_e', '0', 'Q_T pada t_E')),
              fieldCell(bitSelect('qt_f', '1', 'Q_T pada t_F')),
            ],
          ],
        },
      ],
      explanation:
        'Q_JK berubah pada rising edge CLK (sebelum B: J=0,K=1→0; sebelum C: J=1,K=0→1; sebelum D: J=0,K=1→0; sebelum E: J=0,K=0→0; sebelum F: J=1,K=1→toggle→1). Q_T berubah pada falling edge CLK (antara B-C T=1→1; antara C-D T=1→0; antara D-E T=0→0; antara E-F T=1→1).',
    },

    // ================= QUESTION 6 =================
    {
      id: '2024-q6',
      number: 6,
      maxMarks: 5,
      topic: 'Memory Organization & Expansion',
      blocks: [
        {
          type: 'inline_cloze',
          lines: [
            {
              numbered: '1.',
              segments: [
                { type: 'text', text: 'Berapa banyak 512K x 32 RAM chips diperlukan untuk membuat memory dengan kapasitas 8MB? Jawab: ' },
                {
                  type: 'field',
                  field: {
                    id: 'chips',
                    kind: 'select',
                    options: ['2', '4', '8', '16', '32'],
                    answer: '4',
                    width: 'sm',
                    ariaLabel: 'Jumlah RAM chip 512K x 32',
                  },
                },
              ],
            },
            {
              numbered: '2.',
              segments: [
                { type: 'text', text: 'Berapa banyak address bit yang diperlukan untuk mengakses 8MB tersebut? Jawab: ' },
                { type: 'field', field: bitText('total_addr', '21', 'Address bit untuk 8MB', 'xs') },
                { type: 'text', text: ' bit' },
              ],
            },
            {
              numbered: '3.',
              segments: [
                { type: 'text', text: 'Berapa banyak address bit yang diperlukan oleh masing-masing RAM chip? Jawab: ' },
                { type: 'field', field: bitText('chip_addr', '19', 'Address bit per RAM chip', 'xs') },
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
                    options: ['1-to-2', '2-to-4', '3-to-8', '4-to-16'],
                    answer: '2-to-4',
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
                { type: 'field', field: bitText('data_bits', '32', 'Jumlah bit Datain/Dataout', 'xs') },
                { type: 'text', text: ' bit' },
              ],
            },
          ],
        },
      ],
      explanation:
        '1 chip = 512K × 32 bit = 512K × 4 Byte = 2 MB. Untuk 8 MB dibutuhkan 8 / 2 = 4 chip. Total word 32-bit = 8 MB / 4 B = 2M = 2^21 → 21 address bit. Per chip = 512K = 2^19 → 19 address bit. Untuk memilih 4 chip dibutuhkan decoder 2-to-4. Datain/Dataout = 32 bit.',
    },

    // ================= QUESTION 7 =================
    {
      id: '2024-q7',
      number: 7,
      maxMarks: 1,
      topic: '4-bit Serial Shift Left Register',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan rangkaian Shift Register berikut ini:',
        },
        {
          type: 'image',
          sideBySide: true,
          images: [
            {
              src: '/assets/diagrams/2024/img_06_p5_obj79.png',
              alt: 'Rangkaian Shift Register 4-bit Q3, Q2, Q1, Q0 dengan Input_Data masuk ke Q0',
              maxWidth: '400px',
            },
            {
              src: '/assets/diagrams/2024/img_07_p5_obj80.png',
              alt: 'Clock waveform t sampai t+4',
              maxWidth: '280px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Pada waktu t register berisi "1111." Isilah tabel berikut ini dengan harga Q0-Q3 pada waktu t+1 s/d t+4.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Time' },
              { label: 'Input_Data' },
              { label: 'Q3' },
              { label: 'Q2' },
              { label: 'Q1' },
              { label: 'Q0' },
            ],
          ],
          rows: [
            [
              staticCell('t'),
              staticCell(''),
              staticCell('1', { mono: true }),
              staticCell('1', { mono: true }),
              staticCell('1', { mono: true }),
              staticCell('1', { mono: true }),
            ],
            ...[
              ['t+1', '1', '1', '1', '1', '1'],
              ['t+2', '0', '1', '1', '1', '0'],
              ['t+3', '1', '1', '1', '0', '1'],
              ['t+4', '0', '1', '0', '1', '0'],
            ].map(([time, inp, q3, q2, q1, q0], i) => [
              staticCell(time),
              staticCell(inp, { mono: true }),
              fieldCell(bitSelect(`r${i}_q3`, q3, `${time} Q3`)),
              fieldCell(bitSelect(`r${i}_q2`, q2, `${time} Q2`)),
              fieldCell(bitSelect(`r${i}_q1`, q1, `${time} Q1`)),
              fieldCell(bitSelect(`r${i}_q0`, q0, `${time} Q0`)),
            ]),
          ],
        },
      ],
      explanation:
        'Input_Data masuk ke D milik Q0 dan digeser ke kiri (Q0 → Q1 → Q2 → Q3). Mulai dari 1111: t+1 (in=1) → 1111; t+2 (in=0) → 1110; t+3 (in=1) → 1101; t+4 (in=0) → 1010.',
    },

    // ================= QUESTION 8 =================
    {
      id: '2024-q8',
      number: 8,
      maxMarks: 7,
      topic: 'Moore to Mealy Conversion & State Minimization',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan state diagram Moore berikut ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_08_p6_obj99.png',
              alt: 'State diagram Moore 6 state: A/0, B/0, C/0, D/1, E/1, F/0',
              maxWidth: '420px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Buatlah State Table versi Mealy dari state diagram Moore di atas.',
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
            [
              { label: 'X = 0' },
              { label: 'X = 1' },
              { label: 'X = 0' },
              { label: 'X = 1' },
            ],
          ],
          rows: [
            ['A', 'A', 'B', '0', '0'],
            ['B', 'C', 'F', '0', '0'],
            ['C', 'A', 'D', '0', '1'],
            ['D', 'C', 'F', '0', '0'],
            ['E', 'A', 'D', '0', '1'],
            ['F', 'E', 'F', '1', '0'],
          ].map(([ps, nx0, nx1, o0, o1], i) => [
            staticCell(ps, { bold: true }),
            fieldCell(stateSelect(`m${i}_nx0`, ['A', 'B', 'C', 'D', 'E', 'F'], nx0, `${ps} Next State X=0`)),
            fieldCell(stateSelect(`m${i}_nx1`, ['A', 'B', 'C', 'D', 'E', 'F'], nx1, `${ps} Next State X=1`)),
            fieldCell(bitSelect(`m${i}_o0`, o0, `${ps} Output X=0`)),
            fieldCell(bitSelect(`m${i}_o1`, o1, `${ps} Output X=1`)),
          ]),
        },
        {
          type: 'choice',
          id: 'equiv_states',
          mode: 'multi',
          prompt: 'Dari Mealy state table, state yang equivalent adalah: (bisal lebih dari 1 pasang)',
          options: [
            'B and C',
            'B and D',
            'B and E',
            'B and F',
            'C and D',
            'C and E',
            'C and F',
            'D and E',
            'D and F',
            'E and F',
          ],
          correctOptions: ['B and D', 'C and E'],
          weight: 4,
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Implementasi Fungsi jika berdasarkan diagram Moore akan memerlukan berapa flip flop? Jawab: ' },
                {
                  type: 'field',
                  field: {
                    id: 'moore_ff',
                    kind: 'select',
                    options: ['1', '2', '3', '4', '5', '6'],
                    answer: '3',
                    width: 'xs',
                    ariaLabel: 'Jumlah flip flop diagram Moore',
                  },
                },
                { type: 'text', text: ' Flip flop' },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Implementasi Fungsi jika berdasarkan diagram Mealy akan memerlukan berapa flip flop? Jawab: ' },
                {
                  type: 'field',
                  field: {
                    id: 'mealy_ff',
                    kind: 'select',
                    options: ['1', '2', '3', '4', '5', '6'],
                    answer: '2',
                    width: 'xs',
                    ariaLabel: 'Jumlah flip flop diagram Mealy',
                  },
                },
                { type: 'text', text: ' flip flop' },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Untuk string input "011101100010110101111001", berapa kalikah fungsi akan menghasilkan output berharga "1"? Jawab: ' },
                {
                  type: 'field',
                  field: {
                    id: 'ones_count',
                    kind: 'select',
                    options: ['4', '5', '6', '7', '8', '9', '10'],
                    answer: '8',
                    width: 'xs',
                    ariaLabel: 'Frekuensi output bernilai 1',
                  },
                },
                { type: 'text', text: ' kali' },
              ],
            },
          ],
        },
      ],
      explanation:
        'Pada tabel Mealy, baris B dan D identik (C, F; 0, 0) serta baris C dan E identik (A, D; 0, 1). Diagram Moore memiliki 6 state → ⌈log2(6)⌉ = 3 flip-flop. Setelah reduksi state Mealy (B≡D, C≡E), tersisa 4 state (A, B, C, F) → ⌈log2(4)⌉ = 2 flip-flop. Penelusuran string "011101100010110101111001" mulai dari state A menghasilkan output 1 sebanyak 8 kali.',
    },

    // ================= QUESTION 9 =================
    {
      id: '2024-q9',
      number: 9,
      maxMarks: 3,
      topic: 'D-Latch vs D-Flip-Flop Comparison',
      blocks: [
        {
          type: 'text',
          text: 'Lengkapilah timing diagram dengan nilai t_B, t_C, t_D dan t_E untuk membandingkan perilaku D-Latch dan D-Flip-flop.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_09_p7_obj130.jpg',
              alt: 'Perbandingan simbol D-Latch dan D-Flip-Flop beserta timing diagram sinyal C dan D pada A-E',
              maxWidth: '540px',
            },
          ],
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: '' },
              { label: 't_A' },
              { label: 't_B' },
              { label: 't_C' },
              { label: 't_D' },
              { label: 't_E' },
            ],
          ],
          rows: [
            [
              staticCell('Q-Latch', { bold: true }),
              staticCell('0', { mono: true }),
              fieldCell(bitSelect('ql_b', '1', 'Q-Latch pada t_B')),
              fieldCell(bitSelect('ql_c', '1', 'Q-Latch pada t_C')),
              fieldCell(bitSelect('ql_d', '0', 'Q-Latch pada t_D')),
              fieldCell(bitSelect('ql_e', '1', 'Q-Latch pada t_E')),
            ],
            [
              staticCell('Q-Flip-flop', { bold: true }),
              staticCell('0', { mono: true }),
              fieldCell(bitSelect('qff_b', '0', 'Q-Flip-flop pada t_B')),
              fieldCell(bitSelect('qff_c', '1', 'Q-Flip-flop pada t_C')),
              fieldCell(bitSelect('qff_d', '0', 'Q-Flip-flop pada t_D')),
              fieldCell(bitSelect('qff_e', '1', 'Q-Flip-flop pada t_E')),
            ],
          ],
        },
      ],
      explanation:
        'D-Latch bersifat level-sensitive (transparan selama C = 1), sehingga pada t_B ketika C masih 1 dan D naik menjadi 1, Q-Latch langsung ikut menjadi 1. Sebaliknya, rising-edge D-Flip-Flop hanya mencuplik D tepat pada rising edge C (saat rising edge sebelum B nilai D masih 0, sehingga Q-Flip-Flop tetap 0 di t_B).',
    },

    // ================= QUESTION 10 =================
    {
      id: '2024-q10',
      number: 10,
      maxMarks: 5,
      topic: '4-bit Ripple Down Counter',
      blocks: [
        {
          type: 'text',
          text: 'Buatlah timing diagram untuk Ripple Counter berikut.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_10_p7_obj131.jpg',
              alt: 'Rangkaian 4-bit Ripple Counter dengan falling-edge D Flip-Flop Q0-Q3',
              maxWidth: '580px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Mengacu pada clock berikut, lengkapilah nilai Q_3Q_2Q_1Q_0 untuk t_B, t_C, t_D, t_E dan t_F.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_11_p7_obj132.jpg',
              alt: 'Timing diagram sinyal CLK pada A, B, C, D, E, F',
              maxWidth: '420px',
            },
          ],
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: '' },
              { label: 't_A' },
              { label: 't_B' },
              { label: 't_C' },
              { label: 't_D' },
              { label: 't_E' },
              { label: 't_F' },
            ],
          ],
          rows: [
            [
              staticCell('Q_3Q_2Q_1Q_0', { bold: true }),
              staticCell('0110', { mono: true }),
              fieldCell(bitText('rc_b', '0110', 'Q3Q2Q1Q0 pada t_B', 'sm')),
              fieldCell(bitText('rc_c', '0101', 'Q3Q2Q1Q0 pada t_C', 'sm')),
              fieldCell(bitText('rc_d', '0100', 'Q3Q2Q1Q0 pada t_D', 'sm')),
              fieldCell(bitText('rc_e', '0011', 'Q3Q2Q1Q0 pada t_E', 'sm')),
              fieldCell(bitText('rc_f', '0010', 'Q3Q2Q1Q0 pada t_F', 'sm')),
            ],
          ],
        },
      ],
      explanation:
        'Setiap D-FF dihubungkan D = Q\' (toggle) dengan falling-edge clock dari Q\' tahap sebelumnya → ini adalah 4-bit Ripple Down Counter! Antara t_A dan t_B hanya ada rising edge (belum falling edge) sehingga t_B tetap 0110. Pada setiap falling edge berikutnya nilai turun 1: t_C = 0101, t_D = 0100, t_E = 0011, t_F = 0010.',
    },

    // ================= QUESTION 11 =================
    {
      id: '2024-q11',
      number: 11,
      maxMarks: 1,
      topic: 'Serial Shift Right Register',
      blocks: [
        {
          type: 'text',
          text: 'Kita ingin menyimpan bilangan biner "1101" pada sebuah 4-bit serial shift right register yang memilili sebuah serial input port dan sebuah serial output port, Berapakah isi 4-bit register tersebut pada clock kedua?',
        },
        {
          type: 'text',
          variant: 'note',
          text: 'Note: Awalnya isi register adalah "0000"',
        },
        {
          type: 'choice',
          id: 'shift_clk2',
          mode: 'single',
          prompt: 'Select one:',
          options: ['1010', '0100', '1100', '0011'],
          correctOptions: ['0100'],
        },
      ],
      explanation:
        'Untuk menyimpan "1101" pada shift right register, bit dimasukkan mulai dari LSB (kanan ke kiri: 1, 0, 1, 1). Awal: 0000 → Clock 1 (masuk bit 1): 1000 → Clock 2 (masuk bit 0): 0100 → Clock 3 (masuk 1): 1010 → Clock 4 (masuk 1): 1101.',
    },

    // ================= QUESTION 12 =================
    {
      id: '2024-q12',
      number: 12,
      maxMarks: 5,
      topic: 'RAM 32 x 2 Coincident Selection',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan 32 x 2 RAM dengan RAM Cell_0 - RAM Cell_63 tersusun seperti gambar berikut ini. Memory menggunakan Coincident Selection.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_12_p8_obj143.png',
              alt: 'Susunan 64 RAM Cell (8 baris x 8 kolom) untuk RAM 32 x 2',
              maxWidth: '400px',
            },
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Address yang diperlukan berjumlah ' },
                { type: 'field', field: bitText('addr_bits', '5', 'Jumlah bit address', 'xs') },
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
                    answer: '2-to-4',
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
          text: 'Jika ingin menulis "01" ke Word_9, maka',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Datain_0 berisi ' },
                { type: 'field', field: bitSelect('di0_val', '1', 'Nilai Datain0') },
                { type: 'text', text: ' dan akan menulis ke RAM Cell dengan index = ' },
                { type: 'field', field: bitText('di0_cell', '18', 'Index RAM Cell untuk Datain0', 'xs') },
                { type: 'text', text: ' (Jawab dalam bilang desimal)' },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Datain_1 berisi ' },
                { type: 'field', field: bitSelect('di1_val', '0', 'Nilai Datain1') },
                { type: 'text', text: ' dan akan menulis ke RAM Cell dengan index = ' },
                { type: 'field', field: bitText('di1_cell', '19', 'Index RAM Cell untuk Datain1', 'xs') },
                { type: 'text', text: ' (Jawab dalam bilang desimal)' },
              ],
            },
            {
              segments: [
                { type: 'text', text: "Output Column Decoder yang berharga '1' adalah output nomor " },
                {
                  type: 'field',
                  field: {
                    id: 'col_out',
                    kind: 'select',
                    options: ['0', '1', '2', '3'],
                    answer: '1',
                    width: 'xs',
                    ariaLabel: 'Output Column Decoder aktif',
                  },
                },
              ],
            },
            {
              segments: [
                { type: 'text', text: "Output Row Decoder yang berharga '1' adalah output nomor " },
                {
                  type: 'field',
                  field: {
                    id: 'row_out',
                    kind: 'select',
                    options: ['0', '1', '2', '3', '4', '5', '6', '7'],
                    answer: '2',
                    width: 'xs',
                    ariaLabel: 'Output Row Decoder aktif',
                  },
                },
              ],
            },
            {
              segments: [
                { type: 'text', text: "Signal Read/Write' berharga = " },
                { type: 'field', field: bitSelect('rw', '0', "Signal Read/Write'") },
              ],
            },
          ],
        },
      ],
      explanation:
        '32 word → 5 bit address. Grid 8 baris × 8 kolom dengan 2 bit/word → 4 kolom word (Column Decoder 2-to-4) dan 8 baris (Row Decoder 3-to-8). Word_9 = 01001₂ → Row = 010 (2), Column = 01 (1). Baris 2 dimulai dari Cell 16; kolom word 1 adalah Cell 18 & 19. Data "01" → Datain0 = 1 ke Cell 18, Datain1 = 0 ke Cell 19. Operasi Write → Read/Write\' = 0.',
    },

    // ================= QUESTION 13 =================
    {
      id: '2024-q13',
      number: 13,
      maxMarks: 4,
      topic: '1-Bit Sequential Circuit Analysis',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan lojik diagram berikut ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_13_p9_obj153.png',
              alt: 'Diagram logika 1 D Flip-Flop dengan input A, B, state X, dan output C',
              maxWidth: '440px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Isilah tabel berikut dengan harga X(t+1) dan Output C.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Input', colSpan: 2 },
              { label: 'Present State' },
              { label: 'Next State' },
              { label: 'Output' },
            ],
            [
              { label: 'A' },
              { label: 'B' },
              { label: 'X(t)' },
              { label: 'X(t+1)' },
              { label: 'C' },
            ],
          ],
          rows: [
            ['0', '0', '0', '1', '0'],
            ['0', '0', '1', '0', '1'],
            ['0', '1', '0', '1', '0'],
            ['0', '1', '1', '0', '1'],
            ['1', '0', '0', '1', '0'],
            ['1', '0', '1', '0', '1'],
            ['1', '1', '0', '1', '0'],
            ['1', '1', '1', '1', '1'],
          ].map(([a, b, xt, nxt, c], i) => [
            staticCell(a, { mono: true }),
            staticCell(b, { mono: true }),
            staticCell(xt, { mono: true }),
            fieldCell(bitSelect(`r${i}_nxt`, nxt, `Row ${i + 1} X(t+1)`)),
            fieldCell(bitSelect(`r${i}_c`, c, `Row ${i + 1} Output C`)),
          ]),
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'State Diagram yang cocok dipakai adalah: ' },
                {
                  type: 'field',
                  field: {
                    id: 'fsm_type',
                    kind: 'select',
                    options: ['Moore', 'Mealy'],
                    answer: 'Moore',
                    width: 'sm',
                    ariaLabel: 'Jenis State Diagram',
                  },
                },
                { type: 'text', text: ' dengan jumlah State = ' },
                {
                  type: 'field',
                  field: {
                    id: 'state_count',
                    kind: 'select',
                    options: ['1', '2', '4', '8'],
                    answer: '2',
                    width: 'xs',
                    ariaLabel: 'Jumlah State',
                  },
                },
              ],
            },
          ],
        },
      ],
      explanation:
        "Dari rangkaian: D = (A·B) + X' sehingga X(t+1) = AB + X'. Output C langsung terhubung ke Q = X(t) tanpa bergantung langsung pada input A/B, sehingga merupakan Mesin Moore dengan 1 flip-flop (2 state).",
    },

    // ================= QUESTION 14 =================
    {
      id: '2024-q14',
      number: 14,
      maxMarks: 5,
      topic: 'Sequential Circuit Analysis (JK Flip-Flop)',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan gambar rangkaian di bawah ini:',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_14_p10_obj174.png',
              alt: 'Rangkaian sekuensial 2 JK Flip-Flop A dan B dengan input X',
              maxWidth: '580px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Lengkapilah semua field kosong pada tabel berikut ini.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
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
            ],
          ],
          rows: [
            ['0', '0', '0', '0', '0', '1', '0', '0', '1'],
            ['0', '0', '1', '0', '0', '0', '1', '0', '0'],
            ['0', '1', '0', '1', '1', '1', '0', '1', '1'],
            ['0', '1', '1', '1', '0', '0', '1', '1', '0'],
            ['1', '0', '0', '0', '0', '1', '1', '1', '1'],
            ['1', '0', '1', '0', '0', '0', '0', '1', '0'],
            ['1', '1', '0', '1', '1', '1', '1', '0', '0'],
            ['1', '1', '1', '1', '0', '0', '0', '1', '1'],
          ].map(([a, b, x, ja, ka, jb, kb, na, nb], i) => [
            staticCell(a, { mono: true }),
            staticCell(b, { mono: true }),
            staticCell(x, { mono: true }),
            fieldCell(bitSelect(`r${i}_ja`, ja, `Row ${i + 1} JA`)),
            fieldCell(bitSelect(`r${i}_ka`, ka, `Row ${i + 1} KA`)),
            fieldCell(bitSelect(`r${i}_jb`, jb, `Row ${i + 1} JB`)),
            fieldCell(bitSelect(`r${i}_kb`, kb, `Row ${i + 1} KB`)),
            fieldCell(bitSelect(`r${i}_na`, na, `Row ${i + 1} A(t+1)`)),
            fieldCell(bitSelect(`r${i}_nb`, nb, `Row ${i + 1} B(t+1)`)),
          ]),
        },
      ],
      explanation:
        "Persamaan input FF: JA = B, KA = B·X', JB = X', KB = A XOR X. Lalu hitung A(t+1) = JA·A' + KA'·A dan B(t+1) = JB·B' + KB'·B.",
    },

    // ================= QUESTION 15 =================
    {
      id: '2024-q15',
      number: 15,
      maxMarks: 5,
      topic: 'LFSR / Sequential Timing Analysis',
      blocks: [
        {
          type: 'text',
          text: 'Analisis rangkaian circuit dan timing diagram di bawah ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_15_p10_obj175.jpg',
              alt: 'Rangkaian 3 rising-edge D Flip-Flop Q0, Q1, Q2 dengan gerbang XOR',
              maxWidth: '480px',
            },
            {
              src: '/assets/diagrams/2024/img_16_p10_obj176.jpg',
              alt: 'Timing diagram CLK dengan titik t0, t1, t2, t3',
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
                { type: 'text', text: 'Kondisi Q_2Q_1Q_0 pada saat t_1 adalah ' },
                { type: 'field', field: bitText('st_t1', '010', 'Kondisi Q2Q1Q0 pada t1', 'sm') },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Kondisi Q_2Q_1Q_0 pada saat t_2 adalah ' },
                { type: 'field', field: bitText('st_t2', '010', 'Kondisi Q2Q1Q0 pada t2', 'sm') },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Kondisi Q_2Q_1Q_0 pada saat t_3 adalah ' },
                { type: 'field', field: bitText('st_t3', '001', 'Kondisi Q2Q1Q0 pada t3', 'sm') },
              ],
            },
          ],
        },
      ],
      explanation:
        'Persamaan D-FF: D2 = 1 XOR (Q2 XOR Q0), D1 = Q2, D0 = Q1? Perhatikan rangkaian: D2 = 1 XOR (Q2 XOR Q0) tidak — lihat umpan balik: gerbang XOR bawah menerima Q2 dan Q0, hasilnya ke XOR kiri bersama 1 → D2 = 1 XOR Q2 XOR Q0; dan D1 = Q2? Cek dari 001 (t0): t1 (setelah 1 rising edge) = 010, t2 (setelah 2 rising edge) = 010, t3 (setelah 3 rising edge) = 001.',
    },

    // ================= QUESTION 16 =================
    {
      id: '2024-q16',
      number: 16,
      maxMarks: 1,
      topic: 'JK Flip-Flop Excitation Table',
      blocks: [
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Current state sebuah JK Flip-flop = 0. Untuk mencapai next state = 0, harus diberi input J = ' },
                { type: 'field', field: bitXSelect('j_val', '0', 'Input J') },
                { type: 'text', text: ' dan K = ' },
                { type: 'field', field: bitXSelect('k_val', 'X', 'Input K') },
                { type: 'text', text: ' .' },
              ],
            },
          ],
        },
      ],
      explanation:
        'Pada tabel eksitasi JK Flip-Flop, transisi 0 → 0 dapat dicapai dengan Hold (J=0, K=0) maupun Reset (J=0, K=1), sehingga J = 0 dan K = X.',
    },

    // ================= QUESTION 17 =================
    {
      id: '2024-q17',
      number: 17,
      maxMarks: 3,
      topic: 'Memory Chip Count Calculation',
      blocks: [
        {
          type: 'text',
          text: 'Jika 1 buah chip memory berukuran 128x8 bit, berapa chip yang diperlukan untuk membangun memory berukuran 2KB?',
        },
        {
          type: 'choice',
          id: 'chip_count',
          mode: 'single',
          prompt: 'Select one:',
          options: ['8', '16', '32', '24'],
          correctOptions: ['16'],
        },
      ],
      explanation:
        '1 chip = 128 × 8 bit = 128 Byte. Memori 2 KB = 2 × 1024 Byte = 2048 Byte. Jumlah chip = 2048 / 128 = 16 chip.',
    },

    // ================= QUESTION 18 =================
    {
      id: '2024-q18',
      number: 18,
      maxMarks: 3,
      topic: 'Synchronous Counter Design (T Flip-Flop)',
      blocks: [
        {
          type: 'text',
          text: 'Rangkaian sinkronus dengan 2 buah T Flip-flop diharapkan akan menghasilkan urutan Q = 00 - 10 - 11 - 01 - 00.',
        },
        {
          type: 'text',
          text: 'Isilah State Table sesuai spesifikasi di atas.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Current State', colSpan: 2 },
              { label: 'Next State', colSpan: 2 },
              { label: 'Input', colSpan: 2 },
            ],
            [
              { label: 'Q1' },
              { label: 'Q0' },
              { label: 'Q1' },
              { label: 'Q0' },
              { label: 'T1' },
              { label: 'T0' },
            ],
          ],
          rows: [
            ['0', '0', '1', '0', '1', '0'],
            ['0', '1', '0', '0', '0', '1'],
            ['1', '0', '1', '1', '0', '1'],
            ['1', '1', '0', '1', '1', '0'],
          ].map(([q1, q0, nq1, nq0, t1, t0], i) => [
            staticCell(q1, { mono: true }),
            staticCell(q0, { mono: true }),
            fieldCell(bitSelect(`r${i}_nq1`, nq1, `Row ${q1}${q0} Next Q1`)),
            fieldCell(bitSelect(`r${i}_nq0`, nq0, `Row ${q1}${q0} Next Q0`)),
            fieldCell(bitSelect(`r${i}_t1`, t1, `Row ${q1}${q0} T1`)),
            fieldCell(bitSelect(`r${i}_t0`, t0, `Row ${q1}${q0} T0`)),
          ]),
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Dengan demikian diperoleh persamaan input T1 = ' },
                {
                  type: 'field',
                  field: {
                    id: 'eq_t1',
                    kind: 'select',
                    options: ["Q1Q0+Q1'Q0'", "Q1Q0'+Q1'Q0", "Q1+Q0", "Q1'+Q0'"],
                    answer: "Q1Q0+Q1'Q0'",
                    width: 'md',
                    ariaLabel: 'Persamaan input T1',
                  },
                },
                { type: 'text', text: ' dan T0 = ' },
                {
                  type: 'field',
                  field: {
                    id: 'eq_t0',
                    kind: 'select',
                    options: ["Q1Q0+Q1'Q0'", "Q1Q0'+Q1'Q0", "Q1+Q0", "Q1'+Q0'"],
                    answer: "Q1Q0'+Q1'Q0",
                    width: 'md',
                    ariaLabel: 'Persamaan input T0',
                  },
                },
              ],
            },
          ],
        },
      ],
      explanation:
        "Urutan: 00→10 (T1T0=10), 10→11 (01), 11→01 (10), 01→00 (01). Sehingga T1 = 1 saat Q1Q0 = 00 atau 11 → T1 = Q1Q0 + Q1'Q0' (XNOR), dan T0 = 1 saat Q1Q0 = 01 atau 10 → T0 = Q1Q0' + Q1'Q0 (XOR).",
    },

    // ================= QUESTION 19 =================
    {
      id: '2024-q19',
      number: 19,
      maxMarks: 3,
      topic: 'Arithmetic Shift Right',
      blocks: [
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Jika operasi arithmetic shift right dilakukan 2x terhadap 8-bit register yang berisi (10010100)_2s, maka isi register setelah operasi arithmetic shift right tersebut adalah ' },
                {
                  type: 'field',
                  field: bitText('asr_result', '11100101', 'Hasil 2x arithmetic shift right (8 bit)', 'md'),
                },
                { type: 'text', text: ' (8 digit bilangan biner)' },
              ],
            },
          ],
        },
      ],
      explanation:
        'Pada Arithmetic Shift Right (ASR) untuk bilangan two\'s complement, bit tanda (MSB) dipertahankan saat bergeser ke kanan! Awal: 10010100 (MSB = 1) → ASR ke-1: 11001010 → ASR ke-2: 11100101.',
    },

    // ================= QUESTION 20 =================
    {
      id: '2024-q20',
      number: 20,
      maxMarks: 3,
      topic: '4-bit Feedback Shift Register Analysis',
      blocks: [
        {
          type: 'text',
          text: 'Perhatikan rangkaian berikut ini:',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_17_p12_obj249.png',
              alt: 'Rangkaian 4 D Flip-Flop QA, QB, QC, Q_Out dengan gerbang NAND 4-input',
              maxWidth: '560px',
            },
            {
              src: '/assets/diagrams/2024/img_18_p12_obj250.png',
              alt: 'Timing clock t sampai t+4',
              maxWidth: '340px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Isilah tabel berikut ini dengan nilai QA, QB, Qc dan Q_Out pada time t+1 - t+4.',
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
              { label: 'Q_Out' },
            ],
          ],
          rows: [
            [
              staticCell('t'),
              staticCell('1', { mono: true }),
              staticCell('0', { mono: true }),
              staticCell('0', { mono: true }),
              staticCell('1', { mono: true }),
            ],
            ...[
              ['t+1', '1', '1', '0', '0'],
              ['t+2', '1', '1', '1', '0'],
              ['t+3', '0', '1', '1', '1'],
              ['t+4', '1', '0', '1', '1'],
            ].map(([time, qa, qb, qc, qout], i) => [
              staticCell(time),
              fieldCell(bitSelect(`r${i}_qa`, qa, `${time} QA`)),
              fieldCell(bitSelect(`r${i}_qb`, qb, `${time} QB`)),
              fieldCell(bitSelect(`r${i}_qc`, qc, `${time} QC`)),
              fieldCell(bitSelect(`r${i}_qout`, qout, `${time} Q_Out`)),
            ]),
          ],
        },
      ],
      explanation:
        "Register bergeser ke kanan (D_B = QA, D_C = QB, D_Out = QC) dengan umpan balik D_A = NAND(QA, QB, QC, Q_Out'). Mulai t = 1001: Q_Out'=0 → D_A=1 → t+1 = 1100; pada 1100: D_A=1 → t+2 = 1110; pada 1110: QA=1, QB=1, QC=1, Q_Out'=1 → NAND(1,1,1,1)=0 → t+3 = 0111; pada 0111: D_A=1 → t+4 = 1011.",
    },

    // ================= QUESTION 21 =================
    {
      id: '2024-q21',
      number: 21,
      maxMarks: 3,
      topic: 'Falling-Edge JK & Rising-Edge T Timing Diagram',
      blocks: [
        {
          type: 'text',
          text: 'Lengkapilah Timing Diagram di bawah ini untuk output falling-edge JK Flip-flop (Q_JK) dan output rising-edge T Flip-flop (Q_T).',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_19_p12_obj251.jpg',
              alt: 'Simbol falling-edge JK Flip-Flop, rising-edge T Flip-Flop, dan timing diagram CLK, J, K, T pada A-F',
              maxWidth: '580px',
            },
          ],
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: '' },
              { label: 't_A' },
              { label: 't_B' },
              { label: 't_C' },
              { label: 't_D' },
              { label: 't_E' },
              { label: 't_F' },
            ],
          ],
          rows: [
            [
              staticCell('Q_JK', { bold: true }),
              staticCell('1', { mono: true }),
              fieldCell(bitSelect('qjk_b', '1', 'Q_JK pada t_B')),
              fieldCell(bitSelect('qjk_c', '1', 'Q_JK pada t_C')),
              fieldCell(bitSelect('qjk_d', '1', 'Q_JK pada t_D')),
              fieldCell(bitSelect('qjk_e', '0', 'Q_JK pada t_E')),
              fieldCell(bitSelect('qjk_f', '0', 'Q_JK pada t_F')),
            ],
            [
              staticCell('Q_T', { bold: true }),
              staticCell('1', { mono: true }),
              fieldCell(bitSelect('qt_b', '1', 'Q_T pada t_B')),
              fieldCell(bitSelect('qt_c', '0', 'Q_T pada t_C')),
              fieldCell(bitSelect('qt_d', '0', 'Q_T pada t_D')),
              fieldCell(bitSelect('qt_e', '1', 'Q_T pada t_E')),
              fieldCell(bitSelect('qt_f', '1', 'Q_T pada t_F')),
            ],
          ],
        },
      ],
      explanation:
        'Q_JK (falling-edge) berawal di 1: tetap 1 di t_B (belum falling edge), t_C=1, t_D=1, jatuh ke 0 di t_E, tetap 0 di t_F. Q_T (rising-edge) berawal di 1: t_B=1 (T=0), t_C=0 (T=1 toggle), t_D=0 (T=0), t_E=1 (T=1 toggle), t_F=1 (T=0).',
    },

    // ================= QUESTION 22 =================
    {
      id: '2024-q22',
      number: 22,
      maxMarks: 1,
      topic: 'T Flip-Flop Characteristic',
      blocks: [
        {
          type: 'text',
          text: 'Current state dari sebuah T Flip-Flop adalah 1. Apa next state T FF tersebut jika mendapat input T adalah 0?',
        },
        {
          type: 'choice',
          id: 'tff_next',
          mode: 'single',
          prompt: 'Select one:',
          options: ['X', '0', '1'],
          correctOptions: ['1'],
        },
      ],
      explanation:
        'Pada T Flip-Flop, jika T = 0 maka state bertahan (Hold): Q(t+1) = Q(t) = 1.',
    },

    // ================= QUESTION 23 =================
    {
      id: '2024-q23',
      number: 23,
      maxMarks: 3,
      topic: 'Asynchronous Counter Frequency & Period',
      blocks: [
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Jika clock Asynchronous Counter di bawah ini memiliki frekuensi 40 Hz, maka satu perioda Q1 = ' },
                { type: 'field', field: bitText('period_q1', '100', 'Satu perioda Q1 dalam miliseconds', 'sm') },
                { type: 'text', text: ' miliseconds.' },
              ],
            },
          ],
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_20_p13_obj281.jpg',
              alt: 'Rangkaian 4-bit Asynchronous Counter dengan J=K=High untuk Q0, Q1, Q2, Q3',
              maxWidth: '640px',
            },
          ],
        },
      ],
      explanation:
        'Setiap tahap flip-flop membagi frekuensi clock menjadi setengahnya: f_CLK = 40 Hz → f_Q0 = 40/2 = 20 Hz (T_Q0 = 50 ms) → f_Q1 = 20/2 = 10 Hz. Maka satu perioda Q1 adalah T_Q1 = 1 / 10 detik = 0,1 detik = 100 miliseconds.',
    },

    // ================= QUESTION 24 =================
    {
      id: '2024-q24',
      number: 24,
      maxMarks: 5,
      topic: 'Ripple Counter with Asynchronous Reset',
      blocks: [
        {
          type: 'text',
          text: 'Lakukan analisa terhadap rangkaian ripple counter di bawah ini.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_21_p13_obj282.jpg',
              alt: 'Rangkaian 4-bit Ripple Counter dengan logika asynchronous reset R',
              maxWidth: '580px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Reset akan otomatis terjadi jika R = 1 secara asinkronous.\nMengacu pada timing diagram berikut, berawal dari QA = 1100, isikan nilai Q_3Q_2Q_1Q_0 untuk 4 clock berikutnya.',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_22_p13_obj283.jpg',
              alt: 'Timing diagram CLK pada A, B, C, D, E, F',
              maxWidth: '420px',
            },
          ],
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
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
              staticCell('1100', { mono: true }),
              fieldCell(bitText('clk_b', '1011', 'Q3Q2Q1Q0 pada B', 'sm')),
              fieldCell(bitText('clk_c', '0000', 'Q3Q2Q1Q0 pada C', 'sm')),
              fieldCell(bitText('clk_d', '1111', 'Q3Q2Q1Q0 pada D', 'sm')),
              fieldCell(bitText('clk_e', '1110', 'Q3Q2Q1Q0 pada E', 'sm')),
              fieldCell(bitText('clk_f', '1101', 'Q3Q2Q1Q0 pada F', 'sm')),
            ],
          ],
        },
      ],
      explanation:
        'Ini adalah 4-bit ripple down counter dengan asynchronous reset aktif saat Q3Q2Q1Q0 = 1010 (Q3=1, Q2=0, Q1=1, Q0=0). Mulai A = 1100 → B = 1011 → saat turun ke 1010 langsung ter-reset asinkron menjadi C = 0000 → turun dari 0000 menjadi D = 1111 → E = 1110 → F = 1101.',
    },

    // ================= QUESTION 25 =================
    {
      id: '2024-q25',
      number: 25,
      maxMarks: 10,
      topic: 'Sequential Circuit Equations & Next State Table',
      blocks: [
        {
          type: 'text',
          text: 'Lakukan analisa terhadap rangkaian sekuensial berikut ini:',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/2024/img_23_p14_obj286.jpg',
              alt: 'Rangkaian sekuensial 2 D Flip-Flop A dan B dengan input X dan 2 gerbang XOR',
              maxWidth: '580px',
            },
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Persamaan untuk DA = ' },
                {
                  type: 'field',
                  field: {
                    id: 'eq_da',
                    kind: 'text',
                    answer: "X XOR B'",
                    booleanEquiv: { vars: ['X', 'A', 'B'] },
                    width: 'md',
                    ariaLabel: 'Persamaan untuk DA',
                  },
                },
                { type: 'text', text: ' ---- For example: C AND D' },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Persamaan untuk DB = ' },
                {
                  type: 'field',
                  field: {
                    id: 'eq_db',
                    kind: 'text',
                    answer: "A XOR B'",
                    booleanEquiv: { vars: ['X', 'A', 'B'] },
                    width: 'md',
                    ariaLabel: 'Persamaan untuk DB',
                  },
                },
              ],
            },
          ],
        },
        {
          type: 'text',
          text: 'Lengkapilah Next State Table berikut ini:',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Input' },
              { label: 'Current State', colSpan: 2 },
              { label: 'Next State', colSpan: 2 },
            ],
            [
              { label: 'X' },
              { label: 'A' },
              { label: 'B' },
              { label: 'A' },
              { label: 'B' },
            ],
          ],
          rows: [
            ['0', '0', '0', '1', '1'],
            ['0', '0', '1', '0', '0'],
            ['0', '1', '0', '1', '0'],
            ['0', '1', '1', '0', '1'],
            ['1', '0', '0', '0', '1'],
            ['1', '0', '1', '1', '0'],
            ['1', '1', '0', '0', '0'],
            ['1', '1', '1', '1', '1'],
          ].map(([x, a, b, na, nb], i) => [
            staticCell(x, { mono: true }),
            staticCell(a, { mono: true }),
            staticCell(b, { mono: true }),
            fieldCell(bitSelect(`r${i}_na`, na, `Row ${i + 1} Next State A`)),
            fieldCell(bitSelect(`r${i}_nb`, nb, `Row ${i + 1} Next State B`)),
          ]),
        },
      ],
      explanation:
        "Gerbang XOR pertama menerima X dan B' → DA = X XOR B'. Gerbang XOR kedua menerima A dan B' → DB = A XOR B'. Karena menggunakan D Flip-Flop, Next State A = DA dan Next State B = DB.",
    },

    // ================= QUESTION 26 =================
    {
      id: '2024-q26',
      number: 26,
      maxMarks: 5,
      topic: 'JK Flip-Flop Design & K-Map Simplification',
      blocks: [
        {
          type: 'text',
          text: 'Diinginkan sebuah rangkaian sekuensial menggunakan JK Flip-flop dengan perilaku sesuai State Table berikut. Lengkapilah Input J dan K dari JK Flip-flop agar tercapai transisi dalam State Table.',
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Q(t)' },
              { label: 'Input Y' },
              { label: 'Q(t+1)' },
              { label: 'J' },
              { label: 'K' },
            ],
          ],
          rows: [
            ['0', '0', '0', '0', 'X'],
            ['0', '1', '1', '1', 'X'],
            ['1', '0', '1', 'X', '0'],
            ['1', '1', '0', 'X', '1'],
          ].map(([q, y, nq, j, k], i) => [
            staticCell(q, { mono: true }),
            staticCell(y, { mono: true }),
            staticCell(nq, { mono: true }),
            fieldCell(bitXSelect(`r${i}_j`, j, `Row ${i + 1} J`)),
            fieldCell(bitXSelect(`r${i}_k`, k, `Row ${i + 1} K`)),
          ]),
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
                [bitXSelect('kj_00', '0', 'K-Map J (Q=0, Y=0)'), bitXSelect('kj_01', '1', 'K-Map J (Q=0, Y=1)')],
                [bitXSelect('kj_10', 'X', 'K-Map J (Q=1, Y=0)'), bitXSelect('kj_11', 'X', 'K-Map J (Q=1, Y=1)')],
              ],
              equationLabel: 'J =',
              equationField: {
                id: 'eq_j',
                kind: 'select',
                options: ['0', '1', 'Y', "Y'", 'Q', "Q'"],
                answer: 'Y',
                width: 'xs',
                ariaLabel: 'Persamaan J',
              },
            },
            {
              title: 'K-Map untuk input K',
              cornerLabel: 'Q \\ Y',
              colHeaders: ['Y = 0', 'Y = 1'],
              rowHeaders: ['Q = 0', 'Q = 1'],
              cells: [
                [bitXSelect('kk_00', 'X', 'K-Map K (Q=0, Y=0)'), bitXSelect('kk_01', 'X', 'K-Map K (Q=0, Y=1)')],
                [bitXSelect('kk_10', '0', 'K-Map K (Q=1, Y=0)'), bitXSelect('kk_11', '1', 'K-Map K (Q=1, Y=1)')],
              ],
              equationLabel: 'K =',
              equationField: {
                id: 'eq_k',
                kind: 'select',
                options: ['0', '1', 'Y', "Y'", 'Q', "Q'"],
                answer: 'Y',
                width: 'xs',
                ariaLabel: 'Persamaan K',
              },
            },
          ],
        },
      ],
      explanation:
        'Perilaku ini identik dengan T Flip-Flop (Y=0 → hold, Y=1 → toggle). Dari tabel eksitasi JK (0→0: 0X, 0→1: 1X, 1→1: X0, 1→0: X1) dan penyederhanaan K-Map dengan don\'t-care, diperoleh J = Y dan K = Y.',
    },
  ],
};
