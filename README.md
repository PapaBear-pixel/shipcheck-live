# ShipCheck Live

A realtime pre-launch QA and security checklist board for indie and AI builders, built for **Build Break Week 2** (Dec 21–27, 2026).

**Live demo:** https://papabear-pixel.github.io/shipcheck-live/

## What it does

- Create a public board with a code in the URL (`?board=my-launch`) and share the link.
- Add checks with category (Security, QA, Accessibility, Performance, Launch), severity, and owner.
- Add an 8-item starter checklist covering secrets, auth flows, input validation, keyboard access, mobile layout, error monitoring, states, and docs.
- Move checks Open → Checking → Done, delete checks, search and filter.
- Live stats: total, open, open blockers, done, progress bar, and a plain-English readiness line.
- Report a glitch in ShipCheck itself: saved to Convex and sent to Sentry.

Boards are public demos. Never enter secrets, passwords, or private data.

## Stack

- **Convex** (required Build Break stack): realtime queries and mutations in `convex/checks.ts`, schema and `by_board` indexes in `convex/schema.ts`. Deployment: `tough-terrier-296`.
- **Sentry** (Build Break partner): browser error monitoring for project `shipcheck-live`; glitch reports and client errors are captured with context tags.
- Vanilla HTML/CSS/JavaScript in `index.html`, hosted on GitHub Pages. Convex client loaded as an ES module.

## Run locally

```bash
npm install
npx convex dev --once --configure existing --team emeka-maduneme --project shipcheck-live --dev-deployment cloud
python3 -m http.server 8000
# open http://localhost:8000
```

The Convex URL in `index.html` is public client configuration, not a secret.

## Built by

Peter C. Maduneme ([@PapaBear-pixel](https://github.com/PapaBear-pixel)) — beginner JavaScript/TypeScript/Python, interested in AI security, app building, bug bounty, and QA.

See `hackathon.md` for the Build Break build log.
