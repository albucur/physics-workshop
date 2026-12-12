# UI AND PLATFORM RULES (authoring guide)

> **Filed in the repo** on Fri 2026-12-11 (ET) from the owner's authoring pack, content unchanged except this note. Index: [`docs/OWNER-RULES-LEDGER.md`](../OWNER-RULES-LEDGER.md) · checkrides: [`docs/VERA-ASKS-AUTHORING.md`](../VERA-ASKS-AUTHORING.md).

How the game looks and behaves on the iPad, in one place. Tags: **[OWNER]**, **[BUILT]**, **[REC]**. Code details: `docs/HANDOVER.md` sections 4 to 10.

## 1. Platform [OWNER]
- **iPad Safari first; landscape is the priority; portrait is kept.** [t54u] "If portrait orientation creates complications, you can drop it for now": never sacrifice landscape for portrait; the five lesson tabs must still fit at 768 px wide.
- Static HTML/CSS/JS, no build step, no CDNs (one vendored lib: KaTeX), **offline** via `sw.js` (every new file into `PRE`; bump `pw-vNN` and `PW_BUILD` together).
- **GitHub Pages**, not Vercel [t24u: "you could keep republishing at github ... no idea which is better"].
- Touch-first: targets about 46 px, pointer events, `touch-action:none` on drag controls, no text selection or iOS callouts on hold controls, sound only after a first tap with a visual twin, no flashing above 3 Hz. The owner is otherwise "not big on guardrails/nanny-ing" [t65u].
- Bots have never tested on a real iPad; the owner does. List what you want tested in STATUS "★ OWNER: PLEASE TEST ON iPAD" [t55u].
- Headless test sizes: 1366×1024, 1024×768, 768×1024.

## 2. Fonts and layout [OWNER]
- [t48u] "Let's bump up the fonts one size, a bit small on iPad, should not mess with your overall layout as it will just scroll down, correct" → **fonts +14%**: `html{font-size:114%}` in `assets/css/shared.css`, all sizes in rem (`tools/gen/fontrem.py` converted px), **hub tile boxes unchanged**. New CSS must use rem.
- Pages scroll vertically; nothing may be clipped. Pop-ups scroll **only when content overflows**, header and close button pinned [t49u to t52u].
- **Hub tiles** [t29u]: system icons bigger, Roman numerals smaller (the opposite of before), same box size. Built.
- **SOURCE CODE button above LAB ARCHIVE** on the hub [t58u]. Built.
- **Tabs:** STORY, TOY, SOURCE CODE, FIELD TEST, PATCH NOTES in that order (`sctab.js` inserts SOURCE CODE after TOY and renumbers; hashes `#story #toy #code #field #patch`, `#sourcecode` is an alias). Chapter I has no Field Test tab. Back navigation must work from the SOURCE CODE tab [t53u].
- Overlap precedent [t67u]: buttons above Vera's wrong-answer text overlapped it (the deck now collapses after locking). Check overlaps at all three sizes.
- Labels: Jupiter is **"CLOAKED"**, not "hidden" [t67u]; gravity as decimals of g (Moon 0.17 g, Mars 0.38 g, Earth 1.00 g, Jupiter 2.53 g) [t65u].

## 3. The intro [OWNER t26u, t27u, t49u; BUILT]
- A 40-second, 8-shot **in-page overlay on the hub** (not a video) reusing the teaser's art and voice lines (`assets/js/intro.js`, `assets/css/intro.css`, `assets/art/intro/`, `assets/audio/intro/`). **First frame is the title card "BUILD THE SUIT"; SKIP is visible from the first frame.**
- [t27u] "Just a skip button is OK for the intro, repeat visit should start with it. Yes include the timestamp in save code. Start with sound on, but have a mute button. Leave Avram's line out. Maybe we find something better." → sound on (iPad starts it at the first tap), mute remembered (`pw.ui.v1`), Avram's line "So I just aim where it isn't yet" cut (slot a2 free), a 5-second title card with a welcome-back line on later visits.
- [t49u] **Plays only on a fresh load, a refresh or an outside arrival**, not when navigating back to the Workshop page from inside the game (same-origin referrer, history back/forward and bfcache never trigger it). Switches `?intro=off`, `?intro=on`. Professor Mode never plays it.
- **PATCH-LIST #17: the owner said the intro "needs some work" and has not said what; do not change it** until he does.

## 4. Save model [OWNER t23u, t27u; BUILT]
- Progress: `localStorage` key `pw.v1` (`PW_STORE`: `ch[n].built/subs/toy/ft/ex`, `vera`); UI prefs `pw.ui.v1`; `pw.scmode` for LITE/DEEP.
- **Save code**: a copy/paste string that survives Messages, `PWS1.<base64url JSON>.<6-hex CRC-32>`, payload `{v:1,t:<unix seconds>,p:<pw.v1>}` (**timestamp included**, t27u). Hub only (default). COPY SAVE CODE, RESTORE (paste), SHARE (iPad share sheet); restore keeps the **best** of both by default, with undo.
- No credentials in a save. Round-trip test every new `ch["N"]` field.

## 5. Professor Mode (admin) [OWNER t36u to t40u]
- t36u: a mode "for me behind a password - can reach with a button at the bottom or such, or if easier ... a hidden something on that page - in which I could both navigate freely between chapters and load up a saved code which shows then what was completed ... to review where Avram is based on his saved code ... it doesn't have to be very involved as it is pure admin." Approved t38u.
- Built: **press and hold the small build label 3 seconds**, enter the password; everything opens for review, read-only (`WRITES` off, progress untouched); a CONSOLE page decodes a save code (stars, Field Tests, archive, timestamp) without overwriting local progress; an Exit button. Client-side only (owner accepts light protection). Spec: `docs/plans/ADMIN-MODE.md`.
- **Secrets (hard rule):** only the **SHA-256 hash** is in the repo (`PW_ADMIN_HASH`, `assets/js/admin.js`). The owner said the password "is no big secret" (t39u) and asked for a standard password on the next rebuild (t40u), but it reaches a build **only as the environment value `PW_ADMIN_PASSWORD`**, read in a fresh `bash -lc`, **never printed, logged, echoed, written to a file or put in chat or reports**; verify with a silent grep. Do not change the hash unless the owner asks. A long passphrase is recommended because the hash is public.

## 6. Feel
- Lessons open in any order; one hub slot per chapter with pips; the hub suit lights a zone per completed chapter; stars and OVERDRIVE are optional; the vault and archive are rewards, never gates.
- Nothing school-like: Vera Asks, Field Test and SOURCE CODE are dressed as lab tools.

## 7. Checklist for any UI change
- [ ] Fonts in rem; fits 768, 1024 and 1366 widths; nothing clipped; scroll only if needed.
- [ ] Pointer events, 46 px targets, no callouts, no scroll during drags.
- [ ] Intro rule untouched; Professor Mode unaffected; no secrets printed.
- [ ] `sw.js` PRE updated; `pw-vNN` and `PW_BUILD` bumped at release.
- [ ] Test script extended; screenshots looked at; owner iPad test row added.
