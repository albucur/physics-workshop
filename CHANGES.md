# CHANGES: build-source, v10 (against main 88cfd10, build v9)

Built locally, NOT pushed. Replace the repo tree with `site-final.tar.gz` (top folder `site/`).
Script: `content-scripts/SOURCE-CODE.md` (book-notes `docs/content-scripts/`).

## What's new
- **SOURCE CODE**, the vault of laws the universe runs on (owner t41u/t42u). 22 cards for Chapters I and II: 16 laws, 4 propositions, 2 DEPRECATED (Aristotle). Data in `assets/js/sourcecode-data.js`.
  - **LAW DECRYPTED** hologram on the lesson page the first time a lesson is completed (CSS hologram, scanlines; one dry Vera line; FILE IT flies the cards away; reduced-motion safe). No story, toy or Field Test content changed: it listens for the existing `pw-built` event.
  - **Vault** at `source/index.html`, reached from a new SOURCE CODE bar under the Lab Archive bar on the hub (tile boxes unchanged). Grouped by chapter, topic chips (All, Sound, Forces, Fluids, Light, Motion, Orbits, Matter), counter, scrambled ENCRYPTED tiles for locked cards.
  - **Card**: plain sentence, real typeset equation, tap-a-symbol legend (meaning + SI unit, highlights in the equation and on 44 px chips), worked example with the game's own numbers, who and when, limits / patched later, BONUS lines.
  - **MATH TOOL: sine** (owner t43u): tap `sin` in an equation or its chip: right triangle with draggable angle handle (finger or slider), opposite and hypotenuse highlighted, `sin θ = opposite / hypotenuse` typeset, live value, one line of intuition. Reusable component (`PW_SCX.TOOLS`), cos and tan can be added.
  - `eqFull` "full version" slot on every card (filled for string pitch, Snell's law, Kepler 3 with G and M, pendulum, parabola); no toggle shown yet; label in one constant `PW_SC_FULL_LABEL`.
  - Unlock = existing progress (`ch[1].built` for I.1, otherwise `ch[N].subs[k]`). Professor Mode opens every card; the write guard still blocks writes (no hologram when nothing was written).
- **KaTeX 0.16.47 vendored** (`assets/vendor/katex/`, MIT licence included; woff2 fonts only, CSS trimmed to them). Works fully offline.
- **Patch #14:** admin password changed; hash in `assets/js/admin.js` regenerated from `PW_ADMIN_PASSWORD` (password itself never in files). Build label now `BUILD V10`.
- **sw.js** cache bumped to `pw-v10`; vault, engine, KaTeX and its 20 fonts precached.

## Changed files (15)
- `index.html` (SOURCE CODE bar), `sw.js`, `assets/js/admin.js` (hash, build label)
- `chapters/ch1/f1..f4/index.html`, `chapters/ch2/f1..f4/index.html` (load KaTeX + SOURCE CODE scripts after admin.js)
- `CHANGES.md` (this file), `PATCH-LIST.md`, `STATUS.md`

## Added files
- `source/index.html`, `assets/js/sourcecode.js`, `assets/js/sourcecode-data.js`, `assets/css/sourcecode.css`
- `assets/vendor/katex/` (katex.min.js, katex.min.css, LICENSE.txt, 20 woff2 fonts)

## Removed files (0)
- none
