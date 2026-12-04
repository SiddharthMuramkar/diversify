import type { ReactNode } from 'react';
import type { TopicLink } from './site-nav';

// The Lessons whose workspace (Tutor and Widgets) has been built.
//
// Making a Lesson Available takes two steps: build its workspace and add its
// id here, then flip its Lesson status in the Topic catalogue. The Lesson
// page picks the workspace by this id, and a test fails if an Available
// Lesson has no entry.
export const lessonWorkspaceIds = ['present-value'] as const;

export type LessonWorkspaceId = (typeof lessonWorkspaceIds)[number];

// What the Lesson page hands every Lesson workspace.
export type LessonWorkspaceProps = {
  authenticated: boolean;
  authEnabled: boolean;
  signInPath: string;
  nextLessonHref?: string;
  // The top of the Tutor pane: the "Topic N · Lesson M" line and the Lesson
  // title, as the page's h1 with the id "lesson-title". The page renders it
  // from the Topic catalogue, so the catalogue's copy stays on the server.
  heading: ReactNode;
  // The Lesson's Topic, for the eyebrow of its Widgets.
  topicLink: TopicLink;
};

export function hasLessonWorkspace(lessonId: string): lessonId is LessonWorkspaceId {
  return (lessonWorkspaceIds as readonly string[]).includes(lessonId);
}
