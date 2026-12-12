import { exam2025 } from './exam2025';
import { exam2024 } from './exam2024';
import { exam2022 } from './exam2022';
import { uts2023 } from './uts2023';
import type { ExamData } from '../types/quiz';

export const EXAMS: ExamData[] = [exam2025, exam2024, exam2022, uts2023];

export function getExamById(id: string): ExamData {
  return EXAMS.find((e) => e.id === id) ?? exam2025;
}
