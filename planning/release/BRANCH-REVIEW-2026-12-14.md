# Branch review — 14 December 2026

The separate branches do not contain missing features waiting to be merged. All substantive branch work is already in `main`. The changes still needing selection are the uncommitted local edits.

This review refreshed `origin` with `git fetch origin --no-prune`, compared ancestry and changed files, checked the two exceptional branch trees, and checked GitHub for open pull requests. It did not stage, commit, merge, push, deploy or delete anything. This report is the only file added by the review.

## Current state

- `main` and `origin/main`: `19e8b2e`, the 14 December contributions-feed update.
- Current checkout: `codex/rss-regression-guards` at `1fc9ba7`.
- `main` is three commits newer than this checkout. Their net file difference is only `public/contributions.json`: the merge of the already-present RSS fix and two automated activity-feed updates.
- One worktree exists: this checkout. No other registered worktree holds a separate branch.
- GitHub returned no open pull requests for `uxillary/adamj-link`.
- Before this report, the working copy contained 15 modified tracked files and five new artwork/source files. None of those edits has been committed.

## Every remote branch

Counts compare each branch with refreshed `origin/main`. Being behind main is expected for a completed feature branch; it does not mean its work is missing.

| Branch | What it contains | Status against main | Recommendation |
| --- | --- | --- | --- |
| `redesign/project-library` | December project library, galleries, living artwork, shared shell, stats-led homepage and release refinements | Remote tip `6840015` is included in main. Local tip `18c23c8` is also included, through `9177d31` | Completed; retire both branch pointers after local work is consolidated |
| `codex/blackvein-m8k-project-updates` | Game/project updates, refreshed covers, artwork publication metadata and RSS tag badges | Tip `1571bf9` included through `026b220` | Completed; retire |
| `codex/rss-regression-guards` | Tests, CI and release-build checks preventing writing-card badge regressions | Tip `1fc9ba7` included through `0e5ec15` | Completed, but currently holds the dirty checkout; move the local work before retiring |
| `portfolio-projects-refresh-2026-10` | October project catalogue, honest release statuses and removal of broken private-repository links | Tip `fd5123e` is an ancestor of main | Completed; retire |
| `rescue-version` | August contact flow, hero copy and styling snapshot | Tip `1313a38` is an ancestor of main | Historical snapshot; retire, or retain a tag if wanted as a named reference |
| `system-hero` | Older hero/contact changes, blog-feed domain fix and merge reconciliation | Tip `7f9f433` is an ancestor of main | Historical; retire |
| `codex/update-website-visual-direction-and-content` | Older studio styling, content trimming and softer glows/card edges | Tip `3f96fde` is an ancestor of main | Historical; retire |
| `changesfix` | August merge of `system-hero` | One unique merge commit, `cf40dbc`; zero unique non-merge commits and zero changed files from its common base | Nothing to integrate. Its tree exactly equals common base `7f9f433`; optionally tag its tip before retiring |
| `codex/implement-global-page-view-counter-using-kv` | Original September 2025 global view API and old mobile/footer work | One unique merge commit, `0ad7136`; zero unique non-merge commits and zero changed files from its common base | Nothing to integrate. Its tree exactly equals common base `ed1438d`; optionally tag its tip before retiring |

There are nine remote side branches and six local side branches. None has been deleted. The local redesign branch reports one commit ahead of its remote tracking branch, but that same commit is already in main; it is not missing unpublished work.

## The local changes that still matter

### Project and navigation updates — recommended to keep

These match the specific requests made during the current review:

- Greg: add the public project website alongside its source link.
- Deepvein: replace the Blackvein display name and cover, and update branding/gameplay context.
- Portfolio: move the link from the header/contact area to a subtle shared footer link.
- HEX: separate Hex Labs from HEX Colour Guide; replace the Hex Colour Book workshop slot with the new specimen artwork, current website status and `https://hex2.pages.dev/`.
- Remove the duplicated YouTube Channel Tracker archive link. Automated remains in the workshop row.
- Keep the final corrected HEX placement in the workshop. The extra card previously placed below the workshop has been removed.

Original project anchors are retained, including `blackvein` for Deepvein and `hex-colour-book` for the replacement HEX entry, to preserve existing internal links. Old cover assets are retained. There is no need to merge an older branch to obtain these updates: they currently exist as local edits.

### Plainer wording — review separately

The working copy also contains a copy pass beyond those project/navigation requests. It is currently visible in the local preview, but is not a separate branch.

| Area | Wording in main | Wording in local preview |
| --- | --- | --- |
| Homepage headline | Useful things. A little character. | Software, games and other projects. |
| Introduction | I’m Adam. I design, build and experiment — software, web, small worlds and multimedia. | I’m Adam, a developer based in Fife, Scotland. I work on apps, websites, games and music. |
| Activity heading | Made. Shared. Kept moving. | Recent activity |
| Release heading | An idea, out in the world. | Latest release |
| Building heading | Small worlds. Still taking shape. | What I’m working on |
| Writing heading | Notes from the workbench. | Writing & updates |
| Projects heading | Things worth exploring. | My projects |
| Footer signature | Independent by design. Curious by nature. | mail@adamj.link |
| About/contact copy | More expressive introduction and supporting paragraphs | Shorter, more direct introduction and contact instructions |

Recommendation: keep the factual project/navigation changes. Choose the wording independently; a reasonable mixed option is main’s distinctive homepage headline with the clearer local section labels and factual introduction. Preserve either wording version until a choice is made.

## Source files versus generated files

The 15 modified tracked files are not 15 independent features. The source changes are concentrated in `data/projects.json`, `homepage/homepage.template.html`, `scripts/build-homepage.mjs`, `projects/library.template.html`, the related CSS and About copy. `index.html`, `projects/index.html` and shared secondary headers/footers largely reflect those source edits after generation.

The five new files are the Deepvein original/prompt, two optimized Deepvein covers, and the HEX SVG cover. They need to travel with the corresponding project updates; committing only HTML/JSON would leave broken artwork references.

## Suggested consolidation

1. Preserve the current patch and new assets before switching branches. Do not reset or discard the working copy.
2. Start a single consolidation branch from the latest main, rather than merging the old branches again. Recheck main because the activity workflow updates it automatically.
3. Apply the selected local edits, retaining main’s newer contributions feed. Separate the project/navigation changes from optional wording so either can be reviewed or reverted independently.
4. Regenerate Home, synchronize the shared shell, then rebuild Projects. Run the existing relevant generation/release checks once on that selected result.
5. Review that one candidate and merge it into main when the selections are settled.
6. Retire the completed side branches after the selected work is safely on main. The two merge-only tips can be tagged first if named historical snapshots are desired. Deletion is not needed to consolidate the website.

The 12 December Cloudflare record says pushes can trigger automatic preview/production deployment. That hosting setting was not revalidated during this Git review; check it before pushing the consolidation branch or main. No deployment or email test is part of this audit.

The current decision is the wording preference, not which old branches to merge. All substantive old branch work has already arrived in main.

## Owner-selected consolidation

The owner approved keeping the project/navigation updates and combining main’s “Useful things. A little character.” homepage headline with the clearer local section labels, factual introduction and supporting copy. They authorised bringing that result onto main and tidying the old branches. The later screenshot pause made no source or Git changes; approval was then reaffirmed.

Before changes, all 21 modified/new files, the binary Git patch and every existing Git ref were backed up under ignored `.local/consolidation-2026-12-14/`, including a complete Git bundle. The latest-main activity feed is retained. The old merge-only branch tips will receive archive tags before branch deletion.
