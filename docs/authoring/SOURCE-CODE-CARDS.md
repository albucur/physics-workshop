# SOURCE CODE CARDS: the vault of laws (authoring guide)

> **Filed in the repo** on Fri 2026-12-11 (ET) from the owner's authoring pack, content unchanged except this note. Index: [`docs/OWNER-RULES-LEDGER.md`](../OWNER-RULES-LEDGER.md) · checkrides: [`docs/VERA-ASKS-AUTHORING.md`](../VERA-ASKS-AUTHORING.md).

**Audience:** a bot with zero knowledge. After this you can write the SOURCE CODE cards for a new lesson in the owner's taste, give the hard ones a DEEP CODE form, wire them, and test them.

Tags: **[OWNER]** owner instruction (ids and times in `docs/OWNER-RULES-LEDGER.md`), **[BUILT]** what v18 does, **[REC]** my recommendation.
Related: `docs/authoring/MATH-POPUPS.md` (the symbol and function explainers on the cards), `docs/plans/SOURCE-CODE.md` (the generated list of all 90 cards as shipped; the chapter scripts `docs/plans/chN-script.md` hold each lesson's draft cards), HANDOVER section 6.

---

## 1. What the feature is, in the owner's words [OWNER]

- **t41u (2026-12-11, about 1:25 PM ET):** "One feature I want to add is basically a recap of the actual physics formulae and propositions/laws. This content should be the real thing basically just like a handbook. But concise enough so we're not rewriting a physics textbook." For the classical stuff it is "all Middle School / Junior High School math so it's fine. Down the road we may have to toggle between simplified equations and the real thing but pocket that for later." He wanted a name "something like the Blueprints Safe... if you have an edgier idea feel free to suggest it" (the bot proposed **SOURCE CODE**, approved). It "could be shown, say in a hologram screen, after each lesson. But then each collected and organized as we do with the lab files. And only have them unlock the ones covered already in the game." "The visuals for this should be real math symbols and all that. Notation explained."
- **t42u:** "All approved, build it. We might relabel 'full version' later w something more catchy." (Later: **DEEP CODE**, see 5.)
- **t53u:** "A Source Code tab should appear at top of each lesson Story/Toy/Source Code/Patch Notes. Make sure you navigate back where needed from it." (Built: the tab sits after TOY; with a Field Test it is STORY, TOY, SOURCE CODE, FIELD TEST, PATCH NOTES.)
- **t49u/t51u/t52u:** "Intro needs some work... Source Code panels I meant" and "Only where scroll needed obviously": the SOURCE CODE pop-ups (card detail, LAW DECRYPTED hologram) should **scroll only if the content overflows**, with the header and close button pinned. [BUILT, rule 18]
- **t58u:** "the source button on the workshop page being above the lab archive as it makes more sense, is more important". [BUILT: hub order SOURCE CODE above LAB ARCHIVE]
- **t57u:** "For the next chapter I assume we could tell the actual story without calculus and any sort of high school stuff? But the source code tab might have calculus equations right? If so there we may need a toggle switch on top between the real thing and a Lite version." Answer given: **Yes, build Chapter V with a LITE / DEEP CODE toggle.** [BUILT]
- **Concept:** the laws are the code the universe runs on; the suit works because Avram keeps decoding more of it. Vera's voice frames it (the "LAW DECRYPTED" hologram line).

## 2. Anatomy of a card [BUILT]

Cards live in `assets/js/sourcecode-data.js` as `PW_SC.push({...})`, grouped by lesson in file order (`/* ===== I.1 Strings & Atoms ===== */`). Fields:

| Field | What | Rules |
|---|---|---|
| `id` | short unique slug (`pitch`, `newton2`, `aristotle-fall`) | lowercase, dashes; used by DEEP forms and tests; never reuse |
| `ch`, `sub` | the lesson that unlocks it (`ch:3, sub:2` = III.2) | one lesson per card |
| `topic` | one of `PW_SC_TOPICS` (Sound, Forces, Fluids, Light, Motion, Orbits, Matter, Heat, Electricity, Magnetism) | add a topic only with a new chip (the vault shows one chip per topic) |
| `kind` | `law` (LAW), `prop` (PROPOSITION: a claim or fact with no clean formula), `dep` (**DEPRECATED**: an old wrong law kept on purpose) | wrong old ideas are **kept as DEPRECATED cards with a "PATCHED BY" line**: that is a signature of the project (Aristotle's motion and fall rules, the four atoms...) |
| `title` | the law's name in plain words | short, concrete: "Pulley advantage", "String length sets the pitch" |
| `plain` | the law in one or two plain sentences | first thing shown; a 14-year-old can restate it; `$tex$` allowed |
| `eq` | the **LITE** equation (KaTeX). `''` if the card has no formula (a proposition) | middle-school algebra only: ratios, products, squares; mark each tappable symbol as `\S{key}{tex}` (e.g. `\S{F}{F}=\S{m}{m}\,\S{a}{a}`) |
| `eqFull` | the **DEEP CODE** form, or `null` | see section 5; **calculus lives only here** |
| `sym` | legend `[key, tex, meaning, SI unit]` rows for the LITE equation | every `\S{}` key has a row; units written with names ("newton (N)"), SI first |
| `symFull` | legend rows for the DEEP form, if different | e.g. `\vec F`, `\vec p` rows |
| `fullNote` | one sentence under the DEEP equation saying what the deeper form adds | start with `BONUS, NOT IN THE BOOK:` when the content is modern |
| `deepBonus` | `true` when the DEEP form itself is beyond the book | shows an amber BONUS tag |
| `ex` | **worked example taken from the lesson's toy or story** | real numbers from the game (the 6 kg block, the 220 Hz string); `$tex$` allowed |
| `who`, `when` | who found it, and about when | "Archimedes of Syracuse", "about 250 BC"; groups of people allowed |
| `limits` | **LIMITS / PATCHED LATER** (for `dep`: PATCHED BY) | honest: where the law stops being exact, what later physics replaced or refined it, and which later chapter does so |
| `bonus` | text for the red BONUS line, or `''` | anything outside the book: `BONUS, NOT IN THE BOOK: ...` is added automatically around it; use `BONUS DATA` style wording for numbers |
| `tools` | optional explicit math-tool list | normally empty: the tools are auto-attached (see MATH-POPUPS) |

Add the Vera "LAW DECRYPTED" line for the lesson in `PW_SC_VERA['N.K']` (one line, dry, 8 to 25 words; see 3.2).

## 3. Writing in the owner's taste

### 3.1 Cards [OWNER taste + BUILT examples]
- **The real thing, concisely** (t41u): real laws, real symbols, real units, no padding. One card per law or proposition, never per paragraph. Typical lesson: 1 to 4 cards.
- **Plain first, symbol second:** read `plain` aloud; it must stand without the equation. The equation then says the same thing precisely.
- **Real example from the game:** the worked example must reuse numbers the player has just touched (the 1,200 drag and 400 force limit in the pulley job; the crown tester's 51.8 mL). It proves "this is the same maths".
- **Honest history and limits:** state the limits like a changelog ("Exact for a rigid beam at rest. Later physics calls force × distance torque"). This is the source-code voice: laws as versioned software with known bugs.
- **Deprecated cards** are written with the same care as true ones (equation of the old idea, a worked example "that matches the crate in the lab", and **who patched it, in which chapter**).
- **Calculus-free in LITE** [OWNER t57u, rule 12]: no d/dt, ∂, ∇, ∫ in `eq`, `plain`, `ex`, `limits`. Use "rate of change" in words only if essential. If a law is only really expressible with calculus (Maxwell, the wave equation, Newton's form F = dp/dt), the LITE card states the algebraic version (F = ma, a plain-words Gauss) and the DEEP form carries the calculus.
- **Paraphrase** the book; never quote at length (rule 1). **No brands.**
- **Tone:** neutral-dry, precise, no jokes inside the law itself (a light touch is fine in `limits`: "Keep the crash. It's educational" is Vera's, not the card's). Vera's personality is concentrated in the DECRYPTED line and the chapter text.
- **Length:** `plain` under ~45 words, `ex` under ~60, `limits` under ~50. A card must fit on an iPad pop-up with a short scroll at most.

### 3.2 The "LAW DECRYPTED" line (`PW_SC_VERA`) [OWNER liked Vera lines; BUILT]
One line per lesson, delivered by Vera in the hologram after the lesson is completed. Examples: "Decrypted. The universe was running this code long before anyone could read it. Pythagoras read it with one string." / "Two laws installed, one law crashed. Keep the crash. It's educational." / "No formula this time. Just evidence. Sometimes that's the bigger file." Rules: dry, one idea, mentions the lesson's payoff or the deprecated card if there is one, never sexual or romantic, no brand names, and varied rhythm (do not repeat "Decrypted." every time). Lessons with no formula still get a card or a line.

### 3.3 What to put in a lesson with no law
Some lessons are evidence rather than formula (II.4 "No formula this time. Just evidence."). Write a `prop` card with `eq:''` and `eqFull:null`; the card shows plain, example, who/when, limits.

## 4. Unlocking, encryption and the vault [BUILT]

- **Encrypted until the lesson is done** [OWNER, rule 8]: a card is locked until its lesson is complete: `ch[1].built` for I.1, `ch[N].subs[k]` for every other lesson (`lessonDone` in `sourcecode.js`). Locked cards show as an **ENCRYPTED** tile with scrambled glyphs and "FINISH THIS FILE TO DECRYPT" (the scramble is deterministic per card, `scramble(seed,n)`). They unlock live the moment the toy is won (event `pw-built`).
- **LAW DECRYPTED hologram** (`decrypted()`): appears only **the first time** a lesson is completed, never in Professor Mode, with the new cards as mini tiles, one Vera line, **OPEN SOURCE CODE** and **FILE IT** (the cards fly into the vault; skipped under reduced motion). The page scroll is locked while it is open.
- **Where it lives:** the hub's SOURCE CODE button (above LAB ARCHIVE) opens `source/index.html`, the **vault**: grouped by chapter, topic chips (ALL plus each topic), a card grid, the LITE / DEEP CODE switch at the top. Each lesson also has a **SOURCE CODE tab** (`sctab.js`) showing that lesson's cards (and a link "Open the full vault").
- **Professor Mode** unlocks every card read-only and does not write progress (HANDOVER section 8).
- **Pop-up scroll rule** [OWNER t49u to t52u, rule 18]: the card detail, the LAW DECRYPTED hologram and the math tools have **no scrollbar unless content overflows** (`fitHint` toggles `.scrolls` and a "MORE BELOW ▾" hint); the header (kind, title) and the close button stay pinned (`.dtop`, `.x`). A new pop-up must do the same; test it at 768×1024 with a long card.
- **Equation fit:** long equations shrink to fit (`fitEq`, down to 62%) and scroll sideways only if still too wide. Never let anything be cut off.

## 5. LITE and DEEP CODE [OWNER t57u, BUILT]

- **Name:** the owner first called it "full version", later chose **DEEP CODE** (decision 2026-12-11, about 4:35 PM ET: "Yes, but call it LITE / DEEP CODE"). The label constant is `window.PW_SC_FULL_LABEL='DEEP CODE'` in `sourcecode-data.js`; one edit renames it. "MacroHard" was proposed for the *expert missions* and **rejected** (they are OVERDRIVE), not this.
- **The switch:** two positions, **LITE** (default) and **DEEP CODE**, at the top of the vault and above the cards in every lesson's SOURCE CODE tab; remembered in `pw.scmode` (`'lite'|'deep'`), shared everywhere; changing it fires `pw-scmode` and re-renders open lists and an open card.
- **What changes:** cards with `eqFull` swap `eq` for `eqFull`, the legend for `symFull`, show a **DEEP CODE** amber note (with the `fullNote`, a BONUS tag if `deepBonus`, and "LITE: <the simple equation>") and a **SYMBOL KEY** row (d, ∂, ∇, ∇·, ∇×, ∫, ∮, δ) in plain words (`OPS`). Cards **without** a deeper form show "Same in LITE and DEEP CODE: this law has no deeper notation". In LITE, cards that have a deep form carry a hint "A DEEP CODE form exists".
- **Rule [OWNER, rule 12]: the story, toys, Field Tests and LITE cards are calculus-free for every chapter; calculus appears only in DEEP CODE.** So for each new lesson ask: is there a real calculus form? If yes, add an entry to `PW_SC_DEEP` (keyed by card id): `eqFull`, `symFull` (when the symbols differ), `fullNote`, `deepBonus`. As of v18, 23 cards have one (Newton's second law as F = dp/dt, the rocket equation with ln, Gauss's law for gravity with ∇·, the string wave equation, Stefan's law...).
- **DEEP writing rules [REC]:** use the macros (`\Dd`, `\Dp`, `\Dn`, `\Ddiv`, `\Dcurl`, `\Di`, `\Doi`, `\Ddelta`, `\vec`, `\hat`, `\ln`) so the symbols become tappable and the vector/log tools attach; keep `\S{key}` marks so the legend works; **one extra idea per card** (do not stack three theorems); explain the *meaning* of each calculus symbol in the `OPS` sentence, not the technique; the `fullNote` says what the form adds ("Newton's own form: force is the rate of change of momentum. For a fixed mass it becomes F = ma").
- **BONUS rule:** DEEP content beyond the book (Tsiolkovsky, Gauss's law for gravity, full Maxwell form) is marked BONUS (`deepBonus:true`, `fullNote` beginning "BONUS, NOT IN THE BOOK").
- **Tests:** `tools/test_toggle.py` (flip the switch, card swaps, "same in both" notes, symbol key, ln tool in DEEP) and the chapter tests (`test_v1x.py`) which assert card counts.

## 6. Step by step: adding the cards for a new lesson

1. Read the lesson's block in `docs/plans/chN-script.md` ("SOURCE CODE" or the part card text); the script drafts the cards, kinds and DEEP forms. Check physics and units yourself (notes may be off).
2. Append the cards to `PW_SC.push(...)` under a new `/* ===== N.K Title ===== */` comment, in lesson order. Fill every field in section 2.
3. For calculus forms add rows to `PW_SC_DEEP`.
4. Add `PW_SC_VERA['N.K']`.
5. Make sure each equation uses the real macros (`\sin`, `\ln`, `\vec`) so tools attach (MATH-POPUPS 4).
6. Add the lesson's `REQ`/progress hooks (the cards unlock from `ch[N].subs[K]`; nothing extra needed once the lesson sets it).
7. Check the vault: topic chips, counts (STATUS and HANDOVER say "90 cards for Chapters I to V": update that number), LITE and DEEP at the three test sizes, locked tiles before finishing the lesson, the LAW DECRYPTED hologram on first completion.
8. Regenerate `docs/plans/SOURCE-CODE.md` (it is documented as generated from the data file; no generator script is in the repo, so update it by hand or rebuild one from `sourcecode-data.js`).
9. Update `STATUS.md` (counts, owner test row), `PATCH-LIST.md`, `CHANGES.md`.
10. Save a numbered version; do not publish a partial chapter (rule 22).

## 7. Checklist per card
- [ ] Plain sentence stands alone; real symbols; real SI units named.
- [ ] LITE equation is calculus-free; DEEP form (if any) is in `PW_SC_DEEP`.
- [ ] Worked example uses numbers from the lesson's toy or story.
- [ ] Who, when and limits are honest; deprecated cards say who patched them and where.
- [ ] Anything outside the book is marked BONUS, NOT IN THE BOOK.
- [ ] Paraphrased; no brand or franchise names.
- [ ] Math tools attach (open the card, see the chip); symbols tappable.
- [ ] Locked before the lesson, unlocked after; LAW DECRYPTED once.
- [ ] No scrollbar unless overflow; header and close pinned; nothing cut off at 768 px wide.
