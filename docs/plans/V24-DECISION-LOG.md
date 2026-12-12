# V24 DECISION LOG (Chapter VII "The Law of Quantum" + Chapter VII VERA ASKS)

Built overnight Sat 2026-12-12 (ET) while the owner slept (t33u/t36u: make reasonable assumptions and report them). Local only, not published.

## Script and content
- No prose was revised in docs/plans/ch7-script.md; stories, patch notes, part cards and archive records shipped verbatim.
- VII.3 keeps the script order: p16 (Rutherford intro) first, then Geo's kayak entrance k1–k5 (panels 2–6), then p17. (GEO.md says the scene opens with k1–k5; the script puts one panel before it.)
- Removed the old placeholder archive row "Einstein vs Bohr" (Chapter VII teaser with no key); the real solvay1930 record replaces it and gets a "SEE ALSO: CHAPTER VI ›" link.
- New SOURCE CODE topic "Quantum", 15 cards: electron, watermelon [DEP], bragg, isotopes, nucleus, planck, wavespeed, photoelectric, bohr, pauli, debroglie, uncertainty, schrodinger, tunneling, antimatter. Calculus only in DEEP CODE (Schrödinger equation). BONUS tags: Bragg formula, modern isotope numbers, work functions, hydrogen eV values, E(eV) ≈ 1240/λ(nm), tunnelling (told by Gamow in Ch VIII, previewed here).
- Hub: existing atom icon, zone helmet. Admin console ONSITE 7:7 (BUILT map left as it was, 1–4, as in v23).

## Art
- Geo model sheet rerolled once: the first try had dark hair and a 3D-CGI look; kept version (tools/sheets/ch7-H0/geo-model.jpg) is 2D painted, fair hair, pen behind the ear, lanky and rumpled, glitching hologram. Owner should approve Geo's look.
- The image tool rejected every lab sheet with 6 references. On the Geo lab sheets (K1, L3, L6, L8, L9, L10) the swatch and Geo model were combined into one reference image (tools/sheets/ch7-H0/swatch+geo-ref.jpg); both canonical Avram refs, the Vera sheet and the Avram lab sheet were still passed separately. Historical sheets: ref-hist-pythagoras only (+ Geo model on H3, Einstein model on H6); never Avram refs.
- 18 generations → 67 shipped images. No story rerolls (time). L10 spare slot = alternate p52 (tools/sheets/ch7-L10/p52-alt.jpg, not shipped).
- Checked on contact sheets only (tools/sheets/ch7-contact-lab.jpg, ch7-contact-hist.jpg); no per-panel review for chest plate / legible text yet; no ch7-ART-REVIEW.md.

## Toys (real canvas sims on the CH7.quiz mission engine): simplifications
- VII.1 Beam: linear calibration (182 V → 1.00 cm, 0.91 mT → 1.00 cm); no 90 s glow budget; overload > 3 s cracks the tube (5 s reseal). M2 magnet bends upward so the same target works.
- VII.2 Crystal: Expert M4 not built; M3 counts parabolas (typed) + a mass pick instead of dragging tags.
- VII.3 Foil: radius set with a slider; out of shots starts a new round; seeded via PW_FOIL_SEED.
- VII.4 Gate: stars use the wrong-answer count instead of the brightness / first-time rule.
- VII.5 Stairs: M2 test-photon budget not enforced.
- VII.6 Microscope: M2 verdict is a POSSIBLE/IMPOSSIBLE select; forbidden zone drawn in M3.
- VII.7 Track: no 3:00 timer; labels are dropdowns; M2 passes at ≥ 3 net pair taps.
- Field Tests are numeric forms (Ch VI precedent); VII.6 has a live slit slider; VII.3 uses written probe logs; VII.5 counts electrons moved/shared instead of drag-and-drop.

## VERA ASKS Chapter VII
- Written without a separately approved plan (owner asleep). 30 items 8/8/8/6; 18 tools / 4 commit (sims photogate C7M3, bohrjump C7R2, uncert C7E3, pair C7J1) / 8 argue: more conceptual than Ch VI, per the approved rebalance.
- ⚠️ HEAVIER MATH (in the stem, heavy:1): C7E5, C7J2, C7J4. Borderline, not flagged: C7E7 (sinθ as a ratio, no inverse trig), C7R1 (two-step λ → E → φ).
- C7J1 asks for the shortfall as a positive number (0.122 MeV).
- Cast: Torque, Fen, The Glare, Spaceport Ferrum. No brands. Gravity in decimals of g.

## Versions and tests
- sw.js pw-v24 (Ch VII pages, 67 images, vera files); admin.js build v24; existing tests' version strings bumped.
- New suites tools/test_ch7.py and tools/test_vera_ch7.py (cloned from Ch VI and adapted).
