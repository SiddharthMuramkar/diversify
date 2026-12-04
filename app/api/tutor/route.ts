import { z } from 'zod';
import { LESSON_VERSION, lessonSteps, rateSchema } from '@/lib/lesson';
import { getViewer, isLocalLesson } from '@/lib/server/auth';
import { json, readJson } from '@/lib/server/json';
import { reserveTutorTurn } from '@/lib/server/store';
import { streamTutorReply, MAX_TUTOR_QUESTION_LENGTH } from '@/lib/server/tutor';

export const runtime = 'nodejs';

const tutorRequestSchema = z.strictObject({
  questionId: z.uuid(),
  lessonVersion: z.literal(LESSON_VERSION),
  step: z.enum(lessonSteps),
  rateBps: rateSchema,
  question: z.string().trim().min(1).max(MAX_TUTOR_QUESTION_LENGTH),
});

export async function POST(request: Request) {
  const input = await readJson(request, tutorRequestSchema);
  if (!input) return json({ error: 'Send a valid lesson question.' }, 400);

  if (isLocalLesson()) return streamTutorReply(input, request.signal, null);

  let reservation: Awaited<ReturnType<typeof reserveTutorTurn>>;
  try {
    const viewer = await getViewer();
    if (!viewer) return json({ error: 'Sign in to ask the tutor.' }, 401);
    request.signal.throwIfAborted();
    reservation = await reserveTutorTurn({ userId: viewer.id, questionId: input.questionId });
  } catch {
    return json({ error: 'The tutor is temporarily unavailable. You can continue the lesson.' }, 503);
  }

  if (reservation === 'duplicate') return json({ error: 'This question was already submitted.' }, 409);
  if (reservation === 'limited') return json({ error: 'You’ve used today’s tutor turns. You can continue the lesson.' }, 429);

  return streamTutorReply(input, request.signal);
}
