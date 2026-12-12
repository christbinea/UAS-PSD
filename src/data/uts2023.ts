import type { ExamData, FieldSpec, TableBodyCell } from '../types/quiz';

const BIN_OPTS = ['0', '1'];
const MUX_RUDIMENTARY_OPTS = ['0', '1', 'D', "D'"];
const PARITY_OPTS = ['even', 'odd'];
const HAMMING_ERR_OPTS = [
  'tidak ada error',
  'ada error di bit ke-1',
  'ada error di bit ke-2',
  'ada error di bit ke-3',
  'ada error di bit ke-4',
  'ada error di bit ke-5',
  'ada error di bit ke-6',
  'ada error di bit ke-7',
  'ada error di bit ke-8',
  'ada error di bit ke-9',
  'ada error di bit ke-10',
];
const BOOLEAN_LAW_OPTS = [
  'commutative law',
  'associative law',
  'distributive law',
  'identity law',
  'inverse law',
  'idempotent law',
  'absorption law',
  "De Morgan's law",
  'annihilation law',
];
const IEEE_HEX_OPTS = [
  '0x 80000000',
  '0x FF800000',
  '0x FFF00000',
  '0x 8000FF00',
  '0x 7F800000',
];
const CIRCUIT_FN_OPTS = [
  "F(x,y,z) = (x+y+z)(x+y'+z)(x'+y+z)(x'+y+z')",
  "F(x,y,z) = x'z+xy",
  "F(x,y,z) = x'y'z+x'yz+xyz'+xyz",
  "F(x,y,z) = (x+z)(x'+y)",
];

const s = (
  text: string,
  opts?: {
    bold?: boolean;
    mono?: boolean;
    align?: 'left' | 'center' | 'right';
    subtle?: boolean;
    colSpan?: number;
    rowSpan?: number;
  }
): TableBodyCell => ({
  type: 'static',
  text,
  bold: opts?.bold,
  mono: opts?.mono ?? true,
  align: opts?.align,
  subtle: opts?.subtle,
  colSpan: opts?.colSpan,
  rowSpan: opts?.rowSpan,
});

const sel = (
  id: string,
  answer: string,
  options: string[],
  ariaLabel: string,
  extra?: Partial<FieldSpec> & { colSpan?: number; rowSpan?: number }
): TableBodyCell => {
  const { colSpan, rowSpan, ...fieldExtra } = extra ?? {};
  return {
    type: 'field',
    colSpan,
    rowSpan,
    field: {
      id,
      kind: 'select',
      options,
      answer,
      width: fieldExtra.width ?? 'xs',
      ariaLabel,
      ...fieldExtra,
    },
  };
};

const txt = (
  id: string,
  answer: string,
  ariaLabel: string,
  extra?: Partial<FieldSpec> & { colSpan?: number; rowSpan?: number }
): TableBodyCell => {
  const { colSpan, rowSpan, ...fieldExtra } = extra ?? {};
  return {
    type: 'field',
    colSpan,
    rowSpan,
    field: {
      id,
      kind: 'text',
      answer,
      width: fieldExtra.width ?? 'xs',
      ariaLabel,
      ...fieldExtra,
    },
  };
};

export const uts2023: ExamData = {
  id: 'uts-2023',
  shortTitle: 'UTS 2023',
  title: 'UTS PSD Bagian A — Rabu, 18 Oktober 2023',
  course: '[Reg] Pengantar Sistem Dijital (A,B,C) Gasal 2023/2024',
  term: '2023/2024 Gasal',
  examDate: 'Wednesday, 18 October 2023',
  durationMinutes: 120,
  totalMarks: 90,
  questions: [
    // Question 1 (1.00 mark)
    {
      id: 'uts23-q1',
      number: 1,
      maxMarks: 1,
      topic: 'Canonical Form & Maxterms',
      blocks: [
        {
          type: 'text',
          text: 'Berikut ini yang merupakan maxterm dari fungsi F(x,y,z) = Π_M(2,3,6,7) adalah...',
        },
        {
          type: 'choice',
          id: 'maxterm',
          mode: 'single',
          prompt: 'Select one:',
          options: ["(x+y'+z)", '(x+y+z)', "(x'+y+z)", "(x+y+z')"],
          correctOptions: ["(x+y'+z)"],
        },
      ],
      explanation:
        "Maxterm M2 corresponds to binary 010, where 0 is uncomplemented and 1 is complemented, giving (x + y' + z).",
    },

    // Question 2 (3.00 marks)
    {
      id: 'uts23-q2',
      number: 2,
      maxMarks: 3,
      topic: 'Boolean Truth Table',
      blocks: [
        {
          type: 'text',
          text: "Lengkapilah Truth Table berikut dengan mengisi 0 atau 1 untuk F = (B'+C).(A+B').(A+C)",
        },
        {
          type: 'table',
          compact: true,
          headers: [[{ label: 'A' }, { label: 'B' }, { label: 'C' }, { label: 'F' }]],
          rows: [
            [s('0'), s('0'), s('0'), txt('f0', '0', 'F for 000')],
            [s('0'), s('0'), s('1'), txt('f1', '1', 'F for 001')],
            [s('0'), s('1'), s('0'), txt('f2', '0', 'F for 010')],
            [s('0'), s('1'), s('1'), txt('f3', '0', 'F for 011')],
            [s('1'), s('0'), s('0'), txt('f4', '1', 'F for 100')],
            [s('1'), s('0'), s('1'), txt('f5', '1', 'F for 101')],
            [s('1'), s('1'), s('0'), txt('f6', '0', 'F for 110')],
            [s('1'), s('1'), s('1'), txt('f7', '1', 'F for 111')],
          ],
        },
      ],
      explanation:
        "F = (B'+C)(A+B')(A+C) simplifies to A·B' + A·C + B'·C (majority of A, B', C), which is 1 for rows 001, 100, 101, 111 and 0 otherwise.",
    },

    // Question 3 (1.00 mark)
    {
      id: 'uts23-q3',
      number: 3,
      maxMarks: 1,
      topic: "Two's Complement Range",
      blocks: [
        {
          type: 'text',
          text: "Berapakah nilai maksimum yang dapat dipresentasikan oleh 13-bit two's complement?",
        },
        {
          type: 'choice',
          id: 'max_13bit',
          mode: 'single',
          prompt: 'Select one:',
          options: ['+4095_10', '+4096_10', '+2047_10', '+2048_10'],
          correctOptions: ['+4095_10'],
        },
      ],
      explanation:
        "An n-bit two's complement signed integer has maximum value +(2^(n-1) - 1) = 2^12 - 1 = +4095.",
    },

    // Question 4 (1.00 mark) — Verified correction: 9-bit fraction = 011011010 (student wrote 8-bit 01101101)
    {
      id: 'uts23-q4',
      number: 4,
      maxMarks: 1,
      topic: '16-Bit Custom Floating-Point Representation',
      blocks: [
        {
          type: 'text',
          text: 'Diketahui representasi 16-bit Floating Point terdiri dari 1 buah bit untuk sign bit, 6 bit untuk biased exponent dan 9 bit untuk fraction.\nBilangan (-45.625)_10 jika direpresentasikan sebagai bilangan 16-bit Floating point akan memiliki komponen:',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Sign bit =' },
                { type: 'field', field: { id: 'sign', kind: 'select', options: BIN_OPTS, answer: '1', width: 'xs', ariaLabel: 'Sign bit' } },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Biased Exponent =' },
                { type: 'field', field: { id: 'exp', kind: 'text', answer: '100100', width: 'sm', ariaLabel: '6-bit biased exponent' } },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Fraction =' },
                { type: 'field', field: { id: 'frac', kind: 'text', answer: '011011010', width: 'md', ariaLabel: '9-bit fraction' } },
              ],
            },
          ],
        },
      ],
      explanation:
        '45.625_10 = 101101.101_2 = 1.01101101 × 2^5. Negative sign ⇒ Sign = 1. 6-bit bias = 2^5 - 1 = 31, so Biased Exponent = 31 + 5 = 36 = 100100_2. Padding the fraction to 9 bits gives 011011010 (the PDF attempt missed the trailing 0).',
    },

    // Question 5 (3.00 marks)
    {
      id: 'uts23-q5',
      number: 5,
      maxMarks: 3,
      topic: "4-Bit Two's Complement Overflow",
      blocks: [
        {
          type: 'text',
          text: "Dengan representasi 4-bit two's complement, manakah yang tidak menghasilkan overflow?",
        },
        {
          type: 'choice',
          id: 'no_overflow',
          mode: 'single',
          prompt: 'Select one:',
          options: [
            '(0100)_2s + (0101)_2s',
            '(0101)_2s + (0010)_2s',
            '(1010)_2s + (1001)_2s',
            '(0110)_2s + (0111)_2s',
          ],
          correctOptions: ['(0101)_2s + (0010)_2s'],
        },
      ],
      explanation:
        "4-bit two's complement range is [-8, +7]. (0101)+(0010) = 5 + 2 = +7 (no overflow), whereas 4+5=9, (-6)+(-7)=-13, and 6+7=13 all overflow.",
    },

    // Question 6 (5.00 marks) — Image-prompt circuit matching
    {
      id: 'uts23-q6',
      number: 6,
      maxMarks: 5,
      topic: 'Logic Circuits & Boolean Expressions Matching',
      blocks: [
        {
          type: 'text',
          text: 'Pasangkan gambar circuit yang ada di sisi kiri dengan fungsi Boolean yang sesuai di sisi kanan.',
        },
        {
          type: 'matching',
          rows: [
            {
              image: {
                src: '/assets/diagrams/uts2023/p02_obj85_408x208.png',
                alt: 'Circuit 1: four 3-input OR gates feeding a 4-input AND gate',
                maxWidth: '320px',
              },
              field: {
                id: 'c1',
                kind: 'select',
                options: CIRCUIT_FN_OPTS,
                answer: "F(x,y,z) = (x+y+z)(x+y'+z)(x'+y+z)(x'+y+z')",
                width: 'lg',
                ariaLabel: 'Boolean function for Circuit 1',
              },
            },
            {
              image: {
                src: '/assets/diagrams/uts2023/p02_obj86_387x158.png',
                alt: 'Circuit 2: two 2-input AND gates feeding an OR gate',
                maxWidth: '320px',
              },
              field: {
                id: 'c2',
                kind: 'select',
                options: CIRCUIT_FN_OPTS,
                answer: "F(x,y,z) = x'z+xy",
                width: 'lg',
                ariaLabel: 'Boolean function for Circuit 2',
              },
            },
            {
              image: {
                src: '/assets/diagrams/uts2023/p02_obj87_408x205.png',
                alt: 'Circuit 3: four 3-input AND gates feeding a 4-input OR gate',
                maxWidth: '320px',
              },
              field: {
                id: 'c3',
                kind: 'select',
                options: CIRCUIT_FN_OPTS,
                answer: "F(x,y,z) = x'y'z+x'yz+xyz'+xyz",
                width: 'lg',
                ariaLabel: 'Boolean function for Circuit 3',
              },
            },
            {
              image: {
                src: '/assets/diagrams/uts2023/p02_obj88_389x160.png',
                alt: 'Circuit 4: two 2-input OR gates feeding an AND gate',
                maxWidth: '320px',
              },
              field: {
                id: 'c4',
                kind: 'select',
                options: CIRCUIT_FN_OPTS,
                answer: "F(x,y,z) = (x+z)(x'+y)",
                width: 'lg',
                ariaLabel: 'Boolean function for Circuit 4',
              },
            },
          ],
        },
      ],
      explanation:
        "Circuit 1 (4 OR → AND) is canonical POS (x+y+z)(x+y'+z)(x'+y+z)(x'+y+z'); Circuit 2 (2 AND → OR) is x'z+xy; Circuit 3 (4 AND → OR) is canonical SOP x'y'z+x'yz+xyz'+xyz; Circuit 4 (2 OR → AND) is (x+z)(x'+y).",
    },

    // Question 7 (3.00 marks) — 4x4 Karnaugh Map with side/bottom variable brackets
    {
      id: 'uts23-q7',
      number: 7,
      maxMarks: 3,
      topic: '4-Variable Karnaugh Map (POS to K-Map)',
      blocks: [
        {
          type: 'text',
          text: "Lengkapilah Karnaugh Map berikut ini sehingga merepresentasikan fungsi F(W,X,Y,Z) = (W+X).(W+Y').(X+Z).(Y'+Z)",
        },
        {
          type: 'table',
          compact: true,
          rows: [
            [
              s('', { subtle: true }),
              s("Y'", { bold: true, subtle: true, colSpan: 2 }),
              s('Y', { bold: true, subtle: true, colSpan: 2 }),
              s('', { subtle: true }),
            ],
            [
              s("W'", { bold: true, subtle: true, rowSpan: 2 }),
              txt('k_00', '0', "K-Map cell W'X'Y'Z'"),
              txt('k_01', '0', "K-Map cell W'X'Y'Z"),
              txt('k_02', '0', "K-Map cell W'X'YZ"),
              txt('k_03', '0', "K-Map cell W'X'YZ'"),
              s("X'", { bold: true, subtle: true }),
            ],
            [
              txt('k_10', '1', "K-Map cell W'XY'Z'"),
              txt('k_11', '1', "K-Map cell W'XY'Z"),
              txt('k_12', '0', "K-Map cell W'XYZ"),
              txt('k_13', '0', "K-Map cell W'XYZ'"),
              s('X', { bold: true, subtle: true, rowSpan: 2 }),
            ],
            [
              s('W', { bold: true, subtle: true, rowSpan: 2 }),
              txt('k_20', '1', "K-Map cell WXY'Z'"),
              txt('k_21', '1', "K-Map cell WXY'Z"),
              txt('k_22', '1', 'K-Map cell WXYZ'),
              txt('k_23', '0', "K-Map cell WXYZ'"),
            ],
            [
              txt('k_30', '0', "K-Map cell WX'Y'Z'"),
              txt('k_31', '1', "K-Map cell WX'Y'Z"),
              txt('k_32', '1', "K-Map cell WX'YZ"),
              txt('k_33', '0', "K-Map cell WX'YZ'"),
              s("X'", { bold: true, subtle: true }),
            ],
            [
              s('', { subtle: true }),
              s("Z'", { bold: true, subtle: true }),
              s('Z', { bold: true, subtle: true, colSpan: 2 }),
              s("Z'", { bold: true, subtle: true }),
              s('', { subtle: true }),
            ],
          ],
        },
      ],
      explanation:
        "Set 0 wherever any sum term is 0: (W+X)=0 on row W'X'; (W+Y')=0 on W'Y; (X+Z)=0 on X'Z'; (Y'+Z)=0 on YZ'. All remaining 7 cells are 1: row 1 (1,1,0,0), row 2 (1,1,1,0), row 3 (0,1,1,0).",
    },

    // Question 8 (1.00 mark)
    {
      id: 'uts23-q8',
      number: 8,
      maxMarks: 1,
      topic: "K-Map Don't Care Conditions",
      blocks: [
        {
          type: 'text',
          text: "Jika kita ingin mendesain sistem yang melibatkan bilangan basis 6 (0-5) dalam biner, berapa jumlah don't care yang ada di dalam K-Maps?",
        },
        {
          type: 'text',
          text: 'CATATAN: tulis jawaban dalam angka saja',
          variant: 'note',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Answer:' },
                { type: 'field', field: { id: 'dc_count', kind: 'text', answer: '2', width: 'sm', ariaLabel: "Number of don't cares" } },
              ],
            },
          ],
        },
      ],
      explanation:
        "Representing digits 0–5 requires 3 bits (2^3 = 8 combinations). Codes 6 (110) and 7 (111) never occur, giving 8 - 6 = 2 don't cares.",
    },

    // Question 9 (1.00 mark) — Verified correction (student picked d, correct is a)
    {
      id: 'uts23-q9',
      number: 9,
      maxMarks: 1,
      topic: 'Canonical Sum of Minterms',
      blocks: [
        {
          type: 'text',
          text: "Manakah bentuk kanonik dari F(x,y,z) = xy + x'z?",
        },
        {
          type: 'choice',
          id: 'canonical_sop',
          mode: 'single',
          prompt: 'Select one:',
          options: [
            'F(x,y,z) = ∑m(1,3,6,7)',
            'F(x,y,z) = ∑m(0,1,5,7)',
            'F(x,y,z) = ∑m(2,3,5,7)',
            'F(x,y,z) = ∑m(1,3,4,5)',
          ],
          correctOptions: ['F(x,y,z) = ∑m(1,3,6,7)'],
        },
      ],
      explanation:
        "xy = xyz' + xyz = m6 + m7; x'z = x'y'z + x'yz = m1 + m3. Combining yields F(x,y,z) = ∑m(1,3,6,7).",
    },

    // Question 10 (1.00 mark)
    {
      id: 'uts23-q10',
      number: 10,
      maxMarks: 1,
      topic: 'Gray Code to Binary Conversion',
      blocks: [
        {
          type: 'text',
          text: 'Konversikan Gray code berikut ini ke binary code.\n10011011000111 = ...',
        },
        {
          type: 'choice',
          id: 'gray_to_bin',
          mode: 'single',
          prompt: 'Select one:',
          options: [
            '10101101011010',
            '11101001010100',
            '11101101111010',
            '10100010111110',
          ],
          correctOptions: ['11101101111010'],
        },
      ],
      explanation:
        'Keep MSB (1) and iteratively XOR each next Gray bit with the previous binary bit: 10011011000111_Gray = 11101101111010_2.',
    },

    // Question 11 (5.00 marks)
    {
      id: 'uts23-q11',
      number: 11,
      maxMarks: 5,
      topic: '2-Level NAND Circuit to Optimal POS',
      blocks: [
        {
          type: 'text',
          text: 'Diketahui rangkaian digital 2-level menggunakan gerbang NAND berikut:',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/uts2023/p09_obj152_490x290.png',
              alt: '2-level NAND logic circuit with inputs A, B, C, D and output F',
              maxWidth: '460px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Tuliskan bentuk POS paling optimum dari fungsi output, F(A,B,C,D), rangkaian tersebut:',
        },
        {
          type: 'text',
          text: 'CATATAN:',
          variant: 'note',
          bullets: [
            'Variabel ditulis dengan huruf besar',
            'Gunakan "+" untuk OR dan "." untuk AND',
            "Tulis jawaban tanpa spasi. Contoh: (A+B').(C'+D)",
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Answer:' },
                {
                  type: 'field',
                  field: {
                    id: 'pos_q11',
                    kind: 'text',
                    answer: "(B+D).(A'+B).(A'+C')",
                    booleanEquiv: { vars: ['A', 'B', 'C', 'D'] },
                    width: 'lg',
                    ariaLabel: 'Optimal POS expression for F(A,B,C,D)',
                  },
                },
              ],
            },
          ],
        },
      ],
      explanation:
        "The 2-level NAND circuit computes SOP F = A'B'D + ABC' + A'B. Grouping the zeros on a 4-variable K-Map gives the optimal POS form (B+D).(A'+B).(A'+C') (any equivalent factor order is accepted).",
    },

    // Question 12 (3.00 marks)
    {
      id: 'uts23-q12',
      number: 12,
      maxMarks: 3,
      topic: 'IEEE-754 Special Values',
      blocks: [
        {
          type: 'text',
          text: 'Carilah pasangan antara kasus-kasus khusus pada IEEE-754 Floating Point, dengan contoh bilangan yang cocok dengan masing-masing kasus:',
        },
        {
          type: 'matching',
          rows: [
            {
              prompt: 'Nol',
              field: { id: 'm_zero', kind: 'select', options: IEEE_HEX_OPTS, answer: '0x 80000000', width: 'md', ariaLabel: 'IEEE-754 hex for Nol' },
            },
            {
              prompt: '- infinity',
              field: { id: 'm_ninf', kind: 'select', options: IEEE_HEX_OPTS, answer: '0x FF800000', width: 'md', ariaLabel: 'IEEE-754 hex for - infinity' },
            },
            {
              prompt: 'NaN',
              field: { id: 'm_nan', kind: 'select', options: IEEE_HEX_OPTS, answer: '0x FFF00000', width: 'md', ariaLabel: 'IEEE-754 hex for NaN' },
            },
            {
              prompt: 'Denormalized FP',
              field: { id: 'm_denorm', kind: 'select', options: IEEE_HEX_OPTS, answer: '0x 8000FF00', width: 'md', ariaLabel: 'IEEE-754 hex for Denormalized FP' },
            },
            {
              prompt: '+ infinity',
              field: { id: 'm_pinf', kind: 'select', options: IEEE_HEX_OPTS, answer: '0x 7F800000', width: 'md', ariaLabel: 'IEEE-754 hex for + infinity' },
            },
          ],
        },
      ],
      explanation:
        'Exp=0 & Frac=0 ⇒ Zero (0x80000000 = -0); Exp=0 & Frac≠0 ⇒ Denormalized (0x8000FF00); Exp=0xFF & Frac=0 ⇒ ±∞ (0x7F800000 / 0xFF800000); Exp=0xFF & Frac≠0 ⇒ NaN (0xFFF00000).',
    },

    // Question 13 (3.00 marks)
    {
      id: 'uts23-q13',
      number: 13,
      maxMarks: 3,
      topic: 'POS to SOP Algebraic Expansion',
      blocks: [
        {
          type: 'text',
          text: "Manakah bentuk Sum of Products dari F(x,y,z) = (x'+y')(x+z)?",
        },
        {
          type: 'choice',
          id: 'sop_q13',
          mode: 'single',
          prompt: 'Select one:',
          options: [
            "F(x,y,z) = xy'+x'z",
            "F(x,y,z) = x'y+xz",
            "F(x,y,z) = xy+x'z",
            "F(x,y,z) = x'y'+xz",
          ],
          correctOptions: ["F(x,y,z) = xy'+x'z"],
        },
      ],
      explanation:
        "(x'+y')(x+z) = x'x + x'z + xy' + y'z = x'z + xy' + y'z. By the consensus theorem, y'z is redundant, leaving xy' + x'z.",
    },

    // Question 14 (1.00 mark)
    {
      id: 'uts23-q14',
      number: 14,
      maxMarks: 1,
      topic: 'Signed Binary Representations Comparison',
      blocks: [
        {
          type: 'text',
          text: 'Bilangan 1011010 memiliki nilai terkecil jika diinterpretasikan sebagai:',
        },
        {
          type: 'choice',
          id: 'smallest_rep',
          mode: 'single',
          prompt: 'Select one:',
          options: ['Unsigned number', "1's complement", 'Signed magnitude', "2's complement"],
          correctOptions: ["2's complement"],
        },
      ],
      explanation:
        "As 7-bit numbers: Unsigned = +90, Signed magnitude = -26, 1's complement = -37, and 2's complement = -38 (smallest).",
    },

    // Question 15 (1.00 mark)
    {
      id: 'uts23-q15',
      number: 15,
      maxMarks: 1,
      topic: 'Karnaugh Map Implicant Size',
      blocks: [
        {
          type: 'text',
          text: 'Untuk K-Map dengan variabel K, L, M, dan N, berapa jumlah variabel/literal pada sebuah product term yang direpresentasikan oleh 8 (delapan) cell yang bersebelahan dan dapat digabung',
        },
        {
          type: 'text',
          text: 'CATATAN: tulis jawaban dalam angka saja',
          variant: 'note',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Answer:' },
                { type: 'field', field: { id: 'literals', kind: 'text', answer: '1', width: 'sm', ariaLabel: 'Number of literals in an 8-cell group' } },
              ],
            },
          ],
        },
      ],
      explanation:
        'In a 4-variable K-Map, merging 2^k = 8 cells eliminates k = 3 variables, leaving 4 - 3 = 1 literal.',
    },

    // Question 16 (3.00 marks)
    {
      id: 'uts23-q16',
      number: 16,
      maxMarks: 3,
      topic: 'Signed-Magnitude Subtraction',
      blocks: [
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: '(10010100)_sm - (10010111)_sm = (', mono: true },
                { type: 'field', field: { id: 'sm_diff', kind: 'text', answer: '00000011', width: 'md', ariaLabel: 'Signed magnitude subtraction result' } },
                { type: 'text', text: ')_sm', mono: true },
              ],
            },
          ],
        },
        {
          type: 'text',
          text: 'Catatan: Tulis jawaban tanpa spasi. Contoh: 11111111',
          variant: 'note',
        },
      ],
      explanation:
        '(10010100)_sm = -20 and (10010111)_sm = -23. Therefore (-20) - (-23) = +3 = (00000011)_sm.',
    },

    // Question 17 (3.00 marks)
    {
      id: 'uts23-q17',
      number: 17,
      maxMarks: 3,
      topic: '8-to-1 Multiplexer Implementation',
      blocks: [
        {
          type: 'text',
          text: "Implementasikan fungsi F(A,B,C,D)= A'.B' + A'.D + B'.D + A.C.D' menggunakan sebuah multiplexer 8-to-1. Input yang tersedia ke multiplexer adalah 0, 1, D, atau D'. Tentukan input dari multiplexer tersebut dengan melengkapi tabel di bawah berdasarkan referensi gambar berikut ini.",
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/uts2023/p11_obj170_372x390.png',
              alt: '8-to-1 MUX block diagram with select lines A(S2), B(S1), C(S0) and inputs Input 0 to Input 7',
              maxWidth: '240px',
            },
          ],
        },
        {
          type: 'table',
          compact: true,
          headers: [
            [
              { label: 'Input', colSpan: 4 },
              { label: 'Output', colSpan: 2 },
            ],
            [
              { label: 'A' },
              { label: 'B' },
              { label: 'C' },
              { label: 'D' },
              { label: 'F' },
              { label: 'F sebagai fungsi rudimetary dari D' },
            ],
          ],
          rows: [
            [s('0'), s('0'), s('0'), s('0'), sel('f0', '1', BIN_OPTS, 'F row 0'), sel('in0', '1', MUX_RUDIMENTARY_OPTS, 'Input0', { prefix: 'Input0 =', rowSpan: 2 })],
            [s('0'), s('0'), s('0'), s('1'), sel('f1', '1', BIN_OPTS, 'F row 1')],
            [s('0'), s('0'), s('1'), s('0'), sel('f2', '1', BIN_OPTS, 'F row 2'), sel('in1', '1', MUX_RUDIMENTARY_OPTS, 'Input1', { prefix: 'Input1 =', rowSpan: 2 })],
            [s('0'), s('0'), s('1'), s('1'), sel('f3', '1', BIN_OPTS, 'F row 3')],
            [s('0'), s('1'), s('0'), s('0'), sel('f4', '0', BIN_OPTS, 'F row 4'), sel('in2', 'D', MUX_RUDIMENTARY_OPTS, 'Input2', { prefix: 'Input2 =', rowSpan: 2 })],
            [s('0'), s('1'), s('0'), s('1'), sel('f5', '1', BIN_OPTS, 'F row 5')],
            [s('0'), s('1'), s('1'), s('0'), sel('f6', '0', BIN_OPTS, 'F row 6'), sel('in3', 'D', MUX_RUDIMENTARY_OPTS, 'Input3', { prefix: 'Input3 =', rowSpan: 2 })],
            [s('0'), s('1'), s('1'), s('1'), sel('f7', '1', BIN_OPTS, 'F row 7')],
            [s('1'), s('0'), s('0'), s('0'), sel('f8', '0', BIN_OPTS, 'F row 8'), sel('in4', 'D', MUX_RUDIMENTARY_OPTS, 'Input4', { prefix: 'Input4 =', rowSpan: 2 })],
            [s('1'), s('0'), s('0'), s('1'), sel('f9', '1', BIN_OPTS, 'F row 9')],
            [s('1'), s('0'), s('1'), s('0'), sel('f10', '1', BIN_OPTS, 'F row 10'), sel('in5', '1', MUX_RUDIMENTARY_OPTS, 'Input5', { prefix: 'Input5 =', rowSpan: 2 })],
            [s('1'), s('0'), s('1'), s('1'), sel('f11', '1', BIN_OPTS, 'F row 11')],
            [s('1'), s('1'), s('0'), s('0'), sel('f12', '0', BIN_OPTS, 'F row 12'), sel('in6', '0', MUX_RUDIMENTARY_OPTS, 'Input6', { prefix: 'Input6 =', rowSpan: 2 })],
            [s('1'), s('1'), s('0'), s('1'), sel('f13', '0', BIN_OPTS, 'F row 13')],
            [s('1'), s('1'), s('1'), s('0'), sel('f14', '1', BIN_OPTS, 'F row 14'), sel('in7', "D'", MUX_RUDIMENTARY_OPTS, 'Input7', { prefix: 'Input7 =', rowSpan: 2 })],
            [s('1'), s('1'), s('1'), s('1'), sel('f15', '0', BIN_OPTS, 'F row 15')],
          ],
        },
      ],
      explanation:
        "Grouping rows by (A,B,C) pairs (D=0, D=1): (1,1)→1, (1,1)→1, (0,1)→D, (0,1)→D, (0,1)→D, (1,1)→1, (0,0)→0, (1,0)→D'.",
    },

    // Question 18 (5.00 marks)
    {
      id: 'uts23-q18',
      number: 18,
      maxMarks: 5,
      topic: '4-Bit Full Adder-Subtractor',
      blocks: [
        {
          type: 'text',
          text: "Mengacu pada gambar 4-bit Full Adder-Subtractor di bawah ini. Isilah nilai-nilai biner (0 atau 1) yang relevan untuk melakukan proses pengurangan 2's complement S = A - B dimana A = 0101, B = 0010.",
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/uts2023/p11_obj171_1056x490.png',
              alt: '4-bit Full Adder-Subtractor with XOR gates, control signal S, carries C0..C4, and outputs S0..S3',
              maxWidth: '540px',
            },
          ],
        },
        {
          type: 'table',
          compact: true,
          rows: [
            [
              s(''),
              txt('a3', '0', 'A3', { prefix: 'A3 =' }),
              txt('a2', '1', 'A2', { prefix: 'A2 =' }),
              txt('a1', '0', 'A1', { prefix: 'A1 =' }),
              txt('a0', '1', 'A0', { prefix: 'A0 =' }),
              s(''),
            ],
            [
              s(''),
              txt('b3', '0', 'B3', { prefix: 'B3 =' }),
              txt('b2', '0', 'B2', { prefix: 'B2 =' }),
              txt('b1', '1', 'B1', { prefix: 'B1 =' }),
              txt('b0', '0', 'B0', { prefix: 'B0 =' }),
              txt('ctrl_s', '1', 'Control S', { prefix: 'S =' }),
            ],
            [
              s(''),
              txt('y3', '1', 'Y3', { prefix: 'Y3 =' }),
              txt('y2', '1', 'Y2', { prefix: 'Y2 =' }),
              txt('y1', '0', 'Y1', { prefix: 'Y1 =' }),
              txt('y0', '1', 'Y0', { prefix: 'Y0 =' }),
              s(''),
            ],
            [
              s(''),
              txt('x3', '0', 'X3', { prefix: 'X3 =' }),
              txt('x2', '1', 'X2', { prefix: 'X2 =' }),
              txt('x1', '0', 'X1', { prefix: 'X1 =' }),
              txt('x0', '1', 'X0', { prefix: 'X0 =' }),
              s(''),
            ],
            [
              txt('c4', '1', 'C4', { prefix: 'C4 =' }),
              txt('c3', '1', 'C3', { prefix: 'C3 =' }),
              txt('c2', '0', 'C2', { prefix: 'C2 =' }),
              txt('c1', '1', 'C1', { prefix: 'C1 =' }),
              txt('c0', '1', 'C0', { prefix: 'C0 =' }),
              s(''),
            ],
            [
              s(''),
              txt('s3', '0', 'S3', { prefix: 'S3 =' }),
              txt('s2', '0', 'S2', { prefix: 'S2 =' }),
              txt('s1', '1', 'S1', { prefix: 'S1 =' }),
              txt('s0', '1', 'S0', { prefix: 'S0 =' }),
              s(''),
            ],
          ],
        },
      ],
      explanation:
        'For subtraction S = 1 (so C0 = 1), Y = B ⊕ 1 = 1101, X = A = 0101. Adding X + Y + C0 = 0101 + 1101 + 1 produces carries C4..C0 = 11011 and sum S3..S0 = 0011 (+3).',
    },

    // Question 19 (5.00 marks)
    {
      id: 'uts23-q19',
      number: 19,
      maxMarks: 5,
      topic: "Optimal POS with Don't Cares",
      blocks: [
        {
          type: 'text',
          text: 'Tentukan bentuk Product of Sum (POS) optimum dari fungsi boolean F(a,b,c,d) = Σm(0,4,6,10,11,12,13), d = Σm(2,9,15)',
        },
        {
          type: 'choice',
          id: 'pos_q19',
          mode: 'single',
          prompt: 'Select one:',
          options: [
            "F = (a'+d)(a+b+c')(a'+b+c)",
            "F = (a+d')(a+b'+c)(a'+b'+c')",
            "F = (a+d')(a'+b+c)(a'+b'+c')",
            "F = (a'+d')(a'+b+c')(a+b+c)",
          ],
          correctOptions: ["F = (a+d')(a'+b+c)(a'+b'+c')"],
        },
      ],
      explanation:
        "Zero minterms are m(1,3,5,7,8,14) with don't cares d(2,9,15). Grouping zeros gives a'd → (a+d'), ab'c' (+m9) → (a'+b+c), and abc (+m15) → (a'+b'+c').",
    },

    // Question 20 (5.00 marks)
    {
      id: 'uts23-q20',
      number: 20,
      maxMarks: 5,
      topic: 'Floating-Point Multiplication & IEEE-754 Encoding',
      blocks: [
        {
          type: 'text',
          text: 'Lakukan perkalian 2 buah bilangan Floating Point berikut ini:',
        },
        {
          type: 'table',
          compact: true,
          rows: [
            [s(''), s(''), s(''), s(''), s('+ 1.', { bold: true }), s('1', { bold: true }), s('1', { bold: true }), s('1', { bold: true }), s('*'), s('2^12')],
            [s(''), s(''), s(''), s('×', { bold: true }), s('- 1.', { bold: true }), s('0', { bold: true }), s('1', { bold: true }), s('1', { bold: true }), s('*'), s('2^10')],
            [s(''), s(''), s(''), s(''), txt('p1_3', '1', 'Partial product 1 bit 3', { width: 'xxs' }), txt('p1_2', '1', 'Partial product 1 bit 2', { width: 'xxs' }), txt('p1_1', '1', 'Partial product 1 bit 1', { width: 'xxs' }), txt('p1_0', '1', 'Partial product 1 bit 0', { width: 'xxs' }), s(''), s('')],
            [s(''), s(''), s(''), txt('p2_3', '1', 'Partial product 2 bit 3', { width: 'xxs' }), txt('p2_2', '1', 'Partial product 2 bit 2', { width: 'xxs' }), txt('p2_1', '1', 'Partial product 2 bit 1', { width: 'xxs' }), txt('p2_0', '1', 'Partial product 2 bit 0', { width: 'xxs' }), s(''), s(''), s('')],
            [s(''), s(''), txt('p3_3', '0', 'Partial product 3 bit 3', { width: 'xxs' }), txt('p3_2', '0', 'Partial product 3 bit 2', { width: 'xxs' }), txt('p3_1', '0', 'Partial product 3 bit 1', { width: 'xxs' }), txt('p3_0', '0', 'Partial product 3 bit 0', { width: 'xxs' }), s(''), s(''), s(''), s('')],
            [s('+'), txt('p4_3', '1', 'Partial product 4 bit 3', { width: 'xxs' }), txt('p4_2', '1', 'Partial product 4 bit 2', { width: 'xxs' }), txt('p4_1', '1', 'Partial product 4 bit 1', { width: 'xxs' }), txt('p4_0', '1', 'Partial product 4 bit 0', { width: 'xxs' }), s(''), s(''), s(''), s(''), s('')],
            [
              txt('sum_7', '1', 'Product integer bit 1', { width: 'xxs', acceptedAnswers: ['-1'] }),
              txt('sum_6', '0', 'Product integer bit 0', { width: 'xxs' }),
              txt('sum_5', '1', 'Product fraction bit 1', { width: 'xxs', prefix: '.' }),
              txt('sum_4', '0', 'Product fraction bit 2', { width: 'xxs' }),
              txt('sum_3', '0', 'Product fraction bit 3', { width: 'xxs' }),
              txt('sum_2', '1', 'Product fraction bit 4', { width: 'xxs' }),
              txt('sum_1', '0', 'Product fraction bit 5', { width: 'xxs' }),
              txt('sum_0', '1', 'Product fraction bit 6', { width: 'xxs' }),
              s('*'),
              txt('sum_exp', '22', 'Unnormalized exponent', { width: 'xxs', prefix: '2^' }),
            ],
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Hasil perkalian setelah dinormalisasi adalah =' },
                { type: 'field', field: { id: 'norm_mant', kind: 'text', answer: '-1.0100101', width: 'md', ariaLabel: 'Normalized significand' } },
                { type: 'text', text: '* 2^', mono: true },
                { type: 'field', field: { id: 'norm_exp', kind: 'text', answer: '23', width: 'xs', ariaLabel: 'Normalized exponent in decimal' } },
                { type: 'text', text: '(write the exponent in decimal)' },
              ],
            },
          ],
        },
        {
          type: 'text',
          text: 'Hasil perkalian ditulis sebagai bilangan IEEE-754 akan memiliki:',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Sign bit =' },
                { type: 'field', field: { id: 'ieee_sign', kind: 'text', answer: '1', width: 'xs', ariaLabel: 'IEEE-754 sign bit' } },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Biased Exponent =' },
                { type: 'field', field: { id: 'ieee_exp', kind: 'text', answer: '10010110', width: 'md', ariaLabel: 'IEEE-754 8-bit biased exponent' } },
              ],
            },
            {
              bullet: true,
              segments: [
                { type: 'text', text: 'Fraction =' },
                { type: 'field', field: { id: 'ieee_frac', kind: 'text', answer: '01001010000000000000000', width: 'lg', ariaLabel: 'IEEE-754 23-bit fraction' } },
              ],
            },
          ],
        },
      ],
      explanation:
        '1.111_2 × 1.011_2 = 10.100101_2 and 2^12 × 2^10 = 2^22. With opposite signs, normalizing shifts right by 1: -1.0100101 × 2^23. In IEEE-754 single precision: Sign = 1, Biased Exponent = 127 + 23 = 150 = 10010110_2, and 23-bit Fraction = 01001010000000000000000.',
    },

    // Question 21 (1.00 mark)
    {
      id: 'uts23-q21',
      number: 21,
      maxMarks: 1,
      topic: 'Floating-Point Excess-N Bias',
      blocks: [
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                {
                  type: 'text',
                  text: 'Sebuah bilangan 18-bit Floating Point memiliki 12 bit mantissa. Nilai exponent-nya dinyatakan oleh bilangan Excess-N, dimana N adalah bias yang dalam hal ini bernilai =',
                },
                { type: 'field', field: { id: 'bias_n', kind: 'text', answer: '15', width: 'xs', ariaLabel: 'Excess-N bias value' } },
                { type: 'text', text: '.' },
              ],
            },
          ],
        },
      ],
      explanation:
        'Exponent bits = 18 - 1 (sign) - 12 (mantissa) = 5 bits. Standard Excess-N bias = 2^(5-1) - 1 = 15.',
    },

    // Question 22 (5.00 marks)
    {
      id: 'uts23-q22',
      number: 22,
      maxMarks: 5,
      topic: 'Decoder, Multiplexer & 4-Bit Parallel Adder',
      blocks: [
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/uts2023/p12_obj184_433x333.png',
              alt: 'Combinational circuit with 2x4 Decoder, Mux 1, Mux 2, and 4-bit parallel adder',
              maxWidth: '420px',
            },
          ],
        },
        {
          type: 'text',
          text: 'Pada gambar di atas, Mux 1, Mux 2, dan Decoder masing-masing memiliki masukan sesuai dengan nilai yang tertera. Berapa keluaran dari S (Sum) dan Cout dari 4-bit parallel adder pada rangkaian di atas?',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'S =', bold: true },
                { type: 'field', field: { id: 'sum_val', kind: 'text', answer: '1111', width: 'sm', ariaLabel: '4-bit Sum S' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Cout =', bold: true },
                { type: 'field', field: { id: 'cout_val', kind: 'text', answer: '0', width: 'xs', ariaLabel: 'Carry out Cout' } },
              ],
            },
          ],
        },
      ],
      explanation:
        'Decoder input S1S0 = 10 sets output 2 = 1 and outputs 0,1,3 = 0. Thus Mux 1 select is 00 (selecting X = 1100) and Mux 2 select is 10 (selecting Y = 0011). Adding X + Y + Cin = 1100 + 0011 + 0 yields S = 1111 and Cout = 0.',
    },

    // Question 23 (5.00 marks)
    {
      id: 'uts23-q23',
      number: 23,
      maxMarks: 5,
      topic: 'Hamming Error-Correcting Code',
      blocks: [
        {
          type: 'text',
          text: 'Di bawah ini adalah sebuah Hamming code word yang menggunakan even-parity bits. Posisi bit pertama ada di bit paling kiri (Most Significant Bit / MSB).',
        },
        {
          type: 'text',
          text: '0000010110',
          variant: 'code',
        },
        {
          type: 'text',
          text: 'Untuk menentukan apakah ada error dalam Hamming code word di atas, lengkapilah pengecekan parity bits dari Hamming code word tersebut berikut ini.',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Parity bit position 1:' },
                { type: 'field', field: { id: 'p1', kind: 'select', options: PARITY_OPTS, answer: 'odd', width: 'sm', ariaLabel: 'Parity check at position 1' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Parity bit position 2:' },
                { type: 'field', field: { id: 'p2', kind: 'select', options: PARITY_OPTS, answer: 'odd', width: 'sm', ariaLabel: 'Parity check at position 2' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Parity bit position 4:' },
                { type: 'field', field: { id: 'p4', kind: 'select', options: PARITY_OPTS, answer: 'odd', width: 'sm', ariaLabel: 'Parity check at position 4' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Parity bit position 8:' },
                { type: 'field', field: { id: 'p8', kind: 'select', options: PARITY_OPTS, answer: 'even', width: 'sm', ariaLabel: 'Parity check at position 8' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: 'Dari hasil pengecekan parity bits di atas, dapat diketahui bahwa' },
                { type: 'field', field: { id: 'err_pos', kind: 'select', options: HAMMING_ERR_OPTS, answer: 'ada error di bit ke-7', width: 'md', ariaLabel: 'Detected Hamming error position' } },
                { type: 'text', text: 'dalam Hamming code word di atas.' },
              ],
            },
          ],
        },
      ],
      explanation:
        'Numbering bits 1..10 from MSB (0,0,0,0,0,1,0,1,1,0): P1 covers {1,3,5,7,9} → 1 one (odd); P2 covers {2,3,6,7,10} → 1 one (odd); P4 covers {4,5,6,7} → 1 one (odd); P8 covers {8,9,10} → 2 ones (even). Syndrome P8P4P2P1 = 0111_2 = 7, so bit 7 has an error.',
    },

    // Question 24 (3.00 marks)
    {
      id: 'uts23-q24',
      number: 24,
      maxMarks: 3,
      topic: 'Boolean Algebra Laws',
      blocks: [
        {
          type: 'text',
          text: 'Lengkapilah penyederhanaan persamaan Boolean di bawah ini dengan nama hukum Aljabar Boolean yang digunakan di setiap langkahnya,',
        },
        {
          type: 'text',
          text: "F(a,b,c) = a'.b'.c+a'.b'.c'",
          variant: 'code',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: "= a'.b'.(c+c')", mono: true },
                { type: 'field', field: { id: 'law1', kind: 'select', options: BOOLEAN_LAW_OPTS, answer: 'distributive law', width: 'md', ariaLabel: 'Boolean law step 1' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: "= a'.b'.1", mono: true },
                { type: 'field', field: { id: 'law2', kind: 'select', options: BOOLEAN_LAW_OPTS, answer: 'inverse law', width: 'md', ariaLabel: 'Boolean law step 2' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: "= a'.b'", mono: true },
                { type: 'field', field: { id: 'law3', kind: 'select', options: BOOLEAN_LAW_OPTS, answer: 'identity law', width: 'md', ariaLabel: 'Boolean law step 3' } },
              ],
            },
          ],
        },
      ],
      explanation:
        "Factoring a'b' uses the distributive law, replacing (c+c') with 1 uses the inverse (complement) law, and simplifying a'b'·1 to a'b' uses the identity law.",
    },

    // Question 25 (5.00 marks)
    {
      id: 'uts23-q25',
      number: 25,
      maxMarks: 5,
      topic: 'Canonical Product of Maxterms',
      blocks: [
        {
          type: 'text',
          text: "Manakah bentuk Product of Maxterms dari F(x,y,z) = xz+x'y'?",
        },
        {
          type: 'choice',
          id: 'pom_q25',
          mode: 'single',
          prompt: 'Select one:',
          options: [
            "F(x,y,z) = (x+y+z)(x+y'+z)(x'+y+z)(x'+y+z')",
            "F(x,y,z) = (x+y+z)(x+y+z')(x'+y+z)(x'+y'+z)",
            "F(x,y,z) = (x+y+z)(x+y'+z)(x'+y'+z)(x'+y'+z')",
            "F(x,y,z) = (x+y'+z)(x+y'+z')(x'+y+z)(x'+y'+z)",
          ],
          correctOptions: ["F(x,y,z) = (x+y'+z)(x+y'+z')(x'+y+z)(x'+y'+z)"],
        },
      ],
      explanation:
        "xz + x'y' covers minterms m(0,1,5,7), so its maxterms are M(2,3,4,6) = (x+y'+z)(x+y'+z')(x'+y+z)(x'+y'+z).",
    },

    // Question 26 (3.00 marks)
    {
      id: 'uts23-q26',
      number: 26,
      maxMarks: 3,
      topic: 'Decimal to Hexadecimal (Repeated Division)',
      blocks: [
        {
          type: 'text',
          text: 'Convert bilangan desimal 6572 ke hexadecimal dengan menggunakan "repeated devision by 16" berikut ini:',
        },
        {
          type: 'table',
          compact: true,
          headers: [[{ label: '' }, { label: 'Bilangan' }, { label: 'Sisa (desimal)' }, { label: 'Sisa (Hexa)' }]],
          rows: [
            [s(''), s('6572', { bold: true }), s(''), s('')],
            [s(':16'), txt('q1', '410', 'Quotient 1', { width: 'sm' }), txt('r1d', '12', 'Remainder 1 decimal'), txt('r1h', 'C', 'Remainder 1 hex')],
            [s(':16'), txt('q2', '25', 'Quotient 2', { width: 'sm' }), txt('r2d', '10', 'Remainder 2 decimal'), txt('r2h', 'A', 'Remainder 2 hex')],
            [s(':16'), txt('q3', '1', 'Quotient 3', { width: 'sm' }), txt('r3d', '9', 'Remainder 3 decimal'), txt('r3h', '9', 'Remainder 3 hex')],
            [s(':16'), txt('q4', '0', 'Quotient 4', { width: 'sm' }), txt('r4d', '1', 'Remainder 4 decimal'), txt('r4h', '1', 'Remainder 4 hex')],
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: '(6572)_10 = (', bold: true },
                { type: 'field', field: { id: 'hex_res', kind: 'text', answer: '19AC', width: 'sm', ariaLabel: 'Hexadecimal result for 6572' } },
                { type: 'text', text: ')_16', bold: true },
              ],
            },
          ],
        },
      ],
      explanation:
        '6572 = 410×16 + 12 (C); 410 = 25×16 + 10 (A); 25 = 1×16 + 9 (9); 1 = 0×16 + 1 (1). Reading remainders bottom-up gives 19AC_16.',
    },

    // Question 27 (1.00 mark)
    {
      id: 'uts23-q27',
      number: 27,
      maxMarks: 1,
      topic: 'Octal to Decimal Conversion',
      blocks: [
        {
          type: 'text',
          text: 'Konversikan bilangan Octal berikut ini ke bilangan desimal:',
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: '(567.3)_8 = 5 * 8^', bold: true },
                { type: 'field', field: { id: 'e2', kind: 'text', answer: '2', width: 'xs', ariaLabel: 'Power of 8 for digit 5' } },
                { type: 'text', text: '+ 6 * 8^', mono: true },
                { type: 'field', field: { id: 'e1', kind: 'text', answer: '1', width: 'xs', ariaLabel: 'Power of 8 for digit 6' } },
                { type: 'text', text: '+ 7 * 8^', mono: true },
                { type: 'field', field: { id: 'e0', kind: 'text', answer: '0', width: 'xs', ariaLabel: 'Power of 8 for digit 7' } },
                { type: 'text', text: '+ 3 * 8^', mono: true },
                { type: 'field', field: { id: 'em1', kind: 'text', answer: '-1', width: 'xs', ariaLabel: 'Power of 8 for digit 3' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: '=', mono: true },
                { type: 'field', field: { id: 'v2', kind: 'text', answer: '320', width: 'sm', ariaLabel: 'Value of 5*8^2' } },
                { type: 'text', text: '+', mono: true },
                { type: 'field', field: { id: 'v1', kind: 'text', answer: '48', width: 'sm', ariaLabel: 'Value of 6*8^1' } },
                { type: 'text', text: '+', mono: true },
                { type: 'field', field: { id: 'v0', kind: 'text', answer: '7', width: 'sm', ariaLabel: 'Value of 7*8^0' } },
                { type: 'text', text: '+', mono: true },
                { type: 'field', field: { id: 'vm1', kind: 'text', answer: '0.375', width: 'sm', ariaLabel: 'Value of 3*8^-1' } },
              ],
            },
            {
              segments: [
                { type: 'text', text: '= (', mono: true },
                { type: 'field', field: { id: 'dec_res', kind: 'text', answer: '375.375', width: 'md', ariaLabel: 'Final decimal value' } },
                { type: 'text', text: ')_10', mono: true },
              ],
            },
          ],
        },
      ],
      explanation:
        '5×64 + 6×8 + 7×1 + 3×0.125 = 320 + 48 + 7 + 0.375 = 375.375_10.',
    },

    // Question 28 (1.00 mark)
    {
      id: 'uts23-q28',
      number: 28,
      maxMarks: 1,
      topic: 'Demultiplexer Select Lines',
      blocks: [
        {
          type: 'text',
          text: 'Berapa jumlah bit Select Line yang diperlukan oleh 1-to-4 Demultiplexer?',
        },
        {
          type: 'choice',
          id: 'demux_sel',
          mode: 'single',
          prompt: 'Select one:',
          options: ['3', '2', '4', '1'],
          correctOptions: ['2'],
        },
      ],
      explanation:
        'A 1-to-4 Demultiplexer has 4 = 2^2 outputs, requiring log2(4) = 2 select lines.',
    },

    // Question 29 (5.00 marks)
    {
      id: 'uts23-q29',
      number: 29,
      maxMarks: 5,
      topic: 'Octal Multiplication',
      blocks: [
        {
          type: 'text',
          text: 'Lakukanlah perkalian bilangan oktal X dan Y di bawah ini.',
        },
        {
          type: 'table',
          compact: true,
          rows: [
            [s('X', { bold: true }), s(''), s(''), s('5', { bold: true }), s('4', { bold: true }), s('2', { bold: true })],
            [s('Y', { bold: true }), s(''), s('×'), s(''), s('3', { bold: true }), s('3', { bold: true })],
            [s(''), s(''), txt('p1_3', '2', 'Partial product 1 digit 3', { width: 'xxs' }), txt('p1_2', '0', 'Partial product 1 digit 2', { width: 'xxs' }), txt('p1_1', '4', 'Partial product 1 digit 1', { width: 'xxs' }), txt('p1_0', '6', 'Partial product 1 digit 0', { width: 'xxs' })],
            [s('+'), txt('p2_3', '2', 'Partial product 2 digit 3', { width: 'xxs' }), txt('p2_2', '0', 'Partial product 2 digit 2', { width: 'xxs' }), txt('p2_1', '4', 'Partial product 2 digit 1', { width: 'xxs' }), txt('p2_0', '6', 'Partial product 2 digit 0', { width: 'xxs' }), s('')],
            [s(''), txt('res_4', '2', 'Final octal digit 4', { width: 'xxs' }), txt('res_3', '2', 'Final octal digit 3', { width: 'xxs' }), txt('res_2', '5', 'Final octal digit 2', { width: 'xxs' }), txt('res_1', '2', 'Final octal digit 1', { width: 'xxs' }), txt('res_0', '6', 'Final octal digit 0', { width: 'xxs' })],
          ],
        },
      ],
      explanation:
        'In base 8: 542_8 × 3 = 2046_8 (2×3=6; 4×3=12=14_8; 5×3+1=16=20_8). Adding 2046_8 + 20460_8 in octal yields 22526_8.',
    },

    // Question 30 (3.00 marks)
    {
      id: 'uts23-q30',
      number: 30,
      maxMarks: 3,
      topic: '4×16 Decoder & OR Gate to Optimal POS',
      blocks: [
        {
          type: 'text',
          text: 'Tuliskan fungsi POS optimum, F(A,B,C,D), dari keluaran rangkaian yang menggunakan decoder 4x16 dan gerbang OR berikut:',
        },
        {
          type: 'image',
          images: [
            {
              src: '/assets/diagrams/uts2023/p14_obj201_779x509.png',
              alt: '4x16 decoder with outputs 1, 5, 9, 11, 13 connected to an OR gate producing F',
              maxWidth: '460px',
            },
          ],
        },
        {
          type: 'text',
          text: 'CATATAN:',
          variant: 'note',
          bullets: [
            'Variabel ditulis dengan huruf besar',
            'Gunakan "+" untuk OR dan "." untuk AND',
            "Tulis jawaban tanpa spasi. Contoh: (A+B').(B+C')",
          ],
        },
        {
          type: 'inline_cloze',
          lines: [
            {
              segments: [
                { type: 'text', text: 'Answer:' },
                {
                  type: 'field',
                  field: {
                    id: 'pos_q30',
                    kind: 'text',
                    answer: "D.(A+C').(B'+C')",
                    booleanEquiv: { vars: ['A', 'B', 'C', 'D'] },
                    width: 'lg',
                    ariaLabel: 'Optimal POS expression for F(A,B,C,D)',
                  },
                },
              ],
            },
          ],
        },
      ],
      explanation:
        "The OR gate collects decoder minterms m(1,5,9,11,13). Grouping the 11 zeros on the K-Map gives D' (all even minterms), A'C (m2,3,6,7), and BC (m6,7,14,15), yielding optimal POS F = D.(A+C').(B'+C').",
    },

    // Question 31 (1.00 mark)
    {
      id: 'uts23-q31',
      number: 31,
      maxMarks: 1,
      topic: '4-Input Priority Encoder',
      blocks: [
        {
          type: 'text',
          text: 'Ada sebuah priority encoder dengan 4 input (D3, D2, D1, D0) dan 3 output (A1, A0, dan V) dengan A1 sebagai MSB dan V sebagai indikator bahwa setidaknya ada satu input yang bernilai 1. Jika output A = 10 dan V = 1, maka pilihlah semua kemungkinan inputnya:',
        },
        {
          type: 'choice',
          id: 'priority_enc',
          mode: 'multi',
          options: [
            '0000',
            '0011',
            '1000',
            '1100',
            '0001',
            '0101',
            '1001',
            '0100',
            '0111',
            '1011',
            '1111',
            '1010',
            '1110',
            '0010',
            '0110',
            '1101',
          ],
          correctOptions: ['0100', '0101', '0110', '0111'],
        },
      ],
      explanation:
        'Output A1A0 = 10 (decimal 2) with V = 1 occurs whenever D2 is the highest-priority active input, meaning D3 = 0, D2 = 1, and D1,D0 are don\'t cares: 0100, 0101, 0110, 0111.',
    },

    // Question 32 (3.00 marks)
    {
      id: 'uts23-q32',
      number: 32,
      maxMarks: 3,
      topic: '4-Digit Octal Addition',
      blocks: [
        {
          type: 'text',
          text: 'Lakukan penjumlahan 4-bit bilangan Octal X dan Y di bawah ini.',
        },
        {
          type: 'text',
          text: 'Catatan: Z adalah carry, Sum adalah hasil penjumlahan. Isilah semua cell kosong dengan bilangan Octal.',
          variant: 'note',
        },
        {
          type: 'table',
          compact: true,
          rows: [
            [s('Z', { bold: true }), s(''), txt('z3', '0', 'Carry Z3', { width: 'xxs' }), txt('z2', '0', 'Carry Z2', { width: 'xxs' }), txt('z1', '1', 'Carry Z1', { width: 'xxs' }), txt('z0', '0', 'Carry Z0', { width: 'xxs' })],
            [s('X', { bold: true }), s(''), s('1', { bold: true }), s('7', { bold: true }), s('1', { bold: true }), s('7', { bold: true })],
            [s('Y', { bold: true }), s('+'), s('2', { bold: true }), s('0', { bold: true }), s('2', { bold: true }), s('3', { bold: true })],
            [s('Sum', { bold: true }), txt('s4', '0', 'Sum overflow digit', { width: 'xxs' }), txt('s3', '3', 'Sum digit 3', { width: 'xxs' }), txt('s2', '7', 'Sum digit 2', { width: 'xxs' }), txt('s1', '4', 'Sum digit 1', { width: 'xxs' }), txt('s0', '2', 'Sum digit 0', { width: 'xxs' })],
          ],
        },
      ],
      explanation:
        'Right to left in base 8: 7+3 = 10 = 12_8 (write 2, carry 1); 1+2+1 = 4 (carry 0); 7+0+0 = 7 (carry 0); 1+2+0 = 3 (carry 0). Thus Z = 0,0,1,0 and Sum = 03742_8.',
    },
  ],
};
