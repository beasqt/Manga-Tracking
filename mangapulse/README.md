# MangaPulse

A deployable, mobile-friendly manga tracker combining **public AniList reading progress** with **MangaDex English chapter feeds**.

## Features

- Import the public manga list of any AniList username, including custom list entries.
- Show reading-list manga by default; optionally show other statuses.
- Search MangaDex for English releases and highlight newer chapters.
- Manual MangaDex matching for ambiguous or differently named titles.
- Editable decimal chapter progress (e.g. 45.2), stored in browser localStorage.
- Export/import a JSON backup for another browser or device.
- No API keys required for public lists. No database required.

## Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

1. Create a GitHub repository and upload the contents of this folder to the repository root.
2. Go to https://vercel.com/new and import the GitHub repository.
3. Keep the auto-detected **Next.js** framework settings. No environment variables are required.
4. Click **Deploy**. Vercel gives you a hosted `*.vercel.app` URL.
5. Open the site, enter your AniList username, click **Connect**, then **Check chapters**.
6. Use the settings icon on any title with an uncertain match to choose the correct MangaDex series.
7. Edit decimal chapter progress manually and **Export backup** periodically.

## What 'updates' means

- **Sync AniList** re-imports your public list and its integer chapter progress.
- **Check chapters** retrieves current English MangaDex chapter listings when clicked.
- **New chapter** compares MangaDex's latest chapter number with the manually edited decimal progress (or AniList integer progress if no manual override).
- A manual progress override stays on your device until you change it or import a backup. It does **not** write to AniList.

## Important limitations

- MangaDex does not cover every English fan translation or publisher release. No universal, guaranteed English release feed exists.
- Auto-matching is deliberately conservative; use the manual match selector for ambiguous titles.
- The feed checks the first 100 most recently ordered English chapter entries and chooses the highest numeric chapter among those. One-shot/extra numbering, alternate editions, missing scanlations, or inconsistent chapter numbering can cause inaccurate alerts.
- Progress and title matches are saved only in **localStorage**, so they do not sync across browsers/devices. Export/import backups to move them.
- No background scheduled updates or push notifications are configured in this version. Click **Check chapters** to get fresh results.
- AniList profiles/lists must be public. Private lists require an authenticated OAuth implementation, which is not included.
- No scraped manga-hosting websites are used. Read chapters on the source linked from the matched MangaDex entry.

## API routes

- `GET /api/anilist?username=...` AniList GraphQL public manga list
- `GET /api/mangadex/search?title=...` MangaDex title search
- `GET /api/mangadex/chapters?id=...` English MangaDex feed

All external requests are performed on the server to avoid browser CORS restrictions. API responses are not stored in a database.

## Troubleshooting

- **AniList import fails:** Check your username and whether your list is public; try again if AniList is rate limiting.
- **MangaDex missing:** Use the manual match search with a romanized/Japanese title, or recognize that MangaDex may not carry the series.
- **No chapters found:** The MangaDex feed may have no English uploads, numeric chapters, or a temporary API error.
- **Different progress on phone:** Import the JSON backup from your desktop.

## Future upgrades

AniList OAuth2 for writing progress, server-side user accounts/storage, scheduled chapter refresh, browser/email alerts, and additional licensed chapter sources can be added separately.
