import type { ClassEntry, LessonEntry } from './catalogue';
import { CLASSES_HREF, classHref, lessonHref } from './site-nav';

// The words the Class and Lesson pages share. This file imports only types
// from the Class catalogue, so client components can use it without pulling
// the catalogue's copy into the browser.

// Where a Lesson sits on the path: "Class 2 · Lesson 1".
export function lessonPosition(lesson: Pick<LessonEntry, 'classNumber' | 'number'>) {
  return `Class ${lesson.classNumber} · Lesson ${lesson.number}`;
}

// One step of a breadcrumb trail. The last step is the page being viewed.
export type Crumb = { label: string; href: string };

export function classesTrail(): Crumb[] {
  return [{ label: 'Classes', href: CLASSES_HREF }];
}

export function classTrail(classEntry: Pick<ClassEntry, 'slug' | 'title'>): Crumb[] {
  return [...classesTrail(), { label: classEntry.title, href: classHref(classEntry) }];
}

export function lessonTrail(lesson: Pick<LessonEntry, 'classSlug' | 'classTitle' | 'slug' | 'title'>): Crumb[] {
  return [
    ...classTrail({ slug: lesson.classSlug, title: lesson.classTitle }),
    { label: lesson.title, href: lessonHref(lesson) },
  ];
}
