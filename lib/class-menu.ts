import { availableLessonCount, listClasses, type ClassEntry } from './catalogue';
import { classHref } from './site-nav';

// One row of the Classes menu. Plain data, so a server component can hand
// the five rows to a client component without sending the whole catalogue.
export type ClassMenuEntry = {
  number: number;
  title: string;
  href: string;
  availability: string;
};

// The line shown beside a Class wherever its progress is summed up.
export function lessonAvailability(classEntry: ClassEntry) {
  return `${availableLessonCount(classEntry)} of ${classEntry.lessons.length} Lessons available`;
}

// What the Classes menu shows, in catalogue order.
export function classMenuEntries(): ClassMenuEntry[] {
  return listClasses().map((classEntry) => ({
    number: classEntry.number,
    title: classEntry.title,
    href: classHref(classEntry),
    availability: lessonAvailability(classEntry),
  }));
}
