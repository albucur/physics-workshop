# MATH POP-UPS: how symbols and functions get explained (authoring guide)

> **Filed in the repo** on Fri 2026-12-11 (ET) from the owner's authoring pack, content unchanged except this note. Index: [`docs/OWNER-RULES-LEDGER.md`](../OWNER-RULES-LEDGER.md) · checkrides: [`docs/VERA-ASKS-AUTHORING.md`](../VERA-ASKS-AUTHORING.md).

**Audience:** a bot with zero knowledge. After reading this you can (a) decide whether a symbol or function needs an explainer, (b) write one in the owner's taste, (c) wire it so it appears on every card that needs it, and (d) test it.

Tags: **[OWNER]** an instruction or taste call from the owner (id and time in `docs/OWNER-RULES-LEDGER.md`), **[BUILT]** what the code does today (v18), **[REC]** my recommendation, not yet approved or built.

Related: `docs/authoring/SOURCE-CODE-CARDS.md` (the cards these pop-ups hang on), `docs/plans/SOURCE-CODE.md` (generated card list), PATCH-LIST #26, #29, #33.

---

## 1. Why these exist [OWNER]

- The owner wants the SOURCE CODE vault to be "the real thing basically just like a handbook", with "real math symbols and all that, notation explained" (t41u, 2026-12-11 ~1:25 PM ET), approved as the vault in t42u.
- **t43u (about 1:28 PM ET):** "When we use the sin() we should probably add its definition as is above middle school level. If a short diagram showing its ratios would fit or can pop that would be nice touch." That created the first MATH TOOL (sine).
- **t59u (about 4:53 PM ET):** patch the pop-ups for sin, tan, cos and ln(): "they appear in several laws and we only explained it when first encountered". That created the **auto-attach rule** (section 4): every card that shows the symbol gets the explainer, not only the card where it first appears.
- **t60u (about 4:54 PM ET):** for cos, tan and ln: "explanation + diagram the way we did for sine. Inverse of exponent, a graph and its property."
- **t62u (about 5:48 PM ET):** add a pop-up for **vector**: "Something like a number with the direction or such; or you did pretty well with the ln() so go with your stuff". Note the pattern: the owner trusts the bot's design when the model (the ln pop-up) is good.
- **t42u / t57u:** the vault has a LITE / DEEP CODE switch. Calculus appears only in DEEP CODE. Pop-ups work in both modes and some are only needed in DEEP (divergence, curl).
- Standing: the owner is a parent building a game for a 14-year-old. The explainer must teach, be tactile (drag something), never feel like homework, and never need a textbook.

## 2. The two kinds of explainer [BUILT]

| Kind | For | Interactive? | Where defined | How it opens |
|---|---|---|---|---|
| **MATH TOOL** (pop-up dialog `#sc-tool`) | a **function or object**: sin, cos, tan, ln / log / exp (with e), vector | yes, drag a point and watch live numbers | `TOOLS` in `assets/js/sourcecode.js` (`TOOLS.sin`, `.cos`, `.tan`, `.ln`, `.log`, `.vec`), builders `mathTool()`, `logTool()`, `vecTool()` | tap the function name inside the equation, or its **"what is it?"** chip under the legend |
| **SYMBOL KEY chip** (inline text, no dialog) | a **calculus operator** shown only in DEEP CODE: d, ∂, ∇, ∇·, ∇×, ∫, ∮, δ | no; a plain-words sentence under the key | `OPS` array in `sourcecode.js` | tap the operator in the equation or its chip |
| **Tap-a-symbol legend** (per card) | ordinary variables (F, m, a, L, T...) | no; highlights the symbol and shows meaning and SI unit | `sym` / `symFull` in the card (`sourcecode-data.js`) | tap the symbol |

**Rule of thumb [REC]:** if the idea can be *shown by dragging something* (an angle, a point on a curve, an arrow), make it a MATH TOOL. If it is a notation convention that only needs a good sentence (d means "a tiny change in"), make it an OPS row. If it is a variable, it is just a legend row.

## 3. The models to copy [BUILT]

### 3.1 The sine pop-up (the template for sin, cos, tan)
Built from `TOOLS.sin`. Shape of the dialog:
1. Header `MATH TOOL: sine`.
2. A **right triangle** (SVG 320×210) whose angle θ you set by **dragging the top vertex** (big 16-unit handle) or with the **slider** below it (a fallback, and good for fine control). Range 0–90° (tan stops at 80° so the picture does not explode).
3. The sides named in the definition are **colour-highlighted** (opposite, hypotenuse for sin; adjacent, hypotenuse for cos; opposite, adjacent for tan); the unused side is dimmed.
4. The **definition**, typeset with KaTeX, with the same colours: sin θ = opposite / hypotenuse.
5. A **live value line**: the two side lengths (hypotenuse is 1) and the result, e.g. `opposite 0.50 · hypotenuse 1.00 → sin 30° = 0.50`.
6. **One line of intuition** (the "ladder"): "Lean a ladder of length 1 at angle θ: sin θ is how high it reaches. Flat (0°) gives 0, straight up (90°) gives 1, and sin 30° = 0.5." cos uses the same ladder (how far out the foot reaches); tan is the steepness of a slope (45° gives 1; near 90° it shoots off).
7. A CLOSE button; tapping the dark backdrop also closes.
**Why it works:** one triangle, one drag, three numbers, one picture in the head. About 6 seconds to get it.

### 3.2 The ln pop-up (the model for "inverse" ideas)
Built from `TOOLS.ln` (also used for `log` and `exp`), drawn by `logTool()`.
- Header `MATH TOOL: logarithm and e`; definition line `e^y = x ⇔ ln x = y, e ≈ 2.718`.
- **Graph:** the curves ln x and eˣ drawn as mirror images across the line y = x. **Drag the orange point along ln x and its twin on eˣ follows with x and y swapped.** That is the whole lesson: "the logarithm undoes the exponent".
- `line`: "ln x answers one question: e to what power gives x?" `line2`: e ≈ 2.718 is the natural growth number; multiplying x by e adds exactly 1 to ln x, "which is why logs tame huge ranges"; log with no base usually means base 10 (log 1000 = 3); exp x is eˣ.
- **KEY PROPERTIES** panel (four rows, each a formula plus a five-word gloss): ln(ab) = ln a + ln b "multiplying becomes adding"; ln(aⁿ) = n ln a "a power becomes a multiplier"; ln 1 = 0 "e⁰ = 1"; ln e = 1 "e¹ = e". (The owner asked for "a graph and its property".)
**Tone:** friendly, concrete, one metaphor at a time, numbers rounded to what a 14-year-old can hold.

### 3.3 The vector pop-up (the model for "a thing with a direction")
Built from `TOOLS.vec`, drawn by `vecTool()`. Two pictures side by side:
1. **One arrow:** drag its tip. Live readout: **size** (magnitude), **angle**, and the **x and y parts** drawn as dimmed legs (the same right-triangle idea as sine, so the two tools reinforce each other).
2. **Two arrows, tip to tail (A + B):** drag A or B; the green **resultant** updates. "Two 3 N pushes can make 6 N, 0 N, or anything between, depending on their directions."
Text blocks (`line`, `line2`, `line3`, `deep`): a vector is "a number with a direction"; scalar vs vector (temperature points nowhere; wind is 20 km/h *from the west*); force, velocity, momentum, gravity, electric and magnetic fields are vectors; **notation** (bold letter or arrow on top; |F| or plain F is the size; a hat means a unit vector of size 1, direction only, "r̂ is one step pointing away from the source"); and in DEEP CODE a note that ∇· (divergence) and ∇× (curl) act on a **vector field**, "an arrow like these at every point in space".
It is **calculus-free** even though DEEP CODE cards that mention it are not.

## 4. The auto-attach rule (what the owner asked for in t59u) [BUILT]

You do **not** wire a pop-up to cards by hand. `PW_SCX.toolsOf(card, shownEquation)` decides, every time a card is drawn, from:
- the **equation shown right now** (LITE `eq`, or DEEP `eqFull` when the switch is on),
- the **legend symbols** (`sym`, and `symFull` when DEEP is on),
- the card's optional explicit list `card.tools:['sin']`,
- and, for the vector tool, the title and the legend meanings (`CARDW` and `VECW` word lists: force, velocity, momentum, field, acceleration, torque, displacement, spin, pull...).
Detection (regular expressions on the TeX text):
| Tool | Triggered when the text contains |
|---|---|
| sin | `\sin` or the `\Sin` macro |
| cos | `\cos` |
| tan | `\tan` |
| ln (also log, exp) | `\ln`, `\log`, `\exp`, `e^`, `\mathrm{e}^` |
| vec | `\vec`, `\hat`, `\mathbf`, `\Ddiv` (∇·), `\Dcurl` (∇×), `\Dn` (∇), or a vector word in the title or a legend meaning |
Each tool found becomes a **"what is it?" chip** (class `chip tool`) in the legend row. In addition, the **function name inside the equation is itself tappable**, because the KaTeX macros (`MAC` at the top of `sourcecode.js`) wrap `\sin`, `\cos`, `\tan`, `\ln`, `\log`, `\exp` and `\vec`/`\hat` in `<span class="t-sin">` etc.; the card's click handler maps those classes to `mathTool(name)`. (`t-vec` taps are ignored when the arrow sits inside a tappable variable, so tapping F inside `\vec F` still shows what F means.)
**Consequence for authors:** write the equation with the real macro (`\sin`, `\ln`, `\vec F`), not a typed word ("sin" in plain text will not be detected). A new law that uses sine automatically gets the pop-up on its card, in LITE and DEEP, with nothing else to do. This is exactly what the owner asked for ("they appear in several laws and we only explained it when first encountered").

## 5. When does a symbol or function deserve an explainer? [REC, in the owner's spirit]

Ask in order:
1. **Is it above middle-school level?** [OWNER t43u]: sin, cos, tan, logs, e, vectors, divergence and curl, integrals: yes. Percent, ratio, square, square root, proportional: no (Chapter I and II lessons already use them in plain words).
2. **Will the lesson *use* it, not just mention it?** If Avram has to read a formula containing it to make sense of the card, it needs an explainer on that card.
3. **Does it appear on more than one card?** Then it must be a MATH TOOL (auto-attached), never a one-off footnote.
4. **Can it be shown by dragging?** MATH TOOL. Otherwise an OPS row (text), or just a legend line.
5. **Is it calculus?** It lives **only in DEEP CODE** [OWNER t57u]. The story, toys and Field Tests never need it. Never add a calculus explainer to a LITE card.
Candidates for later chapters, **not built, [REC]**, in rough order of value: the **radian** and arc-length picture (Chapter VI light cones and the Earth-clock chapter, Chapter VII waves) as an extra line on the sin/cos pop-up; the **Lorentz factor** √(1 − v²/c²) as a dragging "speed dial" (Chapter VI, needs its own tool because it blows up near c); the **exponential decay / half-life** picture (Chapter VIII), which can reuse the ln tool's graph; **sigma** (Σ, "add them all up") and **Δ** ("change in") as OPS rows; **probability / ψ** (Chapter VII) as a short OPS-style explanation, with the interactive part left to the toy. Ask the owner before building any (cost: one image-free milestone).

## 6. Writing the text (tone and depth) [OWNER taste, BUILT examples]

- **Depth:** a smart 14-year-old who has not met the idea. One definition, one picture, one metaphor, two or three numbers that stick (0°, 30°, 90° for sine). Never a derivation.
- **Voice:** plain, dry, mildly funny at most once. Not Vera-sarcastic (this is a reference tool, not a roast) and never condescending. Present tense, short sentences, everyday objects (ladder, slope, wind).
- **Always include** (a) the definition in real notation, (b) the live picture, (c) a "what the numbers do at the extremes" line, (d) the notation note (how it is written: `|F|`, bold, hat), (e) when relevant a "careful: this is not X" line (log with no base means base 10; a vector is not a plain number).
- **No calculus words** in a MATH TOOL (no derivative, integral, limit). If a DEEP card needs one, put it in `fullNote` or an OPS row.
- **No third-party brand or franchise names**, no quoting the book.
- **Units and colours:** the same colours for the same sides in the definition and the picture (`mt-opp`, `mt-adj`, `mt-hyp`). Degrees, not radians, unless the radian explainer is added.
- **Sizes:** the dialog must fit at 1366×1024, 1024×768 and 768×1024 without the page scrolling; touch targets ≥ 44 px (the handle is a 16-unit circle in a 320-wide viewBox, which is about 46 px on an iPad); pointer events with `setPointerCapture`; `touch-action:none` on the drawing so a drag does not scroll the page; a slider fallback for people who cannot drag precisely.

## 7. How to add a new MATH TOOL (the recipe) [BUILT pattern]

1. **Decide the name** (lower-case key, e.g. `gamma`) and write the copy: `title`, `def` (TeX), `line` (and `line2`...), as in section 3.
2. **Define it** in `assets/js/sourcecode.js`: `TOOLS.gamma={title:'...',chip:'\\gamma',def:'...',line:'...'}`. Reuse the triangle builder if the picture is a triangle (give `fn` and `sides`); otherwise add a builder function (copy `logTool` or `vecTool`) and a dispatch line in `mathTool()` (`if(T.gamma)return gammaTool(T,d)`).
3. **Make the symbol tappable**: add a macro in `MAC` (e.g. `'\\gam':'\\htmlClass{t-gamma}{\\gamma}'`) and handle the class in the card's click handler (`.t-sin,.t-cos,.t-tan,.t-ln` list in `detail()`).
4. **Auto-attach**: add one regular expression to `toolsOf()` so any card whose equation contains it gets the chip.
5. **Styles**: the pop-up CSS lives in `assets/css/sourcecode.css` (rules start with `#sc-tool`, e.g. `#sc-tool .hd2`); copy the `.hd2`, `.eqd`, `.val`, `.int`, `.row`, `.btn` blocks and keep the same panel width as the existing tools.
6. **Cards**: edit the cards that use the symbol in `assets/js/sourcecode-data.js` (write the equation with the new macro). Nothing else needs touching; the chip appears.
7. **Tests**: extend `tools/test_toggle.py` (see the `sin`, `cos`, `tan`, `ln` and DEEP-ln checks around lines 79–92: open a card, assert `#sc-tool[data-tool=...]`, drag the handle and assert the live value changed, screenshot at 3 sizes and check there is no overflow with the `over()` helper) and, for a vector-like tool, mirror the `vec` checks in `tools/test_v17.py`. Run the full regression (`docs/HANDOVER.md` section 14).
8. **Docs**: add a PATCH-LIST or CHANGES line (like #29 and #33), add the tool to the table in section 2 here, and mention it in `docs/HANDOVER.md` section 6.
9. **Release rhythm**: build it as a milestone, save a numbered version, do not publish it alone unless the owner asks (t61u); a new JS file would need adding to `sw.js` `PRE`, but `sourcecode.js` edits do not. Bump `pw-vNN` and `PW_BUILD` together at release.
10. **Look at it.** Open the screenshots at the three sizes; confirm the drag works with a mouse-down-move-up (the test simulates a finger); ask the owner to try it on the real iPad (add it to STATUS "★ OWNER: PLEASE TEST ON iPAD").

## 8. How to add an OPS (calculus symbol) row [BUILT pattern]
`OPS` rows are `[macro, key, tex, short name, plain-words meaning]`. Add the macro to `MAC` so the symbol in the equation is tappable (`\Dd`, `\Dp`, `\Dn`, `\Ddiv`, `\Dcurl`, `\Di`, `\Doi`, `\Ddelta` exist), add the row, and use the macro in the card's `eqFull` (**DEEP only**). The meaning must be one sentence a 14-year-old can hold ("a tiny change in; dx/dt is how fast x is changing right now: the slope of its graph"). The SYMBOL KEY row appears only when the card has a DEEP form and the switch is on (`opsOf`).

## 9. Files and tests (cheat sheet)
| What | Where |
|---|---|
| Tool definitions, builders, `toolsOf`, `OPS`, macros | `assets/js/sourcecode.js` (global `PW_SCX`) |
| Styles (`#sc-tool ...`, vault and card CSS) | `assets/css/sourcecode.css` |
| Cards and DEEP forms (`PW_SC`, `PW_SC_DEEP`) | `assets/js/sourcecode-data.js` |
| Tab injection and LITE / DEEP switch in lessons | `assets/js/sctab.js`, `source/index.html` |
| Tests | `tools/test_toggle.py` (sin, cos, tan, ln, DEEP), `tools/test_v17.py` (vec), `tools/test_v11.py` |
| History | PATCH-LIST #26, #29, #33; `CHANGES.md` (v11, v14–v17) |
| Owner words | `docs/OWNER-RULES-LEDGER.md` rows t41u, t42u, t43u, t57u, t59u, t60u, t62u |

## 10. Checklist before you call a pop-up done
- [ ] It teaches one idea with one drag.
- [ ] Definition in real notation, live numbers, an extremes line, a notation note.
- [ ] No calculus, no brand, no book quotes.
- [ ] Auto-attaches to every card that uses the symbol, in LITE and DEEP as appropriate (open three cards to prove it).
- [ ] Tapping the symbol *inside the equation* and the chip both open it.
- [ ] Fits at the three test sizes, no page scroll during drag, closes by button and backdrop.
- [ ] `test_toggle.py` extended and green; screenshots looked at.
- [ ] Docs updated; owner iPad test item added.
