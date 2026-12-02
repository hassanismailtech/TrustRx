# LLM-powered surveillance: product and evaluation contract

Date: 1 December 2026. Owner: Hassan. Status: target capability; no model enabled.

TrustRx's originating vision is an LLM-powered outbreak-surveillance and risk-
intelligence platform for low-connectivity clinics in Nigeria and beyond. The
reporting core, provenance and human-review controls enable that vision; they do
not replace it. A future AI health oracle must make its sources and uncertainty
inspectable rather than treat a generated answer as public-health truth.

## Intended pipeline

1. Structured SMS/USSD/web observation enters a private, authorised durable workflow.
2. Validation, identity binding, deduplication and deterministic checks run first.
3. An approved model may draft source-grounded context, a possible duplicate
   explanation or a review summary for a specific permitted task.
4. The reviewer sees original observations, source IDs/versions, supporting
   passages, uncertainty, model/prompt version and safe abstention/error states.
5. A human records the disposition. Official handoff, public communication and
   clinical confirmation remain distinct authorised actions.

## Task-specific requirements before inference

| Task | Output contract | Comparison and principal failure |
|---|---|---|
| Public report extraction | Typed values, definitions, period, geography precision and exact passage/table | Manual/deterministic baseline; fabricated or conflated counts |
| Review summary | Supported facts, missing evidence, contradictions and abstentions | Human/rules baseline; unsupported interpretation or missing urgent context |
| Natural-language intake, if approved | Proposed structured fields requiring confirmation | Existing strict parser; changed meaning, language bias or invented values |
| Risk context | Explainable source-linked draft, not confirmed outbreak status | Approved local baseline; false alarm, stigma, overconfidence and reviewer burden |

Select provider/model only after data classification, vendor/region/retention,
cost/latency, evaluation and fallback decisions. Restricted data is disabled for
external model processing until explicitly approved. No ambient database/secret
access or autonomous escalation. Model output is untrusted data and cannot call
tools, publish, mutate records or override authorisation by itself.

Evaluate hallucination/unsupported-claim rate, numerical/period/definition errors,
recall on approved review tasks, abstention, subgroup/language errors, malicious
source instructions, prompt injection and human correction time. Define severity
and thresholds before evaluation; keep provenance and reproducible test fixtures.
No accuracy, real-time detection, clinical benefit or population impact is claimed
without task-specific dated evidence. A deterministic website demonstration is
not model inference. HCS may attest integrity/order of an approved commitment;
it cannot attest that an LLM statement or reported outbreak is clinically true.

## D010 — Analytical intelligence beyond LLMs

The scope includes permissioned aggregate surveillance, temporal anomaly screening, spatial cluster investigation, forecasts and preparedness decision support. These complement LLM extraction and grounded review summaries. The public playground implements only deterministic aggregation and an arbitrary transparent threshold over fictional zones/demo periods. It has no geographic model or predictive capability.

Before operational use: define target/outcome/horizon; inspect missingness, case definitions, duplicates, coverage and reporting delays; select licensed boundaries and privacy-safe aggregation; compare seasonal/rule baselines; use temporal and geographic holdouts; assess calibration, sensitivity, false alerts and lead time; show intervals/model versions; monitor drift and reviewer burden. Never translate a suspected cluster into a confirmed outbreak or autonomous response.

The D010 contextual Africa map uses public-domain country outlines, with no counts or geographic risk layer. The heat matrix remains fictional.
