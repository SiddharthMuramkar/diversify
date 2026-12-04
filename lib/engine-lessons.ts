import { companyAccountsLesson } from './accounting/company-accounts';
import { whenASaleCountsLesson } from './accounting/when-a-sale-counts';
import type { LessonDefinition } from './lesson-engine';

export const engineLessons: readonly LessonDefinition[] = [companyAccountsLesson, whenASaleCountsLesson];

export function findEngineLesson(lessonId: string) {
  return engineLessons.find(({ id }) => id === lessonId);
}
