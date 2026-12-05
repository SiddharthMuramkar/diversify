import { z } from 'zod';
import { cast } from './accounting/cast';
import { payoutMethods } from './accounting/cash-uses';
import { cashActivities } from './accounting/cash-bridge';
import { sortableLiabilities } from './accounting/liability-maths';
import { marginBases, marginPeriods } from './accounting/margin-scenario';
import { returnYears } from './accounting/return-scenario';
import { debtBases, liquidityBases } from './accounting/debt-scenario';
import { sharePayTreatments, leaseBases } from './accounting/misleading-maths';

const range = z.object({
  min: z.number().int(), max: z.number().int(), step: z.number().int().positive(), initial: z.number().int(),
});
const widgetText = { title: z.string(), setup: z.string() };
export const timelineWidget = z.object({
  ...widgetText, kind: z.literal('timeline'), openingDate: z.iso.date(), openingCash: z.number(),
  events: z.array(z.object({ date: z.iso.date(), label: z.string(), sales: z.number(), cash: z.number() })).readonly(),
});
export const balanceWidget = z.object({
  ...widgetText, kind: z.literal('balance-stack'), cost: z.number().positive(), loan: range,
});
export const statements = ['Balance sheet', 'Income statement', 'Cash flow statement'] as const;
export const eventWidget = z.object({
  ...widgetText, kind: z.literal('event-sorter'), initial: z.string(),
  events: z.array(z.object({
    id: z.string(), label: z.string(), amount: z.number().positive(), explanation: z.string(),
    effects: z.record(z.enum(statements), z.string().nullable()),
  })).readonly(),
});
export const saleWidget = z.object({
  ...widgetText, kind: z.literal('statement-table'), cost: z.number().nonnegative(), sale: range, paid: range,
});
const periodWidgetText = { ...widgetText, kind: z.literal('period-bars') };
export const periodBarsWidget = z.discriminatedUnion('variant', [
  z.object({ ...periodWidgetText, variant: z.literal('sale'), sale: z.number().positive(), late: range }),
  z.object({ ...periodWidgetText, variant: z.literal('flour'), cost: z.number().positive(), sold: range }),
  z.object({ ...periodWidgetText, variant: z.literal('contract'), value: z.number().positive(), years: z.literal(3), advance: range }),
]);
export const costSpreaderWidget = z.object({
  ...widgetText, kind: z.literal('cost-spreader'), cost: z.number().positive(), years: range,
});
const castCompany = z.enum(cast.map(({ id }) => id));
const profitWidgetText = { ...widgetText, kind: z.literal('profit-ladder'), castInitial: castCompany };
export const profitLadderWidget = z.discriminatedUnion('variant', [
  z.object({ ...profitWidgetText, variant: z.literal('gross'), flour: range }),
  z.object({ ...profitWidgetText, variant: z.literal('operating'), staff: range, marketing: range }),
  z.object({ ...profitWidgetText, variant: z.literal('net'), loan: range }),
  z.object({ ...profitWidgetText, variant: z.literal('one-off') }),
]);
const assetWidgetText = { ...widgetText, kind: z.literal('company-assets'), castInitial: castCompany };
export const companyAssetsWidget = z.discriminatedUnion('variant', [
  z.object({ ...assetWidgetText, variant: z.literal('snapshot'), loan: range }),
  z.object({ ...assetWidgetText, variant: z.literal('sort') }),
  z.object({ ...assetWidgetText, variant: z.literal('book'), oven: range, land: range }),
  z.object({ ...assetWidgetText, variant: z.literal('goodwill'), price: range }),
]);
export type CompanyAssetsWidget = z.infer<typeof companyAssetsWidget>;
const liabilityWidgetText = { ...widgetText, kind: z.literal('company-liabilities'), castInitial: castCompany };
export const companyLiabilitiesWidget = z.discriminatedUnion('variant', [
  z.object({ ...liabilityWidgetText, variant: z.literal('sort') }),
  z.object({ ...liabilityWidgetText, variant: z.literal('maturity'), term: range }),
  z.object({ ...liabilityWidgetText, variant: z.literal('history'), profit: range, payout: range }),
  z.object({ ...liabilityWidgetText, variant: z.literal('market'), loss: range }),
]);
const cashBridgeText = { ...widgetText, kind: z.literal('cash-bridge') };
export const cashBridgeWidget = z.discriminatedUnion('variant', [
  z.object({ ...cashBridgeText, variant: z.literal('cash-change') }),
  z.object({ ...cashBridgeText, variant: z.literal('noncash-costs'), depreciation: range }),
  z.object({ ...cashBridgeText, variant: z.literal('cash-tied-up'), customerDays: range, inventory: range }),
  z.object({ ...cashBridgeText, variant: z.literal('funding-growth'), growth: range, supplierDays: range }),
]);
const cashUsesText = { ...widgetText, kind: z.literal('cash-uses') };
export const cashUsesWidget = z.discriminatedUnion('variant', [
  z.object({ ...cashUsesText, variant: z.literal('reinvest'), shop: range }),
  z.object({ ...cashUsesText, variant: z.literal('debt'), borrowing: range, repayment: range }),
  z.object({ ...cashUsesText, variant: z.literal('payout') }),
  z.object({ ...cashUsesText, variant: z.literal('payout-capacity'), shop: range }),
]);
const ratioBuilderText = { ...widgetText, kind: z.literal('ratio-builder') };
export const ratioBuilderWidget = z.discriminatedUnion('variant', [
  z.object({ ...ratioBuilderText, variant: z.literal('ratio') }),
  z.object({ ...ratioBuilderText, variant: z.literal('gross'), flour: range }),
  z.object({ ...ratioBuilderText, variant: z.literal('operating'), sales: range }),
  z.object({ ...ratioBuilderText, variant: z.literal('net'), loan: range }),
]);
const capitalReturnText = { ...widgetText, kind: z.literal('capital-return') };
export const capitalReturnWidget = z.discriminatedUnion('variant', [
  z.object({ ...capitalReturnText, variant: z.literal('equity') }),
  z.object({ ...capitalReturnText, variant: z.literal('funding'), loan: range }),
  z.object({ ...capitalReturnText, variant: z.literal('turnover'), sales: range }),
  z.object({ ...capitalReturnText, variant: z.literal('growth'), target: range }),
]);
const carryingDebtText = { ...widgetText, kind: z.literal('carrying-debt') };
export const carryingDebtWidget = z.discriminatedUnion('variant', [
  z.object({ ...carryingDebtText, variant: z.literal('capital'), loan: range, cash: range }),
  z.object({ ...carryingDebtText, variant: z.literal('earnings'), loan: range }),
  z.object({ ...carryingDebtText, variant: z.literal('cover'), profit: range }),
  z.object({ ...carryingDebtText, variant: z.literal('liquidity'), inventory: range }),
]);
const misleadingNumbersText = { ...widgetText, kind: z.literal('misleading-numbers') };
export const misleadingNumbersWidget = z.discriminatedUnion('variant', [
  z.object({ ...misleadingNumbersText, variant: z.literal('tax'), tax: range }),
  z.object({ ...misleadingNumbersText, variant: z.literal('pay'), share: range }),
  z.object({ ...misleadingNumbersText, variant: z.literal('lease') }),
  z.object({ ...misleadingNumbersText, variant: z.literal('research'), years: range }),
]);
export type MisleadingNumbersWidget = z.infer<typeof misleadingNumbersWidget>;
export type CarryingDebtWidget = z.infer<typeof carryingDebtWidget>;
export type CapitalReturnWidget = z.infer<typeof capitalReturnWidget>;
export type RatioBuilderWidget = z.infer<typeof ratioBuilderWidget>;
export type CashUsesWidget = z.infer<typeof cashUsesWidget>;
export type CashBridgeWidget = z.infer<typeof cashBridgeWidget>;
export type CompanyLiabilitiesWidget = z.infer<typeof companyLiabilitiesWidget>;
export type ProfitLadderWidget = z.infer<typeof profitLadderWidget>;
export type TimelineWidget = z.infer<typeof timelineWidget>;
export type BalanceWidget = z.infer<typeof balanceWidget>;
export type EventWidget = z.infer<typeof eventWidget>;
export type SaleWidget = z.infer<typeof saleWidget>;
export type PeriodBarsWidget = z.infer<typeof periodBarsWidget>;
export type CostSpreaderWidget = z.infer<typeof costSpreaderWidget>;
export type EngineWidget = TimelineWidget | BalanceWidget | EventWidget | SaleWidget | PeriodBarsWidget | CostSpreaderWidget | ProfitLadderWidget | CompanyAssetsWidget | CompanyLiabilitiesWidget | CashBridgeWidget | CashUsesWidget | RatioBuilderWidget | CapitalReturnWidget | CarryingDebtWidget | MisleadingNumbersWidget;

type Choice = { readonly id: string; readonly text: string };

export type KeyIdea = {
  readonly id: string;
  readonly title: string;
  readonly label: string;
  readonly explanation: readonly string[];
  readonly widget: EngineWidget;
  readonly checkpoint: {
    readonly question: string;
    readonly answers: readonly Choice[];
    readonly reasons: readonly Choice[];
    readonly correct: { readonly answer: string; readonly reason: string };
    readonly hint: string;
  };
  readonly cast?: {
    readonly placement?: "workspace";
    readonly intro: string;
    readonly companies: readonly { name: string; role: string; figures: string; source: string }[];
  };
  readonly notes?: readonly string[];
};

export type LessonDefinition = {
  readonly id: string;
  readonly version: number;
  readonly ideas: readonly [KeyIdea, ...KeyIdea[]];
  readonly review: { readonly title: string; readonly paragraphs: readonly string[] };
};

export type WidgetInputs = Record<string, number | string>;

export type LessonProgress = {
  revision: number;
  currentIdeaId: string | null;
  ideas: Record<string, { inputs: WidgetInputs; attempts: number }>;
};

export type EngineWrite = {
  ideaId: string;
  inputs: WidgetInputs;
  answer?: string;
  reason?: string;
};

export function findKeyIdea(lesson: LessonDefinition, ideaId: string | null) {
  return lesson.ideas.find((idea) => idea.id === ideaId);
}

const assetGroup = z.enum(['unsorted', 'current', 'longer-lived']);
const assetSorting = {
  cash: assetGroup, inventory: assetGroup, receivables: assetGroup, ovens: assetGroup, shopFittings: assetGroup,
};
const liabilityGroup = z.enum(['unsorted', 'dues', 'borrowing']);
const liabilitySorting = Object.fromEntries(sortableLiabilities.map(({ id }) => [id, liabilityGroup]));
const equityYear = z.enum(['recorded', 'following']);

export function initialWidgetInputs(widget: EngineWidget): WidgetInputs {
  switch (widget.kind) {
    case 'timeline': return { date: 0 };
    case 'balance-stack': return { loan: widget.loan.initial };
    case 'event-sorter': return { event: widget.initial };
    case 'statement-table': return { sale: widget.sale.initial, paid: widget.paid.initial };
    case 'period-bars': {
      switch (widget.variant) {
        case 'sale': return { late: widget.late.initial };
        case 'flour': return { sold: widget.sold.initial };
        case 'contract': return { advance: widget.advance.initial };
      }
    }
    case 'cost-spreader': return { years: widget.years.initial };
    case 'company-assets': {
      const company = widget.castInitial;
      switch (widget.variant) {
        case 'snapshot': return { loan: widget.loan.initial, company };
        case 'sort': return { asset: 'cash', cash: 'unsorted', inventory: 'unsorted', receivables: 'unsorted', ovens: 'unsorted', shopFittings: 'unsorted', company };
        case 'book': return { oven: widget.oven.initial, land: widget.land.initial, company };
        case 'goodwill': return { price: widget.price.initial, company };
      }
    }
    case 'company-liabilities': {
      const company = widget.castInitial;
      switch (widget.variant) {
        case 'sort': return { liability: sortableLiabilities[0].id, company,
          ...Object.fromEntries(sortableLiabilities.map(({ id }) => [id, 'unsorted'])) };
        case 'maturity': return { term: widget.term.initial, company };
        case 'history': return {
          year: 'recorded', profit: widget.profit.initial, payout: widget.payout.initial,
          nextProfit: widget.profit.initial, nextPayout: widget.payout.initial, company,
        };
        case 'market': return { loss: widget.loss.initial, company };
      }
    }
    case 'misleading-numbers': {
      switch (widget.variant) {
        case 'tax': return { tax: widget.tax.initial };
        case 'pay': return { share: widget.share.initial, treatment: 'expense' };
        case 'lease': return { basis: 'included' };
        case 'research': return { years: widget.years.initial };
      }
    }
    case 'carrying-debt': {
      switch (widget.variant) {
        case 'capital': return { loan: widget.loan.initial, cash: widget.cash.initial, basis: 'gross' };
        case 'earnings': return { loan: widget.loan.initial };
        case 'cover': return { profit: widget.profit.initial };
        case 'liquidity': return { inventory: widget.inventory.initial, basis: 'current' };
      }
    }
    case 'capital-return': {
      switch (widget.variant) {
        case 'equity': return { year: 'current' };
        case 'funding': return { loan: widget.loan.initial };
        case 'turnover': return { sales: widget.sales.initial };
        case 'growth': return { target: widget.target.initial };
      }
    }
    case 'ratio-builder': {
      switch (widget.variant) {
        case 'ratio': return { period: 'current', basis: 'rupees' };
        case 'gross': return { flour: widget.flour.initial };
        case 'operating': return { sales: widget.sales.initial };
        case 'net': return { loan: widget.loan.initial };
      }
    }
    case 'cash-uses': {
      switch (widget.variant) {
        case 'reinvest':
        case 'payout-capacity': return { shop: widget.shop.initial };
        case 'debt': return { borrowing: widget.borrowing.initial, repayment: widget.repayment.initial };
        case 'payout': return { method: 'dividend' };
      }
    }
    case 'cash-bridge': {
      switch (widget.variant) {
        case 'cash-change': return { activity: 'all' };
        case 'noncash-costs': return { depreciation: widget.depreciation.initial };
        case 'cash-tied-up': return { customerDays: widget.customerDays.initial, inventory: widget.inventory.initial };
        case 'funding-growth': return { growth: widget.growth.initial, supplierDays: widget.supplierDays.initial };
      }
    }
    case 'profit-ladder': {
      const company = widget.castInitial;
      switch (widget.variant) {
        case 'gross': return { flour: widget.flour.initial, company };
        case 'operating': return { staff: widget.staff.initial, marketing: widget.marketing.initial, company };
        case 'net': return { loan: widget.loan.initial, company };
        case 'one-off': return { van: 'included', company };
      }
    }
  }
}

function rangeInput({ min, max, step }: z.infer<typeof range>) {
  return z.number().int().min(min).max(max).refine((value) => (value - min) % step === 0);
}

/** Validate a complete input snapshot against the authored Widget's controls. */
export function parseWidgetInputs(widget: EngineWidget, input: unknown): WidgetInputs | null {
  const result = (() => {
    switch (widget.kind) {
      case 'timeline':
        return z.strictObject({ date: z.number().int().min(0).max(widget.events.length) }).safeParse(input);
      case 'balance-stack':
        return z.strictObject({ loan: rangeInput(widget.loan) }).safeParse(input);
      case 'event-sorter':
        return z.strictObject({ event: z.string().refine((id) => widget.events.some((event) => event.id === id)) }).safeParse(input);
      case 'statement-table':
        return z.strictObject({ sale: rangeInput(widget.sale), paid: rangeInput(widget.paid) }).safeParse(input);
      case 'period-bars': {
        switch (widget.variant) {
          case 'sale': return z.strictObject({ late: rangeInput(widget.late) }).safeParse(input);
          case 'flour': return z.strictObject({ sold: rangeInput(widget.sold) }).safeParse(input);
          case 'contract': return z.strictObject({ advance: rangeInput(widget.advance) }).safeParse(input);
        }
      }
      case 'cost-spreader':
        return z.strictObject({ years: rangeInput(widget.years) }).safeParse(input);
      case 'company-assets': {
        const company = castCompany;
        switch (widget.variant) {
          case 'snapshot': return z.strictObject({ loan: rangeInput(widget.loan), company }).safeParse(input);
          case 'sort': return z.strictObject({ asset: z.enum(Object.keys(assetSorting)), ...assetSorting, company }).safeParse(input);
          case 'book': return z.strictObject({ oven: rangeInput(widget.oven), land: rangeInput(widget.land), company }).safeParse(input);
          case 'goodwill': return z.strictObject({ price: rangeInput(widget.price), company }).safeParse(input);
        }
      }
      case 'company-liabilities': {
        const company = castCompany;
        switch (widget.variant) {
          case 'sort': return z.strictObject({ liability: z.enum(sortableLiabilities.map(({ id }) => id)), ...liabilitySorting, company }).safeParse(input);
          case 'maturity': return z.strictObject({ term: rangeInput(widget.term), company }).safeParse(input);
          case 'history': {
            const profit = rangeInput(widget.profit);
            const payout = rangeInput(widget.payout);
            return z.strictObject({ year: equityYear, profit, payout, nextProfit: profit, nextPayout: payout, company }).safeParse(input);
          }
          case 'market': return z.strictObject({ loss: rangeInput(widget.loss), company }).safeParse(input);
        }
      }
      case 'misleading-numbers': {
        switch (widget.variant) {
          case 'tax': return z.strictObject({ tax: rangeInput(widget.tax) }).safeParse(input);
          case 'pay': return z.strictObject({ share: rangeInput(widget.share), treatment: z.enum(sharePayTreatments) }).safeParse(input);
          case 'lease': return z.strictObject({ basis: z.enum(leaseBases) }).safeParse(input);
          case 'research': return z.strictObject({ years: rangeInput(widget.years) }).safeParse(input);
        }
      }
      case 'carrying-debt': {
        switch (widget.variant) {
          case 'capital': return z.strictObject({ loan: rangeInput(widget.loan), cash: rangeInput(widget.cash), basis: z.enum(debtBases) }).safeParse(input);
          case 'earnings': return z.strictObject({ loan: rangeInput(widget.loan) }).safeParse(input);
          case 'cover': return z.strictObject({ profit: rangeInput(widget.profit) }).safeParse(input);
          case 'liquidity': return z.strictObject({ inventory: rangeInput(widget.inventory), basis: z.enum(liquidityBases) }).safeParse(input);
        }
      }
      case 'capital-return': {
        switch (widget.variant) {
          case 'equity': return z.strictObject({ year: z.enum(returnYears) }).safeParse(input);
          case 'funding': return z.strictObject({ loan: rangeInput(widget.loan) }).safeParse(input);
          case 'turnover': return z.strictObject({ sales: rangeInput(widget.sales) }).safeParse(input);
          case 'growth': return z.strictObject({ target: rangeInput(widget.target) }).safeParse(input);
        }
      }
      case 'ratio-builder': {
        switch (widget.variant) {
          case 'ratio': return z.strictObject({ period: z.enum(marginPeriods), basis: z.enum(marginBases) }).safeParse(input);
          case 'gross': return z.strictObject({ flour: rangeInput(widget.flour) }).safeParse(input);
          case 'operating': return z.strictObject({ sales: rangeInput(widget.sales) }).safeParse(input);
          case 'net': return z.strictObject({ loan: rangeInput(widget.loan) }).safeParse(input);
        }
      }
      case 'cash-uses': {
        switch (widget.variant) {
          case 'reinvest':
          case 'payout-capacity': return z.strictObject({ shop: rangeInput(widget.shop) }).safeParse(input);
          case 'debt': return z.strictObject({ borrowing: rangeInput(widget.borrowing), repayment: rangeInput(widget.repayment) }).safeParse(input);
          case 'payout': return z.strictObject({ method: z.enum(payoutMethods.map(({ id }) => id)) }).safeParse(input);
        }
      }
      case 'cash-bridge': {
        switch (widget.variant) {
          case 'cash-change': return z.strictObject({ activity: z.enum(cashActivities.map(({ id }) => id)) }).safeParse(input);
          case 'noncash-costs': return z.strictObject({ depreciation: rangeInput(widget.depreciation) }).safeParse(input);
          case 'cash-tied-up':
            return z.strictObject({ customerDays: rangeInput(widget.customerDays), inventory: rangeInput(widget.inventory) }).safeParse(input);
          case 'funding-growth':
            return z.strictObject({ growth: rangeInput(widget.growth), supplierDays: rangeInput(widget.supplierDays) }).safeParse(input);
        }
      }
      case 'profit-ladder': {
        const company = castCompany;
        switch (widget.variant) {
          case 'gross': return z.strictObject({ flour: rangeInput(widget.flour), company }).safeParse(input);
          case 'operating': return z.strictObject({ staff: rangeInput(widget.staff), marketing: rangeInput(widget.marketing), company }).safeParse(input);
          case 'net': return z.strictObject({ loan: rangeInput(widget.loan), company }).safeParse(input);
          case 'one-off': return z.strictObject({ van: z.enum(['included', 'excluded']), company }).safeParse(input);
        }
      }
    }
  })();
  return result.success ? result.data : null;
}

export function widgetInputsAt(idea: KeyIdea, progress: LessonProgress): WidgetInputs {
  return progress.ideas[idea.id]?.inputs ?? initialWidgetInputs(idea.widget);
}

export function initialEngineProgress(lesson: LessonDefinition): LessonProgress {
  return { revision: 0, currentIdeaId: lesson.ideas[0].id, ideas: {} };
}

const progressSchema = z.strictObject({
  revision: z.number().int().nonnegative(),
  currentIdeaId: z.string().nullable(),
  ideas: z.record(z.string(), z.strictObject({
    attempts: z.number().int().nonnegative(),
    inputs: z.record(z.string(), z.union([z.number(), z.string()])),
  })),
});

export function parseEngineProgress(lesson: LessonDefinition, input: unknown): LessonProgress | null {
  const parsed = progressSchema.safeParse(input);
  if (!parsed.success) return null;
  const progress = parsed.data;
  const current = progress.currentIdeaId === null ? lesson.ideas.length : lesson.ideas.findIndex(({ id }) => id === progress.currentIdeaId);
  if (current < 0) return null;
  if (progress.revision === 0 && (current !== 0 || Object.keys(progress.ideas).length !== 0)) return null;
  for (const [id, idea] of Object.entries(progress.ideas)) {
    const index = lesson.ideas.findIndex((candidate) => candidate.id === id);
    if (index < 0 || index > current || !parseWidgetInputs(lesson.ideas[index].widget, idea.inputs)) return null;
  }
  if (lesson.ideas.slice(0, current).some(({ id }) => !progress.ideas[id]?.attempts)) return null;
  return progress;
}

export function isValidEngineWrite(lesson: LessonDefinition, { ideaId, inputs, answer, reason }: EngineWrite): boolean {
  const idea = findKeyIdea(lesson, ideaId);
  if (!idea || !parseWidgetInputs(idea.widget, inputs)) return false;
  if (answer === undefined && reason === undefined) return true;
  return idea.checkpoint.answers.some(({ id }) => id === answer) && idea.checkpoint.reasons.some(({ id }) => id === reason);
}

export function applyEngineWrite(lesson: LessonDefinition, progress: LessonProgress, write: EngineWrite): LessonProgress | null {
  if (progress.currentIdeaId !== write.ideaId || !isValidEngineWrite(lesson, write)) return null;
  const index = lesson.ideas.findIndex(({ id }) => id === write.ideaId);
  const { correct } = lesson.ideas[index].checkpoint;
  const passed = write.answer === correct.answer && write.reason === correct.reason;
  const attempts = (progress.ideas[write.ideaId]?.attempts ?? 0) + (write.answer === undefined ? 0 : 1);

  return {
    revision: progress.revision + 1,
    currentIdeaId: passed ? lesson.ideas[index + 1]?.id ?? null : write.ideaId,
    ideas: { ...progress.ideas, [write.ideaId]: { inputs: write.inputs, attempts } },
  };
}
