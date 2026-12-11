# CHANGES: build-ch3 (against main 7991869)

Built locally, NOT pushed. Replace the repo tree with `site-final.tar.gz` (top folder `site/`).
The Chapter II change log that was here before is in git history at 7991869.

## What's new
- **I.2 pulley-ship toy rebuilt** (owner: "far too trivial"; SUIT-PLAN change 12). Three escalating jobs with a hand-force limit, a short rope coil and a rig (1 to 8 strands, set with − / +) that locks once you start hauling:
  - Job 1 The Slipway: drag 1,200, limit 400, 20 m, coil 80 m → only 3 or 4 strands work.
  - Job 2 Heavy Cargo: drag 2,700, limit 500, 15 m, coil 90 m → only 6 works.
  - Job 3 One Coil, Two Ships: shared 115 m coil, ships of 1,600 / 12 m and 3,000 / 8 m, limit 400 → only 4 then 8 works.
  - Too few strands: "too heavy", nothing moves. Too many: the ship runs out of rope short of the water. Stars by hauls used (perfect = 4 → ★★★, ≤6 → ★★). Saved as `ch[1].subs[2]` (unchanged key) plus new `ch[1].toy[2]` stars, which the PWS1 save code carries automatically. Ideal pulleys; friction stays off.
- **Hub tiles:** the system icon is now the big element, and the Roman numeral is a small corner tag. Tile sizes are unchanged.
- **PATCH-LIST.md** added at the site root (ships in every build).
- **sw.js** cache bumped to `pw-v8`.
- **Chapter III: not built in this build.** The image tool could not read the reference images, so the lab art could not be made. Only the Newton model sheet (`tools/sheets/ch3-H0/`) and the prompts for all 14 sheets (`tools/prompts-ch3/`) are included. Chapter III stays locked on the hub. See PATCH-LIST #9.

## Changed files (5)
- `CHANGES.md` (this file)
- `chapters/ch1/f2/index.html`
- `chapters/ch1/f2/toys.js`
- `index.html`
- `sw.js`

## Added files (18)
- `PATCH-LIST.md`
- `tools/prompts-ch3/H0.txt`
- `tools/prompts-ch3/H1.txt`
- `tools/prompts-ch3/H2.txt`
- `tools/prompts-ch3/H3.txt`
- `tools/prompts-ch3/H4.txt`
- `tools/prompts-ch3/H5.txt`
- `tools/prompts-ch3/H6.txt`
- `tools/prompts-ch3/L1.txt`
- `tools/prompts-ch3/L2.txt`
- `tools/prompts-ch3/L3.txt`
- `tools/prompts-ch3/L4.txt`
- `tools/prompts-ch3/L5.txt`
- `tools/prompts-ch3/L6.txt`
- `tools/prompts-ch3/L7.txt`
- `tools/prompts-ch3/sheets.json`
- `tools/sheets/ch3-H0/newton-model.jpg`
- `tools/sheets/ch3-H0/sheet.jpg`

## Removed files (0)
- none
