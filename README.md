# Privacy Policies

A single site hosting the Privacy Policy pages for all our apps, so each one has a real
`https://` URL to put in the Google Play Console "App content" section.

Routing is per-app: `/` lists every app, `/<app-slug>` shows that app's policy.

## Adding a new app's privacy policy

1. Create `src/pages/<AppName>Policy.tsx`, copying `src/pages/RewallyPolicy.tsx` as a
   starting point (wrap the content in `<PolicyLayout>` and adjust the sections to match
   what that app actually collects/stores).
2. Register its route in `src/App.tsx`.
3. Add it to the `APPS` list in `src/pages/Home.tsx` so it shows up on the index page.

Keep each page's content in sync with that app's actual data practices, and with whatever
is declared in Google Play Console's Data Safety section for that app.

## Local dev

```bash
npm install
npm run dev
```

## Deploy to Vercel

```bash
npm install -g vercel   # if you don't have it yet
vercel                  # first deploy, follow the prompts
vercel --prod           # promote to your production URL
```

Or connect this folder as its own Vercel project via the Vercel dashboard (Import Project
→ point it at this repo). No environment variables or backend needed — it's a static Vite
build. `vercel.json` rewrites all paths to `index.html` so client-side routes like
`/rewally` work on a full page load/refresh.
