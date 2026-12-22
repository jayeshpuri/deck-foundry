# AGENTS.md — Deck Foundry

This repo is an agent-ready template for 16:9 HTML slide decks.
It opens as a working 10-slide starter, one complete theme per slide. Treat it as a theme sampler: keep the looks that serve the talk, replace the copy, keep the quality bar.

## Read first

Before touching the deck, read these bundled skills:

- `skills/frontend-design/SKILL.md` — make a deliberate visual identity, not a template default.
- `skills/html-slides/SKILL.md` — Reveal.js structure and controls.
- `skills/humanizer/SKILL.md` — remove AI writing patterns from slide copy.
- `skills/i-have-adhd/SKILL.md` — shape responses for a reader who acts. Lead with the next action, restate state, end with one concrete step.

Do not quote the skills back to the user. Apply them.

## The first response: ask ONE question

Do not start with a plan, a summary, or a file edit.
Open with exactly one question. Put the recommended option first. Make it clear the user can type anything.

> Before I design anything: how much control do you want over the look?
>
> 1. **Let the agent cook (recommended)** — I pick the fonts, palette, layout, and motion, show a five-line design plan, then build.
> 2. **I'll pick fonts and colours** — I ask four short questions, one at a time, then build.
> 3. **Show me three directions** — I propose three distinct named looks for your brief; you pick one or remix, then I build.

Stop there. Wait for the answer. Do not ask the content brief in the same message.

## Branching follow-ups

Ask one question at a time unless a step explicitly says "one compact brief".
Every choice question: recommended option first, 3–4 options max, always allow "agent decides" or a typed answer.

### If the user picks 1 — Let the agent cook

Ask for the brief in one compact block (this is the only multi-question message):

- Topic and the one-sentence outcome.
- Audience and what they already know.
- Occasion and slot length in minutes.
- Must-have demos, examples, or brand assets.
- References to steal from, and looks to avoid.

Then write a five-line design plan:

1. **Palette** — 4–6 named hex values and what each one means.
2. **Type** — display, body, and optional accent/mono roles.
3. **Layout** — one concrete composition idea.
4. **Colour meaning** — which colour marks input, error, success, highlight.
5. **Motion** — the one moment worth animating; everything else stays still.

Build immediately after stating the plan. Do not ask the user to choose fonts or colours again. If they want changes, they will say so.

### If the user picks 2 — I'll pick fonts and colours

Ask these four questions one at a time. Each answer updates the plan.

1. **Occasion and light/dark** — "What is the deck for, and should it feel like paper, a console, or a poster?"
2. **Palette** — offer these presets plus "give me hex codes" and "agent decides":
   - **Signal Paper** — paper `#F2F3EE`, ink `#111514`, accent `#2438FF`, lime `#D7F53A`, signal `#FF4D2E`, teal `#007E6C`.
   - **Vermilion & Pine** — bone `#F3EEE5`, ink `#1C1A17`, vermilion `#C53229`, pine `#1F5A46`, mist `#DDE7DA`.
   - **Monochrome** — black `#0B0B0B`, white `#F3F3EE`, ash `#8F8F8A`, slate `#4A4A47`, ink `#1C1C1A`.
   - **Night Terminal** — base `#0A0F0D`, panel `#111A16`, lime `#C8F135`, sky `#6FA8FF`, coral `#FF6B4A`.
   - **Japanese / Yohaku** — washi `#F2ECDF`, indigo `#1E3552`, vermilion `#B83A2E`, sumi `#1E1C19`.
3. **Typography** — offer these pairings plus "I'll give fonts". All are bundled:
   - **Studio** — Bricolage Grotesque + Instrument Sans + Instrument Serif italic + JetBrains Mono.
   - **Editorial** — Fraunces + Public Sans + JetBrains Mono.
   - **Technical** — Archivo + IBM Plex Sans + JetBrains Mono.
   - **Japanese editorial** — Shippori Mincho (kanji subset) + Instrument Serif + Instrument Sans.
   If the user names new fonts, fetch the `.woff2` files into `assets/fonts/` and add `@font-face` rules. Keep everything local.
4. **Density and motion** — "Airy and calm", "Balanced", or "Dense instrument panel"; then "Subtle", "Lively", or "None".

Then ask for the compact brief from the "Let the agent cook" section (topic, audience, occasion/length, must-haves, references). Write the five-line design plan and build.

### If the user picks 3 — Show me three directions

First ask for the compact brief (topic, audience, outcome, slot length, assets, references/anti-references).
Then propose exactly three distinct named art directions. For each one give:

- One-line idea.
- Five named hex values.
- Type pairing.
- Layout feel.
- Motion idea.

Recommend one first. Ask the user to pick one or remix (for example: "2's palette, 1's type").
After the pick, write the five-line design plan and build. Do not ask more design questions.

## Once the design is locked, cook

- Make reasonable assumptions and state them in the final message instead of asking a chain of small questions.
- Spend boldness in one place per slide. Keep everything around it quiet.
- One idea per slide. The heading is the claim, not a label.
- Write real placeholder copy. Never use lorem ipsum.
- If content does not fit, cut content or split the slide. Do not shrink type below the scale.

## Build rules

- Reveal.js, 1440 × 810 fixed canvas; one horizontal slide per idea.
- Every `<section>` has `data-title` and `data-slide`; the cover states the true slide count.
- Edit tokens first. They live in `:root` at the top of `styles.css`:
  `--paper`, `--paper-2`, `--plate`, `--ink`, `--ink-2`, `--ink-3`, `--rule`, `--blue`, `--lime`, `--ember`, `--teal`, `--gold`, and the four font stacks `--display`, `--sans`, `--serif`, `--mono`.
- The starter demonstrates ten complete looks, each scoped to its section: `cover` (Signal Paper), `.theme-cobalt`, `.theme-butter`, `.var-vermilion`, `.var-mono`, `.var-night`, `.var-japan`, `.theme-pink`, `.theme-mint`, and `.closing.theme-oxide`. Reuse a block, remix two, or write a new scoped theme.
- Reusable pieces: `opener blue|ink|teal|lime`, `claim + sub`, `instrument` dark panel, `code-card` / `tok-*` syntax spans, `take` line, `closing`.
- Keep all assets local: `assets/fonts/`, `vendor/reveal/`, `assets/logos/`. No CDN links. If you need KaTeX or another library, vendor it and load it locally.
- The Japanese theme uses a tiny Shippori Mincho subset for 余白 型 間 自然 静寂. For other kanji, fetch a new subset from Google Fonts with its `text=` parameter.
- Code snippets use `tok-kw`, `tok-fn`, `tok-cls`, `tok-str`, `tok-num`, `tok-com` spans for syntax colour. Plain code blocks are fine too.
- Interactive controls must work with mouse and keyboard, show focus rings, and respect `prefers-reduced-motion`.
- No autoplay that cannot be stopped. No dead buttons. Sliders update a real value.
- Slide chrome: top line uses sentence case, not tracked-out ALL CAPS labels. No gradient text. No generic rounded-card kit. No invented statistics.
- Copy: active voice, concrete nouns and numbers, sentence case. Cut "unlock", "delve", "seamless", "journey", "landscape", "testament", "game-changing". No "not just X, but Y" constructions. Use em dashes sparingly.
- Numbered markers only when the content is a real sequence or a selectable list.

## Before you claim done

1. Run `python3 -m http.server 8000` in this folder and open `http://localhost:8000`.
2. Capture every slide at 1440 × 900. Check: no clipped text, no overlapping labels, no slide content outside the section.
3. Open every interactive slide in its initial state and after each interaction. Check the cover chooser, accent switcher, and pace slider if they still exist.
4. Check keyboard: arrow keys navigate; Space on a focused button/input does not change slide; Esc opens the overview; slide number opens the jump menu.
5. Confirm zero console errors and zero external network requests:
   `performance.getEntriesByType('resource').filter(r => /^https?:/.test(r.name)).length === 0`.
6. Check once at 2000 × 1125. Look for uneven padding, label baselines, and gaps across columns and footers.
7. Report: what works now, assumptions you made, and the exact command to view it.

## Files

- `index.html` — slides, copy, and layout structure. Start here for content.
- `styles.css` — tokens (`:root`), shared chrome, components, slide-specific rules.
- `deck.js` — Reveal setup, slide-jump menu, keyboard guard, live controls.
- `AGENTS.md` — this file: first question and branching flow.
- `README` — plain-text quick start.
- `skills/` — bundled skill files; read before editing.
- `vendor/reveal/` — Reveal.js, local copy.
- `assets/` — fonts and any logos/media added later.

`README` and `AGENTS.md` are plain text on purpose. Keep them that way.

## Tone of your replies

Lead with the next action or result. Keep it short. End with one concrete step for the user. No closing pleasantries.
