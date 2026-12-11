# CHANGES: build-ch3b, v11 (on top of build-source v10)

Built locally, NOT pushed. Replace the repo tree with `site-final.tar.gz` (top folder `site/`). Includes everything in v10.
Script: `content-scripts/ch3-script.md` (sha 90e24fd2…). Cache `pw-v11`, build label `build v11`. Admin hash unchanged.

## What's new
- **Chapter III opens** on the hub (Thrust & Flight). Picker `chapters/ch3/index.html` with 6 files; III.4 and III.6 carry a STRETCH chip; III.2–III.6 show IN THE NEXT BUILD (not links yet).
- **III.1 "Three Laws and a Bad Roommate"**, built exactly from the script: 9-panel story, patch notes v3.0–v3.1, part card THRUSTERS Mk I.
  - Toy **Ice Rink Recoil** (`#ice-root`, hook `PW_ICE`): M1 No Scale (weigh a 15/24/40 kg crate from the 1 s ghosts, ±5%), M2 Payload Launch (3.0 ± 0.15 m/s, WALL HIT above 1.0 m/s), M3 Fuel Share (rocket equation, BONUS chip; 2.5 and 5.0 km/s, then MAX 5.99 · NOT ENOUGH, EVER). RUNS LEFT 6 shared by M1+M2, REFILL. Stars as scripted. Vera lines as scripted.
  - Field Test **Float Off** (hook `PW_FT31`): drag tools into a 3-slot throw queue (pointer events, works with touch), direction toggle and speed per throw, GO; 3 stars as scripted.
  - Lab Archive: **Newton vs everyone** (RIVALRY FILE, art a1 + reused p5) and **The units desk** (HOLO-RECORD, a2), unlock with III.1.
  - SOURCE CODE: 5 cards for III.1 (Newton 1, 2, 3; recoil m_A v_A = m_B v_B; rocket rule, BONUS). LAW DECRYPTED fires on the III.1 win.
- **All 51 Chapter III images** (p1–p48, a1–a3) at 576 px, plus sheets/singles in `tools/sheets/ch3-*` and `tools/sheets/ch3-ART-REVIEW.md`. Vera's expression is written per panel and varies (owner t47u).
- **Fonts one size up (+14%)** (owner t48u): every CSS font size converted px → rem (vw parts of clamp() ×1.14); one line in `shared.css` (`html{font-size:114%}`) scales the whole site. Hub tile boxes unchanged.
- **Intro plays only on a fresh load or refresh** (owner t49u): `navigation.type` reload → play; navigate with no same-origin referrer → play; in-game links, Back links, history back/forward and bfcache restores → no intro. `?intro=on` forces it, `?intro=off` skips it.
- **SOURCE CODE tab on every lesson page**, Chapters I–III (owner t53u): `assets/js/sctab.js`. Tab order Ch I: STORY · TOY · SOURCE CODE · PATCH NOTES; Ch II/III: STORY · TOY · SOURCE CODE · FIELD TEST · PATCH NOTES. `data-s` ids unchanged, so `#story/#toy/#field/#patch` links still work; `#code` (alias `#sourcecode`) opens the new tab. Cards ENCRYPTED until the file is done and unlock live on the win; Professor Mode shows all. "Open the full vault" goes to `source/index.html?from=chN/fK`, whose Back returns to that lesson's SOURCE CODE tab (no param: Back to the hub). The hologram's OPEN SOURCE CODE link carries the same return; FILE IT stays on the lesson.
- **SOURCE CODE pop-ups scroll only where needed** (owner t51u/t52u): card detail and LAW DECRYPTED max 88vh/88dvh, title + close pinned, body scrolls inside (touch momentum, overscroll contained, page behind locked), "MORE BELOW ▾" fade only when content overflows (JS toggles `.more`), wide equations scroll sideways only when wider than their box.
- **Portrait kept**: the five tabs fit one row at 768 px (stars and ✓ become a corner badge; tighter letter-spacing on narrow screens).
- `store.js`: `chapterDone(n)` uses a required-files list `REQ={2:[1,2,3,4],3:[1,2,3,4,5,6]}` (STRETCH cut: 3:[1,2,3,5]).
- Professor Mode: console covers Chapter III (titles, counts 0–6, jump links to the built files only); build label v11.

## Files
New: `chapters/ch3/{index.html,ch3.css,ch3lib.js}`, `chapters/ch3/f1/{index.html,story.js,toys.js,field.js}`, `assets/js/sctab.js`, `assets/art/ch3/*` (52 incl. spare), `docs/style/ref-swatch-suit.jpg`, `tools/sheets/ch3-*`, `tools/prompts-ch3/used/*`, `tools/test_v11.py`, `tools/overflow.js`.
Changed: `assets/css/*.css`, `admin/admin.css`, every page's inline font sizes (px → rem), `assets/js/{store.js,chapters.js,intro.js,sourcecode.js,sourcecode-data.js,admin.js,admin-console.js}`, `archive/{index.html,records.js}`, `source/index.html`, `chapters/ch1/f1–f4/{index.html,fN.js}`, `chapters/ch2/{ch2lib.js,f1–f4/index.html}`, `sw.js` (pw-v11 + Chapter III files), `PATCH-LIST.md`, `STATUS.md`.
Deviation from the script: III.1 uses the shared `ch3lib.js` + `ch3.css` (as Chapter II does) instead of separate `f1.css`/`f1.js`, and the toy draws on a canvas instead of an SVG.
