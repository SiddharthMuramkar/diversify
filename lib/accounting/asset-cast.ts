import type { CastCompany } from './cast';
import type { CompanyAssetsWidget } from '../lesson-engine';

const line = (label: string, value: number, tone: 'primary' | 'reference' | 'neutral') => ({ label, value, tone });
const chart = (label: string, ...segments: ReturnType<typeof line>[]) => ({ label, segments });

export function getCastAssets(company: CastCompany, focus: CompanyAssetsWidget['variant']) {
  const sheet = company.balance.closing;
  const assets = sheet.totalAssets.crore;
  const equity = sheet.equity.crore;
  const source = { label: `Balance sheet · PDF p. ${sheet.totalAssets.page}`, href: `${company.report.url}#page=${sheet.totalAssets.page}` };

  if (focus === 'snapshot') {
    return {
      source,
      stacks: [
        chart('Total assets', line('Total assets', assets, 'reference')),
        chart('Liabilities and equity',
          line('Liabilities', sheet.totalLiabilitiesAndEquity.crore - equity, 'primary'),
          line('Equity', equity, 'neutral')),
      ],
      explanation: 'Both sides of the consolidated balance sheet describe the same group on 31 March 2026. Liabilities are the part of the total left after equity.',
    };
  }

  if (company.kind === 'bank') {
    const { cash, investments, loans, fixedAssets, otherAssets } = company.balance.closing;
    const rounding = assets - cash.crore - investments.crore - loans.crore - fixedAssets.crore - otherAssets.crore;
    switch (focus) {
      case 'sort': return {
        source,
        stacks: [chart('Bank assets',
          line('Cash and bank balances', cash.crore, 'reference'),
          line('Investments', investments.crore, 'neutral'),
          line('Advances (loans)', loans.crore, 'primary'),
          line('Fixed assets', fixedAssets.crore, 'reference'),
          line('Other assets', otherAssets.crore, 'neutral'),
          ...(rounding ? [line('Difference from rounding', rounding, 'neutral')] : []))],
        explanation: 'Banks present assets differently. HDFC Bank lists advances, which are loans customers owe the bank. Its balance sheet uses these categories without a current-assets subtotal.',
      };
      case 'book': return {
        source,
        stacks: [chart('Bank assets', line('Fixed assets', fixedAssets.crore, 'primary'),
          line('Remaining assets', assets - fixedAssets.crore, 'reference'))],
        explanation: 'HDFC Bank reports a line called fixed assets. Its balance sheet gives the amount in the accounts. Buyers’ offers for individual branches or equipment are separate information.',
      };
      case 'goodwill': return {
        source: { label: 'Capital reserve note · PDF p. 530', href: `${company.report.url}#page=530` },
        stacks: [],
        explanation: 'HDFC Bank groups goodwill with capital reserve in the accounts. That combined amount gives a different measure, so this comparison uses the standalone goodwill lines of the other Cast companies.',
      };
    }
  }

  const { currentAssets, propertyPlantEquipment, goodwill } = company.balance.closing;
  switch (focus) {
    case 'sort': return {
      source,
      stacks: [chart('Total assets',
        line('Current assets', currentAssets.crore, 'primary'),
        line('Non-current assets', assets - currentAssets.crore, 'reference'))],
      explanation: 'The current assets subtotal comes from the report. The rest is total assets less current assets. Pick another Cast company to compare the shares at the same year-end.',
    };
    case 'book': return {
      source,
      stacks: [chart('Total assets',
        line(company.id === 'ongc' ? 'Tangible oil and gas assets plus other property, plant and equipment' : 'Property, plant and equipment',
          propertyPlantEquipment.crore, 'primary'),
        line('Remaining assets', assets - propertyPlantEquipment.crore, 'reference'))],
      explanation: 'Compare Tata Steel’s plant with Swiggy’s smaller equipment share. These are reported carrying amounts. The treatment of leased assets can affect how the property, plant and equipment line compares across companies.',
    };
    case 'goodwill': return {
      source,
      stacks: [chart('Total assets',
        line('Goodwill', goodwill.crore, 'primary'),
        line('Remaining assets', assets - goodwill.crore, 'reference'))],
      explanation: company.id === 'hindustan-unilever'
        ? 'Hindustan Unilever has the largest separately shown goodwill balance in the Cast. The amount reflects past purchases. Judging their success takes evidence about what the businesses went on to earn.'
        : 'Goodwill comes from past purchases. Hindustan Unilever has the largest separately shown goodwill balance in the Cast.',
    };
  }
}
