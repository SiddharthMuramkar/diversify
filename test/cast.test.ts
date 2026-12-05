import assert from 'node:assert/strict';
import test from 'node:test';
import { cast, type CastFigure, type CastSource } from '../lib/accounting/cast';

test('the bank shows interest, deposits, and loans in its own statement lines', () => {
  const bank = cast.find((company) => company.role === 'bank');
  assert.ok(bank?.kind === 'bank');
  assert.equal(bank.income.interestEarned.crore, 348_615);
  assert.equal(bank.income.interestPaid.crore, 185_491);
  assert.equal(bank.balance.closing.deposits.crore, 3_099_638);
  assert.equal(bank.balance.closing.loans.crore, 3_050_783);
  assert.ok(!('grossProfit' in bank.income));
});

test('the seven Cast roles use the same financial year', () => {
  assert.deepEqual(cast.map((company) => company.role).sort(), [
    'ageing', 'bank', 'commodity-producer', 'drug-maker', 'growing', 'mature', 'young',
  ]);
  assert.equal(new Set(cast.map((company) => company.id)).size, 7);
  assert.deepEqual([...new Set(cast.map((company) => company.financialYear))], ['2025–26']);
});

test('the Cast has a cited market value for each company at year-end', () => {
  for (const company of cast) {
    assert.ok(company.extras.marketValue, `${company.name} has no year-end market value`);
    assert.ok(company.extras.marketValue.crore > 0, company.name);
  }
});

test('Swiggy raised ₹10,000 crore from issuing equity shares', () => {
  const swiggy = cast.find((company) => company.id === 'swiggy');
  assert.equal(swiggy?.extras.equityRaised?.crore, 10_000);
});

test('Tata Steel reports when its borrowing principal is due', () => {
  const tataSteel = cast.find((company) => company.id === 'tata-steel');
  const maturities = tataSteel?.extras.borrowingMaturities;
  assert.ok(tataSteel && maturities);
  const principalDue = maturities.periods.map(({ principal }) => principal.crore);
  assert.deepEqual(principalDue, [21_205, 18_237, 4_064, 9_146, 7_571, 24_809]);
  reconciles(tataSteel.balance.closing.borrowings.crore,
    [...principalDue, -maturities.capitalisedTransactionCosts.crore], 'Carrying amount of borrowings');
});

test('Sun Pharma provides five years of reported research spending', () => {
  const drugMaker = cast.find((company) => company.role === 'drug-maker');
  assert.deepEqual(drugMaker?.extras.researchHistory?.map(({ financialYear, figure }) => [
    financialYear,
    figure.crore,
  ]), [
    ['2021–22', 2_219],
    ['2022–23', 2_368],
    ['2023–24', 3_178],
    ['2024–25', 3_248],
    ['2025–26', 3_554],
  ]);
  assert.equal(drugMaker?.extras.researchSpending?.crore, 3_554);
});

function reconciles(total: number, terms: readonly number[], label: string) {
  const sum = terms.reduce((sum, term) => sum + term, 0);
  // Every displayed amount, including the total, can differ by half a crore.
  const tolerance = Math.floor((terms.length + 1) / 2);
  assert.ok(Math.abs(total - sum) <= tolerance, `${label}: ${total} vs ${sum}`);
}

function validSource(source: CastSource) {
  assert.equal(new URL(source.url).protocol, 'https:');
  assert.match(source.fetchedOn, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(source.fetchedOn).toISOString().slice(0, 10), source.fetchedOn);
}

function validPage(page: number) {
  assert.ok(Number.isInteger(page) && page > 0, `Invalid PDF page ${page}`);
}

for (const company of cast) {
  test(`${company.name} balances at both dates in whole crore`, () => {
    for (const date of ['opening', 'closing'] as const) {
      const label = `${company.name} ${date}`;
      const totals = company.balance[date];
      assert.equal(totals.totalAssets.crore, totals.totalLiabilitiesAndEquity.crore, label);

      if (company.kind === 'bank') {
        const b = company.balance[date];
        reconciles(b.totalAssets.crore, [
          b.cash.crore, b.investments.crore, b.loans.crore, b.fixedAssets.crore, b.otherAssets.crore,
        ], `${label} assets`);
        reconciles(b.totalLiabilitiesAndEquity.crore, [
          b.deposits.crore, b.borrowings.crore, b.otherLiabilities.crore, b.policyholdersFunds.crore, b.equity.crore,
        ], `${label} liabilities and equity`);
      } else {
        const b = company.balance[date];
        assert.ok(b.otherCurrentLiabilities.crore <= b.otherLiabilities.crore, `${label} other current liabilities`);
        reconciles(b.totalAssets.crore, [
          b.cash.crore, b.receivables.crore, b.inventory.crore,
          b.propertyPlantEquipment.crore, b.goodwill.crore, b.otherAssets.crore,
        ], `${label} assets`);
        reconciles(b.totalLiabilitiesAndEquity.crore, [
          b.payables.crore, b.otherLiabilities.crore, b.borrowings.crore, b.leaseDebt.crore, b.equity.crore,
        ], `${label} liabilities and equity`);
      }
    }
  });

  test(`${company.name} reconciles opening and closing cash`, () => {
    const { operating, investing, financing, otherMovements, openingCash, closingCash } = company.cashFlow;
    const movements = [operating.crore, investing.crore, financing.crore];
    if (otherMovements) movements.push(otherMovements.crore);
    reconciles(closingCash.crore, [openingCash.crore, ...movements], 'Closing cash');
  });

  test(`${company.name} reconciles its profit subtotals`, () => {
    if (company.kind === 'bank') {
      const s = company.income;
      reconciles(s.netInterestIncome.crore, [s.interestEarned.crore, -s.interestPaid.crore], 'Net interest income');
      reconciles(s.netProfit.crore, [
        s.netInterestIncome.crore, s.otherIncome.crore, -s.operatingExpenses.crore, -s.provisions.crore, -s.tax.crore,
      ], 'Net profit before minority interest');
      reconciles(s.profitAttributableToGroup.crore, [s.netProfit.crore, -s.minorityInterest.crore], 'Group net profit');
    } else {
      const s = company.income;
      reconciles(s.grossProfit.crore, [s.sales.crore, -s.costOfSales.crore], 'Gross profit');
      reconciles(s.operatingProfit.crore, [s.grossProfit.crore, -s.otherOperatingCosts.crore], 'Operating profit');
      const steps = [s.operatingProfit.crore, s.otherIncome.crore, -s.interest.crore, -s.tax.crore];
      if (s.otherProfitAdjustments) steps.push(s.otherProfitAdjustments.crore);
      reconciles(s.netProfit.crore, steps, 'Net profit');
    }
  });

  test(`${company.name} cites every figure to a dated source and page`, () => {
    const { interestPaid, adjustedProfit, researchHistory, borrowingMaturities, workingCapitalAdjustments, ...extras } = company.extras;
    const figures: (CastFigure | undefined)[] = [
      ...Object.values(company.income),
      ...Object.values(company.balance.opening),
      ...Object.values(company.balance.closing),
      ...Object.values(company.cashFlow),
      ...Object.values(extras),
      ...Object.values(workingCapitalAdjustments ?? {}),
      interestPaid?.figure,
      adjustedProfit?.figure,
      ...(researchHistory?.map(({ figure }) => figure) ?? []),
      ...(borrowingMaturities?.periods.map(({ principal }) => principal) ?? []),
      borrowingMaturities?.capitalisedTransactionCosts,
    ];

    validSource(company.report);
    assert.ok(company.roleEvidence.length > 0);
    for (const evidence of company.roleEvidence) {
      validPage(evidence.page);
      assert.ok(evidence.detail.trim());
    }
    for (const figure of figures) {
      if (!figure) continue;
      assert.ok(Number.isSafeInteger(figure.crore), `Non-whole crore value ${figure.crore}`);
      validSource(figure.source ?? company.report);
      validPage(figure.page);
      figure.additionalPages?.forEach(validPage);
      if (figure.supportingSource) {
        validSource(figure.supportingSource);
        assert.ok(figure.supportingSource.locator.trim());
      }
    }
  });
}
