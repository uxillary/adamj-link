# P08 proposed isolated commit scope

> **Superseded for release review:** The owner requested a stats-led homepage and visual activity refinement after this record. The old candidate/commit inventory below is historical. Review [the revised candidate](../homepage/H02-stats-refinement.md); visual acceptance is pending and all commit/publication actions remain on hold.

Proposed branch: `codex/p08-release`, based on `03a554a`. Proposed subject: **Integrate accepted homepage B and shared site shell**.

These 88 paths come from the frozen approved export, not from wholesale staging of the shared editing workspace. The original H02 challenge is retained; all concurrent challenge changes, including changes in shared files, are excluded. No commit or branch has been created.

| Path | Purpose |
| --- | --- |
| `.gitignore` | Runtime / build source |
| `404.html` | Generated public page |
| `README.md` | Documentation / retained prototype |
| `about.html` | Generated public page |
| `contact.html` | Generated public page |
| `data/homepage.json` | Runtime / build source |
| `data/projects.json` | Runtime / build source |
| `docs/design-system.md` | Documentation / retained prototype |
| `docs/living-artwork.md` | Documentation / retained prototype |
| `homepage/homepage.template.html` | Runtime / build source |
| `index.html` | Generated public page |
| `planning/homepage/H01-brief.md` | Documentation / retained prototype |
| `planning/homepage/H01-prototypes.md` | Documentation / retained prototype |
| `planning/homepage/H02-integration.md` | Documentation / retained prototype |
| `planning/homepage/evidence/h01/a-desktop-dark.webp` | Review evidence |
| `planning/homepage/evidence/h01/a-desktop-light.webp` | Review evidence |
| `planning/homepage/evidence/h01/a-mobile-dark.webp` | Review evidence |
| `planning/homepage/evidence/h01/a-mobile-light.webp` | Review evidence |
| `planning/homepage/evidence/h01/a-tablet-dark.webp` | Review evidence |
| `planning/homepage/evidence/h01/a-tablet-light.webp` | Review evidence |
| `planning/homepage/evidence/h01/b-activity-expanded.webp` | Review evidence |
| `planning/homepage/evidence/h01/b-contact-challenge.webp` | Review evidence |
| `planning/homepage/evidence/h01/b-desktop-dark.webp` | Review evidence |
| `planning/homepage/evidence/h01/b-desktop-light.webp` | Review evidence |
| `planning/homepage/evidence/h01/b-mobile-dark.webp` | Review evidence |
| `planning/homepage/evidence/h01/b-mobile-light.webp` | Review evidence |
| `planning/homepage/evidence/h01/b-motion-hero.webp` | Review evidence |
| `planning/homepage/evidence/h01/b-tablet-dark.webp` | Review evidence |
| `planning/homepage/evidence/h01/b-tablet-light.webp` | Review evidence |
| `planning/homepage/evidence/h01/baseline-desktop-dark.webp` | Review evidence |
| `planning/homepage/evidence/h01/baseline-mobile-dark.webp` | Review evidence |
| `planning/homepage/evidence/h01/comparison-desktop.webp` | Review evidence |
| `planning/homepage/evidence/h01/comparison-mobile-light.webp` | Review evidence |
| `planning/homepage/evidence/h02/about-mobile-light.webp` | Review evidence |
| `planning/homepage/evidence/h02/home-challenge-light.webp` | Review evidence |
| `planning/homepage/evidence/h02/home-desktop-dark.webp` | Review evidence |
| `planning/homepage/evidence/h02/home-desktop-light.webp` | Review evidence |
| `planning/homepage/evidence/h02/home-mobile-dark.webp` | Review evidence |
| `planning/homepage/evidence/h02/home-mobile-light.webp` | Review evidence |
| `planning/homepage/evidence/h02/home-motion.webp` | Review evidence |
| `planning/homepage/evidence/h02/home-tablet-dark.webp` | Review evidence |
| `planning/homepage/evidence/h02/home-tablet-light.webp` | Review evidence |
| `planning/homepage/evidence/h02/home-walkthrough.webp` | Review evidence |
| `planning/homepage/evidence/h02/projects-desktop-dark.webp` | Review evidence |
| `planning/homepage/evidence/h02/projects-desktop-light.webp` | Review evidence |
| `planning/homepage/evidence/h02/projects-mobile-dark.webp` | Review evidence |
| `planning/homepage/evidence/h02/projects-mobile-light.webp` | Review evidence |
| `planning/homepage/evidence/h02/zoom-home-2-dark.webp` | Review evidence |
| `planning/homepage/evidence/h02/zoom-home-4-light.webp` | Review evidence |
| `planning/homepage/prototype-h01/.gitignore` | Documentation / retained prototype |
| `planning/homepage/prototype-h01/README.md` | Documentation / retained prototype |
| `planning/homepage/prototype-h01/build.cjs` | Documentation / retained prototype |
| `planning/homepage/prototype-h01/common.css` | Documentation / retained prototype |
| `planning/homepage/prototype-h01/compare.html` | Documentation / retained prototype |
| `planning/homepage/prototype-h01/compare.js` | Documentation / retained prototype |
| `planning/homepage/prototype-h01/curation.json` | Documentation / retained prototype |
| `planning/homepage/prototype-h01/fonts/OFL.txt` | Documentation / retained prototype |
| `planning/homepage/prototype-h01/fonts/inter-latin.woff2` | Documentation / retained prototype |
| `planning/homepage/prototype-h01/homepage-baseline.html` | Documentation / retained prototype |
| `planning/homepage/prototype-h01/prototype.js` | Documentation / retained prototype |
| `planning/homepage/prototype-h01/serve.cjs` | Documentation / retained prototype |
| `planning/project-library/07-roadmap.md` | Documentation / retained prototype |
| `planning/project-library/24-p07-qualification.md` | Documentation / retained prototype |
| `planning/project-library/README.md` | Documentation / retained prototype |
| `planning/release/P08-candidate-manifest.json` | Documentation / retained prototype |
| `planning/release/P08-commit-scope.md` | Documentation / retained prototype |
| `planning/release/P08-release-readiness.md` | Documentation / retained prototype |
| `privacy.html` | Generated public page |
| `projects/index.html` | Generated public page |
| `projects/library.template.html` | Generated public page |
| `public/favicon/browserconfig.xml` | Runtime / build source |
| `public/favicon/manifest.json` | Runtime / build source |
| `public/fonts/OFL.txt` | Runtime / build source |
| `public/fonts/inter-latin.woff2` | Runtime / build source |
| `scripts/build-homepage.mjs` | Runtime / build source |
| `scripts/build-project-library.mjs` | Runtime / build source |
| `scripts/build-release.mjs` | Runtime / build source |
| `scripts/check-release.mjs` | Runtime / build source |
| `scripts/homepage.js` | Runtime / build source |
| `scripts/main.js` | Runtime / build source |
| `scripts/project-library.js` | Runtime / build source |
| `scripts/serve-preview.mjs` | Runtime / build source |
| `scripts/sync-site-shell.mjs` | Runtime / build source |
| `site-info.html` | Generated public page |
| `styles/homepage.css` | Runtime / build source |
| `styles/main.css` | Runtime / build source |
| `styles/site-shell.css` | Runtime / build source |
| `terms.html` | Generated public page |

The exact frozen file bytes and Git blob identities are recorded locally in `.local/release/p08/commit-plan.json`. An isolated checkout must be used after commit approval; do not stage the editing workspace wholesale. Source-runtime review, provider configuration, push and deployment gates are recorded in [P08 readiness](P08-release-readiness.md).
