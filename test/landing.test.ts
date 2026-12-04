import assert from 'node:assert/strict';
import test from 'node:test';
import { landingCalls, landingWidgetSlots } from '../lib/landing';

test('the landing page starts a visitor at Class 1 and offers the Available Lesson', () => {
  assert.deepEqual(landingCalls(), {
    firstClass: { number: 1, title: 'Numbers and stats', href: '/classes/numbers-and-stats' },
    availableLesson: {
      position: 'Class 2 · Lesson 1',
      title: 'What is future money worth today?',
      href: '/classes/basics-of-finance/present-value',
    },
    total: '1 of 32 Lessons available across 5 Classes',
  });
});

test('the landing page has four Widget slots, each labelled and tied to its Class', () => {
  assert.deepEqual(
    landingWidgetSlots().map(({ id, label, classNumber, classTitle, classHref }) => ({ id, label, classNumber, classTitle, classHref })),
    [
      { id: 'present-value', label: 'Present value', classNumber: 2, classTitle: 'Basics of finance', classHref: '/classes/basics-of-finance' },
      { id: 'compound-growth', label: 'Compound growth', classNumber: 1, classTitle: 'Numbers and stats', classHref: '/classes/numbers-and-stats' },
      { id: 'basis-points', label: 'Basis points', classNumber: 5, classTitle: 'Money in the real world', classHref: '/classes/money-in-the-real-world' },
      { id: 'diversification', label: 'Two-asset diversification', classNumber: 4, classTitle: 'Diversification', classHref: '/classes/diversification' },
    ],
  );
});

test('every Widget slot says in one sentence what the visitor will move', () => {
  for (const slot of landingWidgetSlots()) {
    assert.match(slot.teaser, /\.$/, `${slot.id} has a teaser sentence`);
  }
});
