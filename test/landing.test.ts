import assert from 'node:assert/strict';
import test from 'node:test';
import { landingCalls, landingWidgetSlots } from '../lib/landing';
import { BRAND_TAGLINE_SENTENCES } from '../lib/brand';

test('the landing page starts a visitor at Topic 1 and offers the Available Lesson', () => {
  assert.deepEqual(landingCalls(), {
    firstTopic: { number: 1, title: 'Numbers and stats', href: '/topics/numbers-and-stats' },
    availableLesson: {
      position: 'Topic 2 · Lesson 2',
      title: 'What is future money worth today?',
      href: '/topics/basics-of-finance/present-value',
    },
    total: '1 of 40 Lessons available across 5 Topics',
  });
});

test('the landing page has four Widget slots, each tied to its Topic', () => {
  assert.deepEqual(landingWidgetSlots(), [
    { id: 'present-value', topicLink: { number: 2, title: 'Basics of finance', href: '/topics/basics-of-finance' } },
    { id: 'compound-growth', topicLink: { number: 2, title: 'Basics of finance', href: '/topics/basics-of-finance' } },
    { id: 'basis-points', topicLink: { number: 5, title: 'Money in the real world', href: '/topics/money-in-the-real-world' } },
    { id: 'diversification', topicLink: { number: 4, title: 'Diversification', href: '/topics/diversification' } },
  ]);
});

test('the tagline splits into its two sentences, one per line', () => {
  assert.deepEqual(BRAND_TAGLINE_SENTENCES, ['Learn how money works.', 'Then learn to diversify.']);
});
