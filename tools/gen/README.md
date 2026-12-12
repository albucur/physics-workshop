# tools/gen/: chapter generators (historical one-shot tools)

These scripts turned the chapter scripts in `docs/plans/chN-script.md` into lesson shells, story files, archive rows and prompt files. They were run from a work folder that held the site as `./site/` (and `extract/`, `prompts/` folders beside it), so **treat them as templates**: copy the nearest one for the next chapter, then fix the paths at the top. Script paths were changed from `/workspace/content-scripts/` to `docs/plans/` when they were added to the repo.

| File | Does |
|---|---|
| `gen_pages.py` + `ch2data.json` | Chapter II lesson pages and `story.js` from the JSON extracted from `ch2-script.md` (run inside `chapters/ch2/`) |
| `gen3.py`, `addarch.py` | Chapter III lesson shells (`index.html`, `story.js`) from `ch3-script.md`; `addarch.py K` adds lesson K's archive records, picker card, `sw.js` precache and `ONSITE` entry |
| `gen4.py`, `addarch4.py`, `panels.json` | The same for Chapter IV (`panels.json` = panel-to-sheet map) |
| `gen45.py`, `apply45.py` | Chapter V: extract the V.4 / V.5 story, patch-note and archive blocks from `ch5-script.md` into `extract/`, then apply them to the site |
| `mkprompts_ch3.py` | Builds the image prompt files (`H0..H6`, `L1..L7`, `sheets.json`) for Chapter III (it reads the Chapter II H1/L1 prompts as its header, see `tools/prompts-ch2/`) |
| `fontrem.py` | One-time px-to-rem conversion behind the +14% font change (v11) |

Tests are in `tools/test_*.py`; image prompts are in `tools/prompts-chN/`. See `docs/HANDOVER.md` section 12.
