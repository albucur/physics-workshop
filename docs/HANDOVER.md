# HANDOVER: Physics Workshop ("Build the Suit")

Written for a bot with **zero context**: no chat history, no memory of the previous computer, no access to the owner's vault. **The repo is the source of truth.** A portable zip (`physics-workshop-handover-v1.zip`, made 2026-12-10) holds the same repo plus the character reference images that are deliberately NOT in the public repo (`refs/`). If the zip and repo differ, trust the repo (newer).

Read order: this file, then `docs/SCRIPT-PIPELINE.md` (how a chapter becomes holo-files), `docs/STYLE-FINGERPRINT.md` (how to make matching art), `docs/CHAPTER-PLANS.md` (what to build next), `docs/source-notes/` (the book, paraphrased).

- Live site: https://albucur.github.io/physics-workshop/
- Repo: https://github.com/albucur/physics-workshop (public; Pages from `main` / root)

---
## 1. What this is
A booklet-style web experience for the owner's son, **Avram (14, iPad Safari)**, that translates George Gamow's *The Great Physicists from Galileo to Einstein* (Dover; 8 chapters, each built on one or two figures; playful, biographical) into a teen-grabbing format: **"Build the Suit"**, an inventor's lab where each chapter unlocks a suit part. It is **not a teaser**: the aim is to get ALL the book's content (core physics ideas, history, biographies) across, edgy and funny, never schoolish. Content that doesn't map to a suit part goes to the **Lab Archive** side wing (rivalry files, deleted scenes, holo-records).
Avram: plays drums and volleyball, blue-streaked hair, plays video games, likes online word/puzzle games. He is the hero of the story.
The owner (the father) is token/usage-conscious: **small builds, batches, quick patches, no 15-prompt sagas.** He approves visual styles before bulk art. He loves the **patch-notes** format.

## 2. Format of every holo-file ("sub-file")
1. **Story:** 8 to 10 painted comic panels with short banter captions (Avram, Vera, narrator). Lab frame story alternates with historical scenes.
2. **ONE toy:** touch-first interactive with a win state ("lock it in").
3. **Patch notes:** the book's people as versioned software changelogs (NEW FEATURE / THE NUMBERS / DEPRECATED / KEPT / SIDE EFFECT / STATUS) with a Vera or Avram one-liner.
Finishing a sub-file's toy brings the suit part online; the hub shows progress.
Chapter to suit part: I Acoustic Sensors, II Targeting & Trajectory, III Thrust & Flight, IV Heat Management, V Repulsors, VI Clocks & Navigation, VII Quantum Chips, VIII Chest Reactor.

## 3. CURRENT STATE (2026-12-10)
**Built and live:**
- Hub (`index.html`): CSS-drawn workshop wall, 8 slots (I open, II to VIII locked silhouettes with part names), suit figure + progress bar, link to the Lab Archive. Hub art is still CSS (not yet painted).
- Chapter I picker (`chapters/ch1/index.html`): 4 cards: **I.1 playable**; I.2, I.3, I.4 "coming next" with titles and Vera teasers; their peek pages are `chapters/ch1/preview.html?f=2|3|4` (teaser cards; I.2 contains the finished **lever toy** as a sneak peek).
- **I.1 "Strings & Atoms" fully built** (`chapters/ch1/f1/`): 9 painted story panels with Avram/Vera banter; the **monochord toy** (WebAudio plucks, drag the bridge, snaps to 2:1, 3:2, 4:3; lock-in challenge with 3 missions; completing it sets `built` for chapter 1); drum tie-in; **patch notes** v0.0 to v0.3; "part online" card.
- Lab Archive page (`archive/index.html`): sealed list of 16 planned records (no content yet).
- Offline via `sw.js` (stale-while-revalidate, cache `pw-v2`).
- Tested headless in Chromium at 1024x768 and 768x1024 with touch (`tools/test_headless.py`).
- Art: Vera and Avram model sheets (`docs/style/characters/`), 9 I.1 panels (`assets/art/ch1/p1..p9.jpg`), sheets and prompts in `tools/`.

**Not done / next (in suggested order):**
1. Paint the hub (the Holo Lab swatch as a hub banner or wall) and picker thumbnails; replace the CSS suit figure by an original suit illustration.
2. Build **I.2** (Aristotle + Archimedes' lever and pulleys; toy: lever+pulley rig, promote `lever.js`), **I.3** (crown test toy), **I.4** (refraction toy). Plans are in CHAPTER-PLANS.md; source notes in `docs/source-notes/ch1-gamow-notes.md`.
3. Chapters II to VIII: need the owner to sign in to Kindle by hand so notes can be written (see SCRIPT-PIPELINE A). Until then plans are "verify against the book".
4. Fill the Lab Archive records.
5. Real iPad Safari check (touch feel, audio, service worker) has NOT been done.

**Open questions for the owner:** how many sub-files each later chapter should have; whether to name the lab AI voice; whether the repo should stay public (it is public only because free GitHub Pages needs it).

## 4. Decisions log
| Date | Decision |
|------|----------|
| 2026-12-10 | Book to be translated, not teased: a workshop where chapters unlock suit parts ("Build the Suit"), format = story + one toy + patch notes. |
| 2026-12-10 | Hosting: GitHub Pages, public repo `albucur/physics-workshop`, plain static HTML/CSS/JS, no CDNs, offline-capable. |
| 2026-12-10 | Look: the "Holo Lab" swatch, then the refined v2 (brighter dusk city lab, cyan holograms with amber accents, anime/game-cinematic). Fixes demanded: no badge or logo on the suit; Vera more dry "really?". Suit is original, red-and-silver, never Iron Man. |
| 2026-12-10 | Tone: Iron-Man-film atmosphere and humour (swagger, banter, self-deprecation) without ever naming or copying it. **Edgy**, never schoolish. |
| 2026-12-10 | Cast: Avram (inventor, hero) + **VERA** ("as in very done with his nonsense"), a sharp, witty, stylish, teen-appropriate assistant who keeps him on task. Optional deadpan lab AI voice as console text. |
| 2026-12-10 | Content: cover ALL of the book; non-suit content goes to the Lab Archive; patch notes are a core recurring format (owner loves them); stay close to Gamow's facts and jokes but paraphrase and sharpen. |
| 2026-12-10 | Chapter I split into 4 sub-files I.1 to I.4; the Acoustic Sensors part comes online when I.1's toy is complete; I.2 to I.4 add modules. |
| 2026-12-10 | Avram likeness: always pass both canonical refs + the style swatch; never pass them together with historical figures (face leakage). |
| 2026-12-10 | Kindle: Amazon blocks automated password entry; the owner must sign in by hand; then a browser agent reads page by page and writes paraphrased notes. |
| 2026-12-10 | Public repo: all book material paraphrased, short; no personal details on the kid; the canonical Avram refs live only in the zip, not in the repo. |

## 5. Cast and voice guide
**Hard rules:** never name or allude to Iron Man, Stark, Marvel, Pepper, Jarvis, "arc reactor" etc. No logos. Vera is teen-appropriate: witty and stylish, never romantic or sexualised. Everyone's jokes carry a fact or a feeling.

**VERA** (~17, sharp, stylish, navy blazer, tablet). Dry, deadpan, quick; competent and always right; roasts Avram when he earns it; secretly proud of him and lets it slip rarely (one rare half-smile per sub-file, at the end). Short sentences. Understatement. Never gushes, never uses exclamation marks except sarcastically. Calls him out, keeps him on task, delivers the facts.
Sample Vera lines (match this voice):
1. "Your suit has no ears. You built a very expensive mannequin that can't hear a doorbell."
2. "It's a flaw. Sit."
3. "Please never say that out loud again."
4. "He invented physics. Different thing."
5. "Write that on a chemistry exam and enjoy your F."
6. "You called nothing. A man with a string called it 2,500 years ago."
7. "\u2026Fine. Nice work." (the rare smile line)
8. "I've read the plan. The plan has a fire in it. Why does the plan have a fire in it?"
9. "Statistically, you are the weakest component of this lab."
10. "Go play with the string before you break something."
11. "That's not a theory, that's a vibe."
12. "I'm not saying you're wrong. I'm saying the universe disagreed in 1687."
13. "Aristotle was confident for two thousand years. Confidence is not data."
14. "Spare me the TED talk. What does the suit do?"

**AVRAM** (14, swagger + self-deprecation, drummer/gamer/volleyball analogies; confident, funny, wrong sometimes, owns it).
Sample Avram lines:
1. "It's a minimalist design choice."
2. "Greece had the best accidents."
3. "So electricity is basically sheep static."
4. "So he invented the guitar."
5. "Half the string, double the pitch. It's double-time, but for notes."
6. "Honestly? Iconic."
7. "Rude. And accurate."
8. "So gold is just iron plus extra fire atoms. I'll be rich by Friday."
9. "Ears. Called it."
10. "Respect, though."
11. "In my defense, the first prototype only exploded a little."
12. "That's a hard counter. Like a spike into an empty block."
13. "Relax, it's a feature. Technically."
14. "Okay, that one's on me. Moving on."

**Lab console / narrator** (text only, small, ironic, in capitals for status lines): "LAB STATUS: SUIT ONLINE (VISUALLY). AUDIO: NONE." "SENSOR STATUS: ONLINE." "WARNING: HUBRIS LEVELS ELEVATED." Historical-scene narrator = one dated line ("~550 BC. Pythagoras. One string, one weight, one extremely good ear.").

**DO:** keep captions to 2 to 4 short lines (about 40 words per panel); one joke per panel max; keep the book's own jokes (paraphrased); show cause and effect; use analogies from drums, volleyball, gaming, phones; make the history human (feuds, flops, stubbornness); let Avram be wrong and Vera correct him; end each sub-file with the rare smile and a NEXT line.
**DON'T:** quote the book at length; lecture; moralise; use brand names or movie catchphrases; put any text in the art; draw a badge on the suit; make Vera gushy or flirty; invent false history as a joke; put the kid's surname, school or location anywhere.

## 6. Public repo and privacy
The repo is public because free GitHub Pages requires it. The canonical Avram reference images are NOT in the repo (zip only). The model sheets and story panels in the repo are illustrations of a fictionalised Avram. If the owner wants less exposure: remove `docs/style/characters/avram-lab-model-sheet.jpg` and the panels, or move to a private repo with a paid Pages plan, or host the static folder anywhere else (it is plain files).

## 7. File map
```
index.html                  Hub: slots from assets/js/chapters.js, suit figure, progress, archive link.
sw.js                       Service worker. Add new files to PRE, bump CACHE (now pw-v2).
.nojekyll                   Required for Pages.
archive/index.html          Lab Archive (sealed records list; data array R in the file).
assets/css/shared.css       Palette, buttons, .art-placeholder, toast.
assets/js/chapters.js       Chapter registry (status open|locked, suit zone, icon).
assets/js/store.js          localStorage "pw.v1": {ch:{1:{built:true,stars:N}}}.
assets/js/icons.js          SVG icons.
assets/art/ch1/p1..p9.jpg   Story panels for I.1 (576x428 JPEG).
chapters/ch1/index.html     Chapter I picker (4 sub-file cards).
chapters/ch1/preview.html + preview.js   "Coming next" pages for I.2 to I.4 (teaser cards).
chapters/ch1/lever.js       Lever toy (shown in the I.2 preview).
chapters/ch1/f1/            Sub-file I.1: index.html (tabs STORY/TOY/PATCH NOTES), f1.css, f1.js, story.js, toy.js.
docs/HANDOVER.md            This file.
docs/SCRIPT-PIPELINE.md     Book to chapters method with worked example.
docs/STYLE-FINGERPRINT.md   Art style, refs, prompt block, rules.
docs/CHAPTER-PLANS.md       Plans and coverage checklists for all 8 chapters.
docs/SOURCE-OUTLINE.md      Secondary outline (our words).
docs/source-notes/          Paraphrased reading notes (ch1 done).
docs/style/                 Swatches (v1 rejected, v2 approved) and characters/ (model sheets).
tools/PROMPTS.md            First-era prompts (superseded). tools/PROMPTS_V2.md = current exact prompts.
tools/crop_sheet.py         2x2 sheet cropper.
tools/test_headless.py      Headless test + screenshots (tools/shots, git-ignored).
tools/sheets/ch1-I1/        Original story sheets. tools/sheets/rejected/, tools/sheets/draft-unapproved/.
```
Folder naming: chapter folders `chapters/chN/` hold a picker `index.html` and sub-file folders `fK/` (K = 1, 2, ...). The pilot layout (single page per chapter) no longer exists.

## 8. How to add a sub-file or chapter
Full method: `docs/SCRIPT-PIPELINE.md`. Mechanical steps:
1. Copy `chapters/chN/f1/` to `chapters/chN/fK/`, edit titles/tab labels, `story.js` (lines + art paths), `toy.js` (win state calls `PW_STORE.set(N,{built:true,...})` and dispatches `pw-built`), patch notes in `index.html`. Replace `PW_STORE.built(1)` / `chapter(1)` with N where relevant.
2. In `chapters/chN/index.html`, set the card's `href` to `fK/index.html` and `state:'play'`; remove its entry from `preview.js`.
3. New chapter: copy `chapters/ch1/index.html` (picker), set `status:'open'` in `assets/js/chapters.js`.
4. Add every new file to `sw.js` `PRE`, bump `CACHE`.
5. Update `tools/test_headless.py`, run it, view the screenshots. Commit, push, verify live.
Rule of thumb for "built" semantics: a chapter's part comes online when its first sub-file's toy is done (decision for chapter I); keep it consistent unless the owner changes it.

## 9. Test
`pip install playwright`; Chrome at `/usr/bin/google-chrome` (or set `CHROME=`). From the repo root: `python3 tools/test_headless.py`. It serves the repo on :8765, tests 1024x768 and 768x1024 with touch: hub (8 slots, 1 open), picker (4 cards), story (9 panels, all images load, no placeholders), toy (snap, drag, 3-mission challenge), patch notes, I.2 preview lever toy, archive, hub built state, no horizontal scroll. Prints `ERRORS: none` and `PASS`. Screenshots go to `tools/shots/`; **look at them**.
Not tested: real iPad Safari and actual audio (headless can't hear). The iPad mute switch can silence WebAudio.

## 10. Deploy and account migration
- Deploy = `git add -A && git commit -m "..." && git push` (branch `main`). Pages serves `main` / root; update in about a minute. Verify with `curl -sI https://albucur.github.io/physics-workshop/ | head -1` (expect 200).
- Current account: **albucur** (GitHub). The box's `gh` was logged in as albucur with repo + workflow scopes. Original setup: `gh repo create albucur/physics-workshop --public`, then `gh api -X POST repos/albucur/physics-workshop/pages -f 'source[branch]=main' -f 'source[path]=/'`.
- **New account:** either (a) transfer the repo (Settings, General, Transfer) or (b) create a new public repo and push this one (`git remote set-url origin ...; git push -u origin main`; or unzip the portable zip, `git init` is already inside). Then Settings, Pages, "Deploy from a branch", `main`, `/ (root)`. The URL becomes `https://<user>.github.io/<repo>/`. All site paths are relative, so nothing else changes; update the URLs in README and this file.
- Service-worker caching: visitors see the previous version once, then the update (stale-while-revalidate). Bump `CACHE` when `PRE` changes.
- Image generation uses the bot's `GenerateImage` tool; a new bot needs equivalent tools. The 2 canonical Avram refs are in the zip under `refs/`.

## 11. Known issues
- Panel imperfections (accepted): p1 Avram looks sulky; p5 lacks a string hologram. See STYLE-FINGERPRINT section 9.
- Hub art and the suit figure on the hub are CSS placeholders; picker cards I.2 to I.4 have no art.
- SVG `filter` on zero-height paths renders nothing in Chromium (string glow uses a wider translucent path).
- Historical facts in chapters II to VIII plans are unverified (secondary outline / general knowledge).
