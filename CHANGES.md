# CHANGES: Chapter II build + intro + save code

Base: albucur/physics-workshop main @ 50e9af5. Built locally, NOT pushed. Replace the repo tree with `site-final.tar.gz` (top folder `site/`).

## What's new
- **Chapter II "Targeting & Trajectory" is open** (hub slot II, left-arm zone). Four holo-files, any order (open selection), each with STORY · TOY · FIELD TEST (optional, stars) · PATCH NOTES.
  - II.1 The Sky's Rulebook: toy Fit the Planet (hook `PW_ORBIT`), Field Test The Moon Roster (`PW_FT21`).
  - II.2 Slow-Motion Gravity: toy Ramp & Water Clock + pulse timer (`PW_RAMP`), Field Test Cliff Rescue (`PW_FT22`).
  - II.3 Shots & Ships: toy Target Lock (`PW_TARGET`), Field Test Mail Drop (`PW_FT23`).
  - II.4 The Star Messenger: toy Night Shift at the Eyepiece (`PW_SKY`), Field Test Night Watch (`PW_FT24`). Chapter-complete banner here.
- **Lab Archive:** 9 Chapter II records (each opens when its file is done); 3 old Chapter II placeholder rows replaced; rubber stamps (LEGEND/CONFIRMED/UNSURE) render on records and story panels; record sealing is per file.
- **Suit plan:** chapters.js zones per SUIT-PLAN (Core moves to the spine; helmet zone added); chest circle removed from the hub suit; banned wording removed (icon key `repulsor` replaced by `coil`; new `core` icon; old docs untouched).
- **Intro:** 40 s, 8 shots, title card on the first frame, plays every visit, SKIP, ♪ sound toggle (on by default, remembered in `pw.ui.v1`, audio starts on the first tap), ENTER THE WORKSHOP from 37.2 s. `?intro=off` skips it (tests). Avram's line a2 left out.
- **Save code (hub only):** SAVE / RESTORE → SUIT LOG panel. Format `PWS1.<base64url JSON {p,t,v}>.<CRC-32 first 6 hex>`, includes a timestamp (`t`, unix seconds). Merge (keep the best) by default, Replace with confirm, UNDO via `pw.v1.bak`. Vera copy per INTRO-AND-SAVE.md 2.5.
- **store.js:** `sub()`, `best()`, `raw()`, `write()`, `backup()`, `restoreBackup()`; `chapterDone(n)` generalised (II needs subs 1–4). Key `pw.v1` unchanged and compatible.
- **sw.js:** cache `pw-v7`, Chapter II + intro files precached; intro audio is not intercepted (Safari range requests).
- Chapter I: only the I.4 "needs the next part of the book" lines changed to point at Chapter II.

## Added files (116)
- `assets/css/intro.css`
- `assets/css/save.css`
- `assets/js/intro.js`
- `assets/js/save.js`
- `assets/js/savepanel.js`
- `chapters/ch2/ch2.css`
- `chapters/ch2/ch2lib.js`
- `chapters/ch2/f1/field.js`
- `chapters/ch2/f1/index.html`
- `chapters/ch2/f1/story.js`
- `chapters/ch2/f1/toys.js`
- `chapters/ch2/f2/field.js`
- `chapters/ch2/f2/index.html`
- `chapters/ch2/f2/story.js`
- `chapters/ch2/f2/toys.js`
- `chapters/ch2/f3/field.js`
- `chapters/ch2/f3/index.html`
- `chapters/ch2/f3/story.js`
- `chapters/ch2/f3/toys.js`
- `chapters/ch2/f4/field.js`
- `chapters/ch2/f4/index.html`
- `chapters/ch2/f4/story.js`
- `chapters/ch2/f4/toys.js`
- `chapters/ch2/index.html`
- `assets/art/ch2/` (46 files): a1.jpg, a2.jpg, a3.jpg, a4.jpg, a5.jpg, a6.jpg, a7.jpg, a8.jpg, a9.jpg, p1.jpg, p10.jpg, p11.jpg, p12.jpg, p13.jpg, p14.jpg, p15.jpg, p16.jpg, p17.jpg, p18.jpg, p19.jpg, p2.jpg, p20.jpg, p21.jpg, p22.jpg, p23.jpg, p24.jpg, p25.jpg, p26.jpg, p27.jpg, p28.jpg, p29.jpg, p3.jpg, p30.jpg, p31.jpg, p32.jpg, p33.jpg, p34.jpg, p35.jpg, p36.jpg, p37.jpg, p4.jpg, p5.jpg, p6.jpg, p7.jpg, p8.jpg, p9.jpg
- `assets/art/intro/` (5 files): einstein.jpg, galileo.jpg, lab.jpg, newton.jpg, suit.jpg
- `assets/audio/intro/` (10 files): a1.mp3, a3.mp3, a4.mp3, music.mp3, v1.mp3, v2.mp3, v3.mp3, v4.mp3, v5.mp3, v6.mp3
- `tools/prompts-ch2/` (16 files): H0.txt, H1.txt, H2.txt, H3.txt, H4.txt, H5.txt, H6.txt, L1.txt, L2.txt, L3.txt, L4.txt, L5.txt, L6.txt, L7.txt, panels.json, sheets.json
- `tools/sheets/ch2-H0/` (2 files): galileo-model.jpg, sheet.jpg
- `tools/sheets/ch2-H1/` (1 files): sheet.jpg
- `tools/sheets/ch2-H2/` (1 files): sheet.jpg
- `tools/sheets/ch2-H3/` (1 files): sheet.jpg
- `tools/sheets/ch2-H4/` (1 files): sheet.jpg
- `tools/sheets/ch2-H5/` (1 files): sheet.jpg
- `tools/sheets/ch2-H6/` (1 files): sheet.jpg
- `tools/sheets/ch2-L1/` (1 files): sheet.jpg
- `tools/sheets/ch2-L2/` (1 files): sheet.jpg
- `tools/sheets/ch2-L3/` (1 files): sheet.jpg
- `tools/sheets/ch2-L4/` (1 files): sheet.jpg
- `tools/sheets/ch2-L5/` (1 files): sheet.jpg
- `tools/sheets/ch2-L6/` (1 files): sheet.jpg
- `tools/sheets/ch2-L7/` (1 files): sheet.jpg

## Changed files (9)
- `archive/index.html`
- `archive/record.html`
- `archive/records.js`
- `assets/js/chapters.js`
- `assets/js/icons.js`
- `assets/js/store.js`
- `chapters/ch1/f4/index.html`
- `index.html`
- `sw.js`

## Removed files (0)
- none
