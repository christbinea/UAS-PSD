export type InputWidth = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';

export interface BooleanEquivConfig {
  /** Variable names in truth-table order, e.g. ['QA', 'QB'] or ['X', 'Q1', 'Q0'] */
  vars: string[];
  /** Optional minterm indices where output is don't-care (X) */
  dontCares?: number[];
}

export interface FieldSpec {
  id: string;
  kind: 'text' | 'select';
  options?: string[];
  answer: string;
  acceptedAnswers?: string[];
  booleanEquiv?: BooleanEquivConfig;
  /** Fields sharing an unorderedGroup (e.g. two terms of a sum A + B) can be entered in any order */
  unorderedGroup?: string;
  prefix?: string;
  placeholder?: string;
  width?: InputWidth;
  weight?: number;
  /** Accessible label for screen readers & testing */
  ariaLabel: string;
  /** If true, compare case-sensitively (default false) */
  caseSensitive?: boolean;
}

export interface TableHeaderCell {
  label: string;
  colSpan?: number;
  rowSpan?: number;
}

export type TableBodyCell =
  | {
      type: 'static';
      text: string;
      align?: 'left' | 'center' | 'right';
      bold?: boolean;
      mono?: boolean;
      subtle?: boolean;
      colSpan?: number;
      rowSpan?: number;
    }
  | {
      type: 'field';
      field: FieldSpec;
      colSpan?: number;
      rowSpan?: number;
    };

export interface TableBlock {
  type: 'table';
  caption?: string;
  headers?: TableHeaderCell[][];
  rows: TableBodyCell[][];
  compact?: boolean;
}

export interface KMapCard {
  title: string;
  cornerLabel?: string;
  colHeaders: string[];
  rowHeaders: string[];
  cells: FieldSpec[][];
  equationLabel?: string;
  equationField?: FieldSpec;
}

export interface KMapGroupBlock {
  type: 'kmap_group';
  maps: KMapCard[];
}

export type InlineSegment =
  | { type: 'text'; text: string; bold?: boolean; italic?: boolean; mono?: boolean }
  | { type: 'field'; field: FieldSpec };

export interface InlineClozeBlock {
  type: 'inline_cloze';
  lines: {
    bullet?: boolean;
    numbered?: string;
    segments: InlineSegment[];
  }[];
}

export interface ImageItem {
  src: string;
  alt: string;
  caption?: string;
  maxWidth?: string;
}

export interface ImageBlock {
  type: 'image';
  images: ImageItem[];
  sideBySide?: boolean;
}

export interface TextBlock {
  type: 'text';
  text: string;
  variant?: 'body' | 'note' | 'subheading' | 'code';
  bullets?: string[];
  numbered?: string[];
}

export interface MatchingBlock {
  type: 'matching';
  rows: {
    prompt?: string;
    image?: ImageItem;
    field: FieldSpec;
  }[];
}

export interface ChoiceBlock {
  type: 'choice';
  id: string;
  mode: 'single' | 'multi';
  prompt?: string;
  options: string[];
  correctOptions: string[];
  weight?: number;
}

export type QuestionBlock =
  | TextBlock
  | ImageBlock
  | InlineClozeBlock
  | TableBlock
  | KMapGroupBlock
  | MatchingBlock
  | ChoiceBlock;

export interface QuizQuestion {
  id: string;
  number: number;
  maxMarks: number;
  topic: string;
  blocks: QuestionBlock[];
  explanation: string;
}

export type ExamId = 'uas-2025' | 'uas-2024' | 'uas-2022' | 'uts-2023';

export interface ExamData {
  id: ExamId;
  shortTitle: string;
  title: string;
  course: string;
  term: string;
  examDate: string;
  durationMinutes: number;
  totalMarks: number;
  questions: QuizQuestion[];
}

/** Stored user answers per question: fieldId -> string, or choiceId -> string[] */
export type QuestionAnswers = Record<string, string | string[]>;
export type ExamAnswers = Record<string, QuestionAnswers>;

export interface FieldGrade {
  id: string;
  correct: boolean;
  userValue: string | string[];
  expectedDisplay: string;
  weight: number;
  earnedWeight: number;
}

export interface QuestionGrade {
  questionId: string;
  earnedMarks: number;
  maxMarks: number;
  status: 'correct' | 'partial' | 'incorrect' | 'unanswered';
  fieldGrades: Record<string, FieldGrade>;
  correctCount: number;
  totalItems: number;
}
