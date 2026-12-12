# GEO: Gamow's hologram (authoring guide)

> **Filed in the repo** on Fri 2026-12-11 (ET) from the owner's authoring pack, content unchanged except this note. Index: [`docs/OWNER-RULES-LEDGER.md`](../OWNER-RULES-LEDGER.md) · checkrides: [`docs/VERA-ASKS-AUTHORING.md`](../VERA-ASKS-AUTHORING.md).

**Wording note:** the brief asked for "Gamow / Geo instructions" and also mentioned "location features". In this project **"Geo" is the hologram of George Gamow** (the book's author), named by the owner. There is **no geolocation or map feature** anywhere in the project. If the owner meant something else by "Geo/location", ask him. This guide is the single place to learn how to write and build Geo. The facts and prompts live in `docs/plans/GEO.md` (read it first); this guide adds the rules for extending him.

Tags: **[OWNER]**, **[BUILT]**, **[REC]**. Status: **Geo is scripted for Chapters VII and VIII and NOT built yet** (Chapters I to V have no Geo panels; VI has none by design).

## 1. Owner decisions [OWNER]
- **t36u (2026-12-11 ~12:26 PM ET):** "yes we will make Gamow's hologram appear. Should we call him professor Gamow? Something more edgy? Also will need to work on his appearance as honestly he looks quite a boring academic."
- The bot proposed **"Geo"** (his real nickname among friends), Vera calling him "Professor" when dry, and a look drawn from his real life (about 1.9 m tall, notorious prankster who drew cartoons in his own books; the kayak escape). **t37u (~12:35 PM ET): "Outstanding. All approved. kayak escape should be his 'splash' intro. Go ahead, script all that, file it into 'to build' etc."** Done in `docs/plans/GEO.md`, ch7 and ch8 scripts, SUIT-PLAN, STRETCH-INDEX.
- **The Gamow hologram appears, including in the finale** (no fallback, no switch-off in the story; the code flag `PW_GAMOW_CAMEO` is a developer toggle only).

## 2. Who Geo is (rules for writing him) [OWNER + REC]
- **On-screen name `GEO`, speaker code `g`, name tag `GEO (HOLO)`**, sepia-cyan. The narrator, the Lab Archive and Vera's record notes still say **George Gamow** for the real man and the book's author. Vera calls him **"Professor"** when she is dry about it.
- **Role:** the author "here to tell you the parts I saw with my own eyes": first-hand scenes only (Rutherford's lab, Bohr's institute, Solvay 1930, Dirac, the finale). He never explains physics the lessons already teach; he adds colour, gossip and a human angle. He tells Avram when he is guessing. [REC]
- **Voice:** playful, quick, self-mocking, a showman. Edgy means jokes and nerve, never rude or unsafe. Teen-appropriate (the brandy in the kayak story was left out). Keep jokes obviously jokes and facts checked.
- **Appearance:** lanky rumpled giant about 1.9 m, untidy fair hair, crooked mischievous grin, **a cartoonist's pen behind one ear**; loose crumpled 1930s clothes (never tweed academic). As a hologram: translucent cyan-sepia, full figure, faint glitch lines, outline torn where he is mid-joke. About 25 to 30 in the 1930s scenes; about 55 as the author.
- **The glitch effect** (spec, not built): when Geo's line is revealed and it is a joke, `story.js` adds class `glitch` to his caption for about 300 ms (CSS jitter plus cyan/amber channel split); skipped under `prefers-reduced-motion`.
- **Entrance:** the **kayak escape** (1932 Black Sea attempt) as five BONUS, NOT IN THE BOOK panels k1 to k5 at the start of VII.3, plus archive record `kayak`. Facts checked (see GEO.md section 4); unknown or disputed details kept loose ("about 170 miles by his own measuring").

## 3. How to add a new Geo appearance in a future chapter [REC]
1. **Is it first-hand?** Only add Geo where the book has Gamow's own memories (the book is full of them in VII and VIII). Do not put him in Chapters I to VI (he is introduced in VII.3 "as the author"). If a new appearance would change a chapter that is already built, ask the owner.
2. Write the lines with speaker `g`, three to six short lines, one joke (glitch) at most per panel; Vera answers dry.
3. **Image prompts always start with the Geo prefix:** "Geo, a lanky, rumpled giant about 1.9 m tall with untidy fair hair, a crooked mischievous grin and a cartoonist's pen behind one ear, as a translucent cyan-sepia hologram with faint glitch lines at the edges" (for flesh-and-blood historical panels, drop the hologram clause). Pass the **Geo model sheet** (`tools/sheets/ch7-H0/geo-model.jpg`, to be generated first, 4 panels: age 25, age 30, age 55, hologram) with every sheet that contains him, plus the usual lab refs when Avram or Vera are in the panel (both Avram refs, Vera sheet). Historical-only sheets that include Geo: the Geo model sheet and the historical style crop; no Avram refs.
4. **Label anything outside the book** `BONUS, NOT IN THE BOOK` (his anecdotes from other books, such as *My World Line*, count as outside the book unless Gamow tells them in the book). Fact-check against sources; record the sources in the script.
5. Update the counts (new prompts, changed prompts) as `docs/plans/GEO.md` section 5 does, and the cameo list in the script's section 0.
6. Archive: Geo can have a `HOLO-RECORD`; type tags follow `LAB-ARCHIVE-AND-PATCH-NOTES.md`.

## 4. Build checklist when VII is built [REC]
- Generate the Geo model sheet first (prompt in GEO.md section 3); look at it; get it to a rumpled giant with a visible pen.
- Regenerate the 15 scripted Geo panels (ch7 p17, p18, p33, p34, p47, p50; ch8 p10, p11, p13, p14, p24, p33, p34, p40, p52) and make the 5 kayak panels.
- Add the `g` speaker style (name tag, sepia-cyan) and the glitch CSS/JS; test with and without reduced motion.
- Add the archive record `kayak` (unlocks with VII.3; check key collisions).
- Docs: STATUS decided list, PATCH-LIST, owner test row ("Geo's look: boring professor or lanky rumpled giant?").
- Ask the owner to approve the model sheet before generating the rest (he already flagged that the old Gamow looked "quite a boring academic").
