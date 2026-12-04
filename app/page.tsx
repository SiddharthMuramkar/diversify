import type { Metadata } from 'next';
import LessonWorkspace from './lesson-workspace';
import { BRAND_NAME } from '@/lib/brand';
import { lessonDefinition } from '@/lib/lesson';
import { getViewer, isLocalLesson } from '@/lib/server/auth';
import { SIGN_IN_HREF } from '@/lib/site-nav';

export const dynamic = 'force-dynamic';

// The root layout's title template only reaches pages in child segments, and
// this page shares the root segment, so it spells the full title out.
export const metadata: Metadata = {
  title: { absolute: `${lessonDefinition.title} · ${BRAND_NAME}` },
  description: 'Explore what a future payment is worth today in an interactive finance lesson.',
};

export default async function Home() {
  const viewer = await getViewer();
  return (
    <LessonWorkspace
      authenticated={Boolean(viewer)}
      authEnabled={!isLocalLesson()}
      signInPath={SIGN_IN_HREF}
    />
  );
}
