# Diversify — Widget Design Spec

Version 1.0 · 2026-12-04
Companion to `DESIGN.md` for tokens, type, and layout.
Historical: the first mockups, the Widget library page of https://claude.ai/artifact/CrVQocT2rWRHN1NKN68uop. They predate the product's name and the landing Widgets (§14). Where they and this file differ, this file is right.

A Widget is an interactive teaching tool: the learner moves an input and one key number answers (`GLOSSARY.md`). Widgets appear in two places. Inside a Lesson, the Widget pane renders them from a json-render catalog (`app/widgets.tsx`, §11), and the Tutor, streamed through the Vercel AI SDK, can ask for a comparison of the scenarios captured for a question. On the landing page, four compact Widgets are plain React components (§14). In both, React components implement each interaction and TypeScript computes each result.

---

## 1. Principles

1. **One idea per Widget.** A Widget proves one claim ("When rates rise, bond prices fall"). If you need two claims, make two Widgets.
2. **The learner moves something, a number answers.** At least one input, exactly one key number, at most one chart.
3. **Compute every result from the inputs.** Show units and distinguish example assumptions from calculated results. Use full calculation precision until display rounding.
4. **Use a familiar teaching sequence.** Set up the example, give the learner a control, show the result and visual, then explain what happened. Keep the explanation next to the thing it describes.
5. **Give color a job.** Use a Widget palette to highlight the input, the result and the relationships the learner should notice.
6. **No illustration.** No characters, mascots, 3D scenes or decorative icons. Shapes exist only to encode data. (A 24px stroke person icon may label a party such as "lenders" or "owners"; that's the only figure allowed.)

---

## 2. Anatomy

```
┌─ Widget shell ─────────────────────────────────────────────┐
│ Topic 2 · Basics of finance                     ← eyebrow  │
│ When rates rise, bond prices fall               ← title    │
│ A bond promises fixed coupons… Face value ₹1,000.  ← desc  │
│                                                            │
│ [Coupon rate ──●── 8%] [Years ──●── 10] [Yield ──●── 10%]  │ ← controls
│                                                            │
│ ┌ Result panel ─────────────────────┬──────────────────┐   │
│ │ Price of the bond                 │ If yield +1%     │   │
│ │ ₹877.11                           │ ▼ 6.1%           │   │
│ │ At a discount: coupon < yield     │ Longer bonds…    │   │
│ └───────────────────────────────────┴──────────────────┘   │
│                                                            │
│ legend · chart (line / bars / waterfall / stacked / blocks)│ ← visual
│                                                            │
│ Takeaway sentence. Assumptions sentence.        ← footnote │
└────────────────────────────────────────────────────────────┘
```

Keep controls before results and put the takeaway beside or just below the visual. A **formula row** or **stat row** can serve as the result panel. Use a **table** when the learner needs to compare exact values.

---

## 3. Shell and spacing

| Property | Value |
|---|---|
| Width | 100% of the space it is given (the Widget pane in a Lesson, a slot on the landing page), `max-width: 760px` |
| Height | Auto (mockups are 760 × 720 for comparison only) |
| Padding | `28px 32px` (20px 18px when the Widget is narrower than 600px) |
| Background | `--surface` |
| Border | 1px `--line`, radius 12px |
| Layout | A column with `gap: 20px` between slots (16px when the Widget is narrower than 600px) |
| Container | `container-type: inline-size` so blocks respond to the Widget's width, not the viewport |

In code the shell is two elements, because a container cannot restyle itself. The outer `widget-shell` is the size container, named `widget`, and holds the 760px maximum. The inner `widget` carries the background, border and padding. Use the `WidgetShell` component (`app/widget-shell.tsx`) for both, in a Lesson or on any other page, and write the Widget's responsive rules as `@container widget (…)`. Units such as `cqi` then measure the Widget too.

Inner panels (result panel, explain panel) use `--bg` fill, 1px `--line`, radius 12px, padding `16px 20px`. Never nest a panel inside a panel.

### Palette

Choose a palette around the teaching idea. The Widget's controls, result, chart marks and highlights may use colors independent of the site palette. Keep the palette local to the Widget and define theme-aware colors with CSS custom properties. The shared Widget shell provides `--widget-primary` for the live scenario and `--widget-reference` for a fixed value or baseline. Override them locally when another hue explains the concept better.

Use green for a gain or upward movement, red for a loss or downward movement, and orange for risk or uncertainty where those concepts apply. The shared defaults are `--widget-gain`, `--widget-loss` and `--widget-risk`. Use a sign, text label, line style or shape to convey the same meaning. A higher numerical value can represent higher risk, so label the concept and distinguish it from a gain.

Check colors in both themes, including focused controls and changing states. Small text needs at least 4.5:1 contrast and essential marks at least 3:1 against their surrounding colors. Choose a new treatment if it relies on distinguishing hues alone.

---

## 4. Typography inside Widgets

| Element | Style |
|---|---|
| Eyebrow | Geist 13/21, `--muted`, sentence case: the Widget's Topic, "Topic N · Title", as a link (§8) |
| Title | Newsreader 30/36, weight 500 (about 26px when the Widget is narrower than 600px). The claim, not the topic. ≤ 50 characters so it fits one line at full width |
| Description | Geist 15/24, `--muted`, `max-width: 62ch`, 1–2 sentences, ≤ 200 characters. Sets up the example |
| Input label | Geist 14/22, `--text` |
| Input value | Geist 14/22, weight 600, tabular, with unit (`8%`, `₹120 cr`, `10`) |
| Result label | Geist 13/20, `--muted` |
| Key number | Geist 40–44px, line-height 1.15, weight 600, tracking −0.02em, tabular |
| Result note | Geist 13/20, a neutral color or a Widget palette color for a signed message |
| Secondary value | Geist 22–28px, weight 600, tabular |
| Chart text | Geist 12px, `--muted`, tabular |
| Legend | Geist 13px, `--muted` |
| Footnote | Geist 13/20, `--muted`, ≤ 2 sentences |

All numbers anywhere in a Widget use `font-variant-numeric: tabular-nums`.

---

## 5. Blocks

Start with these shared blocks and `squares` from §14. When a concept needs a different visual to explain it clearly, add a reviewed teaching block through the catalog (§11).

Built so far: `controls`, `result`, `table`, `formula`, `explain`, `barChart`, `lineChart`, `stackedBar`, `squares` and `footnote`. The other blocks are specified here and no Widget draws them yet; the first Widget that needs one builds it to these rules.

### 5.1 `controls`
- One row, `display: flex; gap: 20px; align-items: flex-end`. Wraps to one control per row below 600px.
- Up to 3 sliders per row; a second row is allowed but avoid it (simpler is better).
- **Slider:** label row (label left, live value right) over a native `<input type="range">`, gap 2px, track hit area ≥ 28px tall inside a ≥ 44px row. Use a real `<label for>` and a legible Widget accent.
- **Segmented toggle:** sits first in the row. Container: 1px `--line`, radius 8px, `overflow: hidden`. Buttons: min-height 44px, padding `0 14–18px`, Geist 14/500. Selected: `--accent` fill, `--on-accent` text. Unselected: transparent, `--text`. Divider: 1px `--line` left border. `aria-pressed` on each. 2–3 options only.
- Optional **reset** button (secondary style, "Reset to starting values") at the end of the controls or below the result.

### 5.2 `result`
- Panel (`--bg`, 1px `--line`, radius 12, padding 16/20). Flex row, `gap: 20–24px`, `align-items: flex-end`.
- **Primary** (flex 1): label → key number → note. Exactly one per Widget.
- **Secondary** (optional, flex 0 0 200–220px, `border-left: 1px solid var(--line); padding-left: 20px`): label → value (22–28px) → note. Use for a "what if" (e.g. "If the yield rises by 1%") or a second view of the same answer.
- Below 600px the secondary stacks under the primary and swaps its left border for a top border.

### 5.3 `statRow`
- Replaces `result` when 2–3 numbers matter equally (break-even / max loss / max gain).
- No panel fill. `border-top` + `border-bottom` 1px `--line`, padding `14px 0`. Columns flex 1, separated by 1px `--line` left borders with 16–20px padding. Values 24–32px / 600.
- Before-and-after comparisons with several measures (such as margin, return and capital after adjusting research) use the table form in §5.5 rather than competing key numbers. The selected interpretation is labelled and highlighted in the Widget palette; the unchanged figures stay visible.

### 5.4 `formula`
- Replaces `result` when the Lesson *is* a formula (Gordon growth).
- Panel styling as `result`. Terms are live values (26px / 600) each with a 12px `--muted` caption; operators (`÷ × − + =`) in 26px `--muted`, `aria-hidden`. The answer sits right-aligned at key-number size.

### 5.5 `table`
- For a short statement or before-and-after comparison (≤ 10 rows) such as an income statement. Geist 14/21, tabular, numbers right-aligned, `<caption>` in 13px `--muted`. Subtotal rows: weight 600 with a 1px `--line` top border. Negative numbers use `−` (U+2212).
- Width 260–280px, beside a `result` panel; stacks above it below 600px.

### 5.6 `explain`
- For concept choices without numbers (the three decisions). Bound to a segmented input; the panel shows the selected option's **question** (Newsreader 24/31) and **rule** (Geist 15/24), each with a 13px `--muted` label, plus an optional small diagram built from `blocks`.

### 5.7 `lineChart`
For one value responding to one driver, or values over time.
- SVG with `viewBox="0 0 696 H"`, `width: 100%`, `height: auto`. `H` = 170–200.
- Plot area: x from 40–56 (room for y labels) to 686; y from ~10 to `H − 30`; x labels at `H − 6..10`.
- Give data series distinguishable colors from the Widget palette. Use a stroke of 2 and a dash pattern for comparisons when a direct label alone is insufficient.
- Label reference lines such as par value, spot rate and market floor. Use a 1.5px dashed stroke and a 12px label just above the line.
- **Mean/expected line:** `--muted`, stroke 1, dash `3 4`.
- **Current-value marker:** vertical guide (1px `--line`) at the input's x plus a circle with radius 5 in the series color.
- Give areas a meaningful palette color and identify them with text, patterns, or markers.
- **Axes:** a 1px `--line` baseline only; no gridlines. y labels: 2–3 (`0`, middle, top), auto-scaled to a nice step (see §7). x labels: start (with its unit word: "Yield 2%", "Today", "1 stock"), middle, end (right-anchored).
- ≤ 200 points per series.

### 5.8 `barChart`
For a value at each period (time value of money).
- HTML or SVG bars, flex row, `gap: 3px` for ≥ 10 bars, 12–16px for categories. Top radius 2–3px. Height ~180px, 1px `--line` baseline.
- Use the palette to distinguish the current input from reference bars. Label their values and units.
- Above the chart: a 12px row with the chart title left and "Top of chart: ₹X" right. Below: start and end labels.

### 5.9 `waterfall`
For a bridge from one number to another (profit → free cash flow).
- Columns flex 1, `gap: 12px`, bar width 64px, plot height ~140px, a 1px `--line` zero line.
- Distinguish totals, additions, and subtractions with the Widget palette and signed values.
- Value label above each bar (13px / 600, signed: `+50`, `−120`). Step names below (13px `--muted`, may wrap to 2 lines).
- The y-range must include negatives if the result can go below zero. A compact layout may put the same marks on horizontal tracks with their values in a table.

### 5.10 `stackedBar`
For what something is made of (DCF value split, components of a rate).
- One horizontal bar, height 14px (inline split) or 52px (hero), segments separated by a 3px gap, radius 4px, min-width 4px.
- Assign fills by segment with enough contrast for adjacent marks. Use the strongest emphasis for the concept being taught.
- Legend rows below: 10px swatch, label, value, and optional percent column.

### 5.11 `blocks`
For a structure where area = amount (the financial balance sheet).
- 1–2 columns, each with a 14px header row (title left, total right) and a fixed-height stack (~290px), `gap: 4px`.
- Each block: `flex-grow` = its amount, `min-height: 64px`, padding `10px 14px`, radius 4px. Title + value on one line (15/600), one-line note under it (13px, opacity 0.85).
- Choose fills from the Widget palette and check contrast with each block's text.

### 5.12 `distribution`
A `lineChart` preset for risk Widgets. The x-axis is return and y is probability density. Label the shaded tail and use a dashed mean line. Pair it with probabilities in words, such as “Chance of losing money: 34.5%”.

### 5.13 `footnote`
One or two sentences in 13px `--muted`: the takeaway in plain words, then the assumptions ("Assumes market risk of 18%…"). Required whenever inputs are illustrative.

---

## 6. Choosing blocks

| The concept is… | Result block | Visual |
|---|---|---|
| A value driven by one or two inputs | `result` | `lineChart` with marker |
| A formula | `formula` | `lineChart` (sensitivity) |
| Money moving through time | `result` | `barChart` or `lineChart` over years |
| What a total is made of | `result` | `stackedBar` or `blocks` |
| A bridge from A to B | `result` + `table` | `waterfall` |
| Uncertainty / risk | `statRow` or two panels | `distribution` |
| A payoff with gains and losses | `statRow` | `lineChart` with gain/loss areas |
| A choice between concepts | — | `explain` |

Twelve reference concepts for future Lessons:

| # | Widget | Inputs | Result | Visual |
|---|---|---|---|---|
| 1 | The three decisions | segmented (3) | — | `explain` + mini `blocks` |
| 2 | Financial balance sheet | segmented (young/mature), slider (debt %) | — | `blocks` (2 columns) |
| 3 | Profit to free cash flow | 2 sliders | `result` + `table` | `waterfall` |
| 4 | What is risk? | 1 slider | two panels | `distribution` |
| 5 | Diversification | 1 slider | `result` (3 numbers inline) | `lineChart` + reference floor + area |
| 6 | Time value of money | segmented + 2 sliders | `result` + rule-of-72 note | `barChart` |
| 7 | Bonds | 3 sliders | `result` + secondary | `lineChart` + par line + marker |
| 8 | Equity (Gordon growth) | 3 sliders | `formula` | `lineChart` + marker |
| 9 | Options | segmented + 2 sliders | `statRow` | `lineChart` + gain/loss areas |
| 10 | Inflation | 3 sliders | `result` + secondary | `lineChart` (3 series) |
| 11 | Interest rates | 3 sliders | `stackedBar` + `statRow` + panel | — |
| 12 | Exchange rates | 3 sliders | `result` + secondary | `lineChart` + spot line |

---

## 7. Numbers

### 7.1 Formats

| Name | Example | Rule |
|---|---|---|
| `inr0` | ₹1,53,280 | `Intl.NumberFormat('en-IN')`, 0 decimals |
| `inr2` | ₹877.11 | en-IN, 2 decimals (per-share and bond prices, FX rates) |
| `cr` | ₹1,533 cr | en-IN, 0 decimals, " cr" |
| `lakh` | ₹4L | axis labels only |
| `pct0` / `pct1` / `pct2` | 8% / 23.9% / 1.90% | Inputs show the slider's own precision |
| `signed` | +50 / −120 | Always show the sign; minus is U+2212 |
| `delta` | ▲ ₹123 cr above the starting value | Use ▲ or + for growth, ▼ or − for a decrease, and a neutral style for zero |

- Negative money: `−₹75 cr` (minus before the symbol).
- Percent: no space before `%`.
- Never show more precision than the inputs justify.

### 7.2 Axis scaling
- y-axis starts at 0 for money and prices unless the data never gets near 0 (exchange rates): then pad 3–5% and round to a nice step.
- Nice steps: 1, 2, 2.5, 5 × 10ⁿ. Top label = smallest step multiple ≥ max.
- Keep the scale fixed when the point is to *see* change (cash-flow bars at a fixed ₹250 cr top); auto-scale when ranges vary by orders of magnitude (compounding).

### 7.3 Inputs
- Slider ranges must keep the math valid (cost of equity min 8% > growth max 7%; discount rate > terminal growth).
- Pick defaults that produce a sensible, teachable number and match any Tutor text.
- Step sizes: whole numbers for counts and years, 0.25–0.5 for rates, round amounts for money.

### 7.4 Golden values (unit-test these)

The present-value Lesson (Topic 2 · Lesson 2) fixes the future payment at ₹110 in one year. Present values at 10%, 20%, and 25% are ₹100, ₹91.67, and ₹88. The 10% → 20% comparison reports −₹8.33 in present value and keeps ₹110 in both scenarios. The checkpoint uses a fresh ₹240 payment, shown as ₹218.18 at 10% and ₹200 at 20% after the learner passes.

The landing Widgets' golden values (present value, compound growth, basis points, two-asset volatility) are in `test/widget-maths.test.ts`.

Reference fixtures for future Widgets:

| Widget | Inputs | Expected |
|---|---|---|
| DCF (app screen) | FCF 100, g 8%, r 12%, terminal 4%, 5 yrs | total ₹1,533 cr; next 5 yrs ₹449 cr; terminal ₹1,084 cr (71%) |
| Cash flows | capex 120, Δwc 30 | FCFF ₹125 cr |
| Risk | mean 10%, sd 5% / 25% | loss 2.3% / 34.5%; over 30%: under 0.1% / 21.2% |
| Diversification | market 18%, own 35%, n = 1 / 5 / 50 | 39.4% / 23.9% / 18.7% |
| Time value | ₹1,00,000, 8%, 10 yrs | FV ₹2,15,892; PV ₹46,319; rule of 72: 9.0 yrs |
| Bonds | coupon 8%, 10 yrs, yield 10% | ₹877.11; at 11%: ₹823.32 (▼ 6.1%) |
| Equity | D1 ₹20, r 12%, g 5% | ₹285.71 |
| Options | call, K 100, premium 8 | break-even ₹108, max loss −₹8 |
| Inflation | nominal 7%, inflation 5%, 20 yrs | real 1.90%; cash buys ₹37,689 |
| Interest rates | real 2%, inflation 4%, spread 2% | risk-free 6.08%; borrow 8.08%; ₹1,000 in 10 yrs = ₹459.78; +1% → ₹419.32 (8.8% less) |
| Exchange rates | spot 85, ₹ 7%, $ 4% | 1 yr ₹87.45 (rupee ▼ 2.88%); 10 yrs ₹112.96 |

---

## 8. Copy

- **Eyebrow:** the Widget's Topic, "Topic N · Title" ("Topic 2 · Basics of finance"), read from the Topic catalogue and never typed into the Widget. It is a link to that Topic's page: 44px tall, `--muted`, underlined in `--line`, `--text` on hover. One component draws it on the landing page and in a Lesson (`WidgetTopic` in `app/widget-shell.tsx`). A Widget the Tutor opens to answer a question (the comparison) says `Your question` instead, as plain text.
- **Title:** the insight as a short sentence, no full stop. ✓ "When rates rise, bond prices fall" ✗ "Bond pricing".
- **Description:** what's going on and the example's setup ("Face value ₹1,000, coupons paid yearly"). Define jargon in plain words the first time.
- **Labels:** nouns, sentence case, ≤ 28 characters. Clarify jargon in brackets: "Spread (standard deviation)".
- **Result notes:** say what the number means ("Cash left for lenders and owners after reinvesting"), and change with the state (discount / par / premium).
- **Footnote:** the takeaway, then the assumptions. Say "example" when an input stands in for real data.
- Rupees and Indian number grouping by default.
- No exclamation marks, no emoji, no "Let's…", no all-caps.

---

## 9. Interaction and performance

- Show what changes, what stays fixed, and why the input changes the result. Put that explanation beside or directly below the visual and update it when the learner changes the scenario.
- Present Value models this with a live bar for today's amount, a fixed ₹110 payment bar and the calculation that connects them. The range and exact field accept 0–40% in 0.25-point steps and start at 10%. The signed change is relative to that starting rate. Keep the last valid scenario visible while the learner corrects invalid input.
- Recalculate locally from typed inputs. Rate edits update both the key number and its visual in the next paint. Saved progress syncs separately. Record slider-to-paint, question-to-text, and question-to-comparison timings locally with the browser Performance API.
- Read the current state at Send. The captured rate and baseline belong to that question. Render the returned comparison with those read-only rates, plus a clear label for the unchanged payment. Changing the live rate keeps the question’s comparison intact.
- Use container queries on the Widget shell to adapt to the width it receives. A comparison can request more space through the shared Lesson frame (`DESIGN.md` §4.2). Reveal it inside the desktop Workspace scroll area and link to it from the Tutor when the page scrolls as a whole. Its compact layout must still work when Workspace cannot widen.

---

## 10. Accessibility

- Give controls visible labels, minimum 44px targets, and clear focus. Keep the exact-value field available as a touch and keyboard alternative to dragging.
- Show each chart’s values and units in text. Give any chart without adjacent equivalents an accessible description. Use labelled row and column headers in the comparison table, with both values visible at compact widths.
- Follow the [Widget palette rules](#palette) in both themes. Pair gain and loss with a signed number and an explanation of what changed.
- Keep motion optional and respect reduced motion. A slider should feel immediate at all widths.

---

## 11. json-render catalog and Tutor contract

Build the catalog in `@json-render/core` and register React components in `@json-render/react`. Use the library’s rooted `{ root, elements }` format for authored and Tutor-requested views. The application builds the spec and validates the comparison payload before rendering. The catalog owns typography, colors, formatting, and interaction.

| Component | Contract |
|---|---|
| `PresentValueExperiment` | Reads and edits the shared Lesson rate. Renders the one-year payment, current present value, signed delta, and timeline from the tested calculation. |
| `PresentValueComparison` | Accepts the fixed baseline rate, question rate, and `futureCashFlow` highlight. Renders a read-only table with starting and captured columns for the rate, present value, and unchanged payment. |
| `AccountsTimeline` | Takes opening cash and dated changes in cash and sales. Shows totals through the date the learner picks. |
| `BalanceStack` | Takes an asset price and a loan range. Splits the price between borrowing and the bakery’s own funds. |
| `EventSorter` | Takes events and their effects on the three statements. Displays each statement’s response to the selected event. |
| `CafeSale` | Takes the invoice and payment ranges and a fixed ingredient cost. Shows the sale’s profit, unpaid amount and cash received. |
| `PeriodBars` | Takes a sale, flour purchase, or delivery contract with one editable amount. Compares recorded sales or costs with cash across fixed periods, with a labelled data table. |
| `CostSpreader` | Takes a purchase price and useful-life range. Shows the day-one cash outflow and one equal charge for each full year of use, assuming zero value at the end. |
| `ProfitLadder` | Takes a profit subtotal, its controls and the starting Cast company. Shows a signed waterfall for Kiran Bakes and sourced lines for the chosen Cast company. |
| `RatioBuilder` | Takes a margin variant with a range or comparison selectors. Shows the bakery’s live profit and sales as a formula, then compares them with the sourced Cast on a matching basis. |
| `CapitalReturn` | Takes an equity, funding, turnover or sales-target question and its controls. Shows Kiran Bakes with a formula or result and uses sourced comparisons for the Cast. |
| `MisleadingNumbers` | Takes tax expense, share-payment mix and add-back, lease classification or research useful life. Reuses the ratio formula and company comparer with a sourced tax benchmark, and compares original and illustrative measures in a labelled before-and-after table. |
| `CashUses` | Takes spending, borrowing and payout scenarios. Reuses the signed waterfall for Kiran Bakes, followed by sourced Cast lines and a seven-company cash flow comparison. |
| `CashBridge` | Takes a cash reconciliation and its controls. Traces changes in cash or the path from profit to operating cash with a signed waterfall for Kiran Bakes, followed by sourced Cast figures. |
| `CompanyAssets` | Takes a balance snapshot, asset sorter, carrying amount or goodwill question, its controls and the starting Cast company. Shows sourced balance stacks and reported cost, carrying value and separate valuation where available. |
| `CarryingDebt` | Takes the debt share, earnings multiple, interest cover or liquidity question and its controls. Uses the ratio formula and sourced company comparer, including explicit unavailable states for banks and unsuitable denominators. |
| `CompanyLiabilities` | Takes a liability or equity question, its controls and the starting Cast company. Reuses stacked bars for sorting, the maturity schedule and book equity, and the waterfall for the change in equity. |

Example comparison spec for 10% versus 20%:

```json
{
  "root": "comparison",
  "elements": {
    "comparison": {
      "type": "PresentValueComparison",
      "props": {
        "baselineRateBps": 1000,
        "rateBps": 2000,
        "highlight": "futureCashFlow"
      },
      "children": []
    }
  }
}
```

The Tutor emits a typed comparison event with its question ID. The client checks the ID and rate against the request snapshot and stores the comparison with that turn. A comparison can be reopened from the Tutor reply. The current Lesson step and live rate stay learner-controlled. If a comparison event is unusable, retain the experiment and the Tutor text.

Extend the catalog with a reviewed component when a Lesson needs a new interaction. Add inputs with units and valid ranges, reference cases for the formula, a compact layout, and a text equivalent before publishing the Widget.

---

## 12. Don'ts

- No second key number competing with the first (put it in `secondary`).
- No more than 3 chart series, no gridlines, no 3D, no gradients, no shadows, no animated entrances. (On the landing page the slot that holds a Widget may reveal on scroll, `DESIGN.md` §7; the Widget's own parts never do.)
- No pie or donut charts: use `stackedBar` or `blocks`.
- No decorative icons, illustrations or characters (see §1.6).
- No free-form HTML, CSS or colors in Widget JSON. If it can't be said with the blocks, extend this spec.
- No live market numbers unless they come from a real, cited data source; otherwise label inputs "example".

---

## 13. Checklist for a new Widget

- [ ] Proves one idea and states it in a short title.
- [ ] Uses the shared Widget shell and teaching sequence.
- [ ] Uses a local palette chosen for the data. Check contrast and meaning in both themes.
- [ ] The visual and adjacent explanation show what changed, what stayed fixed, and why.
- [ ] Slider and exact field agree on units, valid ranges, and starting values.
- [ ] Golden values and boundary cases are unit-tested in the calculation code.
- [ ] Fits the compact pane and its mobile width at 375px viewport width. Verify wider layouts at 600px and 760px of Widget width.
- [ ] Charts have a text equivalent. Gain and loss colors accompany signed values.
- [ ] Comparison renders the question’s frozen scenario after the learner changes the input.

---

## 14. Landing Widgets

Four compact Widgets on the landing page let a visitor move the numbers before opening a Lesson. Each proves one idea from one Topic. They follow §1 to §13 with the differences below.

| Widget | Topic | Controls | Key number | Secondary | Visual |
|---|---|---|---|---|---|
| A higher rate makes future money worth less | Topic 2 · Basics of finance | Discount rate, 0 to 30% in 1% steps, starts at 10% | Worth today, `inr0` | — | `barChart` with two bars on a zero baseline, as tall as the compound-growth chart so a row balances: today (`--accent`) and the ₹1,10,000 payment in one year (`--chart-2`), each labelled with its value |
| Growth earns growth, and it snowballs | Topic 2 · Basics of finance | Yearly growth, 0 to 15% in 1% steps, starts at 8%. Years, 1 to 30, starts at 10 | Value after N years of ₹1,00,000, `inr0` | — | `barChart`, one bar per year end, the last in `--accent` |
| A basis point is a hundredth of a percent | Topic 5 · Money in the real world | Rate change, 0 to 100 bps in 1 bp steps, starts at 25. An exact field for the same change in percent (0 to 1, two decimals) | The change in percent, `pct2` | Extra interest in the first year on a ₹50,00,000 loan, `inr0` | `squares`: 100 squares make 1%, one filled per basis point |
| Mixing assets that move differently lowers risk | Topic 4 · Diversification | Share in asset A, 0 to 100% in 5% steps, starts at 50%. Correlation, −1 to 1 in 0.1 steps, starts at 0.5 | Volatility of the mix, `pct1` | The same mix at correlation 1 | `lineChart`: volatility against the share in A at the chosen correlation (`--accent`) and at correlation 1 (`--muted`, dashed), with a marker at the current share |

- **Eyebrow:** the Widget's Topic as a link, by the one rule in §8. Here the Topic is the one whose Lesson teaches the Widget's idea (`lib/landing.ts`).
- **Fixed examples:** inputs that are not controls are fixed and named as examples in the description or the takeaway: the ₹1,10,000 payment, the ₹1,00,000 sum, the ₹50,00,000 loan, and the two assets' volatilities (20% and 10% a year).
- **Exact fields:** only the basis-points Widget has one, because converting is its point. The other sliders move in steps a keyboard reaches in a few presses, and each speaks its value with its unit ("20% a year", "10 years", "50% in A, 50% in B").
- **Key number:** an `<output>` tied to the controls that drive it. Then a screen reader also hears the result, not only the slider's value.
- **Takeaway:** one or two sentences under the visual: what just happened in plain words, then the assumptions. It sits at the foot of the Widget, so takeaways line up when Widgets share a row.
- **`squares` (new block):** a 10 × 10 grid, 3px gaps, 13.5rem wide at most. Filled squares in `--accent`, empty ones as a 1px `--muted` outline (3:1 on `--surface` in both themes, so all 100 can be counted), 2px corners. A caption says what one square is worth. Use it only when the idea is a part of a whole that is exactly 100.
- **Charts:** the line chart is an SVG stretched to its plot with `vector-effect: non-scaling-stroke`. Axis labels, the legend and the marker are HTML, so text never scales below 13px. Each of the four charts has a `role="img"` summary with the current numbers, the two-bar present-value chart included.
- **Shell:** the same Widget shell as in a Lesson (`app/widget-shell.tsx`, `<WidgetShell className="landing-widget">`): `.widget-shell` is the size container `widget`, and `.widget` draws the card with 20px 18px of padding, 28px 32px from 600px of Widget width. From 600px the controls also go side by side and the secondary result moves beside the key number. The title (22 to 30px) and the key number (36 to 44px) scale with the Widget's width (`cqi`). In a landing slot the card fills the slot's height, so takeaways line up across a row.
- **Maths:** `lib/widget-maths.ts`, which imports nothing, so the Widgets do not bring zod or the Topic catalogue into the page. Present value is the Lesson's own function, which `lib/lesson.ts` re-exports. Two-asset volatility is summed in whole units (weights in %, volatilities in bps, correlation in hundredths), so correlation −1 gives exactly 0, never `NaN`. Tested in `test/widget-maths.test.ts`.
- **Code:** one client component per Widget in `app/_landing/`, sharing `widget-parts.tsx`. A Widget takes one prop, its Topic (a `TopicLink` from `lib/site-nav.ts`: number, title and address). `lib/landing.ts` finds each slot's Topic through a Lesson in the Topic catalogue, on the server, and `app/_landing/landing-widgets.tsx` hands it to the Widget and picks the Widget by slot id, so a slot without a Widget fails the type check.
- **On the landing page:** the four sit in the slots of `DESIGN.md` §5.17, two by two from `60em`. A slot is 343px wide on a 375px phone, about 470px at 1024px and 688px at 1440px and wider, so the 600px layout shows only in the two-column grid at 1440px and above, and in the one-column grid at 768px.
