import { statements } from '../lesson-engine';
import type { EventWidget, TimelineWidget } from '../lesson-engine';

export function accountsAt(openingCash: number, events: TimelineWidget['events'], date: number) {
  let cash = openingCash;
  let sales = 0;
  for (const event of events.slice(0, date)) {
    cash += event.cash;
    sales += event.sales;
  }
  return { cash, sales };
}

export function financedOven(cost: number, loan: number) {
  return { assets: cost, liabilities: loan, equity: cost - loan };
}

export function statementEffects(effects: EventWidget['events'][number]['effects']) {
  return statements.filter((statement) => effects[statement] !== null);
}

export function recordCafeSale(sale: number, paidPercent: number, ingredientCost: number) {
  const cash = sale * paidPercent / 100;
  return { profit: sale - ingredientCost, receivables: sale - cash, cash };
}
