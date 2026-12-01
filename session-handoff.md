# Latest delivery — 2026-12-01

Ambient brown noise feature is complete locally; commit/push authorized. Master includes upstream `bc578de0` plus the audio feature. See the current entry in progress.md and ambient-audio-001 in feature_list.json for files and verification evidence. Final init.ps1 passed with 0 dependency advisories, 0 diagnostics, 27 tests, 52 pages and generated-site audit. Browser smoke passed with retained CSP.

Audio remains opt-in, one engine survives internal navigation, translated controls rebind, and reloads start silent while remembering volume. Runtime testing in Firefox/Safari, physical mobile background behavior and listening-quality assessment remain unverified. Remote deployment must be checked separately. The older security handoff below is historical and its unresolved credential debt remains unchanged.

---
# Session Handoff — Family Cabinet Security Hardening (2026-11-19)

Security changes are staged only on `security/family-cabinet-hardening-20261119`. The original site's public bilingual UI and `master` branch have not been changed in this task.

See `docs/SECURITY_REVIEW_2026-11-19.md` and the active `security-hardening-20261119` entry in `feature_list.json`.

PR #11 latest hardening run 44438419506 passed build, tests, dependency audit, generated-page checks, and Gitleaks current-source/new-commit checks. The original full-history audit identified historical test Stripe keys and a PayPal sandbox password field, which remain documented unresolved credential debt. No Git history was rewritten or credentials rotated; owner should assess validity and revoke if still active. Browser smoke under CSP and post-merge deployment remain unverified.

---

# Session Handoff

## Latest objective — 2026-10-02

`astro-upgrade-ci-001` is complete locally. Master was fast-forwarded to c161fbfe, retaining the user's merged Dependabot Astro 7.3.5/security updates. The user-requested commit includes the runtime/configuration compatibility fix.

## Changes

- CI reads .nvmrc selecting Node 24; package and lockfile require >=22.12.0.
- Content config moved to src/content.config.ts with glob loader and astro/zod; optional English body handled in src/i18n/index.ts.
- README and feature/progress state updated. Publication guard remains intact.

## Verification

On Node 24.14.0: npm ci succeeded with 0 vulnerabilities, Astro check had 0 diagnostics across 30 files, all 19 tests passed, 52 pages built, generated-site audit passed for both languages, public-only records, and base-aware links/assets.

## Next step and limits

Push the committed local fix when requested to trigger remote CI. No push/deployment performed; remote Ubuntu CI and Pages deployment remain unverified. Before further work inspect git status and preserve these edits. Native print pagination remains unverified from earlier work.
