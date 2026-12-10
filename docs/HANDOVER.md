# HANDOVER: Physics Workshop ("Build the Suit")

Written for a bot that has **zero context**: no chat history, no memory of the previous computer. Everything you need should be in this repo. Read this file fully, then `docs/CHAPTER-PLANS.md`.

- Live site: https://albucur.github.io/physics-workshop/
- Repo: https://github.com/albucur/physics-workshop (public, GitHub Pages from `main` / root)
- Last updated: 2026-12-10 (pilot build)

---
## 1. Who it's for and what they like
- **Audience:** a 14-year-old (the owner's son), on an **iPad in Safari**, touch only. Plays drums and volleyball, has blue streaks in his hair, plays video games, likes contemporary online word/puzzle games.
- **Must NOT feel like school.** No lecture tone, no quizzes with grades, no walls of text. Think game, workshop, changelog, comic.
- **Owner's working preferences (keep following them):**
  - Token/usage-conscious: small builds, batches, quick patches instead of big rebuilds or 15-prompt sagas.
  - **Eye candy is welcome, but sized for small on-screen space** (480 to 720 px wide JPEGs, not huge).
  - A "how to play" must be available, but no complicated onboarding.
  - Tell the owner what changed in plain, short language; show screenshots.
  - The owner approves **visual styles before bulk art** is generated (see Status).
- **Public repo rules:** (1) Everything derived from the book is **paraphrased in our own words**, never long quotes. (2) **No third-party brands, logos or trademarked names** in UI or art (we are NOT making a Marvel/Iron Man thing; the suit design must be original). (3) Don't put personal details about the kid in the repo (no surname, school, location). Note: the repo is public only because free GitHub Pages requires it; the owner asked why. If privacy matters more than the free hosting, options are GitHub Pro/Team (private Pages) or hosting the folder elsewhere; the code is fully static so it moves anywhere. Also note `docs/style/holo-lab-swatch.jpg` is an illustrated character likeness; remove it from the public repo (or the repo itself) if the owner prefers.

## 2. The concept: "Build the Suit"
The source book is George Gamow, *The Great Physicists from Galileo to Einstein* (Dover; 8 chapters, each built on one or two figures; playful, biographical). We translate it, getting **most of each chapter's content across**, into a medium a teen engages with: an inventor's **workshop** with a wall of 8 blueprint slots. Each chapter is a **suit part** he unlocks:

| Ch | Figures | Suit part | Toy idea (one per holo-file) |
|----|---------|-----------|------------------------------|
| I | Pythagoras, Democritus, Aristotle, Archimedes, Alexandrians | Acoustic Sensors | monochord (built) |
| II | Galileo, Kepler | Targeting & Trajectory | launch angle/speed, parabola |
| III | Newton, Huygens | Thrust & Flight | Newton's orbital cannon |
| IV | Rumford, Joule, Kelvin, Boltzmann | Heat Management | perpetual-motion reactor fails |
| V | Faraday, Maxwell | Repulsors | magnet through coil |
| VI | Einstein | Clocks & Navigation | GPS drift without relativity |
| VII | Planck, Bohr, Heisenberg | Quantum Chips | electron stairs / photon colours |
| VIII | Rutherford, Fermi | Chest Reactor | chain reaction control rods |

### The holo-file recipe (every chapter)
1. **Story**: a short comic (6 to 10 painted panels, short captions or speech in our own words) about the human drama of the people, in Gamow's spirit (playful, modern analogies).
2. **ONE toy**: a small interactive thing, touch-first (drag/slide/tap), with a short challenge so there is a win state ("lock it in", "calibrate").
3. **Patch notes**: a recap in gamer changelog language, e.g. "v2.0 Galileo: heavy objects no longer fall faster. Aristotle's physics deprecated." Tags: NEW FEATURE / KNOWN BUGS / FIX / SIDE EFFECT.
Optional: bonus cards.
Finishing the toy marks the part **online** (`built`) and lights it up on the hub.

Chapter I is much broader than first assumed (see `docs/source-notes/ch1-gamow-notes.md`), so the plan proposes splitting it into **4 sub-files I.1 to I.4**: see `docs/CHAPTER-PLANS.md`.

## 3. Status (read this!)
**Done (pilot):**
- Hub page (`index.html`): CSS-painted workshop wall, 8 blueprint slots, slot I unlocked (pulses), slots II to VIII locked silhouettes with part names, suit-progress figure + 8-segment bar, localStorage progress, reset link.
- Holo-file I (`chapters/ch1/`): tabs STORY / TOY / BONUS / PATCH NOTES.
  - TOY: monochord. WebAudio plucked string, drag the bridge, snaps to 2:1 octave, 3:2 fifth, 4:3 fourth in Explore mode; Lock-in Challenge with 3 missions (octave, fifth, fourth), no labels, hear-target and hint buttons, star scoring, completing it sets `built` for chapter 1. Drum tie-in card.
  - BONUS: Archimedes lever toy (6 kg vs 2 kg, drag the pivot), crown card, Aristotle card, Alexandria card.
  - PATCH NOTES: v0.1 to v0.5 drafts + "part online" card.
- Offline: service worker `sw.js` (stale-while-revalidate).
- Tested headless in Chromium at 1024x768 and 768x1024 (`tools/test_headless.py`).

**Waiting / placeholders (deliberate):**
- **All painted art is placeholders** (`.art-placeholder` boxes marked "ART PENDING"). **The visual direction is now DECIDED (owner, 2026-12-10): the "Holo Lab" swatch, a little less dark.** Reference image: `docs/style/holo-lab-swatch.jpg`. See section 4 and section 4b. No bulk art has been generated in this style yet: the next art step is to re-render the swatch **a little lighter** (and with the new original suit/assistant designs) and get a quick owner thumbs-up on that, then batch the hub and chapter I.1 panels.
- **Chapter I story panels** (`chapters/ch1/story.js`): 8 placeholders with author beats. The real chapter I notes are now available (`docs/source-notes/ch1-gamow-notes.md`), so captions can be written in our own words. Art is the blocker.
- Two unapproved exploration art sheets exist in `tools/sheets/draft-unapproved/` (not used by the site). Prompts in `tools/PROMPTS.md`.
- Sub-file split of chapter I (I.1 to I.4) is proposed, not built. Owner decision needed on how the part comes online (see CHAPTER-PLANS).
- Chapters II to VIII: locked on the hub; plans only. Their source reading (Kindle) has not been done: `docs/SOURCE-OUTLINE.md` is a secondary outline, so verify facts against the book if the owner gives book access.

**Next steps (suggested order):**
1. Get the owner's swatch choice; generate the swatch-matching hub art and replace placeholders.
2. Write chapter I.1 captions from the notes (short; own words), generate 8 panels (two 2x2 sheets), wire in.
3. Build I.2 to I.4 (or whatever the owner decides), then chapters II to VIII one at a time, each as its own quick patch + push.

## 4. Art style guide (so new art matches)
**DECIDED DIRECTION: "Holo Lab".** Reference: `docs/style/holo-lab-swatch.jpg` (an anime / game-cinematic illustration: a teen with blue hair at a workbench, a snare drum in front of him, a big glowing cyan sound-wave hologram rising from a pad, six smaller wave screens on the wall (one warmed to amber), shelves of old books whose spines project small hologram portraits of the physicists, a metallic robot/armor mannequin standing in the background, a warm desk lamp, sparks from a forge corner, a coffee mug).
What to KEEP from the swatch: high-tech inventor's lab; cyan holograms **with warm amber accents** (lamp, forge sparks, one amber screen); books that project the physicists' portraits (this is how historical figures "appear" in the story); every hologram shows something relevant to the chapter (here: the sound waves for the string/drum topic); anime/game-cinematic character rendering with clean faces and expressive eyes; hoodie, drum gear and blue hair as the hero's look.
What to CHANGE: **a little less dark** (brighter ambient light, lifted shadows, more readable midtones, still moody: think warm evening workshop, not a cave); screens in the swatch show tiny fake text, so in new art holograms must be **text-free** (waveforms, diagrams, silhouettes only); the armor mannequin must be a new **original** design (no faceplate plus chest-circle clone of any known hero: give it a distinct silhouette, e.g. modular plates, visible wiring, an asymmetric shoulder rig, no glowing chest circle until chapter VIII's reactor unlock).
Style text to prepend to every image prompt: "anime-influenced game-cinematic illustration, high-tech inventor's lab, cyan holograms with warm amber lamp-light accents, clean expressive character faces, painterly lighting, medium-dark but readable (not too dark), no text, no letters, no logos, no watermarks."
- **Look:** moody painterly concept art; chunky visible brush strokes; deep navy and teal shadows; warm amber lamp light; cyan holographic glow accents; a young inventor's garage workshop; original sci-fi design (suit looks nothing like a famous hero: no faceplate-with-arc-reactor clone, no logos).
- **Never in art:** text, letters, numbers, logos, watermarks, readable screens. All words are HTML.
- **Lesson from the video attempt:** avoid "everything is one blue"; keep a warm/cool contrast; make every hologram *show something relevant* (a string, a planet orbit...), not generic UI.
- **Process:** one `GenerateImage` call produces a **2x2 sheet** (4 images, 1:1). Crop with `tools/crop_sheet.py`, resize to 480 to 720 px wide, JPEG q80 into `assets/art/hub/` or `assets/art/chN/`. Target: about 10 to 14 images per chapter at most; hub art about 4.
- **Prompt skeleton** (exact examples in `tools/PROMPTS.md`): "A 2x2 grid sheet of four separate painted digital illustrations, each in its own equal quadrant separated by thin dark gaps, no text, no letters, no numbers, no logos, no watermarks anywhere. Shared style: moody painterly concept art, chunky visible brush strokes, deep navy and teal shadows, warm amber lamp light, cyan holographic glow accents, a young inventor's garage workshop, original design. TOP-LEFT: ... TOP-RIGHT: ... BOTTOM-LEFT: ... BOTTOM-RIGHT: ..."
- **UI palette (in `assets/css/shared.css`):** bg `#060b18`, panel `#101e3c`, line `#23365f`, cyan `#3be3ff`, amber `#ffb84a`, ok-green `#5dffb0`, danger `#ff6b7a`. Headings: condensed uppercase, letter-spaced. Rounded buttons, min 46 px touch targets.
- **If the owner picks a swatch,** put the approved swatch image in `assets/art/swatch/` and add its exact prompt to `tools/PROMPTS.md`, so the style is reproducible.

### Swapping placeholders for art
- Story panels: in `chapters/ch1/story.js` set `img:'../../assets/art/ch1/p1.jpg'` and fill `who`/`text`. `ch1.js` renders `<img>` and drops the placeholder styling automatically.
- Hub: the wall is pure CSS in `index.html`; to use a painted wall, set `.wall{background:url(assets/art/hub/wall.jpg) center/cover}` and keep the slots as they are (the slots are HTML so text stays crisp). Slot icons can be replaced by `<img>` in the `render()` function.
- Add new image files to the `PRE` list in `sw.js` and bump `CACHE` (see Deploy).

## 4b. Tone, cast and content direction (owner-decided)
**Atmosphere:** very close to the feel of the Iron Man films: a genius-inventor's workshop, swagger, banter, self-deprecating humour, "show don't lecture". **But never named or branded that way:** no "Iron Man", "Stark", "Marvel", "Jarvis", "Pepper", arc-reactor look-alike, no logos or catchphrases lifted from the films. Capture the *vibe* (confident, funny, a bit cocky, secretly vulnerable), not the IP. The suit and the lab are original.
**Cast (all original; names TBD, ask the owner or propose 3 options):**
- **The inventor** = the owner's son (14, blue-streaked hair, drummer, volleyball, gamer). In the story he is the hero who builds the suit. He is talking to the reader as "you" in the UI, and shown as the illustrated character in panels. He is confident, a bit cocky, and self-deprecating when things blow up. (Keep any real surname off the site.)
- **The assistant:** a sharp, witty, stylish **teen-appropriate** assistant (a Pepper-like role: runs the lab, keeps the inventor on task, roasts him lovingly, is smarter than him and knows it; she is the one who says "you've been staring at that string for an hour, fix it or move on"). Teen-friendly: charming and funny, never romantic or sexualised; age-ambiguous young adult / peer vibe. **Original name TBD** (candidates to propose to the owner: propose 3 short original names and check none is an existing franchise assistant).
- **Optional lab AI voice:** a dry, deadpan system voice (text only in the UI, in patch-note / console style) for tutorials and error jokes ("Warning: hubris levels elevated").
- **Historical figures** appear as hologram portraits projected from the old books on the shelf (as in the swatch), then step into the comic panels as characters. They should be funny and human (Gamow's own tone), not statues.
**Format of the story panels:** comic panels with short speech bubbles/captions as HTML text over art, 3 to 5 lines max per panel: a frame story (the inventor + assistant in the lab, banter, the part they are building) that "opens" a book hologram and cuts to the historical scene, then back to the lab for the toy. The assistant's banter is the glue and the humour; the history is the content.
**Content rule:** stay **close to Gamow's book** (facts, order of ideas, anecdotes and jokes in spirit, see `docs/source-notes/`), but **improve it for a teen**: tighten, add stakes and a hook at the start of each file (a problem the suit actually has), turn explanations into "try it" moments, use modern analogies (gaming, drums, volleyball, phones), and keep the humour. Never lengthen with fluff. Never invent false history to be funny (a joke must be clearly a joke). Paraphrase only; repo is public.
**Per holo-file hook pattern:** (1) the lab has a problem the part solves (e.g. "the suit can't hear a thing"), (2) the assistant tosses the inventor a book, (3) the story plays out, (4) toy = the inventor proves it hands-on, (5) patch notes = the lab AI's changelog, (6) part goes online with a cocky/funny line.

## 5. File map
```
index.html                 Hub. Renders slots from PW_CHAPTERS; progress bar and suit figure.
sw.js                      Service worker (offline). Bump CACHE when the PRE list changes.
.nojekyll                  Needed so Pages serves everything as-is.
assets/css/shared.css      Palette, buttons, .art-placeholder, toast.
assets/js/chapters.js      THE chapter registry: n, roman, part, people, status ('open'|'locked'), icon, suit zone.
assets/js/store.js         localStorage wrapper. Key "pw.v1": {ch:{1:{built:true,stars:N}}}.
assets/js/icons.js         Inline SVG icons (one per part, plus lock).
assets/art/                Painted art goes here (empty now; see README there).
chapters/ch1/index.html    Holo-file I page: markup for tabs, bonus cards, patch notes.
chapters/ch1/ch1.css       Page styles.
chapters/ch1/story.js      CH1_STORY: panel data (placeholders).
chapters/ch1/toy.js        Monochord toy + challenge. Exposes window.PW_TOY for tests.
chapters/ch1/ch1.js        Tabs, story render, lever toy (window.PW_LEVER), unlock card.
docs/HANDOVER.md           This file.
docs/CHAPTER-PLANS.md      Plans for all 8 chapters (beats, toy, patch notes).
docs/SOURCE-OUTLINE.md     Secondary outline of the book (our own words).
docs/source-notes/         Paraphrased reading notes from the real book (ch1 so far).
tools/PROMPTS.md           Exact image prompts used.
tools/crop_sheet.py        2x2 sheet cropper/compressor.
tools/test_headless.py     Headless Chromium test + screenshots (tools/shots/, git-ignored).
tools/sheets/draft-unapproved/  Exploration art, NOT used.
```
No build step. No external CDNs (keep it that way: offline + privacy).

## 6. How to add chapter N (step by step)
1. **Read the plan** in `docs/CHAPTER-PLANS.md` for chapter N and the notes in `docs/source-notes/` (write a `chN-gamow-notes.md` there if you have the book; paraphrase only).
2. Copy `chapters/ch1/` to `chapters/chN/`. Rename `CH1_STORY` to `CHN_STORY` in `story.js` and in `ch1.js`/`index.html`; change the `<title>`, header text, tabs (keep STORY / TOY / BONUS / PATCH NOTES), and replace the bonus cards and patch notes with the content of chapter N.
3. **Toy:** replace `toy.js`. Keep these conventions: render into `#toy-root`; touch via pointer events with `touch-action:none`; one **win state** that calls `PW_STORE.set(N,{built:true,stars:...})` and dispatches `window.dispatchEvent(new CustomEvent('pw-built'))`; expose a tiny `window.PW_TOY` for tests. In `ch1.js` the id `part-card`, `part-state` and `tab-toy` drive the unlock card; the lever toy is the pattern for a small SVG bonus toy.
4. In `ch1.js` `PW_STORE.built(1)` and `PW_STORE.chapter(1)` use the chapter number: change to N. (Searching for `(1)` and `built(1)` is enough.)
5. **Unlock on the hub:** in `assets/js/chapters.js` set that chapter's `status:'open'`. The hub link target is `chapters/chN/index.html` automatically.
6. Add the new files to the `PRE` list in `sw.js` and bump `CACHE` (e.g. `pw-v2`).
7. Art: only after the style is approved (section 4).
8. Test (section 7), then deploy (section 8).
**Sub-files (the I.1 to I.4 proposal):** put them as `chapters/ch1/` pages (e.g. `ch1-2.html`) or `chapters/ch1/sub2/index.html`; add a small picker on `chapters/ch1/index.html` or make the hub slot open a picker. Keep one `chapters.js` entry per chapter and add `subs:[...]` if you build this; update the hub render and `built` logic accordingly. Ask the owner first how the part should come online.

## 7. How to test
- `pip install playwright` (browsers not required if Chrome exists; the script uses `CHROME` env var, default `/usr/bin/google-chrome`).
- From the repo root: `python3 tools/test_headless.py`. It serves the repo on port 8765, runs at 1024x768 and 768x1024 with touch, checks: 8 slots (1 open, 7 locked), toy snapping (octave/fifth), challenge completion, lever balance, patch notes "ONLINE", hub shows the built state, no horizontal scroll; saves screenshots to `tools/shots/`. It prints `ERRORS: none` and `PASS` on success. **Look at the screenshots**, do not trust asserts alone.
- Audio cannot be heard in headless; the logic is tested, the sound is not. If possible ask the owner to confirm sound on the real iPad (iPads need a tap before audio plays; every pluck is tap-triggered so that is fine; the silent/mute switch can still mute Safari's WebAudio).
- Not tested: real iPad Safari (touch feel, audio, the service worker on iOS).

## 8. How to deploy (GitHub Pages)
- Pages is set to **branch `main`, folder `/` (root)**. `.nojekyll` is present.
- Deploy = `git add -A && git commit -m "..." && git push`. The site updates in about a minute.
- Verify: `curl -sI https://albucur.github.io/physics-workshop/ | head -1` should say 200; open it in headless Chrome.
- Service-worker caching: on a normal visit the old cached copy shows once, and the new one the next load (stale-while-revalidate). When you add files or change `PRE`, bump `CACHE` in `sw.js`.
- If you are in a different GitHub account: fork or transfer the repo (Settings, General, Transfer), then Settings, Pages, "Deploy from a branch", `main`, `/ (root)`. The URL becomes `https://<user>.github.io/<repo>/`. All paths in the site are relative, so nothing else changes; only update URLs in README and this file. If the repo is private, free Pages needs a public repo (or a paid plan).
- Commands used originally: `gh repo create albucur/physics-workshop --public`, then `gh api -X POST repos/albucur/physics-workshop/pages -f 'source[branch]=main' -f 'source[path]=/'`.

## 9. Known issues / gotchas
- Chapter I toy sound: Karplus-Strong buffers are generated on first pluck (a few ms). Very low frequencies are not used (open string = 220 Hz).
- SVG `filter` on a zero-height path renders nothing in Chromium; the string glow is a wider translucent path instead. Avoid `objectBoundingBox` gradients/filters on straight lines.
- The hub's suit figure is a simple placeholder drawn in SVG, to be redesigned (original look) when art style is approved.
- Fonts are system fonts (rounded/condensed stacks); no web fonts to keep it offline and light.
