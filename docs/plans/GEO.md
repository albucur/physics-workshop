# GEO: the hologram, his look, his entrance (single source of truth)

Decided by the owner 2026-12-11 [pt37u]. Applies to every chapter script (ch2 to ch8) and SUIT-PLAN. Nothing built yet.

## 1. Who he is
- **On screen and in speaker labels: Geo** (George Gamow's real nickname among friends). Speaker code `g`, name tag `GEO (HOLO)`, sepia-cyan.
- The narrator, the Archive and Vera's record notes still say **George Gamow** for the real person and the book's author. Vera calls him **"Professor"** when she is being dry.
- **He always appears.** First-hand scenes and the finale (VIII.7, p52). No Vera fallback and no switch-off in the story. `window.PW_GAMOW_CAMEO` stays in `story.js` only as a developer toggle (default true).
- **First appearance: VII.3 (Rutherford and the Crocodile), opening with the kayak entrance k1 to k5.** Cameos after it: Bohr's Westerns (VII.5), Solvay 1930 (VII.6), Dirac's remarks (VII.7), and the Chapter VIII finale (p52). Earlier chapters (II to VI) have no Geo; he is introduced in VII.3 as "the author, here to tell you the parts I saw with my own eyes".
- Voice: playful, quick, self-mocking, a showman. He tells Avram when he is guessing. Edgy means jokes and nerve, never anything unsafe or rude. Teen-appropriate.
- **The glitch:** his hologram flickers and tears for about 300 ms whenever he lands a joke. Build: `story.js` adds a `.glitch` class on Geo's line reveal (CSS jitter + cyan/amber channel split), skipped when `prefers-reduced-motion`.

## 2. Look (every Geo image prompt uses this)
A **lanky, rumpled giant, about 1.9 m tall**, untidy fair hair, a crooked mischievous grin, **a cartoonist's pen behind one ear**. Loose, slightly crumpled clothes (1930s jacket, loosened tie, sleeves pushed up), never a stiff academic in tweed. As a **hologram: translucent cyan-sepia, full figure, faint glitch lines at the edges, the outline slightly torn where he is mid-joke.** In flesh-and-blood historical panels he is the same man (about 25 to 30 in the 1930 scenes).
Always prefix a Geo panel prompt with: "Geo, a lanky, rumpled giant about 1.9 m tall with untidy fair hair, a crooked mischievous grin and a cartoonist's pen behind one ear, as a translucent cyan-sepia hologram with faint glitch lines at the edges". Plain chest rule does not apply (he is not the suit). No third-party brands.

## 3. Geo model sheet (reference only): `tools/sheets/ch7-H0/geo-model.jpg`
Single reference sheet, 4 panels, same wrapper as the Newton H0 sheet (`tools/prompts-ch3/H0.txt`). Passed with any lab sheet that includes Geo (every ch7 and ch8 lab sheet with a Geo panel). 1 generation call; replaces the old Gamow model.

Prompt (full text):

```
A 2x2 sheet of four separate illustrations, each in its own equal quadrant separated by thin dark gaps. Describe the quadrants as panel one (upper left), panel two (upper right), panel three (lower left), panel four (lower right). Absolutely NO labels, NO captions, NO words, NO letters, NO numbers, NO text anywhere in the image. Style: anime / game-cinematic painted illustration exactly matching the style of the reference image: painterly lighting, clean expressive faces, a hint of cyan holographic glow, set in 1920s and 1930s Odessa, Copenhagen, Cambridge and Leningrad, and in a modern lab hangar for the hologram. NO teenagers, NO blue hair, NO hoodies, NO brand logos. A character model sheet of Geo (the physicist George Gamow), a very tall, lanky, rumpled man, shown at three ages and as a hologram, each on a plain neutral background. panel one (upper left): Geo at about 25: very tall and lanky (about 1.9 m), untidy fair hair, a crooked mischievous grin, a cartoonist's pen behind one ear, rumpled 1920s jacket with sleeves a little too short, three-quarter view. panel two (upper right): Geo at about 30: same look, loosened tie, a sketchbook under one arm, laughing mid-joke. panel three (lower left): Geo at about 55, the author: tall, broad, thinning fair hair, wry grin, pen behind one ear, relaxed rumpled suit, hands in pockets. panel four (lower right): the same 55-year-old Geo as a translucent cyan-sepia hologram, full figure, gesturing as if telling a joke, faint glitch lines tearing at the edges of the projection, playful rather than academic.
```

## 4. The entrance: "The kayak escape" (VII.3, panels k1 to k5): BONUS, NOT IN THE BOOK
Marked in the script as **BONUS, NOT IN THE BOOK** (n line on k1 and k4, archive header). Five lab-style hologram replays, Avram and Vera reacting; it opens VII.3, then hands off to p17 ("Rutherford. Now.").
- **k1 hangar:** Geo flickers in, wet, holding a folding paddle. "Who's THAT? And why is he wet?" He introduces himself; Vera: "Professor. It's a lab, not a talk show."
- **k2 calm dawn sea:** the plan, a collapsible kayak, his wife Rho, Crimea straight south to Turkey, "about a hundred and seventy miles, by my own measuring. On a map. With a finger." Cover story (a trip to an observatory), half-hour shifts, Danish licence as a backup identity.
- **k3 night, full moon:** porpoises, strawberries, both fall asleep. "Who was steering?" "The Black Sea."
- **k4 storm (stamp "LESS THAN 36 HOURS OUT: THE WEATHER TURNED."):** the wind pushes the boat backwards. Vera: "The sea voted no."
- **k5 dawn on a tiny beach:** fishermen, hospital, the boat report ("excellent under open-sea conditions, except in a rough sea"), "I stand by the data", the Brussels conference a year later; hand-off to Rutherford.
- **Archive record `kayak`** (HOLO-RECORD, BONUS, NOT IN THE BOOK; 2 panels reusing k4 and k5; unlocks with VII.3; key checked for collisions).
- **Facts checked on 2026-12-11** (nothing invented; uncertain details kept loose):
  - Summer 1932 (NAS memoir: July), Gamow and wife Lyubov Vokhminzeva "Rho", faltboat/kayak from the Crimean coast toward Turkey, about 170 miles by his own estimate (other sources say 250 to 270 km), turned back by a storm on the second day, "less than 36 hours" in GWU's account, blown to a tiny beach, a couple of days in hospital in Balaklava. Stated cover: "trying out the boat under open-sea conditions" and a trip to the Simeis Observatory. Danish motorcycle licence (long expired) as the plan to claim to be Danish. Later escape: delegated to the Solvay Conference, Brussels, October 1933.
  - Sources: Gamow, *My World Line* (1970), chapter "The Crimean Campaign" (read on the box, text of the chapter); Karl Hufbauer, NAS Biographical Memoir of George Gamow (2009); Eamon Harper, GW Magazine, spring 2000; Richard Rhodes, *The Making of the Atomic Bomb*, ch. 9 "Stirring and Digging"; IAS Resonance "George Gamow, a Biographical Sketch".
  - Left out on purpose: the brandy (teen audience), hallucinations, any claim about officials or police (the memoir says fishermen and a hospital, not the authorities, and the "experiments" quip is told by biographers; the script uses the memoir's own boat report instead).
  - Judgment call: Geo's joke "I stand by the data" and Vera's lines are invented dialogue around true events (labelled BONUS).

## 5. Image-prompt impact (script-level counts)
- **New prompts: 5** (k1 to k5, ch7). **Archive prompts added: 0** (record reuses k4 and k5).
- **Changed existing prompts: 15** (Geo look or name): ch7 p17, p18, p33, p34, p47, p50 (6); ch8 p10, p11, p13, p14, p24, p33, p34, p40, p52 (9).
- **Geo model sheet:** 1 changed prompt (H0 of ch7, replaces the Gamow model; reference only).
- **Generation calls:** ch7 17 to **18** (+1: sheet K1 = k1 to k4; k5 goes in the spare slot of L10). ch8 stays **17** (L11 now also passes the Geo model). **Net +1 call.**
- **Already-built chapters (I and II) contain no Geo panels**, so nothing there to regenerate. Chapters III to VI have no Geo; their scripts only had a global label rename that changed nothing visible.
- Total ch7 images 62 to **67**; ch8 unchanged.

## 6. Where Geo is in the scripts
| File | What changed |
|---|---|
| `ch7-script.md` | section 0 row; entrance k1 to k5 and p17 rewrite; archive `kayak`; sheets K1, L10; counts; open Q1 resolved; build prompt (glitch) |
| `ch8-script.md` | section 0 cameo row decided; fallback lines and tests removed; p52 finale has live Geo lines; p10, p11, p13, p14, p24, p33, p34, p40, p52 prompts; L11 passes the Geo model |
| `SUIT-PLAN.md` | cameo item and question marked decided; finale patch gist has Geo |
| `stretch/STRETCH-INDEX.md` | Gamow line updated |
| `ch2` to `ch6` scripts | global rename only (no Geo scenes) |
