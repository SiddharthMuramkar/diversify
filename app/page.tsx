import { redirect } from 'next/navigation';
import { listClasses, nearestAvailableLesson } from '@/lib/catalogue';
import { CLASSES_HREF, lessonHref } from '@/lib/site-nav';

// Temporary: until the landing page is built, the home page sends visitors to
// the Lesson they can take now. It is a temporary redirect (307), so browsers
// do not remember it once the landing page replaces this file.
export default function Home() {
  const lesson = nearestAvailableLesson(listClasses()[0].lessons[0]);
  redirect(lesson ? lessonHref(lesson) : CLASSES_HREF);
}
