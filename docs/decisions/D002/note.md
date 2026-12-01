# D002 — One repository and coherent navigation

Date: 1 December 2026. Accountable owner: Hassan.

## Decision
Lovable is reference-only. Website, console and evaluation code live under apps/ in the TrustRx repo; typed core remains under src-ts pending assessment.

## Authority and evidence
Explicit founder instruction; path organisation is a reversible implementation choice.

Local apps/web, apps/console, apps/evaluation and apps/shared; sitemap.

## Alternative and tradeoff
A second Lovable implementation or immediate full monorepo/framework rewrite. Reversibility: preserve source/history, change through a new decision and relevant tests; do not silently overwrite prior choices.

## Review trigger
Measured maintainability, component reuse or release boundary requires migration.

Read [assumptions.md](assumptions.md). Implementation and verification states remain distinct.
