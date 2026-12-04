import { listClasses, nearestAvailableLesson } from './catalogue';
import { lessonPosition } from './class-pages';
import { classHref, lessonHref } from './site-nav';

// What the landing page reads from the Class catalogue. Nothing here names a
// Class by its slug for a link: the first Class is the first in the
// catalogue, and the Lesson to try is whichever one is Available. Reads the
// catalogue, so call it on the server.

export type LandingCalls = {
  /** Where "start learning" leads: the first Class on the path. */
  firstClass: { number: number; title: string; href: string };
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
    firstClass: { number: firstClass.number, title: firstClass.title, href: classHref(firstClass) },
    availableLesson: available && { position: lessonPosition(available), title: available.title, href: lessonHref(available) },
    total: `${lessons.filter(({ status }) => status === 'Available').length} of ${lessons.length} Lessons available across ${classes.length} Classes`,
  };
}

// The four Widgets on the landing page, in the order they are shown. Each
// belongs to the Class that teaches its idea; `lessonSlug` is the Lesson that
// ties it there, so the Class is looked up, not written twice.
const slots = [
  { id: 'present-value', label: 'Present value', lessonSlug: 'present-value', teaser: 'Move the interest rate and see what a payment five years away is worth today.' },
  { id: 'compound-growth', label: 'Compound growth', lessonSlug: 'compound-growth', teaser: 'Change the rate and the number of years, and watch growth build on itself.' },
  { id: 'basis-points', label: 'Basis points', lessonSlug: 'basis-points', teaser: 'Turn basis points into percent and see what a small change does to a loan.' },
  { id: 'diversification', label: 'Two-asset diversification', lessonSlug: 'two-investments', teaser: 'Mix two investments and see the risk of the pair fall below the risk of either.' },
] as const;

export type LandingWidgetId = (typeof slots)[number]['id'];

export type LandingWidgetSlot = {
  id: LandingWidgetId;
  /** The idea, in two or three words. */
  label: string;
  /** One sentence on what the visitor moves and what answers. */
  teaser: string;
  classNumber: number;
  classTitle: string;
  classHref: string;
};

export function landingWidgetSlots(): LandingWidgetSlot[] {
  const lessons = listClasses().flatMap((classEntry) => classEntry.lessons);
  return slots.map(({ id, label, lessonSlug, teaser }) => {
    const lesson = lessons.find(({ slug }) => slug === lessonSlug);
    if (!lesson) throw new Error(`The landing Widget "${id}" points at a Lesson that is not in the Class catalogue: "${lessonSlug}".`);
    return {
      id,
      label,
      teaser,
      classNumber: lesson.classNumber,
      classTitle: lesson.classTitle,
      classHref: classHref({ slug: lesson.classSlug }),
    };
  });
}
