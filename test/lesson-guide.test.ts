import assert from 'node:assert/strict';
import test from 'node:test';
import { lessonSteps } from '../lib/lesson';
import { lessonGuideParts, lessonGuideSteps, lessonGuideStepNames } from '../lib/lesson-guide';

test('a Lesson is described as four steps, ending with the checkpoint', () => {
  assert.deepEqual(lessonGuideSteps.map(({ name }) => name), ['Goal', 'Example', 'Experiment', 'Checkpoint']);
  assert.equal(lessonGuideStepNames(), 'Goal, Example, Experiment and Checkpoint');
});

test('the described steps are the steps the Lesson workspace moves through, in order', () => {
  assert.deepEqual(lessonGuideSteps.map(({ id }) => id), lessonSteps.filter((step) => step !== 'review'));
});

test('a Lesson has two parts: the Tutor, then the Widgets', () => {
  assert.deepEqual(lessonGuideParts.map(({ title }) => title), ['The Tutor explains', 'You move the Widgets']);
});
