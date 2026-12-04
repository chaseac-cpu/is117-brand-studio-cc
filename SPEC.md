# Brand Studio decisions

This is the durable agreement between the learner and agent. Keep it concise and update it only with agreed choices or actual evidence. `Not chosen yet` is a valid status. Persona cards are hypotheses unless supported by real research.

[LEARNING.md](LEARNING.md) holds the short, reviewable record of learner explanations and help received. Keep the brand decisions and implementation evidence here; link rather than duplicate them.

## Current stage

- Stage: BRAND-001 kept; SHOP-002 implementation merged and deployed. Human classmate trial and post-trial decision remain pending.
- Current feature: SHOP-002 - A/B storefront, modal bag/checkout, local SQLite and Pages browser storage; merged in PR #8.
- Status: Learner approved keeping and merging. [PR #2](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/2) verified merged in `origin/main`, commit `d07f5c5`, containing feature commit `cefb62a`. `npm.cmd run check` completed with exit code 0 outside the restricted environment: formatting, lint, 7 server tests, and 10 browser tests passed.
- Next step: use the live [Build A/B record](https://chaseac-cpu.github.io/is117-brand-studio-cc/build.html#build-ab) for an uncoached classmate trial; record actual hesitation and the learner's post-trial launch choice/reason. Review feedback decisions and request reviewer retry when authorized.

## Product boundary

The product is the same white T-shirt throughout the comparison. The baseline offers a size selector and temporary demo bag. SHOP-002 extends that boundary with persistent demo bags and simulated orders in SQLite. No real orders, payment, shipments, or accounts. No personal details are requested. Keep product facts stable between directions; do not add unsupported claims about materials, manufacturing, sustainability, fit, delivery, scarcity, reviews, or sales.

## Audience hypotheses

Primary audience: hobby divers who value understated style and quality, with intended wear before/after diving on dry land. Secondary audience: people seeking versatility for everyday wear and casual dinners. Learner requested merging these markets and approved the compact audience summary. Learner prefers a plain white shirt without a printed design. Audience needs remain hypotheses, not customer research. This current wording reconciles the existing safety/claims boundary in response to review issue #4; it does not claim a new learner decision or verified underwater suitability.

Waterproofing and a collar that returns to shape are proposed, untested features only; the learner approved this framing. Do not present these as established product facts or imply protective dive-gear performance. The prototype still uses the same white T-shirt.

The primary need guides the page. Give the secondary card one contrasting need to check that same page; keep both cards brief.

| Tiny card                             | Primary audience                                                               | Secondary audience                                                           |
| ------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| Person in a concrete situation        | Hobby diver before/after diving on dry land                                    | Person choosing a tee for everyday wear or a casual dinner                   |
| Goal or meaning they seek             | Confidence; a sharp, classy appearance                                         | Versatility across casual occasions                                          |
| Concern before choosing               | Not chosen yet                                                                 | Not chosen yet                                                               |
| What the page should help them decide | Whether the plain tee fits their refined, adventurous identity (AI hypothesis) | Whether one plain tee suits everyday wear and casual dinners (AI hypothesis) |
| Evidence or assumption                | Assumption; not validated                                                      | Assumption; not validated                                                    |

## Early brand brief

| Decision                                 | Agreement                                                                                                                                                 |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand name                               | Deep White — learner wants the name to emphasize how white the shirts are; no comparative whiteness claim verified.                                       |
| One-sentence promise                     | Deep White — Understated style, above and below the surface. Learner approved; identity language, not evidence of underwater performance.                 |
| Primary archetype: the brand's character | Ruler leads with refinement and high standards; Explorer supports with adventure and discovery. Learner requested the hybrid and approved this hierarchy. |
| Three voice traits                       | Confident, refined, adventurous (AI proposal approved by learner).                                                                                        |
| One example line in this voice           | "Your day changes. Your style stays." in the approved occasion-based styling section; wording drafted by AI.                                              |
| Learner's predicted audience effect      | "Feeling confident and comfortable on top of sharp and classy". Intended impression; physical comfort is not verified.                                    |

## Visual decision

Compare two small hero previews before building the whole page. Hold the product, headline, supporting copy, and action identical. Use specific real design references and annotate visual choices, intended effect, and risk.

A simple original SVG wordmark is enough. Show small-size and one-color presentations; they may use the same asset when it works.

| Item                                              | Agreement or evidence                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared headline / support / action                | Approved promise used as headline; identical proposed support and action in both previews, pending learner review.                                                                                                                                                                                                         |
| Modernist preview, reference, and annotations     | [Measured depth](public/explorations/modernist.html); Müller-Brockmann, Beethoven (1955); [render review](docs/explorations/README.md).                                                                                                                                                                                    |
| Postmodernist preview, reference, and annotations | [Surface tension](public/explorations/postmodernist.html); Weingart, Schreibkunst (1981); [render review](docs/explorations/README.md).                                                                                                                                                                                    |
| Chosen direction and reason                       | B / Surface tension. Learner chose the layered frame as the visible detail giving the desired sharp, classy feeling, after an AI follow-up offering lettering/frame examples.                                                                                                                                              |
| Original SVG logo                                 | Learner approved revision 02 of the [black scuba diver over DW](public/explorations/deep-white-diver.svg): "yes that version is a lot better".                                                                                                                                                                             |
| Monochrome and small-size variants                | [Review page](public/explorations/logo.html): same black, transparent SVG at large size, 96 × 60 px navigation size with full name, and one-color on warm paper.                                                                                                                                                           |
| Logo review at actual use size                    | Agent inspected 1100px and 390px renders, including 96 × 60 px navigation size. Revision 02 uses slimmer serif initials, less overlap, and a lighter diver. Fine mask/hose details diminish. Lint and loading/overflow checks passed. Learner approved revision 02.                                                        |
| Shared palette, typography, spacing, and assets   | `public/styles.css`: warm paper #f5f3ed, deep ink #122e35, sea-glass #dce5e1; Georgia italic display, Arial body, monospace labels, shared spacing/components. `assets/wordmark.svg` is approved logo revision 02. All three pages inspected at 1440px and 390px; computed logo/font/ink/primary-action comparisons match. |

## Ethical persuasion

Learner chose the exploration-message proposal over the free-tip proposal, but explained its intended benefit as versatility: "making customers feel like what they wear can be put on in any situation". AI reframed this as everyday wear, casual dinner, and before/after a dive; learner approved that section. This does not establish a community/unity mechanism. Present occasions as styling suggestions, not proof of suitability for every situation or underwater performance. Proposed line "Your day changes. Your style stays." awaits specific copy review. The two concrete persuasion applications remain to be agreed.

Choose two applications that help the visitor make a voluntary, informed decision. Record their real implementation and mechanism rather than a principle name alone. Required size selection or validation alone does not establish consistency. Do not invent social proof, scarcity, authority, or product facts.

| Principle                            | Actual copy or interaction                                                             | Visitor benefit / factual support                                                                                                                                                                                  |
| ------------------------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Reciprocity                          | Three free outfit tips in `#styling`, available without sign-up or purchase.           | Practical suggestions help visitors picture everyday wear, casual dinner, and before/after a dive. Learner approved adding tips; claims remain suggestions.                                                        |
| Liking (AI mechanism interpretation) | Familiar occasion labels and welcoming "Take what suits you" copy in the same section. | Relatable settings support the learner's stated versatility benefit. These contexts and the section were approved; effect on liking is a design hypothesis, not measured evidence or a learner theory explanation. |

## BRAND-001 — first branded storefront and live style guide

**Scope:** turn the working neutral storefront into the chosen brand's first coherent page. Keep the existing size selector and demo bag usable. Do not add checkout or all future features.

Keep when:

- The learner has chosen the audience hypotheses, brief, visual direction, and logo; the page visibly expresses those choices.
- Two annotated hero directions compare modernist/postmodernist thinking with the same content and real source links.
- The selected SVG logo works at small size and in one color; the presentations may share one asset.
- The storefront and live style guide share CSS variables, typography, components, and assets; they do not drift into separate identities.
- Two ethical persuasion applications are visible and their claims are supportable.
- Prepared checks pass, the agent has reviewed the slice and discussed one actual check, and the learner has reported a browser impression plus keyboard/mobile observations.
- The issue, branch, commit, and PR explain this feature in the learner's repository; agreed decisions and actual evidence are saved here. The learner has approved keeping and merging the change, and the merge into `main` is verified. Publishing is a separate choice.

## Evidence

Write a short result and link only evidence that exists. A passing browser check is evidence for its assertions, not customer research or proof of full accessibility.

| Spec ID   | Files                                                                                                                 | Issue / PR                                                                                                                                             | Actual checks and observations                                                                      |
| --------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| BRAND-001 | [Storefront](public/index.html); [live guide](public/styleguide.html); [hero comparison](docs/explorations/README.md) | [Issue #1](https://github.com/chaseac-cpu/is117-brand-studio-cc/issues/1); [merged PR #2](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/2) | Kept in main at d07f5c5; earlier checks and learner reports retain their provenance in LEARNING.md. |

## Later

SHOP-002 is implemented. HOME-003 is the selected homepage improvement below.

## HOME-003 — brand homepage

- Scope approved December 2, 2026: a separate introduction using the existing promise, white tee and three styling occasions, with “Shop the tee” leading to the shop. [Issue #9](https://github.com/chaseac-cpu/is117-brand-studio-cc/issues/9); branch `home-003-brand-homepage`.
- Root `index.html` introduces the brand; `shop.html` retains the shared A/B product flow. `home.js` redirects previously shared version/storage/order query links while preserving query and fragment. The backend and saved data formats remain the same.
- New home layout uses shared brand tokens/assets with scoped `home.css`. Existing free tips and factual limitations remain visible. No new product capabilities or customer evidence are asserted.
- Automated evidence: `tests/browser/home.spec.js` covers Home → Shop → Home → Shop with a retained bag, plus old B/browser links. Existing shopping tests now target the shop; page integrity/axe and narrow-layout checks include both Home and Shop.
- Verification December 2: `npm.cmd run check` exited 0; formatting/lint, 9 server tests and 29 Chromium cases passed (14.7s). Rendered Home, Shop, guide and studio at 1440px and 390px: images loaded and no horizontal overflow. AI inspected the homepage at both widths and connected navigation in narrow renders. One broken homepage bag anchor was found by the link check and removed before the passing run.
- Kept December 2 after explicit learner merge/publish approval. [PR #10](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/10) verified merged at `31ee6c0a8924695c296d902aaa432a3d4021425d`; [Pages run 46958320071](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/46958320071) succeeded. Live Chromium checks at 1440px and 390px passed: homepage, shop navigation, popup, retained bag through Home and old B/browser link. Scratch live verification initially acted before shop initialization; explicit readiness waits resolved its timeout. Learner browser impression, human classmate and launch-choice evidence remain pending separately.

## THEME-009 — dispersed bubbles during descent

- December 3 correction: remove fish and grouped artwork; keep the first view clear and distribute air bubbles through the ocean descent. [Issue #21](https://github.com/chaseac-cpu/is117-brand-studio-cc/issues/21); branch `theme-009-bubble-descent`.
- `bubbles.js` places 58 independently positioned generated air-bubble backgrounds across a single decorative layer. Its start is below both the first viewport and most of the hero; a soft mask introduces bubbles through the gradient. Resizing/layout changes recalculate its extent. No continuous animation or scroll interception. All five current pages use this bubble-only layer; old fish assets are retained but no longer referenced by active decoration CSS.
- [Asset provenance and exact prompt](docs/ocean-artwork.md). Bubble layer is hidden from assistive technology and ignores pointer input. Existing text/layout and checkout are preserved; old scene spacer bands are removed.
- `npm.cmd run check` exited 0: formatting/lint, 9 server tests and 31 Chromium cases passed (17.4s). New desktop/phone tests verify clear first view, bubbles visible after scrolling, 58 elements, correct asset and no overflow. Home, Shop A/B, guide, studio and Build render/axe checks passed at 1440px and 390px; AI inspected mobile homepage. No learner review of the revised render is claimed.

## THEME-008 — generated ocean artwork

- Published December 3: [PR #20](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/20) merged at `44cb4774a8c32f422d3d870efe1630ad7d8b84f2`; [Pages run 47233598656](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/47233598656) succeeded. Live Chromium verified all five homepage scene areas use the generated PNG, decoded the full-resolution asset with transparent alpha, and found no overflow at 1440px and 390px. Pending learning excerpts remain local and unstaged.
- December 3 request: replace simple fish/bubble artwork with higher-quality generated art. [Issue #19](https://github.com/chaseac-cpu/is117-brand-studio-cc/issues/19); branch `theme-008-generated-ocean-art`.
- Built-in image-generation tool created transparent silver-blue fish schools with detailed fins/scales and reflective bubbles. The generated PNG is saved in `public/assets/ocean-generated-v1.png`; [provenance and exact prompt](docs/ocean-artwork.md). Existing homepage scene placements now use this asset; earlier SVGs remain available. No claim of real underwater product use is introduced.
- `npm.cmd run check` exited 0: formatting/lint, 9 server tests and 29 Chromium cases passed (19.7s). Separate desktop/phone renders of Home, Shop A/B, guide, studio and Build passed image/overflow/axe checks at 1440px and 390px. AI inspected the generated artwork and mobile homepage against light and deep-blue backgrounds. Learner review of the revised rendering remains pending.

## THEME-007 — integrated homepage ocean scene

- Published December 3: [PR #18](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/18) verified merged at `5b591e6f33c50e240f39b8636332e18a6c829460`; [Pages run 47230920183](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/47230920183) succeeded. Live Chromium checks confirmed hidden homepage side borders, all five integrated scene areas, the loaded SVG and no overflow at 1440px and 390px. The new learning excerpt remains local and unstaged pending review.
- December 3 correction: ocean life should be integrated into the front page rather than only appearing at the sides. [Issue #17](https://github.com/chaseac-cpu/is117-brand-studio-cc/issues/17); branch `theme-007-home-ocean-scene`.
- Original `ocean-scene.svg` shows schools of fish and bubble trails across broad scene bands. Homepage side borders are hidden. Artwork appears inside the product scene and in open transitions before the brand story, styling cards and closing shop prompt. Decorations remain non-interactive CSS backgrounds outside the reading order; no animation is added.
- Verification: `npm.cmd run check` exited 0: formatting/lint, 9 server tests and 29 browser cases passed (17.8s). Home, Shop A/B, guide, studio and Build rendered at 1440px and 390px with loaded images, no overflow and no axe violations. AI inspected the integrated homepage on mobile. Earlier reviewed summaries retain their provenance; no new human browser observation is inferred.

## THEME-006 — bubbles and fish

- Published December 3: [PR #16](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/16) merged at `db4876ba343a332a554bb0d6460808dbf93142dd`; [Pages run 47221317115](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/47221317115) succeeded. Live Chromium checks verified the decoration stylesheet, loaded SVG, non-interactive pseudo-elements and no overflow across Home, Shop A/B, guide, studio and Build at 1440px and 390px. Reviewed learning summary is included.
- December 3 request: more bubbles and little fish to make the ocean theme feel more believable. [Issue #15](https://github.com/chaseac-cpu/is117-brand-studio-cc/issues/15); branch `theme-006-ocean-life`.
- Original decorative `public/assets/ocean-life.svg` and shared `public/ocean-life.css` add varied bubble rings and small fish in page gutters, plus a larger homepage fish in the clear transition band. All five main HTML pages load the shared decoration. CSS backgrounds add no reading-order items or focus targets, use `pointer-events: none`, and introduce no animated movement.
- `npm.cmd run check` exited 0: formatting/lint, 9 server tests and 29 Chromium cases passed (23.8s). Home, Shop A/B, guide, studio and Build rendered at 1440px and 390px with loaded images, no horizontal overflow and no axe violations. AI inspected homepage desktop/phone screenshots. No human browser observation is claimed.

## THEME-005 — ocean theme across the website

- Published December 3: [PR #14](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/14) verified merged at `e7d291a75fd05491f62224f0f00df240458782e9`; [Pages run 47156861934](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/47156861934) succeeded. Live Chromium checks verified the theme stylesheet, gradient background, navy footer and no horizontal overflow on Shop A/B, guide, studio and Build at 1440px and 390px. Reviewed learning summary is included; no human browser impression is inferred.
- December 3 request: apply the ocean effect as the website theme. [Issue #13](https://github.com/chaseac-cpu/is117-brand-studio-cc/issues/13); branch `theme-005-ocean-site`.
- Current shared colors supersede the earlier warm-paper palette: surface blue #e6f7ff, deep ink #102e46, shallow blue #b2deec, soft blue #d3eaf4, muted #35546b. Retain the logo, type, promise, content and product facts. Live style-guide swatches read the same tokens.
- `public/ocean.css` applies the light-to-deep background and navy footer to Shop A/B, guide, studio and Build record. Light content panels maintain readable forms and longer text against deeper backgrounds. Homepage retains its full-width transition. Historical exploration compositions are not rebuilt.
- Verification: `npm.cmd run check` exited 0 December 3: formatting/lint, 9 server tests and 29 Chromium cases passed (15.3s). Separate Chromium renders of Home, both shop versions, guide, studio and Build at 1440px and 390px passed loaded-image, overflow and axe assertions. AI inspected Shop A desktop, Shop B mobile and the live guide mobile. No learner browser observation is claimed.

## HOME-004 — ocean depth homepage

- Requested December 2: light blue at the top progressing into deep blue as visitors scroll, to evoke diving into the ocean. [Issue #11](https://github.com/chaseac-cpu/is117-brand-studio-cc/issues/11); branch `home-004-ocean-depth`.
- CSS gradients join the surface, story, styling, shop prompt and footer without scroll scripts or animated movement. Shared `--ocean-*` tokens are displayed in the live style guide. Existing brand promise, imagery, content and shopping flows are retained.
- Deep sections use light text, a light shop action and visible keyboard focus. The automated contrast check found a dark footer link; source styles were corrected before final verification. No learner browser observation is claimed.
- Verification: `npm.cmd run check` exited 0 December 2: formatting/lint, 9 server tests and 29 Chromium cases passed (15.7s). Home, Shop, guide and studio rendered with loaded images and no horizontal overflow at 1440px and 390px. AI inspected the ocean homepage at both widths. Prior homepage publication authorization carries forward to this requested visual revision; unreviewed learning excerpts stay unstaged.
- Published December 3: [PR #12](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/12) merged at `7c714a469ec4c1b54636251ddb1e444d516a2213`; [Pages run 47114209674](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/47114209674) succeeded. Live Chromium verified surface gradient colors, navy footer and no horizontal overflow at 1440px and 390px. Learning-summary accuracy was explicitly approved and the reviewed excerpt is included. Human impression remains pending.

## SHOP-002 — direct simulated checkout

- Agreed scope: Approach A, product → editable bag → simulated checkout → confirmation, with a working SQLite backend. Approach A is approved; simplicity is the intended benefit, not measured optimality. No audience research or conversion improvement is claimed.
- [Issue #6](https://github.com/chaseac-cpu/is117-brand-studio-cc/issues/6); branch `shop-002-simulated-checkout`; [merged PR #8](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/8), merged December 1 at 4605a558e90401b5daf40e1cffc36b463abb5736.
- [Two approaches, four user stories, features and observable checks](docs/checkout-plan.md). Preserve the existing audience, promise, layered frame, diver/DW logo, shared tokens and live guide, and optional styling section (reciprocity and liking as an AI mechanism hypothesis).
- Files: [API and SQLite schema](shop-api.mjs), [server](server.mjs), [storefront](public/index.html), [browser behavior](public/shop.js), [API/database tests](tests/server.test.mjs), [checkout browser tests](tests/browser/checkout.spec.js).
- Acceptance: saved editable bag, server-calculated sample totals, review with explicit simulation notice, one atomic order per reviewed revision, session-isolated durable confirmation, useful recoverable errors. No personal data collection or real payment.
- Current validation (2026-11-17): final `npm.cmd run check` exited 0 outside the restricted environment: formatting/lint, 9 server tests and 13 Chromium cases passed (browser suite 6.6s). Includes real SQLite rollback after a forced write failure, restart persistence, duplicate-submit and lost-response recovery. Restricted run passed its cases but stalled in shutdown; that run was interrupted, then the unrestricted run completed. `git diff --check` passed.
- AI render review: storefront, style guide and studio inspected at 1440px and 390px; images loaded, shared tokens matched, and no horizontal overflow was found. Checkout and confirmation inspected at both widths. Screenshots remain local under ignored `.preview/`; no human observations are inferred. One temporary screenshot script was removed after lint found its browser-context globals; final checks include no temporary script.
- Current handoff: learner approved the learning summary and explicitly requested merge/deploy. PR #8 merged at 4605a55; [Pages workflow](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/46670841997) succeeded. Latest local checks: formatting/lint, 9 server tests and 25 Chromium cases passed. AI live Chromium checks verified the popup, unchanged page scroll, M x 2 = $56 and reference/history recovery after reload in both versions. [Live project record](https://chaseac-cpu.github.io/is117-brand-studio-cc/build.html#build-ab). Human classmate observations, check interpretation, final post-trial launch reason and feedback triage remain pending.

## Review 3 - Build A/B (December 1, 2026)

- Direct project-record section: [Build A/B](public/build.html#build-ab). [Requirement mapping and pending human work](docs/review-3-checklist.md).
- Implemented A (editable bag) and B (direct review) using the same HTML, CSS, JavaScript, product data, identity and optional styling guidance. These are shopping-flow versions, distinct from the earlier hero explorations.
- Retained working SQLite checkout locally and added explicit browser storage for static GitHub Pages. Both have editable quantities, honest fit limitations, fictional customer choices, copyable reference/total, and order history after reload. No actual personal information or real purchase is requested.
- Verification: December 1 npm.cmd run check exited 0, with formatting/lint, 9 server tests and 21 Chromium cases passing (13.6s). Four same-purchase tests cover both versions in both storage modes: M x 2, Demo Diver, $56.00; invalid input and reload/history recovery verified. Final rendered review completed at 1440px and 390px for both versions, the record, guide, studio, checkout, confirmation and reloaded history. Images loaded and no horizontal overflow was found.
- Read open feedback #3, #4 and #5. Corrected current documentation for #4 and added the truthful size limitation relevant to #5. Historical research evidence for #3 is unavailable; no source observations or product measurements were invented. Learner triage/reasons and reviewer retry remain pending; issues are not closed.
- Classmate trial, observed hesitation, final post-trial launch choice/reason and learner check explanation: Not yet evidenced. Provisional default remains A; no A/B performance advantage is claimed.
- Deployment: GitHub Actions Pages at https://chaseac-cpu.github.io/is117-brand-studio-cc/; verified successful workflow https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/46670841997. Local SQLite remains separate from the static Pages browser-storage demo.

- Integration note: fetched newer merged PR #7 (main 48985d7) before push. Retained its direct-review B behavior, fit/help content and legacy browser receipts; extended them with editable persistent bags, copyable confirmations, shared-data modules and SQLite. [Earlier build record](docs/earlier-build-record.md) preserves its actual provenance; its earlier checks are not relabeled as new results.

### Popup revision (December 1, 2026)

The circled bag/review area in the learner-supplied marked storefront PDF now opens
in a native modal dialog rather than moving the product page. A opens the saved
bag; B opens checkout review. Bag, review and confirmation are separate popup
steps. The header bag link reopens the bag. Closing, Escape and backdrop dismissal
restore the opener and page position; keyboard focus stays inside the popup.
Explicit order-history navigation still leads to the history section.

Validation: `npm.cmd run check` exited 0 with formatting/lint, 9 server tests and
25 Chromium cases (12.5s). Four new [popup checks](tests/browser/popup.spec.js)
cover both versions at 1440px and 390px, unchanged background scroll, modal state,
keyboard wrapping, Escape/close, returned focus and axe assertions. AI inspected
all four popup screenshots. No new human browser observation or merge approval
is inferred. This revision is included in merged PR #8 and the verified Pages deployment.

### More visible A/B distinction (December 1, 2026)

Version A retains the warm-paper, text-first editorial composition. Version B
uses a dark-ink showcase, larger shirt display on the left and a light purchase
card on the right. At widths up to 900px, B puts the shirt image before the copy;
A keeps the copy and controls first. This makes the approved visual comparison
noticeable before entering checkout. All B styling is scoped to its version
attribute. The same promise, product facts, $28 sample price, identity tokens,
styling tips, popup and order storage remain shared; the existing A/B checkout
flow distinction is preserved. No improved usability or conversion is claimed.

Validation: `npm.cmd run check` exited 0: formatting/lint, 9 server tests and
25 Chromium cases (12.5s). Additional rendered checks at 1440px, 900px and 390px
confirmed loaded images, no horizontal overflow and no axe findings on A/B.
AI inspected the different compositions and checked the shared guide/studio
layouts. Real classmate observations and the post-trial launch choice remain
pending. This is a scoped update to the already-authorized published SHOP-002 slice.
