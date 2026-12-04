# IS117 Brand Studio

**Generated ocean artwork live (THEME-008):** [See the detailed fish and transparent bubbles](https://chaseac-cpu.github.io/is117-brand-studio-cc/). [Artwork and exact generation prompt](docs/ocean-artwork.md). [PR #20](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/20) merged at `44cb477`; [deployment](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/47233598656) succeeded December 3. Live image decoding, transparency and responsive checks passed at 1440px and 390px.

**Integrated homepage ocean scene (THEME-007):** [See the fish and bubble trails throughout the homepage](https://chaseac-cpu.github.io/is117-brand-studio-cc/). Homepage side borders are replaced by broad scenes in the product frame and section transitions. [PR #18](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/18) merged at `5b591e6`; [deployment](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/47230920183) succeeded December 3. Live scene checks passed at 1440px and 390px.

**Bubbles and fish live (THEME-006):** [Explore the ocean theme](https://chaseac-cpu.github.io/is117-brand-studio-cc/). Shared decorative artwork appears across the main pages. [PR #16](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/16) merged at `db4876b`; [deployment](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/47221317115) succeeded December 3. Live decoration and responsive checks passed at 1440px and 390px.

**Ocean theme across the website (THEME-005):** [Open Deep White](https://chaseac-cpu.github.io/is117-brand-studio-cc/). Home, both shop versions, style guide, studio and Build record share the blue palette. [PR #14](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/14) merged at `e7d291a`; [Pages deployment](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/47156861934) succeeded December 3. Live shared-theme checks passed on five connected pages at desktop and phone widths.

**Ocean homepage live (HOME-004):** [Scroll from light surface blue into deep navy](https://chaseac-cpu.github.io/is117-brand-studio-cc/). [PR #12](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/12) merged at `7c714a4`; [Pages deployment](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/47114209674) succeeded. Live gradient and responsive checks passed at 1440px and 390px on December 3, 2026.

**Homepage live (HOME-003):** [Open Deep White](https://chaseac-cpu.github.io/is117-brand-studio-cc/). The brand introduction and three styling occasions lead to the [shop](https://chaseac-cpu.github.io/is117-brand-studio-cc/shop.html). [PR #10](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/10) merged at `31ee6c0`; [Pages deployment](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/46958320071) succeeded December 2, 2026. Live desktop/phone checks passed for navigation, popup, retained bag and old B links.

**Try both live versions:**

- [Version A — light editorial layout](https://chaseac-cpu.github.io/is117-brand-studio-cc/index.html?version=a&storage=browser)
- [Version B — dark product showcase](https://chaseac-cpu.github.io/is117-brand-studio-cc/index.html?version=b&storage=browser)

**Deep White — BRAND-001 kept:** the storefront and live style guide use the approved diver/DW logo, direction B's layered frame, and three occasion-based styling tips. Prepared checks passed, the learner reviewed the learning-record summary, and [BRAND-001 pull request #2](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/2) is merged into `main` (verified merge commit `d07f5c5`). See [SPEC.md](SPEC.md) and the reviewed [LEARNING.md](LEARNING.md). The [current storefront](https://chaseac-cpu.github.io/is117-brand-studio-cc/) and [Build A/B record](https://chaseac-cpu.github.io/is117-brand-studio-cc/build.html#build-ab) are published; see the verified deployment below.

**Review 3 - Build A/B, merged and deployed:** [Open the live project record](https://chaseac-cpu.github.io/is117-brand-studio-cc/build.html#build-ab). [Version A](https://chaseac-cpu.github.io/is117-brand-studio-cc/index.html?version=a&storage=browser) and [Version B](https://chaseac-cpu.github.io/is117-brand-studio-cc/index.html?version=b&storage=browser) include the popup and reloadable demo history. [PR #8](https://github.com/chaseac-cpu/is117-brand-studio-cc/pull/8) merged at 4605a55; [Pages workflow](https://github.com/chaseac-cpu/is117-brand-studio-cc/actions/runs/46670841997) succeeded December 1, 2026. Live Chromium checks passed in both versions. The classmate trial, final post-trial launch reason and reviewer follow-up remain pending.

**SHOP-002 - implementation kept:** working local SQLite backend plus an explicit browser-storage demo on Pages. Both versions preserve the Deep White identity and styling tips. [Plan](docs/checkout-plan.md), [requirements](docs/review-3-checklist.md), [issue #6](https://github.com/chaseac-cpu/is117-brand-studio-cc/issues/6). No payment or shipment occurs.

**The same white T-shirt can carry very different meanings.** Develop a brand for it with an AI collaborator, then make those decisions visible in a professional website and a live style guide.

This repository began with a neutral teaching storefront. It now contains Deep White's agreed identity and the exploration and review evidence linked above. The remaining sections preserve the course setup and workflow reference.

**A short record, visible to you:** your AI coach updates [LEARNING.md](LEARNING.md) with brief task-related explanations, observations and help received. It is AI-drafted, not a full transcript, and may be public with your repository. Review it and correct or remove excerpts before they are committed or pushed. Your instructor uses it alongside the project with this [simple three-part rubric](docs/assessment.md); the AI does not assign your grade.

## Run the current checkout feature

Use the existing clone with Node 22.16+ on the 22 line, or 24+. If dependencies are already installed, run `npm run dev` from your original project terminal and open its printed address. Keep that terminal open; Ctrl+C stops it. Backend edits require restarting the server; saved `public/` changes refresh automatically.

The server creates `data/deep-white.sqlite` outside `public/`. SQLite tables hold products, session-linked carts/items, and simulated orders/items. `DATABASE_PATH` can point to another writable persistent location. The database and its journal files are ignored by Git; keep the database on persistent disk when hosting. Deleting browser cookies disconnects that browser from its saved bag and confirmations; no account recovery is provided. The 30-day cookie lifetime is separate from database retention; no automatic record deletion is implemented.

`npm run check` runs the prepared checks plus SQLite persistence, checkout validation, session isolation, duplicate-submit, and browser recovery cases. Tests use temporary databases or anonymous test sessions; no real customer data is involved.

GitHub Pages uses the explicit browser-storage demo: `index.html?version=a&storage=browser` and `index.html?version=b&storage=browser`. The shared fake product is $28 USD. Both versions support quantities, simulated checkout with a preset fictional customer, and reloadable order history. Browser data stays in that browser and is separate from SQLite; clearing site data removes it. Storage failures do not claim success. GitHub Pages cannot execute the Node/SQLite APIs; run `npm run dev` for the working database-backed mode. There is no silent switch to browser storage when an API fails.

## Start here

1. Open [this template on GitHub](https://github.com/kaw393939/is117-brand-studio), select **Use this template → Create a new repository**, and create a **public** repository in your own account. Wait until the new repository shows its README before cloning. A template copy does not copy the instructor's issues.
2. In your terminal, replace both placeholders with your account and new repository name:

   ```sh
   git clone git@github.com:USERNAME/REPOSITORY.git
   cd REPOSITORY
   ```

3. Select this cloned folder as the chat's local project in ChatGPT desktop/Codex, or another AI agent that can **read and edit local files and run terminal commands**. Have the agent report its current folder and Git remote before installing anything. A browser-only conversation cannot do the whole exercise. VS Code is optional; an editor extension or separate agent CLI is not required. Start one chat with:

   > Read AGENTS.md and SPEC.md. Help me get this running, then guide me through the brand studio one decision at a time.

4. Let the agent check Node.js **22.16+ on the 22 LTS line (recommended), or 24+**, and npm, run `npm ci` and `npm run check`, and help with any setup errors before you change the starter.
5. Return to the terminal you used to clone, still inside your repository, and run:

   ```sh
   npm run dev
   ```

   Open the address printed by the server in your browser (normally `http://127.0.0.1:5173`). Leave this terminal running while you work. The agent can edit files and run checks in its separate project terminal.

Save an HTML, CSS, JavaScript, or asset file under `public/` to refresh the local browser automatically; unsaved edits do not appear. The bag now survives refreshes in the same browser through an anonymous session cookie and SQLite. `npm start` is an alias for this same development mode. Press **Ctrl+C** in the terminal running the server to stop it. To switch to a plain preview, stop the server first, then use `npm run preview` and reopen its printed address. Refresh the browser yourself after saving. These commands serve your local files; publishing to GitHub Pages is a later step.

**First success checkpoint:** you can see the neutral white T-shirt page, choose a size, and add it to the demo bag. Tell the agent what you actually see. The bag and simulated orders persist in SQLite. Checkout is a demonstration: it never takes payments or requests personal details, and nothing is shipped.

If a command fails, paste the real error into the same chat. If the port is in use, let the agent help you stop your earlier preview or use `PORT=5175 npm run dev`, then open its printed address. You can ask for a hint, an example, or a small recommendation at any time. You do not need to know the branding vocabulary first.

**Returning later:** reopen the same local clone and chat. Have the agent read SPEC.md and LEARNING.md to resume the next step. Check the server terminal first; if it is still running, use its printed address. Otherwise run `npm run dev` from your repository again, reusing any chosen `PORT` prefix. You normally do not need to clone or install dependencies again.

## Work one decision at a time

The agent follows **Try → Decide → Build → Check → Keep**. It asks one small, meaningful question and waits for your answer. It should never invent your response or quietly choose your brand.

You can adopt an AI suggestion. At the important choices, explain why it helps your visitor; “yes” alone does not show that connection. Ask for a hint if you are stuck.

1. **Try the baseline.** Agree on the first feature, `BRAND-001`: first branded storefront and live style guide. Then have the agent open its issue and feature branch in **your repository**, before saving decisions or previews.
2. **Decide who and why.** Make two tiny audience/persona cards: a primary need to guide the page and one contrasting secondary need to check it. Then make an early brief: name, promise, one primary brand archetype, and three voice traits. These are hypotheses to revisit, not customer research. An archetype describes the brand's character, not a customer type.
3. **Compare two small previews.** See a modernist and a postmodernist hero using the **same product, headline, supporting copy, and action**. Each cites real design references and explains its visual decisions. Choose or adjust a direction before building the whole page.
4. **Build the chosen slice.** Develop an original SVG logo; a simple wordmark is enough. Show it at small size and in one color; the same SVG can serve each presentation if it works. Apply the selected identity to the storefront and live style guide, sharing CSS variables and assets. Plan two truthful, useful applications of Cialdini's persuasion principles; explain how one actual page element helps your visitor. Do not invent reviews, scarcity, credentials, or product facts.
5. **Check together.** The agent runs the prepared checks and reviews its work first, shows one actual check, and asks you to explain what it demonstrates. Then inspect the page in your own browser: describe the impression, try the keyboard, and look at a narrow/mobile view. Ask for help if something is unclear.
6. **Keep a change you understand.** Save agreed decisions and actual evidence in [SPEC.md](SPEC.md). Review the coach's short LEARNING.md summary for accuracy before it is committed or pushed. Then commit the checked change on its branch and review its pull request with the agent. Revise anything that misses the intended meaning. You decide when to keep and merge it into `main`; tell the agent your decision. No outside class reviewer is required.

You work at your own pace. There is no required class demonstration, quiz, separate reflection report, or extra bug-making task. The coach maintains the short learning record as you work. If you say “build it,” the agent can build the slice you have chosen; it still needs your reasons and browser observations before recording that evidence as complete.

## What is here

| File                                   | Purpose                                                                                                    |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `public/index.html`                    | Branded A/B storefront, popup checkout and saved demo-order history                                        |
| `public/styleguide.html`               | Live identity board using the storefront's shared styles and assets                                        |
| `public/studio.html`                   | Short studio overview, also [available online](https://kaw393939.github.io/is117-brand-studio/studio.html) |
| [SPEC.md](SPEC.md)                     | The concise record of your chosen decisions and evidence                                                   |
| [AGENTS.md](AGENTS.md)                 | Instructions for your AI coach                                                                             |
| [LEARNING.md](LEARNING.md)             | Brief AI-drafted conversation evidence for you to review; no full transcript or automatic grade            |
| [docs/reference.md](docs/reference.md) | Short explanations and source links to use when needed                                                     |

The README is the authoritative startup path. The online overview introduces the exercise; it does not replace your local project or chat.

## Prepared checks

`npm run check` runs formatting, HTML/CSS/JavaScript lint, server tests, and a real Chromium browser journey with Playwright and axe accessibility checks. Use `npm run format` to fix formatting, then check again. Fix lint problems in the source; keep the prepared rules. If Chromium is missing, the agent can explain and run `npm run setup:browser`, then retry. That command installs the browser dependency; it is not an additional tool choice.

Positive cases check intended behavior, such as adding a selected size. Negative cases check unsuitable input, such as trying to add without a size. These are different from test **levels**: unit checks focus on a small function, integration checks join parts, and end-to-end checks drive a user journey in a real browser.

Checks can find defects and some accessibility barriers. They do not verify that the page and guide express the same identity; compare their logo, typography, components, and voice in the browser. They cannot prove that your audience will value the brand, that a claim is true, or that every person can use the site. Your own browser observation adds evidence; it does not stand in for customer research.

After `BRAND-001`, choose **one** next cycle with less guidance: perhaps a useful brand story, a fit guide with supported information, or a richer demo bag. A real checkout would be a separate project decision.

## Publish when you keep the site

After you approve keeping the checked change and it is merged into `main`, you can publish it. Let the agent guide you through your repository's **Settings → Pages → Source → GitHub Actions**, then **Actions → Check and publish → Run workflow** on `main`. Open the deployment URL reported by that run. Later pushes to `main` publish automatically after checks pass. Until Pages is configured, the workflow checks the project and skips publishing successfully; first setup does not require deployment.

If Settings is missing or shows a 404, sign into the owning GitHub account in that browser. Terminal SSH authentication does not sign the browser in.
