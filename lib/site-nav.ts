import { availableLessonCount, listClasses, type ClassEntry } from './catalogue';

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
    href: `/classes/${classEntry.slug}`,
    availability: lessonAvailability(classEntry),
  }));
}

// The value for a link's aria-current attribute, or undefined when the link
// does not lead to where the visitor is.
export type NavCurrent = 'page' | 'true' | undefined;

function withoutTrailingSlash(path: string) {
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

export function navCurrent(href: string, pathname: string): NavCurrent {
  const path = withoutTrailingSlash(pathname);
  if (path === href) return 'page';
  // Home holds every page, so it is only ever current as the page itself.
  if (href !== '/' && path.startsWith(`${href}/`)) return 'true';
  return undefined;
}
