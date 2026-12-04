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

Rules:
- Sentence case everywhere. No all-caps labels, no letter-spaced eyebrows.
- Two weights per family: Newsreader 400/500 (600 only for the wordmark), Geist 400/600 (500 allowed for buttons and nav).
- Line length: tutor prose ~45–55 characters; descriptions and any running text max `62ch`.
- Italic only for genuine emphasis inside tutor prose, never in UI.

---

## 4. Layout

### 4.1 Page

- Container: `max-width: 1280px`, centered, `padding-inline: 24px` (16px below 640px).
- Top bar: full width, 1px `--line` bottom border, inner container same 1280px, 12px vertical padding.
- Main area: a two-pane grid with a 44px divider column and 24px vertical padding. Stack the panes when their minimums cannot fit.

### 4.2 Two panes

| Pane | Minimum width | Default share |
|---|---|---|
| Tutor (left) | 320px | 40% before clamping to available width |
| Workspace (right) | 440px | Remaining width |

The panes fit side by side on a 1024px landscape iPad. When they cannot fit, stack the tutor above the workspace and hide the divider. Let the page scroll naturally.

The 44px divider supports touch and keyboard resizing, with buttons to widen either pane or reset the split. Save the manual split on the device. A comparison can request 600px of workspace while it is open. Clamp to the pane minimums, let the learner take over by resizing, and restore the saved split after the comparison closes. Widget layouts adapt to their own width.

### 4.3 Spacing, radius, edges

- Spacing scale (8px grid): `4, 8, 12, 16, 24, 32, 48, 56`.
  - Card padding 24px · gap between cards 16px · gap between panes 24px · gap between chat messages 18px.
- Radius: **8px** buttons, inputs · **12px** cards, panes, split bars' container · **4px** small swatches and bar segments · **50%** avatar only.
- Edges: 1px `--line` borders. **No shadows**, no glows, no gradients.
- Touch targets: every button, input and slider hit area at least **44px** tall.

---

## 5. Components

### 5.1 Top bar
- Left: wordmark "Diversify" (Newsreader 26/600, `--text`, no underline).
- Nav links: Geist 15px. Active = `--text`, weight 600, `aria-current="page"`. Inactive = `--muted`, 400. No underline.
- Right: theme toggle (secondary button, label "Light theme" / "Dark theme"), account icon button (44px circle, `--surface` fill, 1px `--line`, stroke icon).

### 5.2 Tutor pane
- Container: `--surface`, 1px `--line`, radius 12px, flex column.
- Header (padding 20px 24px 16px, bottom border): course name (`caption`, `--muted`), lesson title (`h2`).
- Tutor message: name tag "Tutor" (`caption`, `--muted`, Geist) above serif `prose`. Paragraphs inside one message separated by 10px. No bubble around tutor text.
- Learner message: right-aligned bubble, `max-width: 85%`, `--user` background, `--user-text` text, `chat` type, padding 10px 14px, radius `12px 12px 4px 12px`.
- Composer (pinned to bottom of the pane via `margin-top: auto`, top border, padding 16px 24px 20px): visible `<label>` "Ask about this lesson" (`caption`, `--muted`), text input (44px, `--bg` fill, 1px `--line`, radius 8), primary "Send" button.

### 5.3 Widget pane header
- Title in `display`; one-line description in `body`, `--muted`, `max-width: 62ch`.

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

### 5.11 Icon and share image
- Both are drawn by code in `app/` in the dark theme's colors, whichever theme the visitor uses.
- **Icon:** the wordmark's "D" in Newsreader 600, `--text` on `--bg`, centered on its capital height. The browser-tab icon is 32px with 8px corners. The home-screen icon is 180px and square, because the device rounds it.
- **Share image:** 1200 × 630, `--bg` background. The wordmark "Diversify" (Newsreader 600, 152px, `--text`) sits centered above the tagline "Learn how money works. Then learn to diversify." (Newsreader 400, 46px, `--muted`), one sentence per line so a square crop keeps both. Nothing else is drawn.
- Generated images cannot read CSS tokens or the bundled woff2 fonts. `app/brand-image.tsx` restates the dark token values and `assets/fonts` holds static Newsreader cuts. This is the one place raw hex is allowed. Update it when a token or the serif changes.

---

## 6. Widgets and illustrations

Widgets are the heart of the product. Visual rules for them:

- Minimal 2D (and light 3D where it helps), drawn only from the tokens above: shapes in `--surface` / `--raised` / `--line`, highlights in `--accent`, comparisons in `--chart-2`.
- Human figures, when used, are simple and faceless; flat fills, no outlines heavier than 1.5px.
- One idea per widget: one key number, one interaction (sliders, toggles), one chart.
- Every widget works in both themes using tokens only; check both before shipping.

---

## 7. Motion

- No entrance animations on load or scroll.
- Live values (sliders, recalculated numbers, bar heights) update instantly or with a ≤150ms ease-out height/width transition.
- Theme switch: no transition flash; apply the theme before first paint.
- Respect `prefers-reduced-motion: reduce` by disabling all transitions.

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
  font-family: var(--font-sans), system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.6;
}
.serif { font-family: var(--font-serif), Georgia, serif; }
.num   { font-variant-numeric: tabular-nums; }

:where(a, button, input, select, textarea):focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
input[type="range"] { accent-color: var(--accent); }

@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; animation: none !important; }
}
```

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
- [ ] Content max 1280px. Panes fit at 1024px and stack cleanly at 390px. Divider works by touch, keyboard, and buttons.
- [ ] All interactive elements ≥44px, real `<button>`/`<a>`/`<label>`, visible focus ring.
- [ ] Text contrast ≥4.5:1, chart marks ≥3:1.
- [ ] Every chart has a legend and an accessible summary.
- [ ] No item from §10.
