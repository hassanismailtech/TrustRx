# D003 — Tools before provider activation

Date: 1 December 2026. Accountable owner: Hassan.

## Decision
Maintain docs/TOOLS_AND_PLUGINS.md and record service/resource/data/cost/authority before use. Vercel/GCP are not implicitly activated.

## Authority and evidence
Explicit founder instruction.

Current tool usage/register; no cloud deployment/resource creation in this batch.

## Alternative and tradeoff
Choose providers by connector availability or deploy to a default account. Reversibility: preserve source/history, change through a new decision and relevant tests; do not silently overwrite prior choices.

## Review trigger
A defined release needs verified hosting, regional/privacy and operational characteristics.

Read [assumptions.md](assumptions.md). Implementation and verification states remain distinct.
