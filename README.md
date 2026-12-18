# My Sleeper website

Static site made with [Astro](https://astro.build), in English (`/`) and Portuguese (`/pt/`).

## Run it on your PC

1. Install Node.js (LTS) from nodejs.org.
2. In this folder: `npm install`, then `npm run dev`, and open http://localhost:4321.

## Publish on Vercel

1. Put this folder in a GitHub repository.
2. On vercel.com: Add New > Project > import the repository. Vercel detects Astro; keep the defaults.
3. Domain: Project > Settings > Domains > add `mysleepergame.com`.

Every push publishes again, and every build reads fresh data:
- Screenshots: the Steam store page of the game (no setup).
- Workshop page: the most popular mods, only if `STEAM_WEB_API_KEY` is set in Vercel > Settings > Environment Variables
  (key from https://steamcommunity.com/dev/apikey). Without it, the page links to the Workshop.
- Mods with AI page: `guide.md` from the `ai-docs` folder of the Mod Creator repository.

## Where to change things

- Links, Steam app ID, video, AI docs address: `src/config.ts`
- All texts, both languages: `src/i18n/strings.ts`
- Colors, type, layout: `src/styles/global.css`
- Pages: `src/views/*.astro` (the files in `src/pages` only pick the language)
