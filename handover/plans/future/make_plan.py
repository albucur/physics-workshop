from docx import Document
from docx.shared import Pt, Cm
from docx.enum.section import WD_ORIENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

d=Document()
s=d.sections[0]; s.orientation=WD_ORIENT.LANDSCAPE
s.page_width, s.page_height = Cm(29.7), Cm(21.0)
for m in ('left_margin','right_margin','top_margin','bottom_margin'): setattr(s,m,Cm(1.4))
st=d.styles['Normal']; st.font.name='Calibri'; st.font.size=Pt(10)
def shade(c,col):
    p=c._tc.get_or_add_tcPr(); sh=OxmlElement('w:shd'); sh.set(qn('w:val'),'clear'); sh.set(qn('w:color'),'auto'); sh.set(qn('w:fill'),col); p.append(sh)

d.add_heading('Build the Suit: two new chapters, impact and propagation list',0)
d.add_paragraph('Prepared Wed Dec 16, 2026 (ET), from the live v32 working copy (read only).')

d.add_heading('1. The idea and placement',1)
d.add_paragraph('Two new full chapters, each with its own suit system, fill the gaps found in the curriculum benchmark, without making any existing chapter heavier. '
 'Chapter A, "Applied Newton", goes after Chapter III and covers mechanical energy, circular motion, springs and oscillations, and rotation. '
 'Chapter B, applied waves and circuits, goes after Chapter V and covers circuits beyond Ohm, the Doppler effect, lenses and image formation, and sound beyond strings. '
 'Existing chapters keep their numbers and content; only a few "NEXT" lines and count labels change.')

d.add_heading('2. The two chapters (sketch)',1)
d.add_heading('Chapter A: Applied Newton (after Chapter III)',2)
d.add_paragraph('Suit system (proposal): "Gyros & Suspension", the suit\'s balance, springs and spin control. Zone: the free waist band on the hub suit drawing (see decisions).', style=None)
for t in [
 'A.1 Energy that never dies: the vis viva quarrel (Leibniz vs the Newtonians; Émilie du Châtelet drops balls into clay and shows the effect grows with speed squared). BONUS: du Châtelet and vis viva are outside Gamow\'s coverage. Toy: energy budget bars on a ramp and a drop; KE + PE stays level.',
 'A.2 Circles need a pull: Huygens and the pendulum clock; centripetal force (Newton\'s Moon test in III.2 already uses "centripetal acceleration"). BONUS (approx.): the pendulum clock is named only in planning notes, and Gamow\'s coverage of it is unconfirmed. Toy: swing a tethered ball; cut the string and watch it fly off straight.',
 'A.3 Springs fight back: Hooke vs Newton (the book notes name Hooke as Newton\'s rival on elasticity and the inverse-square priority). Hooke\'s law as a formula: BONUS (approx.). Toy: stretch a spring, plot force against stretch, then bounce a mass (SHM).',
 'A.4 Spin and balance: Euler and rotation; torque, moment of inertia, angular momentum. BONUS: Euler is outside Gamow\'s coverage. Toy: a spinning skater pulls in the arms and speeds up; balance a beam with gyros.',
 'A.5 (optional) Field Test: a fairground ride or a suit jump that chains energy, circular motion and springs.',
]:
    d.add_paragraph(t, style='List Bullet')

d.add_heading('Chapter B: after Chapter V. Name options',2)
for t in ['1. "Signals & Sight" (short, suits a suit system)','2. "Wires, Waves & Lenses" (says exactly what is inside)','3. "Circuit Bench & Sound Lab" (two labs in one)']:
    d.add_paragraph(t, style='List Bullet')
d.add_paragraph('Suit system (proposal): "Comms & Optics", the suit\'s wiring, ears and zoom visor. Zone: a new zone, e.g. the legs, since only the waist band is free today.')
for t in [
 'B.1 Stored lightning: the Leyden jar (in the book, Chapter V notes) and capacitors in circuits. Toy: charge and discharge a jar bank; series vs parallel.',
 'B.2 Loops and junctions: Ohm\'s circuits (Ohm is in the book, Chapter V notes) extended to series/parallel and Kirchhoff\'s rules. BONUS: the book notes mention Kirchhoff only for spectra (Chapter IV). Toy: build a circuit on a bench; meters show the loop and junction sums.',
 'B.3 The pitch that shifts: Buys Ballot\'s trumpeters on a train (1845) and the Doppler effect. BONUS: Doppler appears in the book notes only as a passing mention (Chapter VI). Toy: a moving sound source; match the heard pitch.',
 'B.4 Images from glass: Galileo\'s telescope (in the book, Chapter II notes) and Newton\'s reflecting telescope (Chapter III notes); lenses, mirrors and image formation. Kepler\'s telescope: BONUS (approx.). Toy: drag the object and lens; trace rays to the image.',
 'B.5 Sound you can see: Chladni plates and standing waves in air columns and pipes. BONUS: Chladni is outside Gamow\'s coverage. Toy: sprinkle sand on a vibrating plate and change the frequency to draw patterns.',
]:
    d.add_paragraph(t, style='List Bullet')
d.add_paragraph('BONUS check: based on the book notes on the book-notes branch (docs/source-notes/ch1–ch8-gamow-notes.md). Anything marked "approx." should be checked against the book before scripts are written.')

d.add_heading('3. Numbering recommendation',1)
d.add_paragraph('Recommended: do NOT renumber. Give the new chapters internal numbers 10 and 11 and display labels "III½" and "V½" (or "III-A" / "V-B"). Folders: chapters/ch10 and chapters/ch11, or chapters/ch3a and chapters/ch5a. '
 'All existing IDs stay as they are: folders ch1–ch9, labels such as "V.4", card IDs, save keys ch[1]–ch[9], archive rows, VERA ASKS IDs and SHOW ANSWERS keys. Old save codes keep working.')
tb=d.add_table(rows=1,cols=3); tb.style='Table Grid'
for i,h in enumerate(['Option','What it means','Cost']):
    c=tb.rows[0].cells[i]; c.text=h; c.paragraphs[0].runs[0].bold=True; shade(c,'D9E2F3')
for row in [
 ('A. Keep numbers, insert III½ / V½ (recommended)','New chapters get new internal IDs and "half" labels; hub tiles are placed after III and after V.','M overall. Needs a display-label map in about 8 places that turn numbers into Roman numerals, and the save-code check must accept the new IDs. No change to existing content IDs.'),
 ('B. Renumber everything (A becomes IV, old IV becomes V, ... IX becomes XI)','Clean sequence, but every label shifts.','XL. About 320 text references to "Chapter N", all folders ch4–ch9 and their paths, card and archive chapter fields, VERA ASKS tags, SHOW ANSWERS keys, tests, and old save codes that would point at the wrong chapters. High risk of missed spots.'),
 ('C. Append as X and XI, placed in hub order','Simple IDs, but the numbers no longer follow the story order.','M, similar to A, but confusing for Avram ("Chapter X comes after III").'),
]:
    cells=tb.add_row().cells
    for i,v in enumerate(row): cells[i].text=v
d.add_paragraph()

d.add_heading('4. Impact / propagation list',1)
t=d.add_table(rows=1,cols=4); t.style='Table Grid'
for i,h in enumerate(['Area','What changes','Files / examples','Effort']):
    c=t.rows[0].cells[i]; c.text=h; c.paragraphs[0].runs[0].bold=True; shade(c,'D9E2F3')
rows=[
('Chapter registry & hub wall','Add 2 rows and place the tiles after III and after V; grid goes from 4×2 to 5×2 (or 4 + 3 + 3). Update "Eight systems. Twenty-six giants…" and "of 8 blueprints / parts online". Intro title "A physics workshop in eight chapters".','assets/js/chapters.js (PW_CHAPTERS), index.html (grid CSS, subtitle, counters)','M'),
('Suit drawing & zones','Two new suit parts need zones. Only "waist" is free on the hub SVG; a second zone (e.g. legs) must be drawn. Two new icons.','index.html (#suit SVG), assets/js/icons.js, docs/authoring/CHAPTER-FROM-GAMOW.md (zone list)','S–M'),
('Progress & save codes','Add required sub-files for the new IDs; decide whether "suit complete" and "N of 8 parts" include them. Save-code restore accepts only chapter keys 1–9, so IDs 10/11 would be dropped unless the check is widened. Save panel counts parts out of 8.','assets/js/store.js (REQ, markComplete loop n<=8), assets/js/save.js (cleanP regex ^[1-9]$, ROMAN list, partsOnline), assets/js/savepanel.js','M'),
('New chapter content','Two full chapters: picker page, 4–5 sub-files each (story, toy, SOURCE CODE, Field Test, patch notes), shared css/lib, checkride page.','chapters/ch10, chapters/ch11 (new), copied from a recent chapter such as ch5','L (the main build)'),
('Story continuity hooks','Change the end-of-chapter NEXT lines: III.6 "NEXT Chapter IV" and V.5 "NEXT Chapter VI"; add opening callbacks in IV and VI only if wanted. About 320 mentions of "Chapter N" exist, but with no renumbering they stay correct.','chapters/ch3/f6/index.html, chapters/ch5/f5/index.html (+ story.js lines such as V.5 "Next chapter…")','S'),
('Toys & Field Tests list','Add entries for the new lessons; the Roman-numeral list stops at IX, so add a label map; ordering must follow hub order.','toys.html, assets/js/toys-index.js','S'),
('VERA ASKS checkrides','New checkride per new chapter (plan first, owner approval, as usual). Decide if they count toward totals: Preflight 29, Moon/Mars/Earth 61/56/56 stay unchanged if the new chapters are added on top. All Checkrides hub lists chapters 2–9 with a fixed title map.','checkrides.html (list [2..9], titles), assets/js/vera-config.js (preflightCounts), new vera-data.js / vera.html per chapter, assets/js/vera-asks.js','M–L'),
('SOURCE CODE vault','New law cards (energy, centripetal, Hooke, SHM, rotation; circuits, capacitors, Kirchhoff, Doppler, lenses, standing waves). Vault groups by chapter number and shows Roman labels from a list ending at VIII; needs the label map and placement in chapter order. Topic chips may need "Circuits" or "Rotation".','assets/js/sourcecode-data.js, assets/js/sourcecode.js (R8), source/index.html','M'),
('Math pop-ups','Likely reuse sin/cos, vectors, ln. Possible new tools: square root (period formulas), omega/period. Calculus only in DEEP CODE, as now.','assets/js/sourcecode.js (TOOLS), docs/authoring/MATH-POPUPS.md','S'),
('Lab Archive','Optional new records per new chapter (e.g. du Châtelet, Buys Ballot). List rows carry the chapter number; headings use a Roman list ending at VIII; thumbnails come from each record\'s first image. Chapter pickers show their records through arch-thumbs.js.','archive/list.js (89 rows), archive/records.js, archive/index.html, assets/js/arch-thumbs.js, new images assets/art/ch10|ch11/aN.jpg','S–M'),
('Professor / Demo Mode, SHOW ANSWERS','Admin console loops chapters 1–8 with its own Roman list and lesson counts; add the new IDs. SHOW ANSWERS keys are "ch.k" (e.g. \'3.2\'); add keys for the new lessons. Demo unlock must include the new chapters.','assets/js/admin-console.js (R8, LC, TITLES, ONSITE), assets/js/prof-answers.js (28 keys)','S–M'),
('Service worker / offline','Add every new page, script and image to the precache list; bump cache name and build label together.','sw.js (PRE, CACHE pw-v32), assets/js/admin.js (PW_BUILD)','S'),
('Intro teaser video','The narration says "all eight chapters" and "Eight systems. Twenty-six giants"; on-screen stats show 8 SYSTEMS, 364 STORIES OF DISCOVERY, 83 EXPERIMENTS, 135 LAWS DECRYPTED, 26 GIANTS. With two new chapters these numbers and the hub shot change. Options: re-render the stats and re-voice two lines (needs the teaser build files and voices), or leave the teaser as a "v32 snapshot". Intro loading is parked by Gerry.','assets/video/build-the-suit-teaser.mp4, assets/js/intro.js (tag "EIGHT SYSTEMS. 26 GIANTS."), teaser build scripts in /workspace/teaser-build/work','M–L if re-made; S if left'),
('Chapter IX capstone','IX says "eight systems" in several places (IX hub tile text, IX landing "Eight systems online", IX.1 patch note "EIGHT SYSTEMS, ONE FLIGHT", six flight stages, Kill One Law with 9 breakers). Decide whether new systems join the flight lanes / breakers or IX stays "eight". IX.2 rulings link to fixed files (II.2, IV.2, …), which stay valid.','assets/js/chapters.js (PW_CH9), chapters/ch9/index.html, chapters/ch9/f1/flight.js, chapters/ch9/f1/toy.js, chapters/ch9/f1/index.html','S (text only) to M (new lanes/breakers + art)'),
('Finale & suit complete','VIII finale text "Fourteen systems, eight chapters, one book"; Chapter VIII page shows SUIT COMPLETE when chapters I–VIII are done. Decide if the new chapters are required.','chapters/finale/index.html, chapters/ch8/index.html, chapters/ch8/ch8lib.js','S'),
('Geo & later chapters','Geo first appears in VII.3, after both insertion points, so no change. Later-chapter callbacks (e.g. "Chapter VI") stay correct without renumbering.','chapters/ch6–ch8','S (none)'),
('Art & prompts','About 45–67 images per chapter today, so roughly 90–130 new images plus 2 hub icons and maybe IX art. New prompt folders and review sheets; backups to the store and GitHub on a non-main branch.','tools/prompts-chN/, tools/sheets/, assets/art/chN/','L'),
('Tests','Hard-coded counts: hub ".slot" count 9 (test_ch9, test_teaser), 8 (old test_headless), SOURCE CODE deck 135 and "chapters I–VIII" (test_vera_ch8), Preflight 29 / Jupiter 14 and the preflightCounts text (test_v30), "Eight systems… Twenty-six giants" (test_v22), offline cache list (test_v18). Add new chapter tests and run the full regression at 3 sizes.','tools/test_*.py, tools/smoke4*.js','M'),
('Docs','Update chapter tables and counts; log the decision and new patches.','README.md, docs/HANDOVER.md, STATUS.md, PATCH-LIST.md, CHANGES.md, docs/CHAPTER-PLANS.md, docs/authoring/CHAPTER-FROM-GAMOW.md','S'),
]
for row in rows:
    cells=t.add_row().cells
    for i,v in enumerate(row):
        cells[i].text=v
        for p in cells[i].paragraphs:
            for rr in p.runs: rr.font.size=Pt(9)
    cells[0].paragraphs[0].runs[0].bold=True
for row in t.rows:
    for i,w in enumerate([4.2,10.5,9.0,2.3]): row.cells[i].width=Cm(w)

for tb_ in d.tables:
    for row in tb_.rows:
        trPr=row._tr.get_or_add_trPr(); cs=OxmlElement('w:cantSplit'); trPr.append(cs)
d.add_paragraph()
d.add_heading('5. Open decisions for Gerry',1)
for b in [
 'Numbering: OK to keep I–IX as they are and label the new chapters III½ and V½ (recommended)?',
 'Chapter B name: "Signals & Sight", "Wires, Waves & Lenses", or "Circuit Bench & Sound Lab"? Chapter A suit system name?',
 'Suit zones: use the free waist band for one part; where does the second part go (legs, or a new zone)?',
 'Are the new chapters required for SUIT COMPLETE, the "parts online" count and Chapter IX, or optional side chapters?',
 'Do the new chapters get their own VERA ASKS checkrides, and do those count toward the tier totals?',
 'Chapter IX: keep "eight systems", or add the new systems to the flight stages and Kill One Law?',
 'Teaser video: re-make the stats and the two "eight" lines, or leave it as is (intro loading is parked)?',
 'Order of work: Chapter A first, then Chapter B, each in milestones?',
]:
    d.add_paragraph(b, style='List Bullet')

out='/workspace/review-pack/interlude-chapters/build-the-suit-interlude-chapters-plan.docx'
d.save(out); print('saved',out)
