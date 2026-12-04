import LessonWorkspace from './lesson-workspace';
import { getViewer, isLocalLesson } from '@/lib/server/auth';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const viewer = await getViewer();
  return (
    <LessonWorkspace
      authenticated={Boolean(viewer)}
      authEnabled={!isLocalLesson()}
      userLabel={viewer?.label}
      signInPath="/auth/sign-in"
    />
  );
}
