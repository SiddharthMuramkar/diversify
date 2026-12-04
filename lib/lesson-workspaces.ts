// The Lessons whose workspace (Tutor and Widgets) has been built.
//
// Making a Lesson Available takes two steps: build its workspace and add its
// id here, then flip its Lesson status in the Class catalogue. The Lesson
// page picks the workspace by this id, and a test fails if an Available
// Lesson has no entry.
export const lessonWorkspaceIds = ['present-value'] as const;

export type LessonWorkspaceId = (typeof lessonWorkspaceIds)[number];

export function hasLessonWorkspace(lessonId: string): lessonId is LessonWorkspaceId {
  return (lessonWorkspaceIds as readonly string[]).includes(lessonId);
}
