import assert from 'node:assert/strict';
import test from 'node:test';
import { landingCalls, landingWidgetSlots } from '../lib/landing';
import { BRAND_TAGLINE_SENTENCES } from '../lib/brand';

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

test('the landing page has four Widget slots, each tied to its Class', () => {
  assert.deepEqual(landingWidgetSlots(), [
    { id: 'present-value', classLink: { number: 2, title: 'Basics of finance', href: '/classes/basics-of-finance' } },
    { id: 'compound-growth', classLink: { number: 1, title: 'Numbers and stats', href: '/classes/numbers-and-stats' } },
    { id: 'basis-points', classLink: { number: 5, title: 'Money in the real world', href: '/classes/money-in-the-real-world' } },
    { id: 'diversification', classLink: { number: 4, title: 'Diversification', href: '/classes/diversification' } },
  ]);
});

test('the tagline splits into its two sentences, one per line', () => {
  assert.deepEqual(BRAND_TAGLINE_SENTENCES, ['Learn how money works.', 'Then learn to diversify.']);
});
