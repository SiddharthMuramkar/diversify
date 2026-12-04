import assert from 'node:assert/strict';
import test from 'node:test';
import { findLesson, listClasses } from '../lib/catalogue';

test('the catalogue lists the five Classes in the agreed order', () => {
  assert.deepEqual(listClasses().map(({ number, title, slug }) => [number, title, slug]), [
    [1, 'Numbers and stats', 'numbers-and-stats'],
    [2, 'Basics of finance', 'basics-of-finance'],
    [3, 'Corporate finance and valuation', 'corporate-finance-and-valuation'],
    [4, 'Diversification', 'diversification'],
    [5, 'Money in the real world', 'money-in-the-real-world'],
  ]);
});

test('"What is future money worth today?" is Class 2 · Lesson 1, with id present-value and status Available', () => {
  const lesson = findLesson('basics-of-finance', 'present-value');
  assert.ok(lesson);
  assert.deepEqual(
    [lesson.title, lesson.id, lesson.status, lesson.classNumber, lesson.number],
    ['What is future money worth today?', 'present-value', 'Available', 2, 1],
  );
});

test('each Class holds its agreed number of Lessons', () => {
  assert.deepEqual(listClasses().map(({ title, lessons }) => [title, lessons.length]), [
    ['Numbers and stats', 6],
    ['Basics of finance', 6],
    ['Corporate finance and valuation', 7],
    ['Diversification', 7],
    ['Money in the real world', 6],
  ]);
});

test('Class 5 covers basis points, money, central banks, politics, governance and financial news', () => {
  assert.deepEqual(listClasses()[4].lessons.map(({ slug }) => slug), [
    'basis-points',
    'where-money-comes-from',
    'central-banks-and-interest-rates',
    'politics-and-markets',
    'corporate-governance',
    'reading-financial-news',
  ]);
});
