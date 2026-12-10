# HANDOVER v2: Physics Workshop ("Build the Suit")

Written for a bot with **zero context**: no chat history, no memory of the previous computer, no access to the owner's accounts or vault. **The repo is the source of truth**; the portable zip `physics-workshop-handover-v2.zip` (made 2026-12-10) holds a snapshot of the repo plus the reference images that are deliberately NOT in the public repo (the two canonical Avram likeness images, `refs/`). If the zip and the repo differ, trust the repo (newer). This v2 replaces v1: everything that was queued in `PENDING-HANDOVER-NOTES.md` is merged here, in `SCRIPT-PIPELINE.md`, `STYLE-FINGERPRINT.md` and `CHAPTER-PLANS.md`.

- Live site: https://albucur.github.io/physics-workshop/
- Repo: https://github.com/albucur/physics-workshop (public; GitHub Pages from `main` / root)
- State described here = code commit **bd0e308** ("Lab Archive: Chapter I records ..."). The handover-v2 doc commit comes right after it; `git log -3` shows both. The zip's root `00-README-INVENTORY.md` states the exact commit it was cut from.

## 0. First 30 minutes (quick start)
1. (2 min) Read this file's sections 1 to 3, then `docs/CHAPTER-PLANS.md` "Chapter I status" and the checklist.
2. (3 min) Run the site: `cd <repo> && python3 -m http.server 8000`, open http://localhost:8000/. Click through hub, Chapter I, I.1 to I.4, the Lab Archive. (Progress is in localStorage; use the hub's small "reset" button or clear `pw.v1` to replay. Chapter I's archive records only open after I.1 to I.4 are done.)
3. (5 min) `pip install playwright` (+ Chrome at `/usr/bin/google-chrome`, or set `CHROME=`), run `python3 tools/test_headless.py`; expect `ERRORS: none` and `PASS`. Look at `tools/shots/*.png`.
4. (5 min) Read `docs/STYLE-FINGERPRINT.md` and open the reference art: `refs/` (zip only: both Avram canonicals), `docs/style/` (swatch + Vera/Avram model sheets), `tools/sheets/ch1-I1..archive` (approved sheets).
5. (5 min) Read `docs/SCRIPT-PIPELINE.md` (the method) and skim `chapters/ch1/f4/` (the newest sub-file: `index.html`, `story.js`, `toys.js`, `f4.js`) as the code template.
6. (5 min) Check your tools: an image generator that accepts reference images and 4:3 output (see `tools/PROMPTS_V3.md`), git + a GitHub login for the target account (section 10), and a browser the OWNER can sign in with for Kindle (section 9).
7. (5 min) Confirm the next job with the owner: Chapter II needs the book text (section 9); until then only polish/review work is possible (section 11).
Never put credentials (Amazon, GitHub tokens) in the repo, this file or the zip.

## 1. What this is
A booklet-style web experience for the owner's son **Avram (14, iPad Safari)** that translates George Gamow's *The Great Physicists from Galileo to Einstein* (Dover; 8 chapters, each on one or two figures; playful, biographical) into **"Build the Suit"**: an inventor's lab where each chapter unlocks a suit part. It is **not a teaser**: the aim is to get ALL the book's content (physics ideas, history, biographies) across, edgy and funny, never schoolish. What doesn't fit the suit goes to the **Lab Archive**.
Avram plays drums and volleyball, has blue-streaked hair, plays video games and likes online word/puzzle games; he is the hero. The owner (his father, "Alex") is token/usage-conscious (see decisions).
Static HTML/CSS/JS only: no build step, no CDNs, works offline (service worker), touch-first.

## 2. Decisions made by the owner (chronological, all 2026-12-10)
| # | Decision / instruction |
|---|---|
| 1 | Translate the book, don't tease it: workshop where chapters unlock suit parts; each file = painted comic story + ONE toy + patch notes. |
| 2 | Hosting: GitHub Pages, repo `albucur/physics-workshop`, public (free Pages needs public). The owner said public-repo concerns can be IGNORED for now: a GitHub Pro upgrade is coming (then it can go private with Pages). |
| 3 | Look = the **"Holo Lab"** swatch, refined to v2: a *little less dark* than the first try (brighter dusk city lab, cyan holograms + warm amber accents, anime/game-cinematic). The owner rejected a reference video's look (all one blue, too dark). |
| 4 | Tone: **Iron-Man-film atmosphere and humour** (swagger, banter, self-deprecation) **without ever naming or copying it**: never write Iron Man, Stark, Marvel, Pepper, Jarvis, "arc reactor"; no logos; no badge or circle on the suit's chest; the suit is an original red-and-silver armor. |
| 5 | **Edgy**, never schoolish. Humour carries a fact or a feeling. |
| 6 | Cast: **Avram** (hero, inventor) + **VERA** ("as in very done with his nonsense"): the owner asked for a teen-appropriate assistant in the spirit of a movie's sharp, stylish assistant, but she is a peer character: witty, dry, never romantic, flirty or sexualised. She keeps him on task, delivers facts, smiles RARELY (one rare half-smile at the end of each file). |
| 7 | Cover ALL of the book's content (core physics, history, bios), close to Gamow's facts and jokes but paraphrased and sharpened. Things that don't fit the suit go to the **Lab Archive** (rivalry files, deleted scenes, holo-records, cold cases). |
| 8 | **Patch notes** (people as versioned software changelogs) are a core recurring format; the owner loves them. |
| 9 | Chapter I is split into 4 sub-files; every sub-file = story + one toy + patch notes + a suit module. |
| 10 | **One sub-file at a time**, lean builds, regenerate art only for real defects, no 15-prompt sagas (the owner monitors usage). Approve styles before bulk art. |
| 11 | Avram's likeness: ALWAYS pass both canonical reference images (+ swatch + model sheets) for lab art; NEVER pass them in historical-only sheets (face leakage). |
| 12 | Kindle: Amazon blocks automated password entry; the owner signs in BY HAND; then a browser agent reads page by page and writes paraphrased notes. |
| 13 | Pulley toy in I.2 was "thin": redrawn chunky (done). Archimedes must be white-grey haired everywhere (done: p16 redone). |
| 14 | Patch-note numbering is ONE continuous sequence across files (see section 3). |
| 15 | The duck on Marcellus' deck in panel p25 is a happy accident: **KEEP IT** as a joke. |
| 16 | The handover pack was frozen until the owner said so; now unfrozen and this v2 is the result. |
| 17 | Chapter I archive: build "Hypatia" (deleted scene) and "26,000-year wobble" (cold case, filed for Newton). Eratosthenes was DROPPED (not in the book). **Any outside-the-book extra must be marked "BONUS, NOT IN THE BOOK".** |
| 18 | Chapter II (Galileo) and beyond need the next part of the book, which needs the owner's Kindle sign-in. |

## 3. CURRENT STATE
**Built and live** (all tested headless at 1024x768 and 768x1024; NOT tested on a real iPad, so touch feel, audio and the mute switch are unverified).
- **Hub** `index.html`: CSS-drawn workshop wall (not painted yet), 8 slots from `assets/js/chapters.js` (I open, II to VIII locked), suit figure + progress, link to the Lab Archive. Chapter I shows "built" ONLY when all four files are done (`PW_STORE.chapterDone(1)`).
- **Chapter I picker** `chapters/ch1/index.html`: 4 cards, all playable (I.1 to I.4), each with an image and a "DONE" state. `chapters/ch1/preview.html?f=2|3|4` just redirects to the real files (legacy).
- **I.1 "Strings & Atoms"** `chapters/ch1/f1/` (Pythagoras, Democritus, origin legends): 9 panels p1-p9; toy = **monochord** (WebAudio, drag the bridge, snaps to 2:1 / 3:2 / 4:3, 3-mission "lock it in" challenge; hook `window.PW_TOY`); suit module **Acoustic Sensors Mk I**; patch notes **v0.1-v0.3**. Completion sets `ch[1].built=true`.
- **I.2 "The Old Rulebook & the Lever"** `f2/` (Aristotle, Archimedes' lever and pulleys): 8 panels p10-p17; toys = **lever** (drag the pivot to balance 6 kg vs 2 kg; `PW_LEVER`) and **pull the ship** (chunky block-and-tackle SVG: 1 / 2 / 6 rope strands, work = force x distance; `PW_PULLEY`; launching sets `subs[2]`); module **Servo Arms Mk I**; patch notes **v0.4-v0.7**.
- **I.3 "Eureka! & the War Machines"** `f3/` (buoyancy, crown, screw, Syracuse siege, Archimedes' death, Cicero): 11 panels p18-p28; toy = **crown-fraud tester** (equal-mass gold, silver, crown dropped in a brim-full tank; spill = mass/density; verdict; optional extra round to guess the silver %; `PW_CROWN`; sets `subs[3]`); module **Ballast / Water-Landing Mk I**; patch notes **v0.8-v0.11**.
- **I.4 "Alexandria Mirror Lab"** `f4/` (Alexandria, Hipparchus, Heron, mirrors, Ptolemy, Hypatia; Chapter I wrap): 8 panels p29-p36; toy = **Ptolemy's refraction rig** (his real angle table; log 3 pairs; choose the steady ratio: sin/sin about 1.3, not angle/angle; `PW_REFR`; sets `subs[4]`); module **Optics HUD Mk I**; patch notes **v0.12-v0.16**; a "CHAPTER I COMPLETE" banner when all four are done. The wrap panel says Chapter II (Galileo) needs the next part of the book.
- **Lab Archive** `archive/index.html` + `archive/record.html` + `archive/records.js`: 14 planned records (chapters I to VIII; the Eratosthenes one was dropped) of which **2 are built** (both Chapter I; they open when Chapter I is done): `COLD CASE` "The 26,000-year wobble" (id `wobble`: Hipparchus' 1,080 stars, precession; status OPEN, assigned to Newton, due Chapter III) and `DELETED SCENE` "The last teacher of Alexandria" (id `hypatia`: the emotional close of Chapter I; the mob of AD 415 and the libraries are told in one caption, nothing drawn). Others are sealed placeholders. Art `assets/art/ch1/a1..a6.jpg`.
- **Patch-note numbering** (one continuous sequence): I.1 v0.1-v0.3, I.2 v0.4-v0.7, I.3 v0.8-v0.11, I.4 v0.12-v0.16. Chapter II starts at v0.17 (or follow the owner's "v2.0 Galileo" joke: decide, keep it consistent; the Aristotle notes already promise "patch incoming: v2.0 Galileo (Chapter II)").
- **Offline:** `sw.js`, cache `pw-v6`, stale-while-revalidate; `PRE` lists every file (art `p1..p36`, `a1..a6`).
- **Art in repo:** 36 story panels + 6 archive panels (576x428 JPEG), model sheets, swatches, all source sheets (`tools/sheets/`).
- **Tests:** `tools/test_headless.py` covers hub (including "not built after I.1 only" and "built after all four"), picker (4 play), I.1 to I.4 (panel counts, images load, toys, patch cards), the archive (2 open records, sealed state with fresh storage), no horizontal scroll.

**Not done / next:** Chapters II to VIII (need the book text; section 9 and 11); painted hub art (the hub is CSS); real-iPad check; suit figure on the hub is a CSS placeholder and doesn't show the Chapter I modules; Chapter I's Lab Archive pays off in Chapter III (close the wobble case).

## 4. Data model and code conventions
- Progress: localStorage key `pw.v1` = `{ch:{ "1":{built:true, subs:{2:true,3:true,4:true}} } }` (`assets/js/store.js`). `PW_STORE.built(n)`, `PW_STORE.chapter(n)`, `PW_STORE.set(n,patch)`, `PW_STORE.chapterDone(n)`. For chapter I, `built` = I.1 done and `subs[2..4]` = I.2 to I.4; `chapterDone(1)` needs all four. For chapters with several sub-files, generalise `chapterDone` to "all `subs` of that chapter" (list the sub-file count per chapter in `chapters.js`); chapter II+ with ONE toy per sub-file should use the same `subs` model (I.1's `built` flag is a legacy of the pilot).
- Completion event: toys set progress then `window.dispatchEvent(new CustomEvent('pw-built'))`; each file's `fK.js` listens and updates its patch-notes part card.
- Per sub-file folder `chapters/chN/fK/`: `index.html` (tabs STORY / TOY / PATCH NOTES; patch notes are static HTML), `fK.css`, `fK.js` (tabs, story renderer, unlock card), `story.js` (`window.CHN_IK_STORY=[{img,alt,lines:[['n'|'a'|'v',text]]}]`), `toys.js` or `toy.js`.
- Archive records: `archive/records.js` (`window.ARCHIVE_RECORDS[id]={type,title,sub,panels:[{img,alt,lines}]}`), list array `R` in `archive/index.html` (`[chapter,type,title,hook,id?]`; an id that exists and an unlocked chapter = open link).
- Every toy exposes a `window.PW_*` test hook; toys are touch-first (pointer events, `touch-action:none`, 44+ px targets), plain SVG/canvas, no libraries, under ~250 lines.
- Speaker tags: `n` lab console/narrator (italic small), `a` Avram, `v` Vera.
- All paths are relative, so the site works from any sub-path.

## 5. Cast and voice guide
**Hard rules:** never name or allude to Iron Man, Stark, Marvel, Pepper, Jarvis, "arc reactor" etc. No logos. Vera is teen-appropriate: witty and stylish, never romantic or sexualised. Everyone's jokes carry a fact or a feeling.

**VERA** (~17, sharp, stylish, navy blazer, tablet). Dry, deadpan, quick; competent and almost always right; roasts Avram when he earns it; secretly proud of him and lets it slip rarely (one rare half-smile per sub-file, at the end). Short sentences. Understatement. Never gushes, no exclamation marks except sarcastically. Keeps him on task, delivers the facts.
Sample Vera lines (match this voice):
1. "Your suit has no ears. You built a very expensive mannequin that can't hear a doorbell."
2. "It's a flaw. Sit."
3. "Please never say that out loud again."
4. "He invented physics. Different thing."
5. "Write that on a chemistry exam and enjoy your F."
6. "You called nothing. A man with a string called it 2,500 years ago."
7. "...Fine. Nice work." (the rare smile line)
8. "I've read the plan. The plan has a fire in it. Why does the plan have a fire in it?"
9. "Statistically, you are the weakest component of this lab."
10. "That's not a theory, that's a vibe."
11. "I'm not saying you're wrong. I'm saying the universe disagreed in 1687."
12. "Aristotle was confident for two thousand years. Confidence is not data."
13. "Spare me the TED talk. What does the suit do?"
14. "It isn't a plot twist, it's a loss." (the serious register, Hypatia record)

**AVRAM** (14, swagger + self-deprecation; drummer/gamer/volleyball analogies; confident, funny, wrong sometimes, owns it).
1. "It's a minimalist design choice." 2. "Greece had the best accidents." 3. "So electricity is basically sheep static." 4. "Half the string, double the pitch. It's double-time, but for notes." 5. "Honestly? Iconic." 6. "Rude. And accurate." 7. "So gold is just iron plus extra fire atoms. I'll be rich by Friday." 8. "Ears. Called it." 9. "Respect, though." 10. "In my defense, the first prototype only exploded a little." 11. "That's a hard counter. Like a spike into an empty block." 12. "Okay, that one's on me. Moving on." 13. "A rope. They ran from a rope." 14. "A wobbling top. I can do that."

**Lab console / narrator** (text only, small, ironic, capitals for status lines): "SENSOR STATUS: ONLINE." "WARNING: HUBRIS LEVELS ELEVATED." "CASE STATUS: OPEN. ASSIGNED TO: NEWTON." Historical scenes open with one dated line ("~550 BC. Pythagoras. One string, one weight, one extremely good ear.").
**Register changes:** the cast may go quiet and serious for a tragedy (Archimedes' death, Hypatia): no jokes at the person's expense, no gore, Avram stops joking and Vera is gentle.
**DO:** captions 2 to 4 short lines (about 40 words per panel); one joke per panel max; keep the book's own jokes (paraphrased); show cause and effect; analogies from drums, volleyball, gaming, phones; make history human (feuds, flops, stubbornness); Avram wrong, Vera correct; end each file with the rare smile and a NEXT line.
**DON'T:** quote the book at length; lecture; moralise; use brand names or movie catchphrases; put text in art; draw a badge on the suit; make Vera gushy or flirty; invent false history; put the kid's surname, school or location anywhere.

## 6. Art in one page (full rules in `docs/STYLE-FINGERPRINT.md`, prompts in `tools/PROMPTS_V2.md` and `tools/PROMPTS_V3.md`)
- 4:3 sheets, 2x2 quadrants, cropped to 576 px panels. Lab sheets pass the two Avram canonicals + swatch-v2 + Vera sheet + Avram sheet. Historical sheets pass ONLY a historical style crop.
- Describe quadrants as "panel one/two/three/four" and say "NO labels, NO captions, NO text".
- No text in art, no chest badge, no gore.
- Reference files and where they are: section 7.

## 7. Reference files, character files and the zip layout
In the **repo** (public): `docs/style/holo-lab-swatch-v2-approved.jpg` (THE style reference), `docs/style/ref-hist-pythagoras.jpg` (historical-only style ref), `docs/style/holo-lab-swatch.jpg` (v1, rejected), `docs/style/characters/vera-model-sheet.jpg`, `docs/style/characters/avram-lab-model-sheet.jpg`, `tools/sheets/**` (every source sheet, rejected and draft ones included), `tools/crop_sheet.py`.
In the **zip only** (not in the public repo): `physics-workshop/refs/avram-arena-drums.png` and `avram-bunk-stretch.png` (the two CANONICAL Avram likenesses: pass BOTH every time Avram appears in a lab sheet), `avram-ref-earlier-supporting.png` (supporting only), `swatch-v2.jpg`, `ref-hist-pythagoras.jpg` (duplicates of the repo copies, for convenience), and `art-sources/` (full-size model sheets and I.1 sheets). If you only have the repo, STOP and ask the owner for the canonicals; never redraw Avram from a description.
Zip layout: `00-README-INVENTORY.md` (this inventory), `physics-workshop/` (repo snapshot WITHOUT `.git` and `tools/shots`, plus `refs/` and `art-sources/`). To redeploy: unzip, `git init`, add the new remote, push (section 10). Keep `refs/` and `art-sources/` out of any public repo (add them to `.gitignore`).

## 8. File map
```
index.html                  Hub (slots from assets/js/chapters.js, suit figure, progress, archive link)
sw.js                       Service worker. Add new files to PRE, bump CACHE (now pw-v6)
.nojekyll                   Required for Pages
archive/index.html          Lab Archive list (array R); records.js + record.html = built records
assets/css/shared.css       Palette, buttons, .art-placeholder, toast
assets/js/chapters.js       Chapter registry (status open|locked, part name, suit zone, icon)
assets/js/store.js          localStorage "pw.v1" (built, subs, chapterDone)
assets/js/icons.js          SVG icons (sound, wave, target, rocket, heat, repulsor, clock, chip, atom, lock)
assets/art/ch1/p1..p36.jpg  Story panels (p1-9 I.1, p10-17 I.2, p18-28 I.3, p29-36 I.4); a1..a6 = archive panels
chapters/ch1/index.html     Chapter I picker (SUBS array: href, img, state)
chapters/ch1/preview.*      Legacy redirect to f2/f3/f4
chapters/ch1/f1..f4/        Sub-files (see section 4)
docs/HANDOVER.md            This file
docs/SCRIPT-PIPELINE.md     Book -> chapters method (steps A to G) + worked example + chapter II to VIII runbook
docs/STYLE-FINGERPRINT.md   Art style, refs, prompt blocks, lessons
docs/CHAPTER-PLANS.md       Plans, patch-note drafts, coverage checklists, archive plan
docs/PENDING-HANDOVER-NOTES.md   Now just a pointer (merged here)
docs/SOURCE-OUTLINE.md      Secondary outline of the book (our words)
docs/source-notes/          Paraphrased reading notes (ch1 complete; ch2-8 TODO)
docs/style/                 Swatches + characters/ (model sheets)
tools/PROMPTS.md            First-era prompts (superseded). PROMPTS_V2.md = I.1 + model sheets. PROMPTS_V3.md = I.2-I.4 + archive
tools/crop_sheet.py         2x2 sheet cropper
tools/test_headless.py      Headless test + screenshots (tools/shots is git-ignored)
tools/sheets/               ch1-I1..I4, ch1-archive (approved sheets), rejected/, draft-unapproved/
refs/README.md              Where the private refs live (zip only)
```

## 9. Getting the book text (needs the owner; no credentials in the repo)
Chapters II to VIII have only `docs/SOURCE-OUTLINE.md` (a secondary outline) until someone reads the book. The book is on the owner's Kindle account.
1. Use **Kindle Cloud Reader** (https://read.amazon.com) in a browser the bot can drive. **The new bot needs its own browser/desktop access**; it cannot reuse the previous bot's session.
2. Amazon blocks automated password entry. So ask the owner to **sign in by hand** in that browser (they type the password and any 2FA code themselves; hand over the screen if needed). Do not try to bypass or re-enter it. Never store the password, cookies or tokens in files.
3. Once signed in, a browser agent reads **page by page** (next page; Kindle shows locations at the bottom). Chapter I took locations 64 to 441 of 5721.
4. Write **paraphrased notes only** to `docs/source-notes/chN-gamow-notes.md` (public repo + copyright: no pasted text, no long quotes). Format: header (chapter, locations, "paraphrase only"), numbered items (who/what/when, key idea, anecdotes/jokes in short paraphrase, numbers, figures, Gamow's tone). Mark uncertainty with "(check)".
5. If access is impossible, plan from `SOURCE-OUTLINE.md` and mark everything "verify against the book".

## 10. Deploy and account migration
- Deploy = `git add -A && git commit -m "..." && git push` (branch `main`). Pages updates in about a minute. Verify: `curl -sI https://albucur.github.io/physics-workshop/ | head -1` (expect 200), then open the changed pages in a headless browser against the LIVE URL.
- Git commits on the original box used `-c user.name=albucur -c user.email=albucur@users.noreply.github.com`.
- Current account: **albucur** (GitHub CLI `gh` was logged in with repo + workflow scopes). Original setup: `gh repo create albucur/physics-workshop --public`, then `gh api -X POST repos/albucur/physics-workshop/pages -f 'source[branch]=main' -f 'source[path]=/'`.
- **New account:** (a) transfer the repo (Settings, General, Transfer), or (b) create a new public repo and push this one (`git remote set-url origin ...; git push -u origin main`), then Settings, Pages, "Deploy from a branch", `main`, `/ (root)`. The URL becomes `https://<user>.github.io/<repo>/`; update URLs in README and this file. The new bot needs its own GitHub login (the owner must authorise it; no tokens in files).
- When the owner has GitHub Pro the repo can be made private; Pages still works from a private repo on a paid plan.
- Service worker: visitors see the previous version once, then the update. Bump `CACHE` whenever `PRE` changes.

## 11. Next steps (suggested order)
1. **Owner signs in to Kindle** (section 9); read Chapter II (Kepler, Galileo); write `source-notes/ch2-gamow-notes.md`; then follow `SCRIPT-PIPELINE.md` (beat sheet, checklist, sub-files, archive records). Build ONE sub-file at a time.
2. Generalise `PW_STORE.chapterDone` and the hub for chapters with several sub-files (section 4). Decide chapter II's picker and whether the hub suit shows modules.
3. Close the Chapter I archive hooks: in Chapter III (Newton), solve the "26,000-year wobble" cold case (stamp CASE CLOSED).
4. Paint the hub (the Holo Lab swatch as a banner/wall) and replace the CSS suit figure with an original suit illustration; show Chapter I's four modules on it.
5. Real iPad Safari check by the owner or a device: touch feel, audio (WebAudio monochord; the mute switch silences it), service-worker update.
6. Optional polish: redo the Marcellus panel only if the owner asks (the duck is staying); replace the I.1 imperfect panels (p1 Avram sulky, p5 no string hologram) if wanted.
7. Fold new lessons into this pack as you go (or into a new `PENDING-HANDOVER-NOTES.md`, merged later).

## 12. Lessons learned (merged from the build)
- **Historical-only sheets** with a single historical style ref stop Avram's face/hair leaking onto historical figures (happened to Democritus; fixed; worked for I.2 to I.4 and the archive).
- **"Panel one/two" + "NO labels"** stops the image tool printing "TOP-LEFT"-style words on the sheet (I.3). If it happens anyway: crop 44 px off the top of each quadrant and trim the width to keep 4:3.
- **Say "a person, not an animal"** when a human must appear (a dog replaced the shepherd once).
- **Consistency of recurring historical figures:** state hair/beard in words and pass a good panel as a ref; regenerate ONLY the off quadrant (Archimedes' hair).
- **Crop rules:** 2x2 sheet 1152x864 -> trim gutters (W//170, min 6 px) -> resize to 576 wide, JPEG q80; keep the sheet in `tools/sheets/<file>/`; look at every panel before writing captions; expect to use about 8 of 12 quadrants; spare quadrants are listed in PROMPTS_V3 and are reusable (the archive reused 2).
- **Teen-safe handling:** comic nudity gag solved by a barrel lid and amphora; deaths (Archimedes, Hypatia) are calm, cause told in one caption, no gore.
- **The duck** (p25) stays.
- **Screenshots:** the sticky tab bar overlaps element/full-page screenshots (artifact only, not a layout bug).
- **SVG arcs:** the sweep flag decides the side of the normal; check angle arcs visually (the I.4 air-side arc was first drawn on the wrong side and fixed by mirroring the end point).
- **Hidden attribute vs CSS:** `.banner{display:flex}` overrides `hidden`; add `.banner[hidden]{display:none}` where used.
- **Test hooks** (`PW_TOY`, `PW_LEVER`, `PW_PULLEY`, `PW_CROWN`, `PW_REFR`) keep headless tests deterministic; keep adding one per toy.
- **Local checkout can lag origin** if another process touches the box: `git fetch && git status` first, and diff before any `reset --hard`.
- **Physics notes worth keeping:** an equal-mass gold/silver alloy spills a volume that is exactly linear in the silver mass fraction; Ptolemy's table has sin(i)/sin(r) about 1.25 to 1.34 (steady) while i/r climbs 1.25 to 1.6.

## 13. Public repo and privacy
The repo is public (see decision 2). Book material is paraphrased and short. The canonical Avram refs are NOT in the repo (zip only). The model sheets and panels in the repo show a fictionalised Avram; no surname, school or location anywhere. To reduce exposure later: go private with Pages on Pro, or host the static folder elsewhere.

## 14. Known issues
- Minor panel imperfections accepted: p1 Avram looks sulky; p5 no string hologram; the archive city-at-night panel (a2) is still mostly lit (the caption carries "lamps going out").
- Hub art and suit figure are CSS placeholders.
- Chapters II to VIII plans in `CHAPTER-PLANS.md` come from a secondary outline: verify against the book before building.
- No real-iPad testing yet.
