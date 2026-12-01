# D009 — Public entry point, product identity and reference-led design

Date: 1 December 2026. Owner: Hassan. Status: local implementation verified;
release promotion remains subject to independent review, checks and deployment
authority. Scope: public web/build only.

## Decision and source

The founder requests Vercel as the company entry point before console, Lite,
intelligence, docs, community and releases. Lovable is reference-only. Build the
allowlisted public assets from apps/web and apps/console; do not ship the local
PostgreSQL launcher, private API, credentials or controlled docs to the public host.
Replace the legacy public/** deployment route with a tested generated static output.

Restore the original LLM-powered outbreak-surveillance vision in the public
narrative and AI roadmap. This does not assert an implemented/evaluated model,
autonomous outbreak confirmation or a live messaging integration.

Use the supplied screenshots: Auth0-style contextual onboarding, Devin's readable
product demonstrations and Stripe's expressive colour/layering. The founder's
colour preference takes precedence over a generic monochrome or no-gradient rule.
Interpret the phrase about monochrome as a rejection of drab design, given the
surrounding explicit preference for colour. Colour carries product/interaction
identity; contrast and non-colour status labels remain mandatory.

## Alternatives and reversibility

Keeping public/** would deploy a different experience from the new apps. Shipping
the evaluation server as a public function would expose an inappropriate local
authentication/runtime model. Both rejected. Preserve legacy sources; revert the
configuration/build commit to restore previous public routing if needed.

## Acceptance

Static build contains every declared public route, shared assets, public-safe
docs and runtime capability JSON. Private routes/data remain absent. Local and
built navigation agree. Render at 1440/768/390; exercise workflow controls,
keyboard/focus and reduced-motion states. No production promotion without its
separate gate. Record actual inspection coverage; do not claim twelve competitor
screenshots were reviewed when only documentation/source pages were opened.

See [assumptions.md](assumptions.md) and ../../DESIGN_REFERENCES.md.
