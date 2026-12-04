import assert from 'node:assert/strict';
import test from 'node:test';
import { findClass, findLesson } from '../lib/catalogue';
import { classTrail, classesTrail, lessonPosition, lessonTrail } from '../lib/class-pages';

test('a Lesson’s position reads "Class N · Lesson M", from its place in the catalogue', () => {
  assert.equal(lessonPosition(findLesson('basics-of-finance', 'present-value')!), 'Class 2 · Lesson 1');
  assert.equal(lessonPosition(findLesson('money-in-the-real-world', 'reading-financial-news')!), 'Class 5 · Lesson 6');
  assert.equal(findClass('diversification')!.lessons.map(lessonPosition).at(-1), 'Class 4 · Lesson 7');
});

test('the breadcrumb trail steps down from the Classes index to the Class, then to the Lesson', () => {
  assert.deepEqual(classesTrail(), [{ label: 'Classes', href: '/classes' }]);
  assert.deepEqual(classTrail(findClass('diversification')!), [
    { label: 'Classes', href: '/classes' },
    { label: 'Diversification', href: '/classes/diversification' },
  ]);
  assert.deepEqual(lessonTrail(findLesson('basics-of-finance', 'present-value')!), [
    { label: 'Classes', href: '/classes' },
    { label: 'Basics of finance', href: '/classes/basics-of-finance' },
    { label: 'What is future money worth today?', href: '/classes/basics-of-finance/present-value' },
  ]);
});
