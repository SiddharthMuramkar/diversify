# Diversify

Interactive finance lessons. The pilot teaches how a discount rate changes the value today of a fixed future payment.

## Local development

Run `npm ci` and `npm run dev`. With no AuthKit configuration, the development server runs the complete lesson and the tutor’s authored fallback. Guest progress stays in the browser.

```sh
lockf -k /tmp/heavy.lock npm run check
lockf -k /tmp/heavy.lock npm test
lockf -k /tmp/heavy.lock npm run build
```

## Hosted environments

Use the separate `diversify` Vercel project. Preview and Production each use their own WorkOS client, callback URL, cookie secret, and Neon branch. Run the tracked migration and seed with administrative access before deploying. The runtime reads `DATABASE_URL`; migration tooling can use `DATABASE_URL_UNPOOLED`. Keep database credentials, `WORKOS_COOKIE_PASSWORD`, and `OPENAI_API_KEY` in Vercel Secrets. Configure `WORKOS_CLIENT_ID` and `NEXT_PUBLIC_WORKOS_REDIRECT_URI` for each environment. The tutor calls the OpenAI Responses API with the server-side key.

For device timing, inspect `performance.getEntriesByType('measure')` for the `diversify:` measurements. The server logs tutor timing, outcome, and aggregate token counts as `value_it_tutor` events. That event name predates the rename and is kept so existing log queries keep working.

Lesson versions and the Tutor’s notes are authored in [lib/lesson.ts](lib/lesson.ts). [WIDGETS.md](WIDGETS.md) defines the renderer and scenario contract.

The browser-tab icon, home-screen icon and share image are drawn by `app/icon.tsx`, `app/apple-icon.tsx` and `app/opengraph-image.tsx`, using the fonts in [assets/fonts](assets/fonts/README.md).
