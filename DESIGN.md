# Diversify — Design Spec

Version 1.0 · 2026-12-04
Historical: the first prototype, https://claude.ai/artifact/CrVQocT2rWRHN1NKN68uop (boards: App screen dark, App screen light, Style guide). It predates the product's name and every page pattern in §5.12 to §5.17. Where it and this file differ, this file is right.

This file is the source of truth for how Diversify looks and behaves visually. `WIDGETS.md` is its companion for Widgets. What the product does is in spec #2 (GitHub issue #2 and its tickets), and the words for it are in `GLOSSARY.md`: Topic, Lesson, Lesson status, Widget and Tutor are written as they are there, capitalised, in this file and on every page. `SPEC.md` holds only an older refinement addendum; its sections that conflict with this file are marked superseded there. When code and this file disagree, this file wins until it is updated.

---

## 1. Design direction

- **Refined, not childlike.** It should feel like a serious finance tool that happens to teach: think research terminal crossed with a well-set textbook. No pill buttons, no bright gradients, no emoji, no cartoon blobs.
- **Dark first.** Dark is the default theme. Light is a full, equal theme, not an afterthought.
- **Very dark background, white high-contrast text.** No cream, no light bluey navy backgrounds. Blue is an accent, not a background.
- **Two voices.** The Tutor speaks in a serif (Newsreader). The product UI and every number speak in a sans (Geist). Anyone glancing at the screen can tell "explanation" from "tool" by the type alone.
- **Numbers are the hero.** Widgets put one key number first, then the breakdown, then the chart.

---

## 2. Color

### 2.1 Tokens

Site colors are CSS custom properties. The site frame and Lesson panes use the site tokens below. A Widget can use its own palette for controls, results, and data visuals. See [Widget palette](WIDGETS.md#palette).

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--bg` | `#05101C` | `#FFFFFF` | Page background, the Widget pane of a Lesson (§5.16), the fill of an input, the base of a Widget's tinted visual panel (`WIDGETS.md` §3), the browser's theme colour (§9.3) |
| `--surface` | `#0F1C29` | `#F4F7FB` | The Tutor pane, cards, the Widget shell |
| `--raised` | `#1C2B3B` | `#DEE5ED` | Hover and selected fills |
| `--line` | `#243444` | `#D2DAE4` | Containers and dividers: the 1px border of a card, pane or Widget, a rule, a chart baseline |
| `--line-strong` | `#5B6E83` | `#718295` | The edge of anything operable (an input, a secondary button, a floating menu, a hovered card or link, the pane divider) and the outline of an empty mark |
| `--text` | `#EDF1F6` | `#05101C` | Primary text |
| `--muted` | `#9CABBC` | `#445466` | Secondary text, labels, captions, inactive nav. Also a chart's neutral marks (§5.9). Never a resting border |
| `--accent` | `#FFFFFF` | `#05101C` | Primary button, focus ring, the 2px rule under the current section or step, the fill of an Available roadmap mark (§5.14), the selected radio of a Checkpoint in the Tutor pane |
| `--on-accent` | `#05101C` | `#FFFFFF` | Text on `--accent` |
| `--chart-2` | `#6E86C2` | `#6E86C2` | The 2px rule over a finished step in the Tutor pane (§5.2). Not a chart colour: a chart draws from the Widget palette (§5.9) |
| `--user` | `#22396F` | `#22396F` | The learner's chat bubbles |
| `--user-text` | `#FFFFFF` | `#FFFFFF` | Text inside `--user` bubbles |
| `--gain` | `#70D8AC` | `#137253` | Positive changes (numbers only) |
| `--loss` | `#FF9BAD` | `#B2374B` | Negative changes (numbers only) |

The neutrals are one low-chroma ramp at a single cool hue, built up from the dark page colour `#05101C`. Light mode is a mirror of dark: background and text swap (light `--text` is dark `--bg`), the accent stays "maximum contrast ink", and the two blues (`#22396F`, `#6E86C2`) are identical in both themes so the brand reads the same. `--gain` and `--loss` are the Widget palette's green and red (`--widget-gain`, `--widget-loss`), so the site has one green and one red.

Borders:
- `--line` separates. It is quiet on purpose (about 1.4:1 on `--bg`) and never the only sign that something can be used.
- `--line-strong` marks what a visitor can operate or count, and holds 3:1 on `--bg` and on `--surface` (§2.3).
- `--muted` is a text colour. The pane divider (§5.16) and the empty marks of a hovered roadmap row (§5.14) turn `--muted` under the pointer, and a chart may draw a neutral mark in it (§5.9); no border rests in it.

### 2.2 The 60-30-10 rule

Measured by screen **area**. Widget palettes follow [their own rules](WIDGETS.md#palette).

| Share | Dark | Light |
|---|---|---|
| 60% dominant | `--bg` `#05101C` | `--bg` `#FFFFFF` |
| 30% secondary | `--surface` `#0F1C29` + `--line` `#243444` | `--surface` `#F4F7FB` + `--line` `#D2DAE4` |
| 10% accent | `--accent` `#FFFFFF` plus the blues `#22396F` / `#6E86C2` | `--accent` `#05101C` plus the blues `#22396F` / `#6E86C2` |

Rules:
- Accent area is reserved for: the one primary button per view, the rule under the current section or step, the filled marks of the roadmap (§5.14), the selected radio of a Checkpoint, the learner's chat bubbles, focus rings. If more than ~10% of a screen is accent, something is wrong. `--accent` is not a chart colour: a Widget draws its data from its own palette (`WIDGETS.md` §3).
- When the site uses gain and loss colors on numbers, include a sign or arrow (`▲` / `▼`, `+` / `−`).
- Never use the blues as page or card backgrounds. The brand mark and icons use the same fixed blue tile (§5.11).

### 2.3 Contrast (checked, WCAG 2.x)

| Pair | Dark | Light | Floor |
|---|---|---|---|
| `--text` on `--bg` | 16.8:1 | 19.1:1 | 15:1 |
| `--text` on `--surface` | 15.1:1 | 17.8:1 | 14:1 |
| `--muted` on `--bg` | 8.1:1 | 7.7:1 | 7:1 |
| `--muted` on `--surface` | 7.3:1 | 7.2:1 | 7:1 |
| `--muted` on `--raised` | 6.1:1 | 6.1:1 | 6:1 |
| `--line-strong` on `--bg` (edges) | 3.6:1 | 3.9:1 | 3:1 |
| `--line-strong` on `--surface` (edges) | 3.2:1 | 3.6:1 | 3:1 |
| `--on-accent` on `--accent` | 19.1:1 | 19.1:1 | 15:1 |
| `--user-text` on `--user` (user bubble) | 11.1:1 | 11.1:1 | 7:1 |
| `--chart-2` on `--surface` (graphics) | 4.8:1 | 3.3:1 | 3:1 |
| `--widget-primary` on `--surface` | 8.4:1 | 6.9:1 | 4.5:1 |
| `--widget-reference` on `--surface` | 9.7:1 | 5.4:1 | 4.5:1 |
| `--widget-gain` (and `--gain`) on `--surface` | 9.9:1 | 5.4:1 | 4.5:1 |
| `--widget-loss` (and `--loss`) on `--surface` | 8.6:1 | 5.5:1 | 4.5:1 |
| `--widget-risk` on `--surface` | 10.2:1 | 5.5:1 | 4.5:1 |

Ratios are rounded down. `test/tokens.test.ts` reads the tokens from `app/globals.css` and fails when a pair falls below its floor. Every Widget palette colour is held to the text minimum because Widgets set labels and formulas in them. The five are close in lightness, so a Widget never tells two of them apart by hue alone (`WIDGETS.md` §3).

Minimums: body text 4.5:1, large text, chart marks and the edge of a control 3:1. Any new color must be checked before it ships.

---

## 3. Typography

### 3.1 Families

| Role | Family | Source |
|---|---|---|
| Serif: Tutor prose, headings, wordmark | **Newsreader** (variable, with optical size) | Bundled Fontsource variable font |
| Sans: UI, labels, buttons, all numbers | **Geist** | Bundled Fontsource variable font |

Every number uses `font-variant-numeric: tabular-nums` so columns and changing values don't jitter.

### 3.2 Scale

| Token | Family | Size / line-height | Weight | Use |
|---|---|---|---|---|
| `display` | Newsreader | 40 / 46px, tracking −0.01em | 500 | Page title, and a section heading on the landing page |
| `h2` | Newsreader | 26 / 32px | 500 | Section heading, the Lesson title in the Tutor pane |
| `h3` | Newsreader | 22 / 29px | 500 | Card headings |
| `prose` | Newsreader | 18 / 30px (1.65) | 400 | Everything the Tutor says, and long-form text on pages |
| `wordmark` | Newsreader | 26px | 600 | "Diversify" in the top bar, the footer and the landing hero |
| `body` | Geist | 16 / 26px (1.6) | 400 | Default UI text, descriptions |
| `small` | Geist | 14 / 22px | 400 / 600 | A Widget's explanation, tables, Checkpoint options, breadcrumbs and meta lines; pane and footer headings (600) |
| `caption` | Geist | 13 / 19px (1.45) | 400 / 600 | "Tutor" name tag, field labels, slider labels and values (600), legends, chart axis |
| `chat` | Geist | 15 / 22px | 400 | Nav links, the learner's own messages |
| `key-number` | Geist | 36 to 44px, line-height 1.13, tracking −0.035em, tabular | 600 | The main result in a Widget |

The sizes above are what a 1440px-wide window shows. §3.3 says how each one scales. The key number is the exception: it has no token and does not follow the window. It scales with its Widget's width (`clamp(2.25rem, 8cqi, 2.75rem)`): 36px in a Widget 450px wide or narrower, 44px from 550px of Widget width. One class draws it in a Lesson's Widget and in a landing Widget, `.key-number` in `app/globals.css` (`WIDGETS.md` §4 and §14).

Rules:
- Sentence case everywhere. No all-caps labels, no letter-spaced eyebrows.
- Two weights per family: Newsreader 400/500 (600 only for the wordmark, wherever it is drawn: the bar, the footer, the landing hero, the icon and the share image), Geist 400/600 (500 allowed for buttons and nav).
- Line length: Tutor prose ~45–55 characters; descriptions and any running text max `62ch`.
- Italic only for genuine emphasis inside Tutor prose, never in UI.

### 3.3 Fluid scale

Type sizes are `clamp()` tokens in `app/globals.css`. Use the token, never a raw size.

| Token | 375px | 1440px | 2560px | Use it for |
|---|---|---|---|---|
| `--text-display` | 32 | 40 | 48 | Page title (`h1`), a section heading on the landing page |
| `--text-h2` | 24 | 26 | 28 | Section heading (`h2`), the Lesson title in the Tutor pane |
| `--text-h3` | 20 | 22 | 24 | Card heading (`h3`) |
| `--text-wordmark` | 24 | 26 | 28 | "Diversify" in the top bar and footer |
| `--text-prose` | 18 | 18 | 20 | Serif running text: Tutor prose, long-form pages |
| `--text-body` | 16 | 16 | 18 | Default UI text. `body` already has it |
| `--text-chat` | 15 | 15 | 17 | Nav links, the learner's messages |
| `--text-small` | 14 | 14 | 16 | Buttons, labels, footer links, tables |
| `--text-caption` | 13 | 13 | 14.5 | Eyebrows, field labels, the line under a Topic name |
| `--text-hero` | 36 | 64 | 68 | The tagline on the landing page (§5.17), and nothing else. Defined on `.landing`, not on `:root` |

Rules:
- **A 1440px window shows the §3.2 size exactly.** Wider windows get a little more, up to 2560px.
- **Reading and interface text never goes below its §3.2 size.** `prose` down to `caption` hold their size from 1440px all the way down to a phone. Only headings shrink on small screens.
- Every bound is in `rem`, and every middle term mixes `rem` with `vw`. Text therefore still grows with browser zoom and with the reader's own text size. A size written in `vw` alone would not.
- Plain `h1`, `h2` and `h3` already use `--text-display`, `--text-h2` and `--text-h3` in the serif. A page does not restate them.
- `.prose` gives serif running text at `--text-prose`, line height 1.65, at most `62ch` wide.
- A component that sizes itself from its own width (a Widget) may use container units (`cqi`) inside `clamp()` with `rem` bounds instead.
- The largest size of a token is never more than 2.5 times its smallest.

---

## 4. Layout

### 4.1 Page

Every page sits inside the site frame with a skip link, the top bar (§5.1), and one `<main id="main">`. Landing, About, Topics and Lesson previews also have the footer (§5.12). An Available Lesson opens a focused workspace (§5.16).

A page picks one of two containers:

| Container | Topic | Width |
|---|---|---|
| Reading width | `page-shell` | Up to 1440px (`--page-max`), centered, with the side gutters inside that width |
| Full width | `page-shell full-width` | The whole window, with the same side gutters. Only the page of an Available Lesson uses it (§5.16), and that page stops at `--workspace-max` |

- Side gutters are `--gutter`: 16px on a phone, 24px at 1440px, 32px at 2560px.
- The top bar lines up with the page's container. The footer lines up with the reading-width container.
- Add `page-content` to the page's container for the usual space above and below the content (`--space-48` above, `--space-24` below). The Lesson workspace sets its own.
- Running text stays within `--measure` (`62ch`), however wide the container is.
- Nothing scrolls sideways at 375px, and everything reflows at 200% zoom.
- The page of an Available Lesson uses a two-pane grid with a narrow divider (§4.2, §5.16). Stack the panes when their minimums cannot fit.

### 4.2 Two panes

| Pane | Minimum width | Default share |
|---|---|---|
| Tutor (left) | 320px | Half the space after the divider, subject to pane minimums |
| Widget pane (right, headed "Workspace") | 440px | Half the space after the divider, subject to pane minimums |

On a wide, tall screen, fill the viewport space below the top bar and breadcrumbs with one frame. Align the panes at the top and bottom, separate them with a thin rule, and scroll their contents independently. Keep the Tutor composer in view while its content scrolls. A short window uses document scrolling so controls leave room for the learning content. When the panes cannot fit side by side, stack the Tutor above Workspace, hide the divider and Reset split, and provide a jump link to Workspace.

The divider supports pointer and keyboard resizing (§5.16). Save the learner's preferred split on the device. When a Widget needs more room, the shared frame may widen Workspace temporarily within the pane minimums. Manual resizing takes precedence and updates the saved preference. Closing the wide Widget restores the preferred split. Reset split restores and saves an even split where the minimums allow.

**Wide screens.** The Lesson's page uses the whole window up to `--workspace-max` (`120rem`, 1920px). The page and top bar share the same alignment.
- The Tutor's text keeps to `--measure` however wide the learner draws its pane.
- A Widget keeps its 760px maximum. When the Widget pane is 1056px or wider and a second Widget is open (the comparison), the two sit side by side, each taking half. Below that they stack.

**Widgets adapt to their own width.** Each Widget's shell is a size container (`WIDGETS.md` §3), so a Widget lays itself out from the width it has. It never reads the window's width or the pane's.

### 4.3 Spacing, radius, edges

- Spacing scale (8px grid): `4, 8, 12, 16, 24, 32, 48, 56`.
  - Card padding 24px · gap between cards 16px · gap between stacked panes 16px.
  - `WIDGETS.md` §3 adds a Widget's own steps: 18, 20 and 28px in its padding and gap, and 12 to 22px inside its visual panel. They are for Widgets only.
  - The side padding of every band in a Lesson pane (the two headers, the Tutor's content and conversation, the composer, the Widget pane) is one value, `--pane-pad`, 14 to 22px with the window. Everything in a pane starts on one edge.
  - Known exception: the inside of the Tutor pane and of the Lesson's own Widget was built before the scale and keeps a few values off it (such as 5, 7, 9, 10, 15 and 18px). New work uses the scale; those move when that pane is next reworked.
- Radius: **8px** buttons, inputs · **12px** cards, panes, Widgets · **4px** value tracks, bar segments, the Lesson status tag and the divider's grip · **2 to 3px** a bar's top corners and the small marks that are counted or matched (a legend swatch, the roadmap marks, the basis-point squares), where 4px would round them into pills · **50%** a dot only (a chart marker, a slider thumb).
- Edges: 1px `--line` borders. **No shadows**, no glows, no gradients.
- Touch targets: every button, link in a menu, input and slider hit area at least **44px** tall (`--target`).

### 4.4 Fluid spacing

Spacing tokens are named after their size at 1440px. The four small steps are fixed. The four large steps shrink on small screens and grow a little on very wide ones.

| Token | 375px | 1440px | 2560px |
|---|---|---|---|
| `--space-4`, `--space-8`, `--space-12`, `--space-16` | 4, 8, 12, 16 | same | same |
| `--space-24` | 16 | 24 | 32 |
| `--space-32` | 24 | 32 | 40 |
| `--space-48` | 32 | 48 | 64 |
| `--space-56` | 40 | 56 | 72 |

- Use `--space-4` to `--space-16` inside a component, and `--space-24` and up between components and sections.
- `--radius-control` is the 8px corner and `--radius-card` the 12px corner.
- `--bar-height` is the full height of the top bar, border included (68px). Anything that must clear the pinned bar uses it: the page's scroll offset already does, so a heading reached by a link or a focused control is never hidden under the bar.

---

## 5. Components

### 5.1 Top bar
- One row, `--bar-height` tall, `--bg` fill, 1px `--line` bottom border. It stays pinned to the top while the page scrolls. On a very short window (under about 416px tall: a phone on its side, or heavy zoom) it scrolls away with the page so it cannot cover the content.
- Left: a home link with a `1em` square bars mark (§5.11) and the wordmark "Diversify" (Newsreader `--text-wordmark`/600, `--text`, no underline). The mark sits at the wordmark’s optical center with a `--space-8` gap. The mark is decorative, so the link’s accessible name is "Diversify". The link keeps its `--target` (44px) minimum height. The top bar reserves `--wordmark-reserved-width` (4.75em) for the text so the navigation stays in place as Newsreader loads.
- Nav: "Topics" and "About", Geist `--text-chat`. Inactive = `--muted`, 400. Hover = `--raised` fill, `--text`.
- **Current section** = `--text`, weight 600 and a 2px `--accent` rule under the label, so it never rests on color alone. A link to the page being shown carries `aria-current="page"`. A link or button for a section that contains it carries `aria-current="true"`. "Topics" is current on `/topics` and on every page below it.
- **Topics menu**: "Topics" is a button with a small chevron that opens a panel under it (`--surface`, 1px `--line-strong` because it floats over the page, radius 12px, 8px padding). The panel lists the five Topics. Each row is the Topic name over a `caption` line such as "Topic 2 · 1 of 5 Lessons available", read from the catalogue. A last row, "All Topics", goes to `/topics`.
  - It opens on click, Enter or Space, and also while a mouse pointer rests on it. Moving focus onto the button does not open it.
  - It closes on Escape (focus returns to the button), on a click outside, when focus leaves it, and after a link in it is followed.
  - It is a plain list of links behind a button with `aria-expanded`. Tab moves through it. No menu roles, no arrow keys.
- Right, an icon-only theme button shows a sun in dark mode or a moon in light mode. Its accessible name describes the action. A visitor sees "Sign in" and "Sign up". A signed-in learner sees "Sign out". Display account actions only when sign-in is configured.
- **Small screens** (below `48em`, which is 768px at the default text size): the bar shows the lockup and one "Menu" button. The button opens a full-screen dialog with the same links (Home, Topics with the five Topics, About), the same icon-only theme button and the account actions, and a "Close" button at the top.
  - The dialog is a native modal `<dialog>`: focus stays inside it, Escape closes it and focus returns to "Menu". The page behind cannot be reached or scrolled.
  - It also closes after a link is followed, and if the window grows wide enough for the full bar.
  - The breakpoint is in `em`, so a reader with large text gets the menu sooner instead of a crowded bar.

### 5.2 Tutor pane
- The Tutor pane shares the Lesson frame with Workspace. Its fill is `--surface`. Its header and composer frame a scrollable body when the panes sit side by side. Header, content, conversation and composer share one side padding, `--pane-pad` (§4.3).
- The header shows the position line "Topic N · Lesson M" with the Lesson status tag (§5.15), then the Lesson title as the page's `h1`. The progress row sits below and wraps on narrow screens. A 2px rule uses `--accent` and weight 600 for the current position, `--chart-2` for a finished one and `--line` for one to come. An engine Lesson shows the Key idea labels from its definition and Review. The present-value Lesson reads its four labels from `lib/lesson.ts` (Goal, Example, Experiment, Checkpoint).
- Authored content has a heading, the Tutor’s text and a caption saying where progress is kept. An engine Key idea ends with a two-part Checkpoint. The learner submits an answer and a reason. A correct pair opens the next Key idea and resets the Tutor scroll to the top. The final Checkpoint opens Review.
- Tutor messages appear below the authored content and Checkpoint. Each has a "Tutor" tag (`caption`, `--muted`, Geist) above serif `prose`, with 10px between paragraphs. The authored fallback uses "From the Lesson" as the tag. The pane follows the answer as it streams while the learner is at the bottom. Engine replies use text. Present-value replies can also show a comparison.
- Learner message: right-aligned bubble, `max-width: 90%`, `--user` background, `--user-text` text, `chat` type, padding 9px 12px, radius `12px 12px 4px 12px`.
- The composer has a top border, a visible "Ask about this Lesson" label, a text input and a primary "Send" button. The input's placeholder is `--muted`, not the browser's grey. It stays at the bottom of the Tutor pane on desktop and follows the Tutor content when stacked. A signed-out visitor sees "Sign in to ask the Tutor" when sign-in is configured.

### 5.3 Widget pane header
- "Workspace" is an `h2` in small, semibold UI type, with the compact Reset split button on the right in the side-by-side layout. The Lesson title is the page's main heading.
- The header is at least 52px tall with a 1px `--line` rule under it, and the pane's fill is `--bg`, so a Widget's `--surface` card stands out on it. The Lesson guide frame (§5.14) and the roadmap card set their headers the same way.

### 5.4 Card
- `--surface`, 1px `--line`, radius 12px, padding 24px, internal gap 4 to 16px from the spacing scale.
- Card heading in `h3` (serif). Sub-line in `small`, `--muted`.

### 5.5 Key number block
- Label above (`caption`, `--muted`), e.g. "Present value today".
- Number in `key-number`, `--text`. Currency through `Intl.NumberFormat('en-IN')`: `₹91.67`, `₹1,00,000`.
- Change line below in `caption` shows a signed amount and its reference point, for example `−₹8.33 vs. the 10% starting rate`. The amount takes the Widget's gain or loss color; no change is said in words, in `--muted`: "No change vs. the 10% starting rate".

### 5.6 Split bar
A chart of what a total is made of (`WIDGETS.md` §5.10). When several bars share a chart, use one scale.
- 14px tall, segments separated by a 3px gap, each segment radius 4px.
- Choose fills from the Widget's palette to distinguish the segments.
- Legend rows below: 10px swatch, label, value (tabular, right-aligned), percent (`--muted`, 40px column).
- Container gets `role="img"` and an `aria-label` summarising the split.

### 5.7 Slider
- Native `<input type="range">` with a real `<label>`. Its colour is the Widget's own: `accent-color: var(--widget-primary)`.
- Row above the track: label left (`caption`, `--muted`), live value right (`caption`, 600, `--widget-primary`, tabular, with unit).
- Hit area at least 44px tall, the full width of its field.
- In a landing Widget the label keeps 4px clear of its control, so the focus ring (§5.10) never meets a descender in the label.

### 5.8 Buttons
| Variant | Fill | Text | Border | Weight |
|---|---|---|---|---|
| Primary | `--accent` | `--on-accent` | none | 600 |
| Secondary | transparent | `--text` | 1px `--line-strong` | 500 |
| Quiet | transparent | `--text` | none | 500 |

All: min-height 44px, radius 8px, padding 8px above and below and 16px at the sides (12px for quiet, 18px for the landing page's calls to action), Geist 14–15px. Hover: secondary and quiet get `--raised` fill; primary lowers opacity to 0.9. One primary button per view. Quiet works for secondary actions such as the theme toggle, "Sign in", and a Widget's reset. The icon-only theme control has a 44px target and an accessible action name; it is one quiet button, drawn the same in the top bar, the small-screen menu and the footer. The edge of a secondary button is `--line-strong`, not `--line`: the edge is what shows it can be pressed (§2.1).

### 5.9 Charts
- A chart draws its data from the Widget palette, one job per colour (`WIDGETS.md` §3): `--widget-primary` for what the learner moves, `--widget-reference` for what stays fixed, `--widget-gain` and `--widget-loss` for a signed change, `--widget-risk` for risk. `--accent` and `--chart-2` are not chart colours.
- Two palette colours never touch. Where two marks meet, a 2px gap, a dash, a position of their own or a label separates them, never hue alone.
- Baseline and guides `--line`. A mark with no palette job is `--muted`: a segment that is neither the live value nor its reference (the `neutral` tone), and a zero or mean line, which `--line` cannot show across a `--line` track. An empty mark that must be counted is outlined in `--line-strong`. Axis and labels `caption`, `--muted`, never smaller; values tabular.
- Bars: top corners 2 to 3px, flat fills. No 3D extrusion, no gradients, no drop shadows. A bar is always as tall as its value: in a stacked bar no band has a minimum size, and a band too thin to draw with its gap is drawn as part of the band under it (`WIDGETS.md` §14).
- Two or more series always have a legend (the mark as drawn + words). Charts carry an `aria-label` or sit beside their values as text.

### 5.10 Focus
- `:focus-visible` → `outline: 2px solid var(--accent); outline-offset: 2px` on every interactive element. Never remove focus outlines.
- **Skip link**: the first thing Tab reaches on every page is "Skip to content" (`app/_frame/skip-link.tsx`). It is hidden until focused, then shows at the top left above the bar as a primary button. It moves the reader and the keyboard focus to `<main id="main">`, so the next Tab lands on the first control of the content. `<main>` takes focus only this way and shows no ring. Like every in-page link it is a Next.js `<Link>` (§7).

### 5.11 Brand mark, icon and share image
- **Mark:** four fixed white (`#FFFFFF`) bars rising left to right on the fixed brand blue (`#22396F`). On the 32-unit grid, bars are 4 wide with 2 between them, 7, 12, 17 and 22 tall, and centered across the tile with a 5-unit bottom inset. Their top corners are 1 unit, like the chart bars (§5.9). The tile’s usual corner radius is 8 units.
- **On the page:** the top bar and footer draw the mark as a decorative inline SVG with fixed `1em` dimensions. Its colors stay the same in both themes. In light theme the tile sits on white.
- **Icons:** the 32px browser-tab icon uses the usual 8px tile corners, so every edge lands on a whole pixel. The 180px home-screen icon uses a square tile that the device rounds. The PNG and SVG renderers share the drawing in `lib/brand-mark.ts`.
- **Share image:** 1200 × 630 on the dark `--bg`. The centered 120px mark sits 40px above the centered wordmark "Diversify" (Newsreader 600, 136px, `--text`). The tagline "Learn how money works. Then learn to diversify." (Newsreader 400, 46px, `--muted`) keeps one sentence per line. A centered 630 × 630 crop contains the entire mark, wordmark and both lines.
- Generated images cannot read CSS tokens or the bundled woff2 fonts. `app/brand-image.tsx` restates the dark values of `--bg`, `--text` and `--muted`, and `assets/fonts` holds static Newsreader cuts for the share image. Update them when a token or the serif changes; `test/tokens.test.ts` fails while the restated colours differ from the tokens.

### 5.12 Footer
- The footer sits below the content on browsing pages and Lesson previews, with a 1px `--line` top border, `--bg` fill, and `small` text in `--muted`.
- Left: the same home-link lockup as the top bar (§5.1) above the tagline (Newsreader `prose`, `--muted`).
- Right: two link lists with a `small`/600 `--text` heading each. "Topics" lists the five Topics and "All Topics". "Diversify" lists Home and About. Links are `--muted`, and `--text` with an underline on hover.
- The bottom row pairs the note from `lib/brand.ts` with the same quiet sun or moon theme button as the top bar (§5.8), with no border of its own.
- Below `48em` the three parts stack.

### 5.13 Not-found page
- Shown inside the frame for any address that has no page.
- Left: it opens as every page does (§5.15): a line above the title, "Error 404" (`caption`, `--muted`), the title "We can’t find that page" (`display`) and one `prose` sentence in `--muted`, with `--space-16` between them. Then two buttons: "Browse the Topics" (primary, to `/topics`) and "Go to the home page" (secondary).
- Right (below on small screens): "Or go straight to a Topic" (`h3`) over the five Topics in one card, each row as in the Topics menu (one component, `app/_frame/topic-row.tsx`, draws the row in all three places).
- No illustration.

### 5.14 About page
- At `/about`, title "About · Diversify", in a reading-width `page-shell page-content`. It is one `<article>`: a header, then five sections in this order: why Diversify exists (with "Why the path ends at diversification" as an `h3` inside it), how a Lesson works, principles, roadmap, what Diversify is not.
- **Header:** "About Diversify" (`display`) over one `prose` sentence in `--muted`.
- **Section:** a 1px `--line` rule above, `--space-48` of padding above and below, a plain `h2`, then the content with `--space-24` between its blocks. From `60em` the heading sits in a left column (4 of 12) and the content in the right (8 of 12), so a wide page is not one thin column, and the heading stays pinned under the top bar while its section is read (on a very short window, where the bar is not pinned, it is not either). Below `60em` they stack. No band backgrounds and no illustration.
- **Text and figures.** Running text is Newsreader `prose` within `--measure`, `--space-16` between paragraphs. A link inside it is `--text` with a 1px underline. A figure (the Lesson guide frame, the roadmap card, the note) takes the whole content column.
- **How a Lesson works:** one `prose` sentence introduces taking Key ideas one at a time. Then the Lesson guide frame, below. A final `prose` paragraph explains that each Key idea ends with a Checkpoint the learner must answer correctly, and that the Lesson ends with a review. The landing page (§5.17) and About use the same copy from `lib/lesson-guide.ts` and the same frame.
- **Lesson guide frame** (`app/_topics/lesson-guide-frame.tsx`): the Lesson workspace (§5.16) in miniature, built from the guide's two parts.
  - One frame, 1px `--line`, radius 12px, holding two panes: "The Tutor explains" on `--surface` and "You move the Widgets" on `--bg`, the fills of the Tutor pane and the Widget pane. The seam between them is the frame's own `--line` fill showing through an 8px gap, the width of the divider's column. There is no grip: nothing here can be dragged.
  - Each title is an `h3` set as a pane header (§5.3): Geist `small`/600, at least 52px tall, a 1px `--line` rule under it. Under it sits the part's one sentence in `--muted`: the Tutor's in Newsreader `prose`, the other in Geist `body`, so the two voices (§1) show.
  - The frame is a size container. From 30rem of its own width the panes sit side by side and the frame is at least 12rem tall, so it keeps a window's proportions. Below that they stack, the seam running across. 30rem is under the narrowest the frame gets beside the landing page's section head (§5.17), so a window wide enough for two columns never shows the panes stacked.
- **Principles:** a list, not cards, with a 1px `--line` rule between items. Each is an `h3` over one `prose` paragraph. From 42rem of list the `h3` sits beside its paragraph instead (1 of 3 and 2 of 3, on one baseline), so the paragraph ends at the column's edge, where the figures end.
- **Roadmap:** one `--surface` card.
  - Its header gives the total in the sentence the Topics index uses (§5.15), set as a pane header (Geist `small`/600, tabular, a 1px `--line` rule under it). Under it, an ordered list of the five Topics with 8px of padding around it.
  - Each row is a single link to the Topic page, at least 44px tall, with 8px corners and a `--raised` fill on hover. It holds "Topic N" and "N of M Lessons available" (`caption`, `--muted`, tabular; `--text` on a hovered row), the title (Newsreader `h3`) and one mark per Lesson.
  - A mark is 8px tall and at most 16px wide, with 2px corners, so it is a bar and not a pill. It has a 1px `--line-strong` outline and is filled `--accent` when the Lesson is Available. On a hovered row the empty outline turns `--muted`, because `--line-strong` falls below 3:1 on `--raised`. Under a contrast theme the fill is `LinkText`, the colour the outline takes there (§10). The marks are hidden from screen readers because the count says the same thing.
  - Every row draws its marks at one width: 16px where the marks of the longest Topic fit on one line, and narrower where they would not. So the lengths of two rows can be compared, and a row of marks never wraps.
  - The card is a size container, and all five rows always take the same shape. Below 48rem of card a row is "Topic N" and the count on one line, the title under them, the marks under the title. From 48rem the title, the marks and the count each take a column that the five rows share: the title column is as wide as the longest title, the marks start level after it, and the counts end level at the card's edge. At 48rem a mark is still about 11.5px wide, a bar; any narrower and it would be nearly square.
  - Under the card sits the page's one primary button, "Browse the Topics".
- Everything in the roadmap is read from the Topic catalogue (`lib/catalogue.ts`). A Topic has no status word of its own: its count is its status.
- **Not investment advice:** the sentence from `lib/brand.ts`, the same one as the footer (§5.12), set in Newsreader `h3` inside a `--surface` card, followed by `prose`.
- A secondary button at the end of "How a Lesson works" names and opens the first Available Lesson, currently Topic 1 · Lesson 1, "What do a company's accounts tell you?".
- Copy rules: §8, plus short sentences, concrete claims, and no marketing voice.

### 5.15 Topics index, Topic page and Lesson page
All three are reading-width pages (`page-shell page-content`) and read every Topic, Lesson, number, count and link from the Topic catalogue (`lib/catalogue.ts`). Adding a Lesson there changes these pages and nothing else needs editing. Titles are "Topics", the Topic title and the Lesson title, each followed by "· Diversify". An address that names no Topic or Lesson gets the not-found page (§5.13).

**Shared pieces** (in `app/_topics/`, words in `lib/topic-pages.ts`):
- **Breadcrumbs:** Topics › Topic › Lesson, above the title of a Topic page and a Lesson page. A `nav` labelled "Breadcrumbs" holding an ordered list of links in `small`, `--muted`, each 44px tall, underlined on hover. The last link is the page itself: `--text`, weight 600, `aria-current="page"`. The "›" between steps is drawn in CSS and is not read out. A long trail wraps; nothing is cut short.
- **Lesson status tag:** the exact word "Available" or "In progress" and no other. `caption`, 1px border, 4px corners, 2px by 8px padding. Not a pill, and never green or red: `--gain` and `--loss` are for signed numbers. "In progress" is `--muted` at 400 with a `--line` border. "Available" is `--text` at 600 with a `--line-strong` border. On a hovered Lesson row of the Topic page the tag's border turns `--line-strong`, because `--line` disappears on `--raised`. The word carries the meaning, not the colour.
- **Position line:** "Topic N · Lesson M" (`small`, `--muted`, tabular) with the Lesson's minutes when set, then its status tag. The line sits directly above the title in the preview and Tutor pane.
- **Lesson minutes:** `N min` from the catalogue, in muted, tabular text at the surrounding metadata size. Keep the value and unit together. Use the same treatment in the position line and the Topic's Lesson rows.
- **Previous and next** appear below In progress Lesson previews. Each bordered link shows the position above the Lesson title, and takes a `--raised` fill and a `--line-strong` border on hover. They follow the catalogue order across Topics. At the ends of the path, show only the link that exists. From `40em` they sit side by side with next on the right. Below that they stack.
- **Topic list:** an ordered list of the five Topics, one §5.4 card each: "Topic N" (`caption`, `--muted`), the title (Newsreader `h2`, or `h3` under a section heading), the description (`body`, `--muted`, within `--measure`) and "N of M Lessons available" (`small`, tabular). The title is the link and its hit area covers the card. On hover the border turns `--line-strong` and the title is underlined; the focus ring goes round the whole card. From `60em` the count moves to the card's top right, on the baseline of "Topic N". The landing page uses the same list.

**Page intro.** The three pages open the same way: the title (`display`) over `prose` in `--muted`, as the About header and the landing hero set theirs.

**Topics index** (`/topics`): "Topics" (`display`), one `prose` paragraph on how the path runs, the total ("2 of 40 Lessons available across 5 Topics", `small`, `--muted`), then the Topic list. The total is one sentence built in one place, `catalogueAvailability()` in `lib/topic-menu.ts`; the landing page and the About roadmap show the same sentence.

**Topic page** (`/topics/<topic>`): breadcrumbs, "Topic N" (`caption`, `--muted`), the title (`display`), the description (`prose`). Then a 1px `--line` rule and two parts, side by side from `60em` in the same 4 to 8 split as the About page (§5.14) and stacked below it. Side by side, the left part stays pinned under the top bar while the longer right part is read, as the About page's section headings do.
- "What you’ll be able to do" (`h2`) over the Topic's outcomes as a bulleted list in `body`.
- "Lessons" (`h2`) with the Topic's count on the same line, over one `--surface` card listing every Lesson in order. A row is "Lesson N" (`caption`, `--muted`), the title (Newsreader `h3`), and the minutes when set beside the Lesson status tag. The whole row links to the Lesson's page, whatever its status, and is `--raised` on hover. Below `40em` the number, minutes and tag sit above the title.

**Lesson page** (`/topics/<topic>/<lesson>`): breadcrumbs, the position line, the title (`display`), one `prose` sentence. Then the rule and the same two-part split:
- "You’ll be able to" (`h2`) over the Lesson's three goals as a bulleted list.
- "Key ideas" (`h2`) over the key ideas in `prose`, with a 1px `--line` rule between them. The text keeps to `--measure`; the rule spans the column, as the card under it does.
- **In progress Lesson:** the sentence says the Lesson is still being built. Under the key ideas a `--surface` card, "A Lesson you can take now", names the nearest Available Lesson (position and Topic in `caption`, title in Newsreader `h3`). The page's primary button opens it, with its position in the label. From `40em` the button sits beside those three lines, at the card's far edge; below that it sits under them.
- **Available Lesson:** opens the Lesson workspace (§5.16), with breadcrumbs and the position line. The Tutor introduces and teaches the Lesson.

### 5.16 Lesson workspace page and pane divider
The page of an Available Lesson (`/topics/<topic>/<lesson>`) contains the top bar, breadcrumbs back to the Topic, and one shared Lesson frame. The frame spans the available width up to `--workspace-max` (§4.2). It is one shape: a 1px `--line` outline with 12px corners around the Tutor pane (`--surface`), the 8px divider column (`--line`) and the Widget pane (`--bg`). When the panes stack, each is its own 12px-cornered box with a 1px `--line` border, 16px apart, and the divider is gone. The position line and Lesson title sit in the Tutor pane's header. The completion step may offer a compact "Next Lesson" link to the next Available Lesson in catalogue order. Leave the footer and Previous/Next cards to browsing pages.

The route picks the workspace by Lesson id (`lib/lesson-workspaces.ts`). `SplitWorkspace` (`app/split-workspace.tsx`) owns the frame, divider, reset and narrow-screen layout. The shared Lesson engine takes the Tutor text, Widgets and Checkpoints from a definition. The same frame also hosts the present-value workspace. A registered In progress workspace opens for review in local development and Vercel Preview.

**Pane divider.** The bar between the Tutor pane and the Widget pane. (§5.6 is a different thing: a chart of two segments.)
- An 8px column, the full height of the panes, with a 44px hit area centered on the seam and a `col-resize` cursor.
- A 1px hairline runs down its middle.
- A small grip marks where to drag. Hover, keyboard focus, and dragging emphasize the divider. Keyboard focus has a visible ring.
- The hairline, the grip's edge and its two lines rest in `--line-strong`. Under the pointer the hairline and the edge turn `--muted`, the two lines turn `--text` and the grip fills with `--raised`; keyboard focus and dragging keep the same `--raised` fill and turn all three `--accent`.
- It is a focusable `separator` named "Tutor pane width". Left and Right move it 36px, Home and End go to the two limits. A vertical swipe that starts on it still scrolls the page.
- No transition on any of it. Theme and reduced motion need no special case.

**Reset split** is the only visible split button. Its target is at least 44px tall. The divider and reset disappear together when the panes stack.

### 5.17 Landing page
At `/`, title "Diversify" alone (the page shares the root segment with the layout, so it takes the layout's default title). A reading-width `page-shell` with the class `landing`; it sets its own space above and below, so no `page-content`. Which Topic comes first, which Lesson can be taken now, the five Topics, their counts and each Widget's Topic are read from the Topic catalogue through `lib/landing.ts`. No link on the page is a hard-coded slug.

It has five parts in this order. The order is the argument: what this is, proof that you learn by doing, the whole path, how one Lesson goes, where to start.

- **Hero.** One `h1` holding the name ("Diversify", Newsreader 600 at `--text-wordmark`) over the tagline (Newsreader 500 at `--text-hero`, line height 1.04, tracking −0.02em), each sentence of the tagline starting its own line. Then one `prose` sentence in `--muted` saying you learn by moving the numbers yourself, the two calls to action, and a row of in-page links under a 1px `--line` rule.
  - Primary button: "Start with Topic 1", to the first Topic in the catalogue. Secondary button: "Take a Lesson now", to the Available Lesson nearest the start of the path; it is left out when no Lesson is Available. Both are `chat` size with 18px side padding.
  - In-page links ("Try the Widgets", "See the Topics", "How a Lesson works"): `small`, `--muted`, 44px tall, underlined on hover, each followed by a "↓" drawn in CSS and not read out. A `nav` labelled "On this page".
  - Below `72em` the hero is one column. From `72em` the tagline takes the width of its longer sentence, with one sentence to a line, and the rest sits beside it, aligned to its last line.
  - No picture, no band, no gradient. The type is the hero; the Widgets, directly below, are the pictures.
- **Section.** The three middle parts share one shape: a 1px `--line` rule, `--space-56` of padding above and below, then a head and the content. The head is an `h2` at `--text-display` and one `prose` paragraph in `--muted`; from `60em` they sit side by side (5 of 12 and 7 of 12). In the two parts whose head stays in the left column (Topics, How a Lesson works) the paragraph sits under the heading and the content takes the 7. The `id` an in-page link points at is on the `h2`.
- **Widgets** (`#widgets`): the four slots, placed by one component, `LandingWidgets` in `app/_landing/landing-widgets.tsx`. The page never names a Widget. One column while a slot would be narrower than 470px, the width at which a Widget's two sliders sit side by side, and two by two from there (a window of about 1000px), never three. The grid counts its own columns from its own width, so the change does not depend on a scrollbar and no Widget goes back to stacked sliders as the window widens. Each slot is a list item and a size container named `landing-widget`, so a Widget lays itself out by its slot's width (`WIDGETS.md` §3). Order: present value, basis points, compound growth, two-asset diversification, ending on the idea the product is named for. The two short Widgets share the first row and the two chart Widgets the second, so no row stretches a short panel. Each slot holds a compact landing Widget (`WIDGETS.md` §14) in the shared Widget shell: its Topic as a link above a claim-style title (the eyebrow of every Widget, `WIDGETS.md` §8), one or two sliders, then one tinted panel with the key number, a small chart and the explanation (the formula, one sentence and the assumptions). The Widget fills its slot's width (the shell's 760px maximum is a Lesson's rule and is lifted here) and its slot's height. While the explanation is under the chart, the explanations of two Widgets in a row line up at the foot (`WIDGETS.md` §14). The slot reveals as it scrolls in (§7); the Widget's own parts never animate in.
- **Topics** (`#topics`): the Topic list from §5.15 with `h3` titles. From `60em` the head stays in the left column, pinned below the bar while the five cards run down the right, and each card keeps its count under its description. A line under the head's paragraph gives the total ("2 of 40 Lessons available across 5 Topics", `small`, tabular).
- **How a Lesson works** (`#how-a-lesson-works`): laid out as the Topics part is. From `60em` the head, with the `prose` introduction on Key ideas under its heading, stays in the left column. On the right, with `--space-24` between them: the Lesson guide frame (§5.14), the `prose` paragraph on Checkpoints and review, and a secondary button that names and opens the first Available Lesson. Everything reads from the same guide as About (§5.14).
- **Closing call to action:** one `--surface` card (§5.4, with `--space-48` of padding) holding an `h2` at `--text-display`, one `prose` sentence, the primary button again and a secondary button to the About page. The hero and the closing card are a page apart, so each view still has one primary button.
- **Motion:** every block below the hero reveals as it scrolls into view, under the rules in §7. A clicked in-page link glides.
- Copy rules: §8. Short sentences, concrete claims, and only the glossary's words for Topic, Lesson, Widget and Tutor.

---

## 6. Widgets

Widgets are the heart of the product. `WIDGETS.md` is their rulebook; the visual rules that tie them to this file:

- Surfaces and rules come from the tokens above (`--surface`, `--bg`, `--line`, `--line-strong`). Controls, data and the formula come from the Widget palette (`--widget-*`), each colour with one job (§5.9, `WIDGETS.md` §3).
- One anatomy everywhere, in a Lesson and on the landing page: header, controls, then one tinted panel that holds the key number, the chart and its explanation (`WIDGETS.md` §2).
- Flat and two-dimensional. No illustration, no characters, no 3D (`WIDGETS.md` §1 and §12). Shapes exist only to show data.
- One idea per Widget: one key number, one interaction (sliders, toggles), at most one chart.
- Every Widget sits in the shared Widget shell and lays itself out from its own width (§4.2, `WIDGETS.md` §3).
- Every Widget works in both themes, using the tokens and the Widget palette only; check both before shipping.

---

## 7. Motion

- **Nothing animates in on load.** A page arrives complete.
- **Subtle reveals on scroll are allowed, on the landing page only (§5.17).** A block may rise by at most 12px and fade in as it crosses the bottom edge of the window. A section head, which holds the heading an in-page link scrolls to, only fades: a translate held while the head is off-screen would displace that target, and the link would stop short of its place under the bar. A reveal must be:
  - **an extra, not a condition.** The hidden state lives only inside the animation's keyframes, never in the element's own style, and no script is involved. A browser without scroll-driven animations, a visitor without JavaScript and a printed page all show the content in place.
  - **tied to the scroll position, not to a clock.** A block that is inside the window is fully shown. So a visitor who returns to the middle of the page by the back button, or who arrives at a `#section` link, never meets content still waiting to appear.
  - **opacity and `translate` only.** Nothing that changes a block's size or the page's height, so the scroll position never shifts.
  - **fully off under reduced motion.** It is declared inside `@media (prefers-reduced-motion: no-preference)`, so with reduced motion it does not exist. It is also inside `@supports ((animation-timeline: view()) and (animation-range: entry))`.
  - Never on the first screen (the hero), and never on a Widget's own parts (`WIDGETS.md` §12). The slot that holds a Widget may reveal; the Widget inside it does not animate.
- **Scrolling is the browser's own.** No scroll-jacking, no wheel or touch listeners, no `scroll-snap`.
- **A clicked in-page link glides; keyboard focus does not.** `html` has `scroll-behavior: smooth`, also only inside `prefers-reduced-motion: no-preference`. In the same block, `html:has(:focus-visible)` sets it back to `auto`. So a pointer click on an in-page link glides, and while the keyboard has focus on something the page jumps: tabbing to a control below the window, or pressing Enter on an in-page link, moves the page at once instead of animating it on every press. `<html>` carries `data-scroll-behavior="smooth"`, which tells Next.js to keep moving from one page to another instant: only links within a page glide. `html` has `scroll-padding-block-start` of the bar's height plus `--space-16`, so the target heading lands below the sticky bar.
- **An in-page link is a Next.js `<Link href="#id">`, not a plain `<a>`.** A plain anchor adds a history entry that Next.js does not know about. The back button then changes the address without bringing the page back. This covers the skip link too (§5.10); because a Next.js link does not move keyboard focus the way the browser's own jump does, the skip link also focuses `<main>`.
- **The back button returns the visitor to where they were.** That is the default. Do not scroll on mount and do not set `history.scrollRestoration`.
- Live values (sliders, recalculated numbers, bar heights) update instantly or with a ≤150ms ease-out height/width transition, written inside `prefers-reduced-motion: no-preference`.
- Theme switch: no transition flash; apply the theme before first paint.
- Respect `prefers-reduced-motion: reduce` by disabling all transitions, animations and smooth scrolling. One rule at the end of the frame's styles in `app/globals.css` does this for every element. It is the backstop: new motion should also be written inside `prefers-reduced-motion: no-preference`, as the reveals are, so that it is opted into, not cancelled.

---

## 8. Content and voice

- Sentence case for every label, button and heading.
- Buttons say exactly what happens: "Send", "Reset to starting values", not "Submit" or "Go".
- Money: rupees with Indian grouping (`₹1,53,280`), crore as `cr`. Percentages with `%`, no space.
- The Tutor writes in plain, short sentences and refers to what's on screen ("Move the discount rate from 10% to 20%").
- The glossary's words are written as `GLOSSARY.md` writes them, capitalised, in every string a learner can read: Topic, Lesson, Widget, Tutor, and the two Lesson statuses, Available and In progress. Never course, module, session, chatbot or coming soon.
- A thing said on more than one page is written once and read from there: the tagline and the not-advice note (`lib/brand.ts`), how a Lesson works (`lib/lesson-guide.ts`), "Topic N · Lesson M" (`lib/topic-pages.ts`), the counts of Available Lessons (`lib/topic-menu.ts`).

---

## 9. Implementation (Next.js + TypeScript)

### 9.1 Fonts — `app/layout.tsx`

Import the bundled `@fontsource-variable/geist` and `@fontsource-variable/newsreader` packages in the root layout. Set `--font-sans` to "Geist Variable" and `--font-serif` to "Newsreader Variable".

### 9.2 Tokens — `app/globals.css`

```css
:root,
[data-theme="dark"] {
  --bg: #05101C; --surface: #0F1C29; --raised: #1C2B3B;
  --line: #243444; --line-strong: #5B6E83;
  --text: #EDF1F6; --muted: #9CABBC; --accent: #FFFFFF; --on-accent: #05101C;
  --chart-2: #6E86C2; --user: #22396F; --user-text: #FFFFFF;
  --gain: #70D8AC; --loss: #FF9BAD;
  color-scheme: dark;
}
[data-theme="light"] {
  --bg: #FFFFFF; --surface: #F4F7FB; --raised: #DEE5ED;
  --line: #D2DAE4; --line-strong: #718295;
  --text: #05101C; --muted: #445466; --accent: #05101C; --on-accent: #FFFFFF;
  --chart-2: #6E86C2; --user: #22396F; --user-text: #FFFFFF;
  --gain: #137253; --loss: #B2374B;
  color-scheme: light;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font: 400 var(--text-body) / 1.6 var(--font-sans), system-ui, sans-serif;
}

:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition: none !important;
    animation: none !important;
    scroll-behavior: auto !important;
  }
}
```

The type, spacing and page tokens (§3.3, §4.1, §4.4) sit in a second `:root` block under the color tokens. The Widget palette (`--widget-*`) is defined on `.widget-shell`, once for each theme. `test/tokens.test.ts` reads all four blocks and checks the floors in §2.3.

### 9.3 Theme switching
- Theme lives on `<html data-theme="dark|light">`. Default `dark`.
- The choice is kept in `localStorage` under `diversify-theme`. A small inline script in `<head>` applies it before first paint, so there is no flash. No theme library is used.
- The icon and accessible name indicate the theme the button switches to.
- The storage key and the inline script that restores the theme are both in `lib/theme.ts`. The toggle is `app/_frame/theme-toggle.tsx`, one quiet icon button used by the top bar, the small-screen menu and the footer. Both labels are in the markup and CSS shows the right one, so any number of toggles on a page stay in step without sharing state.
- **Browser theme colour.** `lib/theme.ts` also restates the two page colours (`THEME_COLORS`, the `--bg` of each theme). The inline script creates the page's one `<meta name="theme-color">` and sets it for the saved theme, and the toggle updates that same tag, so the browser's own chrome matches the page. React does not render the tag, and Next's `viewport.themeColor` is not used: a tag the script had changed would be added a second time when the page hydrates. Without JavaScript there is no tag and the browser keeps its default.

---

## 10. Don'ts

- No cream or beige backgrounds; no mid-blue page or card backgrounds.
- No gradients, glows, drop shadows, glassmorphism.
- No pill shapes and no radius above 12px. A dot (a chart marker, a slider thumb) is the only round thing.
- No emoji in UI. Icons are 1.5–1.6px stroke SVGs.
- No all-caps labels, no letter-spaced eyebrows, no "01 / 02 / 03" numbering unless the content is a real sequence.
- No color-only meaning: gains/losses always carry a sign or arrow.
- No raw hex in a component or its styles. A colour is a site token (§2.1) or a Widget palette colour (`--widget-*`, `WIDGETS.md` §3), and both sets are defined once, in `app/globals.css` (§9.2). The one exception is a system colour keyword (`CanvasText`, `Canvas`, `LinkText`) inside `@media (forced-colors: active)`: a contrast theme discards the tokens' colours, so a filled mark is redrawn in the theme's own (`WIDGETS.md` §10). Three files restate fixed values because they cannot read CSS: the brand mark's two colours (`lib/brand-mark.ts`), the dark values for generated images (`app/brand-image.tsx`) and the two page colours for the browser's chrome (`lib/theme.ts`). `test/tokens.test.ts` fails when the last two drift from the tokens.

---

## 11. Acceptance checklist

A screen is done when:

- [ ] Site chrome uses the tokens in §2.1. A Widget draws its controls, data and formula from the Widget palette, one job per colour (§5.9). Checked in both themes at 375, 768 and 1440px.
- [ ] The edge of anything operable is `--line-strong`. `--line` only separates, and no border rests in `--muted` (§2.1).
- [ ] Site accent covers roughly 10% of the chrome or less.
- [ ] Tutor text is Newsreader `prose`; all UI and numbers are Geist; numbers are tabular.
- [ ] Sits in the site frame, in a `page-shell` (reading width, up to 1440px) or `page-shell full-width` container. Sizes and gaps come from the §3.3 and §4.4 tokens.
- [ ] No sideways scrolling at 375px. Reflows and stays readable at 200% zoom.
- [ ] Lesson panes share a frame and scroll independently at 1024 × 768, with the Tutor composer reachable after a long reply.
- [ ] The divider works by pointer and keyboard. Reset gives an even split within pane minimums. The learner's preferred split survives a reload.
- [ ] Lesson panes stack cleanly at 375px. The Workspace jump works and content fits without horizontal overflow.
- [ ] The active Lesson shows the Topic breadcrumb and keeps progression inside the Tutor's completion step.
- [ ] All interactive elements ≥44px, real `<button>`/`<a>`/`<label>`, visible focus ring.
- [ ] Text contrast ≥4.5:1; chart marks and the edges of controls ≥3:1 (§2.3).
- [ ] Every chart has direct labels or a legend and a text equivalent.
- [ ] Topic, Lesson, Widget and Tutor are capitalised in every string a learner reads (§8).
- [ ] No item from §10.
