# SHOP-002: direct simulated checkout

**Current-build note (December 1, 2026):** [Build A/B](../public/build.html#build-ab)
integrates the already-merged PR #7 versions: A builds an editable bag; B sends one
selected size/quantity directly to review. The occasion-led B alternative below is
preserved as the earlier planning comparison, not a description of the shipped B.
The current build adds Pages/browser storage while retaining the working local
SQLite backend, and preserves earlier browser receipts. See the
[requirement mapping](review-3-checklist.md).

Approved scope: extend the existing Deep White page with a saved editable bag,
simulated checkout, durable confirmation, and a working SQLite backend. This scope
is implemented and merged in [PR #8](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/8).
Both static demo versions are published; run the README startup path for SQLite.

## Original two approaches

| Approach        | Essential experience                                                              | Audience benefit and tradeoff                                                                    |
| --------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| A — selected    | Product → editable bag → review → simulated confirmation; styling stays optional. | A short route for visitors seeking a refined, versatile tee; less emphasis on occasion guidance. |
| B — alternative | Occasion cards → product → bag → the same simulated checkout.                     | Makes versatility prominent, but adds browsing before the purchase simulation.                   |

The learner chose A and called it “most optimal and simple.” This is a stated
preference for simplicity, not measured usability or conversion evidence.

## Implemented comparison

| Version                                                                                       | Current experience                                                                                      | Audience benefit and tradeoff                                                                                                  |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| [A](https://chaseac-cpu.github.io/is117-brand-studio-cc/index.html?version=a&storage=browser) | Light editorial layout; select size/quantity, edit the bag in a popup, then review.                     | Lets visitors collect and revise sizes; adds a bag step.                                                                       |
| [B](https://chaseac-cpu.github.io/is117-brand-studio-cc/index.html?version=b&storage=browser) | Dark product showcase; image first on mobile; select size/quantity and open review directly in a popup. | Shortens the route for one selection; replaces the existing bag with that selection, as stated beside the version description. |

Both use identical product facts, price, brand promise, styling tips, confirmation
and history. Their visual and flow differences are implemented, not evidence that
either performs better. The final launch choice remains pending the classmate trial.

## Identity and honest persuasion

Audience hypotheses remain hobby divers seeking understated style, with broader
appeal for everyday wear and casual dinners. The promise remains “Deep White —
Understated style, above and below the surface.” Preserve the layered frame, black
diver/DW logo, warm paper, deep ink, sea-glass accents, Georgia italic display and
Arial body. Storefront, guide and studio share the same tokens and assets.

Reciprocity: three free styling suggestions without signup or purchase. Liking:
familiar occasions and welcoming “Take what suits you” copy; its mechanism is an AI
interpretation and its effect is unmeasured. No invented reviews, urgency or
performance claims. The tee is not protective dive gear; waterproofing and collar
recovery remain proposed, untested features.

## User stories, essentials and observable acceptance checks

| User story                                                                                    | Essential features                                                                                      | Observable check                                                                                                                                                       |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| As a visitor, I want to picture the tee in different settings so I can judge its versatility. | Three optional styling ideas, stable identity and product facts.                                        | Tips are freely available; no claim of underwater performance or universal suitability.                                                                                |
| As a shopper, I want to select a size and edit my saved bag so I can review my selection.     | S–XL validation, quantities 1–10 per size, removal, empty-bag control, session-linked storage.          | Missing size leaves the bag unchanged; update/remove work; reload and server restart retain the saved bag.                                                             |
| As a shopper, I want a clearly labeled review so I understand what submitting does.           | Read-only item summary, fictional $28 USD unit price, sample $0 tax/shipping, server-calculated totals. | Two tees show $56 in bag, review and confirmation; client-supplied totals cannot override the server; no payment or address fields appear.                             |
| As a shopper, I want reliable confirmation so I know my simulated submission was saved.       | Atomic SQLite order creation and bag clearing; durable reference; same-session lookup; safe retries.    | Duplicate submission returns one order; a lost response can be retried after reload; failure retains retry controls; another session cannot retrieve the confirmation. |

## Small technical slice

Keep static HTML/CSS/JavaScript and extend the existing Node server. Use Node's
[built-in SQLite support](https://nodejs.org/docs/latest-v24.x/api/sqlite.html) with bound SQL parameters and foreign keys. Schema lives
in [shop-api.mjs](../shop-api.mjs): products, carts, cart_items, orders, order_items.
Each cart revision identifies one reviewed snapshot. A transaction verifies the
revision, creates the order and its items, clears the cart and rotates its revision.
A unique cart/revision constraint and lookup return the original result on retry.
An outdated review returns a conflict and requires another review.

| API                    | Purpose                                                          |
| ---------------------- | ---------------------------------------------------------------- |
| `GET /api/products`    | Stored product price and supported sizes                         |
| `GET /api/cart`        | Current session's bag and revision                               |
| `POST /api/cart/items` | Add a validated size and quantity                                |
| `PUT /api/cart/items`  | Replace quantity; zero removes the size                          |
| `DELETE /api/cart`     | Empty the bag                                                    |
| `POST /api/checkout`   | Save or safely retry a simulated order for the reviewed revision |
| `GET /api/orders/:id`  | Retrieve confirmation only for its session                       |

Anonymous HttpOnly, SameSite=Strict cookies link browsers to carts; no accounts or
personal details are needed. State-changing requests require JSON and reject
cross-site origins. Bounded request bodies and size/quantity validation precede
database writes. Database files live outside the public directory and Git.

Run through the [README startup path](../README.md). Public hosting needs Node and
persistent disk; GitHub Pages cannot run this backend. The current slice does not
include account recovery, payments, fulfillment, automatic data retention cleanup,
or a production checkout deployment. The published Pages prototype uses browser
storage, not a hosted SQLite service. Clearing cookies removes access to local
server session data; clearing site storage removes the Pages demo history.

## Verification

[Server tests](../tests/server.test.mjs) verify real SQLite rows, persistence across
server restarts, invalid input, rollback after a database write failure, stale reviews, session isolation and duplicate
submissions. [Browser checkout tests](../tests/browser/checkout.spec.js) verify the
journey, quantity edits, reloads, recoverable failures and lost-response retries.
The existing size-validation, keyboard, responsive and axe checks remain in place;
the reload test now expects the bag to persist, as required by this feature.

Rendered review and final check results are recorded in SPEC.md. Human observations
and learner interpretation remain separate from automated checks. No customer
validation or full accessibility certification is claimed.
