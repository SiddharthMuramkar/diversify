import assert from 'node:assert/strict';
import test from 'node:test';
import { findClass, findLesson } from '../lib/catalogue';
import { catalogueAvailability, classMenuEntries, lessonAvailability } from '../lib/class-menu';
import { classHref, lessonHref, navCurrent } from '../lib/site-nav';

test('the Classes menu lists all five Classes in order, each with its link and how many Lessons are Available', () => {
  assert.deepEqual(classMenuEntries(), [
    { number: 1, title: 'Numbers and stats', href: '/classes/numbers-and-stats', availability: '0 of 6 Lessons available' },
    { number: 2, title: 'Basics of finance', href: '/classes/basics-of-finance', availability: '1 of 6 Lessons available' },
    { number: 3, title: 'Corporate finance and valuation', href: '/classes/corporate-finance-and-valuation', availability: '0 of 7 Lessons available' },
    { number: 4, title: 'Diversification', href: '/classes/diversification', availability: '0 of 7 Lessons available' },
    { number: 5, title: 'Money in the real world', href: '/classes/money-in-the-real-world', availability: '0 of 6 Lessons available' },
  ]);
});

test('a link to the page being viewed is marked as the current page', () => {
  assert.equal(navCurrent('/classes', '/classes'), 'page');
  assert.equal(navCurrent('/about', '/about'), 'page');
  assert.equal(navCurrent('/', '/'), 'page');
  assert.equal(navCurrent('/classes/basics-of-finance', '/classes/basics-of-finance'), 'page');
  assert.equal(navCurrent('/about', '/about/'), 'page');
});

test('a link to the section that holds the page being viewed is marked current, but not as the page', () => {
  assert.equal(navCurrent('/classes', '/classes/basics-of-finance'), 'true');
  assert.equal(navCurrent('/classes', '/classes/basics-of-finance/present-value'), 'true');
  assert.equal(navCurrent('/classes/basics-of-finance', '/classes/basics-of-finance/present-value'), 'true');
});

test('a link is not current when the page is elsewhere, even if the addresses start alike', () => {
  assert.equal(navCurrent('/classes', '/'), undefined);
  assert.equal(navCurrent('/about', '/classes'), undefined);
  assert.equal(navCurrent('/', '/about'), undefined);
  assert.equal(navCurrent('/', '/classes/basics-of-finance/present-value'), undefined);
  assert.equal(navCurrent('/classes', '/classes-and-more'), undefined);
  assert.equal(navCurrent('/classes/diversification', '/classes/basics-of-finance'), undefined);
  assert.equal(navCurrent('/classes/basics-of-finance', '/classes'), undefined);
});

test('a Class and a Lesson each have one address, built from their slugs', () => {
  const basics = findClass('basics-of-finance');
  const presentValue = findLesson('basics-of-finance', 'present-value');
  const lastLesson = findLesson('money-in-the-real-world', 'reading-financial-news');
  assert.ok(basics && presentValue && lastLesson);
  assert.equal(classHref(basics), '/classes/basics-of-finance');
  assert.equal(lessonHref(presentValue), '/classes/basics-of-finance/present-value');
  assert.equal(lessonHref(lastLesson), '/classes/money-in-the-real-world/reading-financial-news');
});

test('a Class says how many of its Lessons are Available in one fixed wording', () => {
  const basics = findClass('basics-of-finance');
  const diversification = findClass('diversification');
  assert.ok(basics && diversification);
  assert.equal(lessonAvailability(basics), '1 of 6 Lessons available');
  assert.equal(lessonAvailability(diversification), '0 of 7 Lessons available');
});

test('the catalogue total is one sentence, counted from the catalogue', () => {
  assert.equal(catalogueAvailability(), '1 of 32 Lessons available across 5 Classes');
});
