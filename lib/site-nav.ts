import type { ClassEntry, LessonEntry } from './catalogue';

// Every page address the frame links to is built here, so a link and the
// route it leads to cannot drift apart. This file imports only types from
// the Class catalogue, so client components can use it without pulling the
// catalogue's copy into the browser.
export const HOME_HREF = '/';
export const CLASSES_HREF = '/classes';
export const ABOUT_HREF = '/about';
export const SIGN_IN_HREF = '/auth/sign-in';
export const SIGN_UP_HREF = `${SIGN_IN_HREF}?mode=signup`;

export function classHref(classEntry: Pick<ClassEntry, 'slug'>) {
  return `${CLASSES_HREF}/${classEntry.slug}`;
}

export function lessonHref(lesson: Pick<LessonEntry, 'classSlug' | 'slug'>) {
  return `${CLASSES_HREF}/${lesson.classSlug}/${lesson.slug}`;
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
