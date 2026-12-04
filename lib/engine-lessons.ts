import { companyAccountsLesson } from './accounting/company-accounts';
import type { LessonDefinition } from './lesson-engine';

export const engineLessons: readonly LessonDefinition[] = [companyAccountsLesson];

export function findEngineLesson(lessonId: string) {
  return engineLessons.find(({ id }) => id === lessonId);
}
