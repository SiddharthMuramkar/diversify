# Diversify

An app for learning finance step by step, ending with diversification. A learner moves through five Topics in order. Each Topic is a numbered list of Lessons, and a Lesson pairs a written Tutor with Widgets the learner moves. The words Topic, Lesson, Lesson status, Widget and Tutor are defined in [GLOSSARY.md](GLOSSARY.md) and used exactly, in the code, the docs and every page.

Today 1 of 40 Lessons is Available: Topic 2 · Lesson 2, "What is future money worth today?", which teaches how a discount rate changes the value today of a fixed future payment. The other Lessons are In progress: each has a page that says what it will teach.

## Pages

| Address | What it is |
|---|---|
| `/` | Landing page: the tagline, four Widgets to try, the five Topics, how a Lesson works |
| `/about` | Why Diversify exists, how a Lesson works, principles, roadmap, what it is not |
| `/topics` | The five Topics in order |
| `/topics/<topic>` | One Topic: what you will be able to do, and its Lessons |
| `/topics/<topic>/<lesson>` | One Lesson. An Available Lesson opens its workspace (Tutor pane and Widgets). An In progress Lesson shows its goals, Key ideas and any minutes set, and points to a Lesson that can be taken now |

Every page shares a skip link and the top bar with the Topics menu. Browsing pages and Lesson previews also have the site footer. An Available Lesson opens the focused workspace.

## One catalogue drives every Topic and Lesson

[lib/catalogue.ts](lib/catalogue.ts) is the Topic catalogue: every Topic and Lesson with its order, slug, title, copy, Lesson status and optional minutes. The pages, the Topics menu, the footer, the counts ("1 of 40 Lessons available across 5 Topics"), "Topic N · Lesson M", the breadcrumbs and previous and next are all read from it and from nowhere else. Adding or editing a Lesson there changes every page that mentions it. Addresses are built in [lib/site-nav.ts](lib/site-nav.ts), never typed into a page.

### Making a Lesson Available

A Lesson's status alone does not open it. An Available Lesson needs a workspace: its own Tutor steps, Widgets and saved progress.

1. Build the Lesson's workspace component with `LessonWorkspaceProps` from [lib/lesson-workspaces.ts](lib/lesson-workspaces.ts). Use the shared [Lesson frame](DESIGN.md#516-lesson-workspace-page-and-pane-divider) for the split, scrolling and narrow-screen layout. Follow the [Widget checklist](WIDGETS.md#13-checklist-for-a-new-widget), including the Widget palette and the explanation beside the visual. [Present Value](app/present-value-workspace.tsx) is the working example.
2. Add the Lesson's id to `lessonWorkspaceIds` in `lib/lesson-workspaces.ts`. TypeScript then refuses to build until the map `lessonWorkspaces` in `app/topics/[topicSlug]/[lessonSlug]/page.tsx` has a component for it.
3. Change the Lesson's status to `Available` in the Topic catalogue.

Changing the status first fails `npm test` ("every Available Lesson in the catalogue has a workspace to open").

Before publishing, check the workspace at desktop and phone widths. Resize and reset the split, test the jump to Workspace, and verify that the completion link appears only when another Available Lesson follows. Check the Widget's explanation and colors in both themes.

## Local development

Run `npm ci` and `npm run dev`. With no AuthKit configuration, the development server runs the complete Lesson and the Tutor’s authored fallback, and shows no sign-in actions. Guest progress stays in the browser. No `.env` file is needed.

```sh
lockf -k /tmp/heavy.lock npm run check
lockf -k /tmp/heavy.lock npm test
lockf -k /tmp/heavy.lock npm run build
```

`npm test` runs the `node:test` files in `test/`: the Topic catalogue, the words and links the pages share, the Widgets' maths and the Tutor's reply stream. Layout and behaviour are checked by type check, production build and looking at the pages.

## Where things are

| What | Where |
|---|---|
| How the site looks and behaves: tokens, type, layout, every page pattern, motion | [DESIGN.md](DESIGN.md) |
| How a Widget is built, and the four landing Widgets | [WIDGETS.md](WIDGETS.md) |
| An older refinement addendum, kept as a record and marked superseded where it conflicts | [SPEC.md](SPEC.md) |
| The present-value Lesson: its versions, numbers and the Tutor’s notes | [lib/lesson.ts](lib/lesson.ts) |
| Copy that more than one page shows | [lib/brand.ts](lib/brand.ts) (tagline, not-advice note), [lib/lesson-guide.ts](lib/lesson-guide.ts) (how a Lesson works) |
| Widget maths, with no dependencies | [lib/widget-maths.ts](lib/widget-maths.ts) |
| The site frame, the Topic and Lesson pieces, the landing Widgets | `app/_frame/`, `app/_topics/`, `app/_landing/` |

The browser-tab icon, home-screen icon and share image are drawn by `app/icon.tsx`, `app/apple-icon.tsx` and `app/opengraph-image.tsx`, using the fonts in [assets/fonts](assets/fonts/README.md).

## Hosted environments

Use the separate `diversify` Vercel project. Preview and Production each use their own WorkOS client, callback URL, cookie secret, and Neon branch. Run the tracked migration and seed with administrative access before deploying. The runtime reads `DATABASE_URL`; migration tooling can use `DATABASE_URL_UNPOOLED`. Keep database credentials, `WORKOS_COOKIE_PASSWORD`, and `OPENAI_API_KEY` in Vercel Secrets. Configure `WORKOS_CLIENT_ID` and `NEXT_PUBLIC_WORKOS_REDIRECT_URI` for each environment. The Tutor calls the OpenAI Responses API with the server-side key.

The migration publishes the present-value Lesson's definition (`lessonDefinition` in `lib/lesson.ts`) and fails if that definition has changed without a version bump, so do not edit it in passing.

`metadataBase` is not set in `app/layout.tsx` until the production address is settled. On Vercel, Next.js builds the share image's address from the deployment's own address; on any other host, set `metadataBase` or link previews will have no picture.

Every framed page is rendered per request, because the top bar shows whether the visitor is signed in. The build table marks them `ƒ`; that is by design.

For device timing, inspect `performance.getEntriesByType('measure')` for the `diversify:` measurements. The server logs Tutor timing, outcome, and aggregate token counts as `value_it_tutor` events. That event name predates the rename and is kept so existing log queries keep working.
