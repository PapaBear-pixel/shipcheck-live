# Build Break Week 2 — build log

Project: ShipCheck Live
Builder: Peter C. Maduneme (@PapaBear-pixel, X @web3_emeka)
Week: Week 2, Dec 21–27, 2026 (submission deadline Dec 27, 2026, 11:59 PM PT)
Live: https://papabear-pixel.github.io/shipcheck-live/
Repo: https://github.com/PapaBear-pixel/shipcheck-live

## Idea

Indie and AI builders often ship fast and skip the boring checks that prevent embarrassing launches: leaked secrets, broken auth, unvalidated forms, inaccessible buttons, broken mobile layouts. ShipCheck Live turns those checks into a shared realtime board a small team can clear together before launch.

This is a new Week 2 project, separate from my Week 1 submission (HelpQueue Live).

## Stack verification

- Convex: project `shipcheck-live`, dev deployment `tough-terrier-296` (https://tough-terrier-296.convex.cloud). Functions deployed with `npx convex dev --once`; the CLI reported table indexes `checks.by_board` and `glitches.by_board` added and "Convex functions ready".
- Sentry (partner): new Browser JavaScript project `shipcheck-live` in my existing Sentry organization. The loader script in `index.html` initializes Sentry; glitch reports call `Sentry.captureMessage` and client errors call `Sentry.captureException`.
- Frontend: single-file vanilla HTML/CSS/JS on GitHub Pages, Convex client via ES module CDN.

## Build timeline (Dec 21, 2026, WAT)

- ~21:14 Read the Week 2 announcement and buildbreak.sh rules/FAQ: free, global with listed exclusions, 18+, Convex + at least one partner, public repo, live URL, build log.
- ~21:16 Created Sentry project `shipcheck-live` (error monitoring, vanilla JS).
- ~21:17 Created public GitHub repo `PapaBear-pixel/shipcheck-live`.
- ~21:18–21:20 Wrote `convex/schema.ts`, `convex/checks.ts` (list/add/setStatus/remove/addStarter/reportGlitch/listGlitches with input trimming and allow-lists), and `package.json`.
- ~21:21–21:22 Wrote `index.html`: board codes, add/starter forms, filters, stats/progress/readiness, glitch reporting.
- ~21:22 Created Convex project `shipcheck-live` and dev deployment `tough-terrier-296` (US East).
- ~21:23–21:28 Deployed Convex functions from a GitHub Codespace after device authorization; indexes created, functions ready.
- ~21:31 Enabled GitHub Pages from `main`.
- After deploy: seeded/tested the demo board, sent a Sentry verification glitch report, and submitted on buildbreak.sh.

## Honest notes / limitations

- Boards are public and unauthenticated by design for a hackathon demo; anyone with the board code can edit. Do not store secrets.
- No payments, no KYC, no wallet, no paid services used.
- Beginner project: vanilla JS frontend rather than a framework, chosen so the whole app is easy to read in one file.
