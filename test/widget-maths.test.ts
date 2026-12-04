import assert from 'node:assert/strict';
import test from 'node:test';
import {
  bpsToPercent, compoundGrowth, growthOnGrowth, formatCorrelation, formatPercent, formatRupees0, interestForBps, percentToBps,
  portfolioVolatilityBps, presentValuePaise,
} from '../lib/widget-maths';

// Weight of the first asset in whole percent, volatilities in basis points, correlation in hundredths.
const volatility = (weightA: number, volABps: number, volBBps: number, correlation: number) =>
  portfolioVolatilityBps({ weightAPercent: weightA, volABps, volBBps, correlationHundredths: correlation });

test('compound growth matches the time-value golden value', () => {
  const amount = compoundGrowth(1_00_000, 800, 10);
  assert.equal(Math.round(amount * 100), 2_15_89_250);
  assert.equal(formatRupees0(amount), '₹2,15,892');
});

test('compound growth leaves the sum unchanged at 0% or after 0 years, and grows it every year', () => {
  assert.equal(compoundGrowth(1_00_000, 0, 30), 1_00_000);
  assert.equal(compoundGrowth(1_00_000, 1200, 0), 1_00_000);
  assert.deepEqual([1, 2, 3].map((years) => compoundGrowth(1_00_000, 1000, years).toFixed(2)), ['110000.00', '121000.00', '133100.00']);
});

test('growth on growth is what compounding adds beyond simple yearly growth', () => {
  const extra = growthOnGrowth(1_00_000, 800, 10);
  assert.equal(Math.round(extra * 100), 35_89_250);
  assert.equal(formatRupees0(extra), '₹35,892');
  assert.equal(growthOnGrowth(1_00_000, 800, 1), 0);
  assert.equal(growthOnGrowth(1_00_000, 0, 30), 0);
  assert.equal(growthOnGrowth(1_00_000, 1000, 2).toFixed(2), '1000.00');
});

test('basis points convert to percent and back exactly', () => {
  assert.deepEqual([0, 1, 7, 25, 35, 100, 850].map(bpsToPercent), [0, 0.01, 0.07, 0.25, 0.35, 1, 8.5]);
  assert.deepEqual([0, 0.01, 0.07, 0.25, 0.35, 0.29, 1, 8.5].map(percentToBps), [0, 1, 7, 25, 35, 29, 100, 850]);
});

test('a change in basis points changes a year of interest on a sample loan', () => {
  assert.deepEqual([0, 1, 25, 35, 100].map((bps) => interestForBps(50_00_000, bps)), [0, 500, 12_500, 17_500, 50_000]);
  assert.equal(formatRupees0(interestForBps(50_00_000, 25)), '₹12,500');
});

test('with all the money in one asset, the portfolio has that asset’s volatility', () => {
  for (const correlation of [-100, 0, 100]) {
    assert.equal(volatility(100, 2000, 1000, correlation), 2000);
    assert.equal(volatility(0, 2000, 1000, correlation), 1000);
  }
});

test('at correlation 1 the volatility is the weighted average, so mixing removes no risk', () => {
  assert.equal(volatility(50, 2000, 3000, 100), 2500);
  assert.equal(volatility(50, 2000, 2000, 100), 2000);
});

test('at correlation 0 a 50/50 mix is less volatile than either asset', () => {
  assert.equal(volatility(50, 2000, 2000, 0).toFixed(4), '1414.2136');
  assert.equal(volatility(50, 2000, 1000, 0).toFixed(4), '1118.0340');
});

test('at correlation −1 the right mix cancels the risk to exactly zero, never NaN or below zero', () => {
  assert.equal(volatility(50, 2000, 2000, -100), 0);
  assert.equal(volatility(75, 1000, 3000, -100), 0);
  assert.equal(volatility(25, 1000, 3000, -100), 2000);
  for (let weight = 0; weight <= 100; weight += 5) {
    for (const [volA, volB] of [[1000, 3000], [2000, 2000], [500, 4500], [1800, 1200]]) {
      const result = volatility(weight, volA, volB, -100);
      assert.ok(result >= 0, `weight ${weight}, ${volA}/${volB}: ${result}`);
    }
  }
});

test('display formats round only at the end: rupees, percent and correlation', () => {
  assert.deepEqual([0, 75, 1_00_000, 2_15_892.4997, 91_666.67].map(formatRupees0), ['₹0', '₹75', '₹1,00,000', '₹2,15,892', '₹91,667']);
  assert.equal(formatRupees0(-75), '−₹75');
  assert.deepEqual([-0, -0.0001, -0.4].map(formatRupees0), ['₹0', '₹0', '₹0']);
  assert.deepEqual([[25, 2], [7, 2], [100, 2], [800, 0], [1250, 0]].map(([bps, digits]) => formatPercent(bps, digits)), ['0.25%', '0.07%', '1.00%', '8%', '13%']);
  assert.deepEqual([1118.034, 1414.2136, 2000, 0].map((bps) => formatPercent(bps, 1)), ['11.2%', '14.1%', '20.0%', '0.0%']);
  assert.deepEqual([-100, -50, 0, 30, 100].map(formatCorrelation), ['−1.0', '−0.5', '0.0', '0.3', '1.0']);
});

test('the landing present value reuses the Lesson maths: ₹1,10,000 in one year', () => {
  assert.deepEqual([1000, 2000, 0].map((rate) => formatRupees0(presentValuePaise(1_10_00_000, rate) / 100)), ['₹1,00,000', '₹91,667', '₹1,10,000']);
});

test('lower correlation always means lower portfolio volatility for a mix', () => {
  const results = [100, 50, 0, -50, -100].map((correlation) => volatility(60, 2000, 1500, correlation));
  for (let index = 1; index < results.length; index += 1) assert.ok(results[index] < results[index - 1]);
});
