import assert from 'node:assert/strict';
import test from 'node:test';
import { listClasses } from '../lib/catalogue';
import { hasLessonWorkspace, lessonWorkspaceIds } from '../lib/lesson-workspaces';

const lessons = listClasses().flatMap((classEntry) => classEntry.lessons);

test('every Available Lesson in the catalogue has a workspace to open', () => {
  const missing = lessons.filter((lesson) => lesson.status === 'Available' && !hasLessonWorkspace(lesson.id)).map((lesson) => lesson.id);
  assert.deepEqual(missing, [], 'Build the workspace and register it in lib/lesson-workspaces.ts before flipping a Lesson to Available');
});

test('every registered workspace belongs to a Lesson in the catalogue', () => {
  const ids = lessons.map((lesson) => lesson.id);
  assert.deepEqual(lessonWorkspaceIds.filter((id) => !ids.includes(id)), []);
});

test('the present-value Lesson has a workspace, and an unknown Lesson has none', () => {
  assert.equal(hasLessonWorkspace('present-value'), true);
  assert.equal(hasLessonWorkspace('percentages'), false);
  assert.equal(hasLessonWorkspace('toString'), false);
});
