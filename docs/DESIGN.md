# TrustRx design specification

Governing implementation contract: [PRODUCT_PLAN.md](PRODUCT_PLAN.md).
Route authority: [SITEMAP.md](SITEMAP.md). Security/accessibility evidence:
[ASSURANCE.md](ASSURANCE.md). Material design choice: [D005](decisions/D005/note.md).
Current `apps/web` and `apps/console` styles are a local draft, not accepted
completion of this design specification. The required direction, rendered
inspection and look/fix acceptance are pending; the browser inspector failed
to launch in the current host. Do not call the draft taste/accessibility verified.

Version 0.2 proposal, 1 December 2026. Public-safe. Parent:
[platform blueprint](PLATFORM_BLUEPRINT.md). This is an implementable visual and
interaction direction; it is not a claim that screens were rendered or user-tested.

## Design position

Institutional clarity with the care of a contemporary developer product. The
website should convince an implementer through precise explanations, useful
examples and visible evidence. The console should help a tired reviewer finish
work correctly. The intelligence pages should read like a disciplined editorial
publication. They share typography, colour roles, components and terminology;
their information density differs according to the task.

Prefer structured editorial layouts, strong alignment, legible tables, modest
rounding and restrained colour. Avoid decorative medical imagery, constant
gradient cards, glowing shields, pulsing danger markers and counters that imply
traction. Use actual synthetic interface captures when available. Decorative
illustrations cannot substitute for an understandable workflow.

## Proposed tokens

Tokens below are a proposal, not an existing adopted brand. Verify every actual
foreground/background pair and chart state; individual hex values do not certify
contrast. Retain the Lovable green/teal association while improving hierarchy.

| Role | Light value | Use |
|---|---|---|
| Canvas | `#F6F8FA` | Console background and quiet public sections |
| Surface | `#FFFFFF` | Reading surface, tables and forms |
| Strong ink | `#102A43` | Headings and important values |
| Body ink | `#243B53` | Text and labels |
| Secondary ink | `#526477` | Secondary information; verify size/contrast |
| Brand/action | `#087F8C` | Primary CTA, active route and selected control |
| Action hover | `#066773` | Hover/pressed action |
| Border | `#D8E1E8` | Nonessential separators; stronger control outlines as required |
| Focus | `#1454D4` | High-visibility keyboard ring |
| Success ink | `#166534` | Confirmed success of a defined action |
| Warning ink | `#854D0E` | Needs attention; not a disease severity assertion |
| Error ink | `#B42318` | Failed action or validated error |

Use semantic token names in code, including separate text/background/border
tokens for each status. Dark theme is a deliberate second palette, not inversion;
do not inherit low-contrast muted text from the prototype without checking it.
Operational status and epidemiological category use different encodings.

Typography: prefer a self-hosted, licence-reviewed humanist UI sans such as
Source Sans 3 for body and controls; evaluate Source Serif 4 for long editorial
headings, and a monospace only for IDs/code. Existing Space Grotesk can be retained
if comparative screen review supports readability; no font change is mandatory.
Use tabular numerals in metrics/tables. Body 16px/1.5; dense table 14px/1.4;
labels 14px; page title 28–36px; public hero 44–64px responsive. Avoid 10px
uppercase labels for information a user must read.

Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px. Content width: public
1120–1200px; reading column 64–74 characters; console fluid with bounded detail
panels. Radius: controls 6px, panels 8px, dialogs 12px. Borders before shadows;
one restrained elevation for overlays. Motion 120–180ms for state continuity;
respect reduced motion and never make animation the sole urgent cue.

## Website composition

1. Header: product, intelligence, developers/docs, community and an evaluation CTA.
2. Hero: one operational value proposition, one paragraph, evaluate/demo and read-docs
   actions; visible pre-pilot/synthetic status. No invented impact metrics.
3. Product preview: one legible task-focused console image with caption, not a collage.
4. Workflow: reporting -> durable receipt -> review -> accountable handoff. Explain
   source intelligence as a distinct complementary layer.
5. Audience sections: implementer, programme reviewer and contributor; each links
   its specific next step and limitations.
6. Trust/evidence section: current implementation status, privacy boundary,
   source/methodology, release notes and supported integrations with evidence labels.
7. Intelligence/research preview: dates, source and article type visible.
8. Footer: contact, docs, code, verified social URLs, privacy, terms and status route.

Downloads page: release/version/date, supported environment, checksum, source,
licence, upgrade note and quickstart. Disable unavailable artefacts with plain
explanation. A download click must yield a real file, not a private chat link.

## Console shell and screen contracts

Desktop: 232–256px collapsible side navigation, contextual header with programme,
date window and source/freshness, then task surface. Avoid a permanent global
danger banner. Narrow screen: accessible drawer, prioritised task actions and
purposeful table/card adaptation. Never silently omit a required field.

| Screen | Composition | Primary action | Critical states |
|---|---|---|---|
| Overview | Review backlog/action area first; 3–4 defined metrics; trend; recent signals; secondary geographic summary | Open review queue / submit signal according to role | No data, stale feed, partial aggregation, denied scope |
| Submit | Labelled form, programme context, structured fields, preview/confirmation and receipt | Submit once, then view receipt | Invalid input, uncertain response, accepted replay, revoked reporter |
| Signals | Filter bar, saved view candidate, semantic table and stable pagination | Open signal | Empty filter vs no entitlement vs service failure |
| Signal detail | State/owner header; observation; chronological revisions/review; provenance; handoff panel | Allowed review decision | Conflict, restricted evidence, anchor pending, unknown handoff |
| Map | Scope/date/layer filters, map+list, legend/source panel | Inspect permitted aggregate | Missing precision, source outage, suppressed cells, no map support |
| Exports | Scope/purpose/format; safe preview; async status and expiry | Request authorised export | Forbidden fields, too large, expired, revoked access |
| Handoffs | Reconciliation work queue with destination/state/age | Reconcile or approved retry | Unknown vs failed vs acknowledged |
| Settings | Membership, scope and versioned configuration by capability | Propose/change authorised setting | Pending approval, invalid config, concurrent change |
| Operations | Dependency health, channel failures, queue age and safe runbook links | Open relevant runbook | Unready dependency, stalled work, uncertain external action |

Prototype fidelity means the familiar navigation/task sequence, not reproducing
every unsafe label or demo-only affordance. Do not retain `SORMAS-compatible`,
`real-time outbreak` or disease severity language without the required evidence.
Keep synthetic demo controls visibly isolated from the authenticated app.

## Components and interaction behaviour

| Component | Contract |
|---|---|
| Metric | Name, unit, period, source, freshness, denominator/missingness where relevant; click narrows consistently |
| Status badge | Text plus icon; distinct lifecycle vocabulary; never colour alone |
| Data table | Semantic headings, keyboard actions, sorting scope, empty state, stable pagination and responsive alternative |
| Timeline | Time/precision, event type, actor scope, revision and evidence; no unauthorised payload |
| Source card | Publisher, canonical link, observation period, publication/retrieval/revision dates and review status |
| Form field | Persistent label, format/example, accessible error and correction; errors do not echo restricted content |
| Confirmation | Exact action/record/revision and consequence; revalidate before server mutation |
| Notification | What happened, what remains unknown, next action; no unsupported outbreak alarm |
| Map legend | Layer origin, unit, precision, time window, suppression and source limitations |
| Export preview | Exact scope/schema/snapshot; permissions match actual download |
| Empty state | Explain whether no records, no filter matches, not available or not authorised |
| Error/retry | Preserve safe input; distinguish retriable failure from uncertain accepted action |

Do not optimistically mark a submission accepted, decision saved or handoff
delivered before the server confirms the corresponding state. Disable repeated
clicks as a usability measure; server idempotency remains required. Announce
validation/status changes to assistive technology. Focus returns predictably
after drawers/dialogs close. Critical errors remain visible beyond a toast.

## Intelligence and disease report template

Title; publication and covered period; geography; executive observation; source
status; key metrics with exact definitions; chart/table; what changed; limitations;
implications framed as analysis; official guidance links; methods/sources;
reviewer/version/correction log. No generic stock-photo hero for each disease.

Maps use validated geometry with attribution. Never size a marker by news volume
and label it disease incidence. Avoid alarming heat gradients unless the quantity
and scale justify them. Public readers must be able to inspect the underlying
permitted table and source date. Reports can exist without maps where geography
or reuse rights are insufficient.

## Design QA and required artefacts

Create annotated low-fidelity flows, then a component reference, then polished
key screens. Required first screens: public home, release/download, docs
quickstart, console overview, submit+receipt, queue, detail+decision, map+list,
export+expiry and intelligence report+correction. Review at 360px, 768px and
1440px widths plus zoom/reflow; keyboard and screen-reader task checks; all
state variants; contrast measurements; reduced motion; slow/failed network.

Maintain a screenshot/state catalogue with route, role, synthetic fixture,
viewport and software revision. Visual review must inspect rendered output;
reading CSS or creating this document does not complete it. Test operational
comprehension with an appropriate user: can they distinguish received, reviewed,
verified, handed off and acknowledged without explanation from the founder?

## Founder-directed colour and interaction revision — D009

The founder supplied Auth0-style onboarding, Devin product-storytelling and Stripe
colour/layering screenshots. Use a white/navy foundation with cobalt interaction,
teal reporting, coral warmth and a selective blue/teal/coral hero field. This
explicitly replaces a monochrome/drab interpretation and the generic no-gradient
preference for this product. Keep meaning in text, not colour alone.

The product-performs direction (seed 1732152007) uses a synthetic structured
signal as the explanatory object: channel choice and capture/receipt/AI-context/
review stages respond to keyboard/clicks. There is no submission or model call.
The phone/receipt scene and evidence-context panel explain Lite and AI without
using third-party assets or asserting a working provider. See DESIGN_REFERENCES.md
for evidence types and outstanding competitor screenshot coverage.

Maintain separate public storytelling and quieter operational-console density.
Shared product identity does not require saturated operational status chrome.
Verify the static build, 1440/768/390 reflow, navigation, task controls, focus and
reduced motion. Full assistive-technology and taste acceptance remains separate.

## D010 alignment and interaction repair

One 1200px content width, 32px desktop/24px tablet/20px mobile gutters aligns header, content and footer. CSS-drawn caret, native details menu, Escape/outside-close and visible focus. Remove rotated workspace and overflowing decorative background. Slightly brighter cobalt/teal/coral accents retain the established identity.
Analytical data colour encodes a labelled rule flag; a fictional zone matrix is explicitly not a geographic map. Trend counts, totals and rule explanation derive from one shared deterministic data model. Desktop analytical pair collapses on phone. Public memory-only console displays mode/retention limits persistently.
