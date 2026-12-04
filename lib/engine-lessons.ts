import { companyAssetsLesson } from './accounting/company-assets';
import { companyAccountsLesson } from './accounting/company-accounts';
import { readingProfitLesson } from './accounting/reading-profit';
import { whenASaleCountsLesson } from './accounting/when-a-sale-counts';
import type { LessonDefinition } from './lesson-engine';

export const engineLessons: readonly LessonDefinition[] = [companyAccountsLesson, whenASaleCountsLesson, readingProfitLesson, companyAssetsLesson];

export function findEngineLesson(lessonId: string) {
  return engineLessons.find(({ id }) => id === lessonId);
}
