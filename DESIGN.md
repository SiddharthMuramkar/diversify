# Diversify — Design Spec

Version 1.0 · 2026-12-04
Prototype: https://claude.ai/artifact/CrVQocT2rWRHN1NKN68uop (boards: App screen dark, App screen light, Style guide)

This file is the source of truth for how Diversify looks. It sits next to `SPEC.md`: `SPEC.md` says what the product does, this file says how every screen should look and behave visually. When code and this file disagree, this file wins until it is updated.

---

## 1. Design direction

- **Refined, not childlike.** It should feel like a serious finance tool that happens to teach: think research terminal crossed with a well-set textbook. No pill buttons, no bright gradients, no emoji, no cartoon blobs.
- **Dark first.** Dark is the default theme. Light is a full, equal theme, not an afterthought.
- **Very dark background, white high-contrast text.** No cream, no light bluey navy backgrounds. Blue is an accent, not a background.
- **Two voices.** The tutor speaks in a serif (Newsreader). The product UI and every number speak in a sans (Geist). Anyone glancing at the screen can tell "explanation" from "tool" by the type alone.
- **Numbers are the hero.** Widgets put one key number first, then the breakdown, then the chart.

---

## 2. Color

### 2.1 Tokens

All colors are CSS custom properties. Components use tokens only, never raw hex.

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--bg` | `#000212` | `#FFFFFF` | Page background |
| `--surface` | `#070D24` | `#F5F7FC` | Tutor pane, cards, inputs (dark: inputs use `--bg`) |
| `--raised` | `#22396F` | `#E6EBF5` | Hover and selected fills |
| `--line` | `#1B2B55` | `#DCE2F0` | All 1px borders, dividers, chart baseline |
| `--text` | `#FFFFFF` | `#000212` | Primary text |
| `--muted` | `#B3BCD6` | `#4B5378` | Secondary text, labels, captions, inactive nav |
| `--accent` | `#FFFFFF` | `#000212` | Primary button, key number, main chart series, focus ring, slider fill |
| `--on-accent` | `#000212` | `#FFFFFF` | Text on `--accent` |
| `--chart-2` | `#6E86C2` | `#6E86C2` | Second chart series, legend swatch |
| `--user` | `#22396F` | `#22396F` | The learner's chat bubbles |
| `--user-text` | `#FFFFFF` | `#FFFFFF` | Text inside `--user` bubbles |
| `--gain` | `#6FD49B` | `#1B6E45` | Positive changes (numbers only) |
| `--loss` | `#F4A08F` | `#A8352A` | Negative changes (numbers only) |

Light mode is a mirror of dark: background and text swap, the accent stays "maximum contrast ink", and the two blues (`#22396F`, `#6E86C2`) are identical in both themes so the brand reads the same.

### 2.2 The 60-30-10 rule

Measured by screen **area**, not text.

| Share | Dark | Light |
|---|---|---|
| 60% dominant | `--bg` `#000212` | `--bg` `#FFFFFF` |
| 30% secondary | `--surface` `#070D24` + `--line` `#1B2B55` | `--surface` `#F5F7FC` + `--line` `#DCE2F0` |
| 10% accent | `--accent` `#FFFFFF` plus the blues `#22396F` / `#6E86C2` | `--accent` `#000212` plus the blues `#22396F` / `#6E86C2` |

Rules:
- Accent area is reserved for: the one primary button per view, the key number, the main chart series, the learner's chat bubbles, focus rings. If more than ~10% of a screen is accent, something is wrong.
- Gain and loss colors sit outside the ratio. Use them only on numbers and always with a sign or arrow (`▲` / `▼`, `+` / `−`) so color is never the only signal.
- Never use the blues as page or card backgrounds.

### 2.3 Contrast (checked, WCAG 2.x)

| Pair | Ratio |
|---|---|
| `#FFFFFF` on `#000212` | 20.6:1 |
| `#B3BCD6` on `#070D24` | 10.1:1 |
| `#6FD49B` on `#070D24` | 10.6:1 |
| `#F4A08F` on `#070D24` | 9.4:1 |
| `#6E86C2` on `#070D24` (graphics) | 5.4:1 |
| `#FFFFFF` on `#22396F` (user bubble) | 11.2:1 |
| `#000212` on `#F5F7FC` | 19.3:1 |
| `#4B5378` on `#FFFFFF` | 7.5:1 |
| `#1B6E45` on `#F5F7FC` | 5.8:1 |
| `#A8352A` on `#F5F7FC` | 6.1:1 |
| `#6E86C2` on `#F5F7FC` (graphics) | 3.3:1 |

Minimums: body text 4.5:1, large text and chart marks 3:1. Any new color must be checked before it ships.

---

## 3. Typography

### 3.1 Families

| Role | Family | Source |
|---|---|---|
| Serif: tutor prose, headings, wordmark | **Newsreader** (variable, with optical size) | Bundled Fontsource variable font |
| Sans: UI, labels, buttons, all numbers | **Geist** | Bundled Fontsource variable font |

Every number uses `font-variant-numeric: tabular-nums` so columns and changing values don't jitter.

### 3.2 Scale

| Token | Family | Size / line-height | Weight | Use |
|---|---|---|---|---|
| `display` | Newsreader | 40 / 46px, tracking −0.01em | 500 | Widget or page title |
| `h2` | Newsreader | 26 / 32px | 500 | Lesson title in tutor pane |
| `h3` | Newsreader | 22 / 29px | 500 | Card headings |
| `prose` | Newsreader | 18 / 30px (1.65) | 400 | Everything the tutor says |
| `wordmark` | Newsreader | 26px | 600 | "Diversify" in the top bar |
| `body` | Geist | 16 / 26px (1.6) | 400 | Default UI text, descriptions |
| `small` | Geist | 14 / 22px | 400 / 600 | Labels, legends, slider values (600) |
| `caption` | Geist | 13 / 20px | 400 | "Tutor" name tag, field labels, chart axis |
| `chat` | Geist | 15 / 22px | 400 | Learner's own messages |
| `key-number` | Geist | 52 / 57px, tracking −0.02em, tabular | 600 | The main result in a widget |

The sizes above are what a 1440px-wide window shows. §3.3 says how each one scales.

Rules:
- Sentence case everywhere. No all-caps labels, no letter-spaced eyebrows.
- Two weights per family: Newsreader 400/500 (600 only for the wordmark), Geist 400/600 (500 allowed for buttons and nav).
- Line length: tutor prose ~45–55 characters; descriptions and any running text max `62ch`.
- Italic only for genuine emphasis inside tutor prose, never in UI.

### 3.3 Fluid scale

Type sizes are `clamp()` tokens in `app/globals.css`. Use the token, never a raw size.

| Token | 375px | 1440px | 2560px | Use it for |
|---|---|---|---|---|
| `--text-display` | 32 | 40 | 48 | Page title (`h1`), Widget pane title |
| `--text-h2` | 24 | 26 | 28 | Section heading (`h2`), Lesson title in the tutor pane |
| `--text-h3` | 20 | 22 | 24 | Card heading (`h3`) |
| `--text-wordmark` | 24 | 26 | 28 | "Diversify" in the top bar and footer |
| `--text-prose` | 18 | 18 | 20 | Serif running text: tutor prose, long-form pages |
| `--text-body` | 16 | 16 | 18 | Default UI text. `body` already has it |
| `--text-chat` | 15 | 15 | 17 | Nav links, the learner's messages |
| `--text-small` | 14 | 14 | 16 | Buttons, labels, footer links, tables |
| `--text-caption` | 13 | 13 | 14.5 | Eyebrows, field labels, the line under a Class name |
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

Every page sits inside the site frame, which the root layout (`app/layout.tsx`) draws: a skip link, the top bar (§5.1), one `<main id="main">` and the footer (§5.12). A page returns only its own content. It never adds a second `<main>`, header or footer.

A page picks one of two containers:

| Container | Class | Width |
|---|---|---|
| Reading width | `page-shell` | Up to 1440px (`--page-max`), centered, with the side gutters inside that width |
| Full width | `page-shell full-width` | The whole window, with the same side gutters. Only the page of an Available Lesson uses it (§5.16), and that page stops at `--workspace-max` |

- Side gutters are `--gutter`: 16px on a phone, 24px at 1440px, 32px at 2560px.
- The top bar and the footer line up with the page's container. On a full-width page they span the window too.
- Add `page-content` to the page's container for the usual space above and below the content (`--space-48` above, `--space-24` below). The Lesson workspace sets its own.
- Running text stays within `--measure` (`62ch`), however wide the container is.
- Nothing scrolls sideways at 375px, and everything reflows at 200% zoom.
- The page of an Available Lesson: a two-pane grid with a 44px divider column, across the full width (§4.2, §5.16). Stack the panes when their minimums cannot fit.

### 4.2 Two panes

| Pane | Minimum width | Default share |
|---|---|---|
| Tutor (left) | 320px | 40% before clamping to available width |
| Workspace (right) | 440px | Remaining width |

The panes fit side by side on a 1024px landscape iPad. When they cannot fit, stack the Tutor above the workspace and hide the divider and its buttons. Let the page scroll naturally. The rule is a container query on the room the two panes really have: side by side from 804px (320 + 44 + 440), stacked below it. It never mentions the window's width, so it holds whatever the page's gutters are.

The 44px divider supports mouse, touch and keyboard resizing, with buttons to widen either pane or reset the split (§5.16). Save the manual split on the device, as a share of the width. A comparison can request 600px of workspace while it is open. Clamp to the pane minimums, let the learner take over by resizing, and restore the saved split after the comparison closes.

**Wide screens.** The Lesson's page uses the whole window up to `--workspace-max` (`120rem`, 1920px). Wider than that it is centred, and the top bar and the footer keep in line with it. More width would add only empty space: a Widget stops at 760px and the Tutor's text at `--measure`.
- The Tutor's text keeps to `--measure` however wide the learner draws its pane.
- A Widget keeps its 760px maximum. When the Widget pane is 1056px or wider and a second Widget is open (the comparison), the two sit side by side, each taking half. Below that they stack.
- At the default split, a 1920px window gives the Tutor about 750px and the Widgets about 1075px.

**Widgets adapt to their own width.** Each Widget's shell is a size container (`WIDGETS.md` §3), so a Widget lays itself out from the width it has. It never reads the window's width or the pane's.

### 4.3 Spacing, radius, edges

- Spacing scale (8px grid): `4, 8, 12, 16, 24, 32, 48, 56`.
  - Card padding 24px · gap between cards 16px · gap between panes 24px · gap between chat messages 18px.
- Radius: **8px** buttons, inputs · **12px** cards, panes, split bars' container · **4px** small swatches and bar segments · **50%** avatar only.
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
- Left: wordmark "Diversify" (Newsreader `--text-wordmark`/600, `--text`, no underline). It links to the home page.
- Nav: "Classes" and "About", Geist `--text-chat`. Inactive = `--muted`, 400. Hover = `--raised` fill, `--text`.
- **Current section** = `--text`, weight 600 and a 2px `--accent` rule under the label, so it never rests on color alone. A link to the page being shown carries `aria-current="page"`. A link or button for a section that contains it carries `aria-current="true"`. "Classes" is current on `/classes` and on every page below it.
- **Classes menu**: "Classes" is a button with a small chevron that opens a panel under it (`--surface`, 1px `--line`, radius 12px, 8px padding). The panel lists the five Classes. Each row is the Class name over a `caption` line such as "Class 2 · 1 of 6 Lessons available", read from the catalogue. A last row, "All Classes", goes to `/classes`.
  - It opens on click, Enter or Space, and also while a mouse pointer rests on it. Moving focus onto the button does not open it.
  - It closes on Escape (focus returns to the button), on a click outside, when focus leaves it, and after a link in it is followed.
  - It is a plain list of links behind a button with `aria-expanded`. Tab moves through it. No menu roles, no arrow keys.
- Right: theme toggle (quiet button, label "Light theme" / "Dark theme"), then the account actions: "Sign in" (quiet) and "Sign up" (secondary) for a visitor, or the learner's name (`caption`, `--muted`, cut with an ellipsis) and "Sign out". When sign-in is not set up, there are no account actions.
- **Small screens** (below `48em`, which is 768px at the default text size): the bar shows the wordmark and one "Menu" button. The button opens a full-screen dialog with the same links (Home, Classes with the five Classes, About), the theme toggle and the account actions, and a "Close" button at the top.
  - The dialog is a native modal `<dialog>`: focus stays inside it, Escape closes it and focus returns to "Menu". The page behind cannot be reached or scrolled.
  - It also closes after a link is followed, and if the window grows wide enough for the full bar.
  - The breakpoint is in `em`, so a reader with large text gets the menu sooner instead of a crowded bar.

### 5.2 Tutor pane
- Container: `--surface`, 1px `--line`, radius 12px, flex column.
- Header (padding 20px 24px 16px, bottom border): the position line "Class N · Lesson M" with the Lesson status tag (§5.15), then the Lesson title. The title is the page's `h1`, set at the `h2` size. Both come from the Class catalogue. Under them, the Lesson's steps.
- Tutor message: name tag "Tutor" (`caption`, `--muted`, Geist) above serif `prose`. Paragraphs inside one message separated by 10px. No bubble around tutor text.
- Learner message: right-aligned bubble, `max-width: 85%`, `--user` background, `--user-text` text, `chat` type, padding 10px 14px, radius `12px 12px 4px 12px`.
- Composer (pinned to bottom of the pane via `margin-top: auto`, top border, padding 16px 24px 20px): visible `<label>` "Ask about this lesson" (`caption`, `--muted`), text input (44px, `--bg` fill, 1px `--line`, radius 8), primary "Send" button.

### 5.3 Widget pane header
- "Workspace" in `h2`, the same size as the Lesson title across the split, so the Lesson title stays the page's main heading. The split buttons (§5.16) sit on the same line, at the pane's right edge. One-line description, when there is one, in `body`, `--muted`, `max-width: 62ch`.

### 5.4 Card
- `--surface`, 1px `--line`, radius 12px, padding 24px, internal gap 16–18px.
- Card heading in `h3` (serif). Sub-line in `small`, `--muted`.

### 5.5 Key number block
- Label above (`small`, `--muted`), e.g. "Value of the business today".
- Number in `key-number`, `--text`. Currency format: `₹1,533 cr` using `Intl.NumberFormat('en-IN')`.
- Change line below (`small`, 500): `▲ ₹123 cr above the starting value` in `--gain`, `▼ … below` in `--loss`, or "Starting assumptions" in `--muted`.

### 5.6 Split bar
- 14px tall, segments separated by a 3px gap, each segment radius 4px.
- Segment 1 `--chart-2`, segment 2 `--accent`.
- Legend rows below: 10px swatch, label, value (tabular, right-aligned), percent (`--muted`, 40px column).
- Container gets `role="img"` and an `aria-label` summarising the split.

### 5.7 Slider
- Native `<input type="range">` with a real `<label>`; `accent-color: var(--accent)`.
- Row above the track: label left (`small`), live value right (`small`, 600, tabular, with unit).
- Hit area at least 44px tall.

### 5.8 Buttons
| Variant | Fill | Text | Border | Weight |
|---|---|---|---|---|
| Primary | `--accent` | `--on-accent` | none | 600 |
| Secondary | transparent | `--text` | 1px `--line` | 500 |
| Icon | `--surface` | `--text` | 1px `--line` | — (needs `aria-label`) |

All: min-height 44px, radius 8px, padding `0 16–18px`, Geist 14–15px. Hover: secondary and icon get `--raised` fill; primary lowers opacity to 0.9. One primary button per view.

### 5.9 Charts
- Main series `--accent`, second series `--chart-2`. Baseline and gridlines `--line`. Axis and labels `caption`, `--muted`; values tabular.
- Bars: top corners 3px, flat fills. No 3D extrusion, no gradients, no drop shadows.
- Always a legend (swatch + words). Charts carry an `aria-label` or a visible text summary.

### 5.10 Focus
- `:focus-visible` → `outline: 2px solid var(--accent); outline-offset: 2px` on every interactive element. Never remove focus outlines.
- **Skip link**: the first thing Tab reaches on every page is "Skip to content". It is hidden until focused, then shows at the top left above the bar as a primary button. It moves the reader to `<main id="main">`.

### 5.11 Icon and share image
- Both are drawn by code in `app/` in the dark theme's colors, whichever theme the visitor uses.
- **Icon:** four `--text` bars rising left to right on the brand blue `#22396F`, and nothing else. It is drawn on a 32-unit grid: bars 4 wide with 2 between them, 7, 12, 17 and 22 tall, standing 5 above the bottom edge and centered across. Each bar has 1-unit top corners, like the chart bars (§5.9). The browser-tab icon is 32px with 8px corners, so every edge lands on a whole pixel. The home-screen icon is the same drawing at 180px and square, because the device rounds it. This is the one place the blue fills a tile.
- **Share image:** 1200 × 630, `--bg` background. The wordmark "Diversify" (Newsreader 600, 152px, `--text`) sits centered above the tagline "Learn how money works. Then learn to diversify." (Newsreader 400, 46px, `--muted`), one sentence per line so a square crop keeps both. Nothing else is drawn.
- Generated images cannot read CSS tokens or the bundled woff2 fonts. `app/brand-image.tsx` restates the dark token values and the icon's blue, and `assets/fonts` holds static Newsreader cuts for the share image. This is the one place raw hex is allowed. Update it when a token or the serif changes.

### 5.12 Footer
- On every page, under `<main>`: 1px `--line` top border, `--bg` fill, text in `small`, `--muted`.
- Left: the wordmark and the tagline (Newsreader `prose`, `--muted`).
- Right: two link lists with a `small`/600 `--text` heading each. "Classes" lists the five Classes and "All Classes". "Diversify" lists Home and About. Links are `--muted`, and `--text` with an underline on hover.
- Bottom row, above a 1px `--line` rule: the note "Diversify is educational, not investment advice. It explains how money works. It does not tell you what to buy or sell." and a second theme toggle (secondary button). The sentence lives in `lib/brand.ts` so every page that repeats it says the same thing.
- Below `48em` the three parts stack.

### 5.13 Not-found page
- Shown inside the frame for any address that has no page.
- Left: eyebrow "Error 404" (`caption`, `--muted`), title "We can’t find that page" (`display`), one `--muted` sentence, then two buttons: "Browse the Classes" (primary, to `/classes`) and "Go to the home page" (secondary).
- Right (below on small screens): "Or go straight to a Class" (`h3`) over the five Classes in one card, each row as in the Classes menu.
- No illustration.

### 5.14 About page
- At `/about`, title "About · Diversify", in a reading-width `page-shell page-content`. It is one `<article>`: a header, then five sections in this order: why Diversify exists (with "Why the path ends at diversification" as an `h3` inside it), how a Lesson works, principles, roadmap, what Diversify is not.
- **Header:** "About Diversify" (`display`) over one `prose` sentence in `--muted`.
- **Section:** a 1px `--line` rule above, `--space-48` of padding above and below, a plain `h2`, then the content with `--space-24` between its blocks. From `60em` the heading sits in a left column (4 of 12) and the content in the right (8 of 12), so a wide page is not one thin column. Below that they stack. No band backgrounds and no illustration.
- **Running text** is Newsreader `prose` within `--measure`, `--space-16` between paragraphs. A link inside it is `--text` with a 1px underline.
- **Pair of cards** (the Tutor and the Widget): §5.4 cards with an `h3` and `body` text in `--muted`, side by side when each can be 15rem wide, stacked otherwise.
- **Principles:** a list, not cards. Each is an `h3` over one `prose` paragraph, with a 1px `--line` rule between items.
- **Roadmap:** one `--surface` card holding an ordered list of the five Classes. Each row is a single link to the Class page, at least 44px tall, `--raised` on hover. Left: "Class N" (`caption`, `--muted`) over the title (Newsreader `h3`). Right: one 16 × 8px mark per Lesson (4px corners, 1px `--muted` outline, filled `--accent` when the Lesson is Available) beside "N of M Lessons available" (`caption`, `--muted`, tabular). The marks are hidden from screen readers because the count says the same thing. On a narrow row the right part wraps under the left. A line above the card gives the total. Under the card sits the page's one primary button, "Browse the Classes".
- Everything in the roadmap is read from the Class catalogue (`lib/catalogue.ts`). A Class has no status word of its own: its count is its status.
- **Not investment advice:** the sentence from `lib/brand.ts`, the same one as the footer (§5.12), set in Newsreader `h3` inside a `--surface` card, followed by `prose`.
- A secondary button opens the first Available Lesson and names it: "Open Class 2 · Lesson 1: What is future money worth today?".
- Copy rules: §8, plus short sentences, concrete claims, and no marketing voice.

### 5.15 Classes index, Class page and Lesson page
All three are reading-width pages (`page-shell page-content`) and read every Class, Lesson, number, count and link from the Class catalogue (`lib/catalogue.ts`). Adding a Lesson there changes these pages and nothing else needs editing. Titles are "Classes", the Class title and the Lesson title, each followed by "· Diversify". An address that names no Class or Lesson gets the not-found page (§5.13).

**Shared pieces** (in `app/_classes/`, words in `lib/class-pages.ts`):
- **Breadcrumbs:** Classes › Class › Lesson, above the title of a Class page and a Lesson page. A `nav` labelled "Breadcrumbs" holding an ordered list of links in `small`, `--muted`, each 44px tall, underlined on hover. The last link is the page itself: `--text`, weight 600, `aria-current="page"`. The "›" between steps is drawn in CSS and is not read out. A long trail wraps; nothing is cut short.
- **Lesson status tag:** the exact word "Available" or "In progress" and no other. `caption`, 1px border, 4px corners, 2px by 8px padding. Not a pill, and never green or red: `--gain` and `--loss` are for signed numbers. "In progress" is `--muted` at 400 with a `--line` border. "Available" is `--text` at 600 with a `--muted` border. The word carries the meaning, not the colour.
- **Position line:** "Class N · Lesson M" (`small`, `--muted`, tabular) with the Lesson status tag beside it, directly above a Lesson's title.
- **Previous and next:** at the foot of every Lesson page, two bordered links (1px `--line`, 12px corners, `--raised` on hover). Each has a `caption` line, "Previous · Class 1 · Lesson 6" or "Next · Class 2 · Lesson 2", over the Lesson title in Newsreader `h3`. They follow the whole path, so they cross from one Class into the next. The first Lesson has no previous link and the last has no next link: the link is left out, not disabled. From `40em` they sit side by side with next on the right, right-aligned. Below that they stack.
- **Class list:** an ordered list of the five Classes, one §5.4 card each: "Class N" (`caption`, `--muted`), the title (Newsreader `h2`, or `h3` under a section heading), the description (`body`, `--muted`, within `--measure`) and "N of M Lessons available" (`small`, tabular). The title is the link and its hit area covers the card. On hover the border turns `--muted` and the title is underlined; the focus ring goes round the whole card. From `60em` the count moves to the card's top right. The landing page uses the same list.

**Classes index** (`/classes`): "Classes" (`display`), one `prose` paragraph on how the path runs, the total ("1 of 32 Lessons available across 5 Classes", `small`, `--muted`), then the Class list.

**Class page** (`/classes/<class>`): breadcrumbs, "Class N" (`caption`, `--muted`), the title (`display`), the description (`prose`). Then a 1px `--line` rule and two parts, side by side from `60em` in the same 4 to 8 split as the About page (§5.14) and stacked below it:
- "What you’ll be able to do" (`h2`) over the Class's outcomes as a bulleted list in `body`.
- "Lessons" (`h2`) with the Class's count on the same line, over one `--surface` card listing every Lesson in order. A row is "Lesson N" (`caption`, `--muted`), the title (Newsreader `h3`) and the Lesson status tag. The whole row links to the Lesson's page, whatever its status, and is `--raised` on hover. Below `40em` the number and tag sit above the title.

**Lesson page** (`/classes/<class>/<lesson>`): breadcrumbs, the position line, the title (`display`), one `prose` sentence. Then the rule and the same two-part split:
- "You’ll be able to" (`h2`) over the Lesson's three goals as a bulleted list.
- "Key ideas" (`h2`) over the key ideas in `prose`, with a 1px `--line` rule between them.
- **In progress Lesson:** the sentence says the Lesson is still being built. Under the key ideas a `--surface` card, "A Lesson you can take now", names the nearest Available Lesson (position and Class in `caption`, title in Newsreader `h3`) with the page's one primary button, "Go to Class 2 · Lesson 1". So an In progress Lesson is never a dead end.
- **Available Lesson:** a different page, the Lesson workspace (§5.16), with the same breadcrumbs, position line and previous and next. It has no intro sentence, goals or key ideas: the Tutor pane teaches them.
- Previous and next close the page.

### 5.16 Lesson workspace page and pane divider
The page of an Available Lesson (`/classes/<class>/<lesson>`). It is the one full-width page (`page-shell full-width`, up to `--workspace-max`, §4.2). Top to bottom: breadcrumbs (§5.15), the two panes (§4.2), previous and next (§5.15). There is 8px above the breadcrumbs, so the panes start as high as they can. The position line and the Lesson title are in the Tutor pane's header (§5.2).

The route picks the workspace by Lesson id (`lib/lesson-workspaces.ts`). Making a Lesson Available means building its workspace, registering its id there and flipping its Lesson status in the catalogue. A test fails if an Available Lesson has no workspace.

**Pane divider.** The bar between the Tutor pane and the Widget pane. (§5.6 is a different thing: a chart of two segments.)
- A 44px column, the full height of the panes. The whole column is the hit area, with a `col-resize` cursor.
- Down its middle, a 1px `--line` hairline.
- On the hairline, a grip: 12px by 48px, `--surface`, 1px `--line`, 4px corners, with two short `--muted` lines inside. It is pinned under the top bar, so it stays in view while tall panes scroll past.
- Hover: the hairline and the grip's border turn `--muted`, and the grip fills with `--raised`.
- Keyboard focus and dragging: the hairline, the grip's border and its lines turn `--accent`. Focus also draws the usual 2px ring inside the column.
- It is a focusable `separator` named "Tutor pane width". Left and Right move it 36px, Home and End go to the two limits. A vertical swipe that starts on it still scrolls the page.
- No transition on any of it. Theme and reduced motion need no special case.

**Split buttons.** "Widen workspace", "Widen Tutor" and "Reset split", for anyone who cannot or would rather not drag. One group labelled "Pane layout": a 1px `--line` border with 8px corners round three buttons, divided by 1px `--line`. Each is 44px tall, `caption`, weight 500, `--muted`; `--text` on `--raised` on hover. A button is disabled when its pane has reached its limit. The group is hidden with the divider when the panes stack.

### 5.17 Landing page
At `/`, title "Diversify" alone (the page shares the root segment with the layout, so it takes the layout's default title). A reading-width `page-shell` with the class `landing`; it sets its own space above and below, so no `page-content`. Which Class comes first, which Lesson can be taken now, the five Classes, their counts and each Widget's Class are read from the Class catalogue through `lib/landing.ts`. No link on the page is a hard-coded slug.

It has five parts in this order. The order is the argument: what this is, proof that you learn by doing, the whole path, how one Lesson goes, where to start.

- **Hero.** One `h1` holding the name ("Diversify", Newsreader 600 at `--text-wordmark`) over the tagline (Newsreader 500 at `--text-hero`, line height 1.04, tracking −0.02em), each sentence of the tagline starting its own line. Then one `prose` sentence in `--muted` saying you learn by moving the numbers yourself, the two calls to action, and a row of in-page links under a 1px `--line` rule.
  - Primary button: "Start with Class 1", to the first Class in the catalogue. Secondary button: "Take a Lesson now", to the Available Lesson nearest the start of the path; it is left out when no Lesson is Available. Both are `chat` size with 18px side padding.
  - In-page links ("Try the Widgets", "See the Classes", "How a Lesson works"): `small`, `--muted`, 44px tall, underlined on hover, each followed by a "↓" drawn in CSS and not read out. A `nav` labelled "On this page".
  - Below `72em` the hero is one column. From `72em` the tagline takes the width of its longer sentence, with one sentence to a line, and the rest sits beside it, aligned to its last line.
  - No picture, no band, no gradient. The type is the hero; the Widgets, directly below, are the pictures.
- **Section.** The three middle parts share one shape: a 1px `--line` rule, `--space-56` of padding above and below, then a head and the content. The head is an `h2` at `--text-display` and one `prose` paragraph in `--muted`; from `60em` they sit side by side (5 of 12 and 7 of 12). The `id` an in-page link points at is on the `h2`.
- **Widgets** (`#widgets`): the four slots, placed by one component, `LandingWidgets` in `app/_landing/landing-widgets.tsx`. The page never names a Widget. One column below `60em`, two by two from there. Each slot is a list item and a size container named `landing-widget`, so a Widget lays itself out by its slot's width (`WIDGETS.md` §3). Order: present value, compound growth, basis points, two-asset diversification, ending on the idea the product is named for. Each slot holds a compact landing Widget (`WIDGETS.md` §14) in the shared Widget shell: its Class as a link above a claim-style title, one or two sliders, one key number, a small chart and a one-line takeaway with its assumptions. The Widget fills its slot's height, so the takeaways of two Widgets in a row line up. The slot reveals as it scrolls in (§7); the Widget's own parts never animate in.
- **Classes** (`#classes`): the Class list from §5.15 with `h3` titles. From `60em` the head stays in the left column, pinned below the bar while the five cards run down the right, and each card keeps its count under its description. A line under the head's paragraph gives the total ("1 of 32 Lessons available across 5 Classes", `small`, tabular).
- **How a Lesson works** (`#how-a-lesson-works`): one `--surface` card in two halves, "The Tutor explains" and "You move the Widgets", with a 1px `--line` rule between them: side by side from `40em`, as the two panes of a Lesson sit, and stacked below. Then the Lesson's four steps as an ordered list (Goal, Example, Experiment, Checkpoint): each has a 2px `--line` rule above it, "Step N" in `caption`, the name in `h3` and one line in `--muted`. Numbering is allowed here because the steps are a real sequence (§10). One column, two from `30em`, four from `60em`. A secondary button names and opens the Available Lesson.
- **Closing call to action:** one `--surface` card (§5.4, with `--space-48` of padding) holding an `h2` at `--text-display`, one `prose` sentence, the primary button again and a secondary button to the About page. The hero and the closing card are a page apart, so each view still has one primary button.
- **Motion:** every block below the hero reveals as it scrolls into view, under the rules in §7. In-page links glide.
- Copy rules: §8. Short sentences, concrete claims, and only the glossary's words for Class, Lesson, Widget and Tutor.

---

## 6. Widgets and illustrations

Widgets are the heart of the product. Visual rules for them:

- Minimal 2D (and light 3D where it helps), drawn only from the tokens above: shapes in `--surface` / `--raised` / `--line`, highlights in `--accent`, comparisons in `--chart-2`.
- Human figures, when used, are simple and faceless; flat fills, no outlines heavier than 1.5px.
- One idea per widget: one key number, one interaction (sliders, toggles), one chart.
- Every widget works in both themes using tokens only; check both before shipping.

---

## 7. Motion

- **Nothing animates in on load.** A page arrives complete.
- **Subtle reveals on scroll are allowed, on the landing page only (§5.17).** A block may rise by at most 12px and fade in as it crosses the bottom edge of the window. A reveal must be:
  - **an extra, not a condition.** The hidden state lives only inside the animation's keyframes, never in the element's own style, and no script is involved. A browser without scroll-driven animations, a visitor without JavaScript and a printed page all show the content in place.
  - **tied to the scroll position, not to a clock.** A block that is inside the window is fully shown. So a visitor who returns to the middle of the page by the back button, or who arrives at a `#section` link, never meets content still waiting to appear.
  - **opacity and `translate` only.** Nothing that changes a block's size or the page's height, so the scroll position never shifts.
  - **fully off under reduced motion.** It is declared inside `@media (prefers-reduced-motion: no-preference)`, so with reduced motion it does not exist. It is also inside `@supports ((animation-timeline: view()) and (animation-range: entry))`.
  - Never on the first screen (the hero), and never on a Widget's own parts (`WIDGETS.md` §12). The slot that holds a Widget may reveal; the Widget inside it does not animate.
- **Scrolling is the browser's own.** No scroll-jacking, no wheel or touch listeners, no `scroll-snap`.
- **In-page links glide.** `html` has `scroll-behavior: smooth`, also only inside `prefers-reduced-motion: no-preference`. `<html>` carries `data-scroll-behavior="smooth"`, which tells Next.js to keep moving from one page to another instant: only links within a page glide. `html` has `scroll-padding-block-start` of the bar's height plus `--space-16`, so the target heading lands below the sticky bar.
- **An in-page link is a Next.js `<Link href="#id">`, not a plain `<a>`.** A plain anchor adds a history entry that Next.js does not know about. The back button then changes the address without bringing the page back.
- **The back button returns the visitor to where they were.** That is the default. Do not scroll on mount and do not set `history.scrollRestoration`.
- Live values (sliders, recalculated numbers, bar heights) update instantly or with a ≤150ms ease-out height/width transition.
- Theme switch: no transition flash; apply the theme before first paint.
- Respect `prefers-reduced-motion: reduce` by disabling all transitions, animations and smooth scrolling. One rule at the end of the frame's styles in `app/globals.css` does this for every element. It is the backstop: new motion should also be written inside `prefers-reduced-motion: no-preference`, as the reveals are, so that it is opted into, not cancelled.

---

## 8. Content and voice

- Sentence case for every label, button and heading.
- Buttons say exactly what happens: "Send", "Reset to starting values", not "Submit" or "Go".
- Money: rupees with Indian grouping (`₹1,53,280`), crore as `cr`. Percentages with `%`, no space.
- The tutor writes in plain, short sentences and refers to what's on screen ("Now look at the split bar").

---

## 9. Implementation (Next.js + TypeScript)

### 9.1 Fonts — `app/layout.tsx`

Import the bundled `@fontsource-variable/geist` and `@fontsource-variable/newsreader` packages in the root layout. Set `--font-sans` to "Geist Variable" and `--font-serif` to "Newsreader Variable".

### 9.2 Tokens — `app/globals.css`

```css
:root,
[data-theme="dark"] {
  --bg: #000212; --surface: #070D24; --raised: #22396F; --line: #1B2B55;
  --text: #FFFFFF; --muted: #B3BCD6; --accent: #FFFFFF; --on-accent: #000212;
  --chart-2: #6E86C2; --user: #22396F; --user-text: #FFFFFF;
  --gain: #6FD49B; --loss: #F4A08F;
  color-scheme: dark;
}
[data-theme="light"] {
  --bg: #FFFFFF; --surface: #F5F7FC; --raised: #E6EBF5; --line: #DCE2F0;
  --text: #000212; --muted: #4B5378; --accent: #000212; --on-accent: #FFFFFF;
  --chart-2: #6E86C2; --user: #22396F; --user-text: #FFFFFF;
  --gain: #1B6E45; --loss: #A8352A;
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
input[type="range"] { accent-color: var(--accent); }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition: none !important;
    animation: none !important;
    scroll-behavior: auto !important;
  }
}
```

The type, spacing and page tokens (§3.3, §4.1, §4.4) sit in a second `:root` block under the color tokens.

If the project uses Tailwind v4, expose the tokens as utilities:

```css
@theme inline {
  --color-bg: var(--bg); --color-surface: var(--surface); --color-raised: var(--raised);
  --color-line: var(--line); --color-text: var(--text); --color-muted: var(--muted);
  --color-accent: var(--accent); --color-on-accent: var(--on-accent); --color-chart-2: var(--chart-2);
  --color-user: var(--user); --color-user-text: var(--user-text);
  --color-gain: var(--gain); --color-loss: var(--loss);
  --font-sans: var(--font-sans); --font-serif: var(--font-serif);
}
```

### 9.3 Theme switching
- Theme lives on `<html data-theme="dark|light">`. Default `dark`.
- Persist the choice (localStorage, or a cookie if you want it server-rendered) and apply it before first paint to avoid a flash. `next-themes` with `attribute="data-theme"` and `defaultTheme="dark"` does this.
- The toggle's label names the theme it switches *to*.
- The storage key and the inline script that restores the theme are both in `lib/theme.ts`. The toggle is `app/_frame/theme-toggle.tsx`. Both labels are in the markup and CSS shows the right one, so any number of toggles on a page stay in step without sharing state.

---

## 10. Don'ts

- No cream or beige backgrounds; no mid-blue page or card backgrounds.
- No gradients, glows, drop shadows, glassmorphism.
- No pill-shaped buttons or radius above 12px (except the avatar).
- No emoji in UI. Icons are 1.5–1.6px stroke SVGs.
- No all-caps labels, no letter-spaced eyebrows, no "01 / 02 / 03" numbering unless the content is a real sequence.
- No color-only meaning: gains/losses always carry a sign or arrow.
- No raw hex in components; tokens only.

---

## 11. Acceptance checklist

A screen is done when:

- [ ] Uses only the tokens in §2.1, and looks right in **both** themes.
- [ ] Accent covers roughly 10% of the area or less.
- [ ] Tutor text is Newsreader `prose`; all UI and numbers are Geist; numbers are tabular.
- [ ] Sits in the site frame, in a `page-shell` (reading width, up to 1440px) or `page-shell full-width` container. Sizes and gaps come from the §3.3 and §4.4 tokens.
- [ ] No sideways scrolling at 375px. Reflows and stays readable at 200% zoom.
- [ ] Lesson panes fit at 1024px and stack cleanly at 390px. Divider works by touch, keyboard, and buttons.
- [ ] All interactive elements ≥44px, real `<button>`/`<a>`/`<label>`, visible focus ring.
- [ ] Text contrast ≥4.5:1, chart marks ≥3:1.
- [ ] Every chart has a legend and an accessible summary.
- [ ] No item from §10.
