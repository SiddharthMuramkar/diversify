import { listClasses, nearestAvailableLesson } from './catalogue';
import { catalogueAvailability } from './class-menu';
import { lessonPosition } from './class-pages';
import { classLink, lessonClassLink, lessonHref, type ClassLink } from './site-nav';

// What the landing page reads from the Class catalogue. Nothing here names a
// Class by its slug for a link: the first Class is the first in the
// catalogue, and the Lesson to try is whichever one is Available. Reads the
// catalogue, so call it on the server.

export type LandingCalls = {
  /** Where "start learning" leads: the first Class on the path. */
  firstClass: ClassLink;
  /** The Available Lesson nearest the start of the path, if there is one. */
  availableLesson: { position: string; title: string; href: string } | undefined;
  /** "1 of 32 Lessons available across 5 Classes". */
  total: string;
};

export function landingCalls(): LandingCalls {
  const classes = listClasses();
  const lessons = classes.flatMap((classEntry) => classEntry.lessons);
  const [firstClass] = classes;
  const [firstLesson] = lessons;
  if (!firstClass || !firstLesson) throw new Error('The Class catalogue is empty.');
  const available = nearestAvailableLesson(firstLesson);
  return {
    firstClass: classLink(firstClass),
    availableLesson: available && { position: lessonPosition(available), title: available.title, href: lessonHref(available) },
    total: catalogueAvailability(),
  };
}

// The four Widgets on the landing page, in the order they are shown. Each
// belongs to the Class that teaches its idea; `lessonSlug` is the Lesson that
// ties it there, so the Class is looked up, not written twice.
const slots = [
  { id: 'present-value', lessonSlug: 'present-value' },
  { id: 'compound-growth', lessonSlug: 'compound-growth' },
  { id: 'basis-points', lessonSlug: 'basis-points' },
  { id: 'diversification', lessonSlug: 'two-investments' },
] as const;

export type LandingWidgetId = (typeof slots)[number]['id'];

export type LandingWidgetSlot = {
  id: LandingWidgetId;
  /** The Class that teaches the Widget's idea. */
  classLink: ClassLink;
};

export function landingWidgetSlots(): LandingWidgetSlot[] {
  const lessons = listClasses().flatMap((classEntry) => classEntry.lessons);
  return slots.map(({ id, lessonSlug }) => {
    const lesson = lessons.find(({ slug }) => slug === lessonSlug);
    if (!lesson) throw new Error(`The landing Widget "${id}" points at a Lesson that is not in the Class catalogue: "${lessonSlug}".`);
    return { id, classLink: lessonClassLink(lesson) };
  });
}
