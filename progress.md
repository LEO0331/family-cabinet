# Ambient audio delivery — 2026-12-01

**Feature:** `ambient-audio-001` complete locally; user requested commit and push to master.
**Upstream:** fast-forwarded to `bc578de0` before delivery, retaining Astro 7.4.7, security CI, CSP and public asset/content guards. Restored the feature and resolved feature_list.json by retaining both entries. Earlier audit advisories were resolved by these already-merged upstream dependency updates.
**Changes:** original synthesized brown noise in `src/lib/brown-noise.mjs`; bilingual accessible header control in `src/components/AmbientSound.astro` and `src/i18n/ui.ts`; ClientRouter in `src/layouts/BaseLayout.astro`; lifecycle cleanup in collection/archive/print scripts; archive history-state preservation; noise signal regression test and README usage notes. Audio engine survives page swaps while controls refresh their locale. No audio recordings or new dependencies.
**Verification:** final init.ps1 passed npm ci (0 advisories), Astro check (32 files, 0 diagnostics), 27 tests, 52-page build and generated bilingual/CSP/public-boundary audit. Browser verified Playing state across Home → Archive → Chinese Archive → Chinese item, pause/resume, reload silence and 21% volume memory, archive filter/back restoration, collection filters, clear, Escape dismissal, mobile/tablet layout and no horizontal overflow. Updated production preview with CSP retained passed the navigation smoke with no console warnings/errors. Added Firefox-compatible fade fallback after review.
**Verification recovery:** sandbox npm initially stalled; checks run outside sandbox. A final npm ci briefly hit a Windows native-module lock while preview/dev were running; stopping the owned servers and rerunning passed.
**Limits:** no direct listening-quality assessment, physical mobile/OS suspension check, or Firefox/Safari runtime test. Native print pagination remains unverified. Production deployment is separate from local verification; check GitHub Actions for the resulting pushed commit.
**Next step:** commit and push the verified feature as requested. Preserve historical security debt documented below; this feature does not rotate credentials or rewrite history.

---
# Current security work — 2026-11-19

**Active feature:** `security-hardening-20261119` (in review).
**Branch:** `security/family-cabinet-hardening-20261119` from master `29bd8a8849bec65ba603c124bd5b9bb95a1ceada`.
**Scope:** Source-only privacy boundaries, asset metadata validation, safe URL schemes, generated hash-aware CSP, GitHub Actions security gates and minimal deployment privileges.

**Changed:** `scripts/public-assets.mjs`, `scripts/site-urls.mjs`, `scripts/verify-build.mjs`, `astro.config.mjs`, tests, `.github/workflows/deploy.yml`, README and review documentation. Existing bilingual layout and archive interaction intentionally unchanged.

**Verification result:** PR build and security job passed in GitHub Actions run 44438419506. Security CI now scans current files and newly introduced commits. The earlier full-history scan found a Stripe test-mode secret and another publishable key, plus an old PayPal sandbox password field observed manually; these historical risks remain documented, not revoked or represented as clean. Browser inspection of both languages and print/search remains pending. Do not treat a successful older master deployment as evidence for this branch.

**Residual risks:** Public repository remains unsuitable for private source materials; other GitHub Pages projects share the `leo0331.github.io` browser origin. Refer to `docs/SECURITY_REVIEW_2026-11-19.md`.

---

# Session Progress Log

## Current State

**Last Updated:** 2026-10-02 (Asia/Taipei)
**Active Feature:** None. `astro-upgrade-ci-001` is complete locally.
**Branch:** master at c161fbfe after fast-forwarding merged Dependabot updates; runtime/configuration fix and state updates are included in the user-requested commit.

## What's Done

- Retained merged Dependabot Astro 7.3.5/security updates, aligned CI with Node 24, and migrated the content config to the supported loader API. Full checks passed; see the latest entry below.
- Six static archive enhancements are implemented: shareable URLs, bilingual timelines, related-record ranking, optional bilingual captions, print styling/action, and two fictional public memories.
- Fixed CI's filter-state indexing error with a literal key tuple and non-null sort parsing.
- Completed the previously blocked required checks and inspected the built pages.

## What's In Progress

- None. No deployment was performed in this session.

## What's Next

- Preserve or commit the current type fix and state updates; begin further work only on a user-authorized request.

## Blockers / Risks

- Native print preview was unavailable in the in-app browser. Print markup and CSS were inspected; printer-specific pagination remains unverified.
- The latest upgraded dependency installation reports 0 vulnerabilities. Remote CI/deployment has not been run for the local fix.

## Files Modified This Session

- `src/lib/archive-url.mjs`: sort parsing always returns a string.
- `src/pages/archive.astro`: filter keys are a literal tuple, making state indexing type-safe.
- `feature_list.json`, `progress.md`, `session-handoff.md`: final evidence and completion status.

## Verification Evidence

- `npm run check`: 30 files, 0 errors/warnings/hints.
- `npm test`: 19 passed.
- `npm run build`: 52 static pages.
- `npm run verify:build`: English/Chinese routes, public-only records, captions/memories/timelines, and base-aware links/assets passed.
- Browser: shared archive URL restored Made/leather/year-desc; switching to Chinese retained all filters and five results; Clear removed query parameters and restored 20 records. Timeline, wallet captions/related records, and Chinese memory presentation inspected.
- Print: keyboard-accessible button and print stylesheet confirmed; native preview not available.

## Notes for Next Session

- No unresolved compile/build errors remain. Keep the build-time public-content guard and bilingual route parity.

## Repository rename — 2026-10-01

- Completed `repo-rename-001`: Astro base, README links, agent guidance, URL audit, and test fixtures now use `/family-cabinet/` and `/family-cabinet/zh/`.
- Updated the local origin URL to `https://github.com/LEO0331/family-cabinet.git`; the renamed remote still defaults to `master`.
- Verification: 0 Astro diagnostics, 19 tests passed, 52 pages built, generated-site audit passed, and no `amazon-app` URLs remain in dist. The old base remains only as a negative regression fixture.
- No push or deployment performed. The local checkout directory can keep its current name. Publish the updated build to update the Pages assets and links.

## Dependabot runtime compatibility — 2026-10-02

- Completed `astro-upgrade-ci-001`. Fast-forwarded master from ac279cdc to c161fbfe to retain already merged bot updates (Astro 7.3.5 and transitive security fixes).
- Baseline: reported CI used unsupported Node 20.20.2. Local sandbox install hit spawn EPERM; rerunning outside the sandbox succeeded. Baseline check on Node 24 then failed because Astro no longer accepts src/content/config.ts.
- Fix files: .github/workflows/deploy.yml reads the new .nvmrc (24); package.json/package-lock.json require Node >=22.12.0; src/content/config.ts moved to src/content.config.ts with glob loader and astro/zod import; src/i18n/index.ts supplies an empty English body fallback for the new optional body type. English story rendering still uses render(object); translated stories remain required.
- README.md documents the current schema path, Node runtime, and npm ci. feature_list.json, progress.md, session-handoff.md record completion.
- Simplification: one runtime selection file drives local version managers and CI; removed the legacy collection type/configuration instead of enabling a compatibility flag. No new direct dependencies. Early publication guard unchanged.
- Verification on Node 24.14.0/npm 11.15.0: npm ci passed (278 packages, 0 vulnerabilities); npm run check passed (30 files, 0 errors/warnings/hints); npm test passed 19 tests; npm run build generated 52 pages; npm run verify:build passed all bilingual routes, public-content boundaries and local links/assets. Generated routes inspected by the audit. No separate lint script exists; Astro check provides the configured static/type analysis.
- Remaining risk/next step: push the user-requested commit to trigger GitHub Actions. Remote Ubuntu CI and Pages deployment are unverified; no push or deployment performed.

## Optional continuous brown noise — 2026-12-01

- User approved brown noise, continuous internal navigation, bilingual header controls, remembered volume, silent fresh visits, and requested implementation, commit, and push.
- Baseline: sandbox npm ci stalled and was interrupted; init.ps1 outside sandbox passed npm ci, Astro check (30 files, 0 diagnostics), 19 tests, 52-page build, and verify:build. Existing dependency audit reports 6 advisories (2 moderate, 4 high); dependency upgrades are outside this feature.
- Implementation in progress; navigation lifecycle adaptation and player verification pending.
