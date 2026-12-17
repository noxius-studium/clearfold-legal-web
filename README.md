# Clear Fold — Legal (React + Vercel)

Static React site hosting the privacy policies required by Google Play for the
Clear Fold app and its theme packs.

## Routes

| Path | Content |
|---|---|
| `/` | Legal index |
| `/privacy` | Main app policy (`com.clearfold.app`) — use this URL in Play Console |
| `/theme-packs` | Theme pack policy (`com.clearfold.app.theme.*`) |

Both routes use clean paths. `vercel.json` rewrites every path to `index.html`
so deep links survive a refresh.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # serve dist/ at http://localhost:4173
```

## Deploy to Vercel

### Option A — dashboard (no CLI needed)

1. Push this folder to a GitHub repo.
2. vercel.com → **Add New → Project** → import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output `dist`.
4. Deploy. Every push to `main` redeploys.

### Option B — CLI

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

## URLs to paste into Play Console

After deploying, the production domain gives you:

- App privacy policy: `https://<your-domain>/privacy`
- Theme pack privacy policy: `https://<your-domain>/theme-packs`

Both must be publicly reachable, served over HTTPS, require no login, and be
readable as a normal webpage — this site satisfies all four.

## Content sources of truth

The text mirrors `privacy.html` and `theme-packs.html` from the static fallback
site. If the app's data handling changes, update
`src/pages/Privacy.jsx` / `src/pages/ThemePacks.jsx` and the effective date.

## Editing the policy

Privacy statements are only worth anything if they're true. Before changing a
claim here, verify the code still matches it:

- `INTERNET` permission absent in release manifest → confirm `android/app/src/main/AndroidManifest.xml`
- No analytics/SDKs → confirm `pubspec.yaml` dependencies
- Theme packs declare no permissions → confirm `android/theme-*/src/main/AndroidManifest.xml`
