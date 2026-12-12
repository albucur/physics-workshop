# LAB ARCHIVE AND PATCH NOTES (authoring guide)

> **Filed in the repo** on Fri 2026-12-11 (ET) from the owner's authoring pack, content unchanged except this note. Index: [`docs/OWNER-RULES-LEDGER.md`](../OWNER-RULES-LEDGER.md) · checkrides: [`docs/VERA-ASKS-AUTHORING.md`](../VERA-ASKS-AUTHORING.md).

Two recurring formats the owner loves. Tags: **[OWNER]**, **[BUILT]**, **[REC]**.

## 1. Patch notes (the 5th tab) [OWNER: "patch notes are a core recurring format"; t18u "the tone / structure of those was VERY good in Chapter 1"]
- **Idea:** every person or idea in a lesson is written up as a **versioned software changelog entry** (a person is a "patch"; wrong old ideas are DEPRECATED, ROLLED BACK or WONTFIX; later fixers are in NEXT).
- **Numbering:** Chapter I used one continuous sequence v0.1 to v0.16. From Chapter II on, **chapter = major version**: II is v2.x, III v3.x ... V v5.0 to v5.16 (default P3 in SUIT-PLAN; yes). The sequence continues across the lessons of a chapter (V.1 = v5.0 to v5.3, V.2 = v5.4 to v5.7...).
- **Block template** (HTML in the lesson's page):
```
<div class="pn"><h3>v5.1 — GUERICKE / DU FAY: TWO KINDS</h3><ul>
 <li><span class="tag new">NEW FEATURE</span>what they added, as a product feature</li>
 <li><span class="tag dep">DEPRECATED</span> / ROLLED BACK / WONTFIX  what turned out wrong</li>
 <li><span class="tag note">LEDGER / NEXT / SIDE EFFECT</span>...</li>
 <li><span class="tag new">INSTALLED</span>PART NAME Mk I: ... Win the toy to bring it online.</li></ul></div>
```
Tags (CSS): `new`, `fix`, `dep`, `note`. Use `NEW FEATURE`, `HARDWARE`, `THE NUMBERS`, `DEPRECATED`, `ROLLED BACK`, `WONTFIX`, `KEPT / FIX`, `SIDE EFFECT`, `LEDGER`, `NEXT`.
- **Always end the lesson's notes with the suit part card** ("STATIC BUFFER Mk I installed ..."): online text and offline text, and a `NEXT` line pointing to the next lesson. An optional one-line `(Vera: "...")` or `(Avram: "...")`.
- **Voice:** the book's facts with product-manager humour ("WONTFIX: current drawn flowing plus to minus; too late to change"). Facts only from the notes; `BONUS` if outside the book. Keep the LEDGER line in sync with the story.
- Safety lines: "Never try this" on dangerous historical experiments.

## 2. Lab Archive (the hub's LAB ARCHIVE) [OWNER t23u: "decide what goes into the 'suit' and what into the LAB ARCHIVE"]
- **Purpose:** anecdotes, rivalries, myths, deleted scenes, cold cases that do not fit a suit part, so that **all the book's content gets across**. Lean (1 to 3 panels), banter, no toy, often one Vera verdict stamp.
- **Record types (tags):** `DELETED SCENE` (emotional or human-interest close), `RIVALRY FILE`, `HOLO-RECORD` (a short historical replay), `COLD CASE` (a mystery that a later chapter closes, with a `CLOSED` link), `OPEN CASE` (stays open), `MYTH BUSTED` (LEGEND / CONFIRMED / UNSURE stamps), and `FIELD NOTE` types if ever needed (the Compton "field note from Gamow" idea was changed to HOLO-RECORD).
- **Data:** `archive/records.js` `window.ARCHIVE_RECORDS = {id:{type,title,sub,panels:[{img,alt,lines}]}}` (same panel format as `story.js`); the list rows in `archive/index.html` are `[chapter, TYPE, title, teaser, id, subIndex]`; art `assets/art/chN/a1..aK.jpg`.
- **Unlock:** Chapter I records open when Chapter I is complete; later records open when the lesson `subs[k]` named in the row is done (`PW_ADMIN` opens all, read-only). Locked rows say "SEALED · finish file X to open this record."
- **Cross-chapter payoffs:** plant a cold case, close it later (precession closes the Chapter I wobble case in III.3; the gravity cold case reopens in VI.5). Add a `REOPENED IN ... ›` or `CLOSED` link.
- **Rules:** each record is paraphrased, has teen-safe handling of death (a calm sentence, no gore), **BONUS, NOT IN THE BOOK** where applicable, unique id (check collisions in `records.js`), art through the normal art pipeline (2 to 6 panels per record; reuse lesson panels when possible: the `kayak` record reuses k4 and k5).
- Drop anything not in the book rather than present it as the book's (the Eratosthenes idea was dropped in Chapter I).
- Counts: Chapter V has 13 records; Chapter VII plans 15 (owner default: keep all).
