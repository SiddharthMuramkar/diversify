import { availableLessonCount, listClasses, type ClassEntry } from './catalogue';
import { classLink, type ClassLink } from './site-nav';

// One row of the Classes menu. Plain data, so a server component can hand
// the five rows to a client component without sending the whole catalogue.
export type ClassMenuEntry = ClassLink & { availability: string };

// The line shown beside a Class wherever its progress is summed up.
export function lessonAvailability(classEntry: ClassEntry) {
  return `${availableLessonCount(classEntry)} of ${classEntry.lessons.length} Lessons available`;
}

// The same count for the whole catalogue, in the one sentence every page uses:
// "1 of 32 Lessons available across 5 Classes".
export function catalogueAvailability() {
  const classes = listClasses();
  const lessons = classes.flatMap((classEntry) => classEntry.lessons);
  const available = classes.reduce((sum, classEntry) => sum + availableLessonCount(classEntry), 0);
  return `${available} of ${lessons.length} Lessons available across ${classes.length} Classes`;
}

// What the Classes menu shows, in catalogue order.
export function classMenuEntries(): ClassMenuEntry[] {
  return listClasses().map((classEntry) => ({ ...classLink(classEntry), availability: lessonAvailability(classEntry) }));
}
