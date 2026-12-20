from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.section import WD_ORIENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

V3='/workspace/review-pack/interlude-chapters/v3/'
d=Document()
s=d.sections[0]; s.orientation=WD_ORIENT.LANDSCAPE
s.page_width, s.page_height = Cm(29.7), Cm(21.0)
for m in ('left_margin','right_margin','top_margin','bottom_margin'): setattr(s,m,Cm(1.4))
st=d.styles['Normal']; st.font.name='Calibri'; st.font.size=Pt(10)
for h in ('Heading 1','Heading 2','Title'): d.styles[h].paragraph_format.keep_with_next=True
def shade(c,col):
    p=c._tc.get_or_add_tcPr(); sh=OxmlElement('w:shd'); sh.set(qn('w:val'),'clear'); sh.set(qn('w:color'),'auto'); sh.set(qn('w:fill'),col); p.append(sh)
def para(text, bold_lead=None, style=None, size=None):
    p=d.add_paragraph(style=style)
    if bold_lead: r=p.add_run(bold_lead); r.bold=True
    r=p.add_run(text)
    if size:
        for rr in p.runs: rr.font.size=Pt(size)
    return p
def bullet(text, bold_lead=None): return para(text, bold_lead, style='List Bullet')
def table(headers, rows, widths, size=9, fills=None):
    t=d.add_table(rows=1,cols=len(headers)); t.style='Table Grid'
    for i,h in enumerate(headers):
        c=t.rows[0].cells[i]; c.text=h; c.paragraphs[0].runs[0].bold=True; shade(c,'D9E2F3')
    for k,row in enumerate(rows):
        cells=t.add_row().cells
        for i,v in enumerate(row):
            cells[i].text=v
            for p in cells[i].paragraphs:
                for rr in p.runs: rr.font.size=Pt(size)
            if fills and fills[k]: shade(cells[i],fills[k])
        cells[0].paragraphs[0].runs[0].bold=True
    for k,row in enumerate(t.rows):
        for i,w in enumerate(widths): row.cells[i].width=Cm(w)
        trPr=row._tr.get_or_add_trPr(); cs=OxmlElement('w:cantSplit'); trPr.append(cs)
        if k==0:
            th=OxmlElement('w:tblHeader'); trPr.append(th)
    return t
def caption(text):
    p=d.add_paragraph(); r=p.add_run(text); r.italic=True; r.font.size=Pt(8.5); r.font.color.rgb=RGBColor(0x55,0x55,0x55)
    p.alignment=WD_ALIGN_PARAGRAPH.CENTER
    return p

# ---------- title ----------
d.add_heading('Build the Suit: Chapters 3.5 and 5.5, work plan',0)
p=d.add_paragraph(); r=p.add_run('WORK PLAN FOR A FUTURE BUILD, NOT SCHEDULED'); r.bold=True; r.font.size=Pt(13); r.font.color.rgb=RGBColor(0xB0,0x4A,0x00)
d.add_paragraph('Version 4, Sun Dec 20, 2026 (ET). Updates version 3 with Gerry\'s reply of Dec 20, 3:34 PM ET (and his decisions of 3:12 and 3:26 PM ET). '
 'Checked against the live v32 working copy (read only). Nothing in the app has been built, changed or published.')

# ---------- 1 ----------
d.add_heading('1. Decisions received (Dec 20)',1)
para('Dec 20, 3:12 PM ET', size=10).runs[0].bold=True
table(['Topic','Gerry\'s decision','How this plan handles it'],[
 ('Labels','"3.5 and 5.5 chapters are nice tongue in cheek"','Displayed as "3.5" (after III) and "5.5" (after V). Chapters I–IX keep their numbers.'),
 ('Chapter B name','"let\'s go with Wires, Waves and Lenses"','Chapter 5.5 = "Wires, Waves and Lenses".'),
 ('Suit placement','"suggest place for the suit part to go"','Suggestion in section 5: 3.5 on the free waist band, 5.5 on a new legs zone.'),
 ('Completion','"should count towards completion of suit"','Both new chapters are required. Suit parts go from 8 to 10 (section 7).'),
 ('Suit Boosters','"we might cut the advanced part as the Suit Boosters instead"','Meaning clarified in the 3:26 PM reply (see below); a change under consideration, not planned.'),
 ('Suit and hub','"we\'ll draw a new zone on suit and rearrange the hub chapters"','New legs zone plus a proposed hub layout (sections 5 and 6).'),
 ('Teaser','"teaser just make the notes we will change those caption overs/speech later"','Notes only, in section 10. No remake planned now.'),
 ('Old save codes','"don\'t worry about any old save game codes, nothing was deployed yet"','No migration or backward-compatibility work. Save/restore only has to accept the new IDs.'),
 ('Status','"This is just a work plan for future build for now"','Marked "not scheduled". No build until Gerry schedules it.'),
],[3.2,10.0,12.8])
d.add_paragraph()
para('Dec 20, 3:26 PM ET', size=10).runs[0].bold=True
table(['Topic','Gerry\'s decision','How this plan handles it'],[
 ('Checkrides','"yes, new chapters get new checkrides"','Decided: 3.5 and 5.5 each get their own VERA ASKS checkride (section 8).'),
 ('Capstone','"will propagate into changes into the capstone chapter"','Decided: the new chapters propagate into Chapter IX (section 8).'),
 ('Capstone method','"perhaps by exchanging with the advanced part we might segregate as “boosters” or ."','Recorded as a tentative thought only; the method is not decided (section 8).'),
 ('"Advanced part"','"by that I meant the entire chapters that would be too much for high-school etc."','Corrects the version 2 reading: whole chapters, not parts of cards (section 9).'),
 ('Suit Boosters status','"That part is still a change considered not planned, for now step 1 would be those steps."','Suit Boosters: under consideration, not planned, outside step 1 (sections 2 and 9).'),
 ('Names','"Names in open decisions confirmed"','Suit-system names: 3.5 = "Gyros & Suspension", 5.5 = "Comms & Optics" (section 3).'),
],[3.2,10.0,12.8])
d.add_paragraph()
para('Dec 20, 3:34 PM ET', size=10).runs[0].bold=True
table(['Topic','Gerry\'s decision','How this plan handles it'],[
 ('Checkride tiers and pools','"yes, new chapters, same for tiers for each, with their own pools etc"','Decided: the 3.5 and 5.5 checkrides work like the existing chapter checkrides: the same tiers for each new chapter, each tier with its own question pool belonging to that chapter. Replaces the version 3 assumption about tier totals (section 8).'),
],[3.2,10.0,12.8])

# step 1 scope
d.add_heading('2. Step 1 scope',1)
para('Gerry: "for now step 1 would be those steps." Step 1 covers the chapters 3.5 and 5.5 work and its ripple effects:')
for b in [
 'Chapters 3.5 and 5.5 themselves, displayed as "3.5" and "5.5", internal IDs 10 and 11 (folders chapters/ch10 and chapters/ch11).',
 'Their own VERA ASKS checkrides.',
 'Propagation into Chapter IX (Integration: The Whole Machine).',
 'Suit: 3.5 on the waist band, 5.5 on a new legs zone (suggested placement).',
 'Hub rearrangement (suggested 5×2 layout).',
 'Both new chapters count toward suit completion: suit parts go from 8 to 10.',
 'Save/restore accepts the new IDs 10 and 11 (no migration work).',
 'Teaser and intro: notes only, for later changes.',
]:
    bullet(b)
para('Suit Boosters: a change under consideration, not planned, and outside step 1 (section 9).', bold_lead='Outside step 1: ')

# ---------- 2 ----------
d.add_heading('3. The two chapters',1)
table(['','Chapter 3.5 (after III)','Chapter 5.5 (after V)'],[
 ('Topic name','Applied Newton','Wires, Waves and Lenses (chosen by Gerry)'),
 ('Suit-system name','"Gyros & Suspension" (confirmed)','"Comms & Optics" (confirmed)'),
 ('Covers','Mechanical energy, circular motion, springs and oscillations (SHM), rotation','Circuits beyond Ohm (capacitors, series/parallel, Kirchhoff), Doppler effect, lenses and image formation, sound beyond strings'),
 ('Suit zone (suggested)','Waist band (already drawn, unused)','Legs (new zone, drawn from the two leg outlines)'),
 ('Internal ID / folder','10 / chapters/ch10','11 / chapters/ch11'),
 ('Lessons (sketch, unchanged from Dec 16)','3.5.1 vis viva and du Châtelet · 3.5.2 Huygens, circles need a pull · 3.5.3 Hooke vs Newton, springs · 3.5.4 Euler, spin and balance · 3.5.5 optional Field Test','5.5.1 Leyden jar and capacitors · 5.5.2 Kirchhoff, loops and junctions · 5.5.3 Buys Ballot and Doppler · 5.5.4 telescopes, lenses and images · 5.5.5 Chladni and standing waves'),
],[4.0,11.0,11.0])
d.add_paragraph()
para('The tile shows the suit-system name, as all eight tiles do today (e.g. "III THRUST & FLIGHT"). The names are now confirmed, so the hub mock-ups in section 6 show "GYROS & SUSPENSION" (3.5) and "COMMS & OPTICS" (5.5).', bold_lead='Tile label: ')
para('Most of the origin stories carry the BONUS tag (outside Gamow\'s coverage), as listed in the Dec 16 plan. Anything marked "approx." there should still be checked against the book before scripts are written.', bold_lead='BONUS check: ')

# ---------- 3 ----------
d.add_heading('4. Labels, IDs and folders',1)
bullet('Displayed labels "3.5" and "5.5", placed after III and after V on the hub, in the Toys & Field Tests list, the SOURCE CODE vault, the Lab Archive and the admin console. Chapters I–IX keep their numbers, so no existing label or ID changes.', bold_lead='Display: ')
bullet('Internal chapter numbers 10 and 11, folders chapters/ch10 and chapters/ch11. Reason: every existing folder is ch + integer, and the hub builds links as \'chapters/ch\'+c.n, so integer IDs keep that pattern, sorting and the store keys simple. A display-label map turns 10 into "3.5" and 11 into "5.5" wherever a number becomes a label (today several places use a Roman list that ends at VIII or IX). Folders ch3_5/ch5_5 would also work but would need string IDs or a separate folder field.', bold_lead='Internal: ')
bullet('Save/restore must accept the new IDs: today save.js cleanP keeps only keys matching ^[1-9]$, so 10 and 11 would be dropped. Widen that check and the ROMAN lists. No migration and no backward compatibility with old codes is needed.', bold_lead='Save/restore: ')
bullet('Renumbering is still not needed.', bold_lead='Renumbering: ')

# ---------- 4 ----------
d.add_heading('5. Suit placement (suggestion)',1)
para('Checked against the hub suit SVG (index.html, lines 115–127) and the zones in assets/js/chapters.js.')
table(['Zone on the hub suit','Used by','SVG shape'],[
 ('head','I · Sensor Suite','circle cx 60, cy 24, r 16'),
 ('helmet (visor)','VII · Imaging Suite · Quantum Chips','path over the top of the head'),
 ('armL (left arm)','II · Targeting & Trajectory','rect x 12, y 50, 20×36'),
 ('wrist (left wrist)','VI · Clocks & Navigation','rect x 12, y 90, 20×14'),
 ('armR (right arm, incl. forearm)','V · Power, Coils & Radio','rect x 88, y 50, 20×54'),
 ('back (two side panels)','IV · Heat Management','paths at x 32–38 and 82–88'),
 ('spine','VIII · Core','rect x 56, y 46, 8×58'),
 ('boots','III · Thrust & Flight','rect x 38, y 172, 42×18'),
 ('waist band','FREE (Chapter IV moved from waist to back, owner decision #16)','rect x 42, y 92, 36×14'),
 ('legs (two outlines)','FREE: drawn only as "base" outlines, no zone yet','rects x 42–56 and 64–78, y 110–170'),
],[6.0,11.0,9.0])
d.add_paragraph()
para('Put Chapter 3.5 (Gyros & Suspension) on the waist band, and Chapter 5.5 (Wires, Waves and Lenses) on a new legs zone made from the two leg outlines.', bold_lead='Recommendation: ')
bullet('Gyros and balance act about the body\'s center, which sits at the waist; the waist band is already drawn as a zone, so it only needs assigning.', bold_lead='Why waist for 3.5: ')
bullet('The legs are the largest free area, long enough to show cable runs and signal lines down the leg armor plus knee joints (leg servos for balance and jumps tie back to 3.5\'s springs and rotation). The waist band is a thin strip (36×14) that would suit wires poorly.', bold_lead='Why legs for 5.5: ')
bullet('The legs sit between the waist (3.5) and the boots (III), so lighting them keeps the suit filling in from the middle outward. Lenses and optics would fit the visor better thematically, but the helmet is VII\'s zone.', bold_lead='Also: ')
bullet('The right wrist/forearm is not suggested: the right arm is one zone for V (y 50–104), so a wrist piece there would have to be cut out of V\'s zone, while the legs are free.', bold_lead='Right wrist: ')
bullet('Both leg rectangles become one zone with data-z="legs" (both light together, like the two back panels for IV). Give the waist and legs the same un/bt states as the other zones, and keep the spine visible where it overlaps the waist band.', bold_lead='Drawing the legs zone: ')
p=d.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER
p.add_run().add_picture(V3+'doc-suit-mock.png', width=Cm(10.5))
caption('Mock-up: the hub suit drawing with the proposed zones in amber. 3.5 on the waist band, 5.5 on a new legs zone. Existing zones are outlined in cyan.')

# ---------- 5 ----------
d.add_heading('6. Hub rearrangement (proposal)',1)
para('Today the grid has 4 columns (repeat(4,1fr)): 8 chapter tiles in two rows, then the Chapter IX tile as a wide tile across the bottom. Phones (560 px wide or less) use 2 columns. With the new chapters there are 10 system tiles plus IX, 11 slots in all.')
table(['Option','Layout (story order)','Measured tile size','Notes'],[
 ('A. 5 columns × 2 rows (recommended)','Row 1: I, II, III, 3.5, IV · Row 2: V, 5.5, VI, VII, VIII · IX wide below','iPad landscape 1024×768: 179×179 px (today 228). iPad portrait 768×1024: 128 px wide (today 164). Phone: unchanged 2 columns, 152 px.','Keeps two rows and the IX banner right below, so the hub stays about as tall as today. Each new chapter sits right after the chapter it follows.'),
 ('B. Keep 4 columns','Row 1: I, II, III, 3.5 · Row 2: IV, V, 5.5, VI · Row 3: VII, VIII (two empty slots)','Same as today: 228 px landscape, 164 px portrait.','Tiles stay large, but the hub grows by one row (about +240 px on landscape), and the last row is half empty.'),
 ('Phone ≤560 px','2 columns, story order','152 px wide','Same in both options. Pairs fall as I II / III 3.5 / IV V / 5.5 VI / VII VIII, then IX.'),
],[4.6,7.4,6.6,7.4])
d.add_paragraph()
para('Option A, 5 columns × 2 rows with IX as the wide tile underneath; phones stay at 2 columns. If the narrower portrait tiles read poorly on a real iPad, fall back to Option B.', bold_lead='Recommendation: ')
bullet('In the Option A portrait mock the tiles are only 128 px wide, and long names wrap to three or four lines. Check legibility of labels, icons and the OPEN FILE buttons on iPad portrait (768×1024) and landscape (1024×768 and 1180×820).', bold_lead='To verify: ')
bullet('The "3.5" and "5.5" numeral tags fit in the small tag box. New tiles need their own icons (the mock-ups reuse the III and V icons as placeholders).', bold_lead='To verify: ')
bullet('The segment bar has 10 segments and the text reads "of 10 blueprints unlocked · of 10 parts online". The tiny suit in the Suit status bar still shows the new zones.', bold_lead='To verify: ')
bullet('The phone header already runs wider than the screen today (header buttons reach about 524 px on a 390 px phone). This is not caused by the new chapters, but it is worth checking when the hub is rearranged.', bold_lead='Side note: ')

it=d.add_table(rows=1,cols=2)
imgs=[('doc-hub-5col-land.png',7.0,'Option A, iPad landscape 1024×768'),('doc-hub-5col-port.png',5.4,'Option A, iPad portrait 768×1024')]
for i,(f,w,c) in enumerate(imgs):
    pp=it.rows[0].cells[i].paragraphs[0]; pp.alignment=WD_ALIGN_PARAGRAPH.CENTER
    pp.add_run().add_picture(V3+f, width=Cm(w))
    cp=it.rows[0].cells[i].add_paragraph(); cp.alignment=WD_ALIGN_PARAGRAPH.CENTER
    r=cp.add_run(c); r.italic=True; r.font.size=Pt(8.5)
for row in it.rows:
    for i,w in enumerate([13.0,10.0]): row.cells[i].width=Cm(w)
d.add_paragraph()  # keeps the two image tables separate
it=d.add_table(rows=1,cols=2)
imgs=[('doc-hub-5col-phone.png',3.3,'Phone 390 px, 2 columns (same in A and B)'),('doc-hub-4col-land.png',10.0,'For comparison: Option B (keep 4 columns), iPad landscape 1024×768')]
for i,(f,w,c) in enumerate(imgs):
    pp=it.rows[0].cells[i].paragraphs[0]; pp.alignment=WD_ALIGN_PARAGRAPH.CENTER
    pp.add_run().add_picture(V3+f, width=Cm(w))
    cp=it.rows[0].cells[i].add_paragraph(); cp.alignment=WD_ALIGN_PARAGRAPH.CENTER
    r=cp.add_run(c); r.italic=True; r.font.size=Pt(8.5)
for row in it.rows:
    for i,w in enumerate([6.0,13.0]): row.cells[i].width=Cm(w)
caption('Mock-ups of the rearranged hub, made from the live hub with the two new tiles added in story order. Dashed amber tiles marked NEW are the new chapters; their icons are placeholders. The tiles show the confirmed suit-system names. The IX tile still shows today\'s "All eight systems" (section 8). "[XX] giants" = to be recounted when built.')

for tb_ in it.rows: pass
for tb_ in d.tables:
    for row in tb_.rows:
        trPr=row._tr.get_or_add_trPr()
        if trPr.find(qn('w:cantSplit')) is None:
            cs=OxmlElement('w:cantSplit'); trPr.append(cs)

# ---------- 6 ----------
d.add_heading('7. Suit completion: 8 parts become 10',1)
para('Both new chapters count toward suit completion. Every place that counts or names 8 parts moves to 10:')
for t in [
 'Hub Suit status: "N of 8 blueprints unlocked · N of 8 parts online" becomes "of 10"; the segment bar goes from 8 to 10 segments (index.html).',
 'Completion check: store.js markComplete loops n<=8; it must require all ten system chapters (1–8, 10, 11).',
 'Save panel and save code: "k of 8 parts online" (savepanel.js status, save.js partsOnline, loop n<=8) becomes "of 10".',
 'SUIT COMPLETE: the Chapter VIII page shows SUIT COMPLETE when I–VIII are done; it must also require 3.5 and 5.5. The finale text "Fourteen systems, eight chapters, one book" needs rewording.',
 'Hub subtitle "Eight systems. Twenty-six giants of physics…" and intro title "A physics workshop in eight chapters" become ten (giants recounted when built).',
 'Chapter IX wording ("eight systems") becomes "ten systems" (decided; section 8).',
]:
    bullet(t)

# ---------- 8 ----------
d.add_heading('8. Checkrides and Chapter IX (decided)',1)
para('Chapters 3.5 and 5.5 each get their own VERA ASKS checkride.', bold_lead='Checkrides: ')
bullet('Each checkride is planned first and approved by Gerry as usual, before any questions are written into the app.', bold_lead='Approval: ')
bullet('Target difficulty is not dumbed down. Any question that needs heavier mid-high-school math (logarithms, quadratics, trig, multi-step algebra) is flagged in the checkride plan, and asked about when in doubt.', bold_lead='Difficulty: ')
bullet('Gerry (3:34 PM ET): "yes, new chapters, same for tiers for each, with their own pools etc". Decided: the 3.5 and 5.5 checkrides work exactly like the existing chapter checkrides. Each new chapter gets its own checkride with the same tiers (Preflight Check, Moon, Mars, Earth, and Jupiter shown locked as CLASSIFIED with its items banked), and each tier has its own question pool belonging to that chapter. The existing chapters\' pools are unchanged.', bold_lead='Tiers and pools: ')
bullet('Checked in the live v32 working copy: the tiers are set once for all chapters in assets/js/vera-config.js, and each chapter keeps its own pool in chapters/chN/vera-data.js, where every question carries a tier tag (preflight, moon, mars, earth or jupiter). Pool sizes differ per chapter; for example Chapter V has Preflight 6, Moon 8, Mars 8 and Earth 8.', bold_lead='Structure today: ')
bullet('The pool size of each tier for 3.5 and 5.5 will be set in their checkride plans, which are planned first and approved by Gerry. preflightCounts in vera-config.js and the All Checkrides hub gain entries for the new IDs 10 and 11. Jupiter stays locked for the new chapters, as for the others.', bold_lead='Pool sizes: ')
bullet('Each new chapter gets its own checkride files: chapters/ch10/vera-data.js and vera.html, and the same for ch11.', bold_lead='Files: ')

bullet('The All Checkrides hub lists chapters with a fixed title map; add entries for 3.5 and 5.5 in story order.', bold_lead='Checkrides hub: ')
para('The new chapters propagate into Chapter IX (Integration: The Whole Machine).', bold_lead='Chapter IX: ')
bullet('IX says "eight systems" in several places: the IX hub tile ("All eight systems · one flight · one ALL-UP TEST", visible in the section 6 mock-ups), the IX landing page and the IX.1 patch note. These become ten.', bold_lead='Wording: ')
bullet('Update the six flight stages and the Kill One Law breakers so that Gyros & Suspension and Comms & Optics are part of the flight and can fail like the other systems. New lanes or breakers may need art.', bold_lead='Flight stages and Kill One Law: ')
bullet('Gerry: "perhaps by exchanging with the advanced part we might segregate as “boosters” or ." Recorded as a tentative thought: the IX changes might be done by swapping some IX content with the advanced chapters that could become Suit Boosters. How to do it is not decided; it depends on the Suit Boosters idea, which is under consideration but not planned (section 9). Step 1 plans the IX propagation on its own.', bold_lead='Tentative thought: ')

# ---------- 9 ----------
d.add_heading('9. Suit Boosters: considered, not planned (outside step 1)',1)
para('Correction to version 2: version 2 guessed that "the advanced part" meant the DEEP CODE forms of the SOURCE CODE cards. Gerry clarified: "by that I meant the entire chapters that would be too much for high-school etc."')
bullet('The "advanced part" means entire chapters whose content would be too much for high school. Such chapters might be segregated as Suit Boosters.', bold_lead='Meaning: ')
bullet('Gerry: "That part is still a change considered not planned." It is recorded here only and is not part of step 1. Which chapters would count as "too much for high school" has not been discussed.', bold_lead='Status: ')
bullet('If Suit Boosters is ever planned, it may affect how the Chapter IX changes are made (the tentative thought in section 8).', bold_lead='Link to IX: ')

# ---------- 8 ----------
d.add_heading('10. Teaser and intro: notes for later',1)
para('Notes only. The captions and speech will be changed later; no remake is planned now.')
table(['Where','Current text','Later change'],[
 ('Teaser voice + caption, Avram (A5)','"Pack your toolbelt across all eight chapters, lock in your prediction, and let the sim decide."','"eight" becomes "ten" (re-voice or re-word).'),
 ('Teaser voice + caption, Avram (A6)','"All eight systems green. Still look like a mannequin?"','"eight" becomes "ten".'),
 ('Teaser voice, Vera (V8)','"Not anymore. Eight systems. Twenty-six giants of physics. Stand on their shoulders to build the suit."','"Eight" becomes "Ten"; giants to be recounted when built. The same line is also on the hub.'),
 ('Teaser captions for V8','"Not anymore. 8 systems. 364 stories of discovery. 83 experiments." / "135 laws decrypted. 26 giants of physics. Stand on their shoulders to build the suit."','8 → 10; 364, 83, 135 and 26 to be recounted when built.'),
 ('Teaser on-screen stats','8 SYSTEMS · 364 STORIES OF DISCOVERY · 83 EXPERIMENTS · 135 LAWS DECRYPTED · 26 GIANTS OF PHYSICS','8 → 10; the other four to be recounted when built.'),
 ('Teaser hub shot and pill','Hub wall shot; pill "FEED 02 · 8 SYSTEMS"; hub line "8 systems. 26 giants of physics. Stand on their shoulders."','Re-record the hub shot with the rearranged 5×2 grid; 8 → 10.'),
 ('Intro title card (caption)','"A physics workshop in eight chapters"','"eight" becomes "ten".'),
 ('Intro hub shot (overlay tag)','"EIGHT SYSTEMS. 26 GIANTS."','"TEN SYSTEMS"; giants to be recounted when built.'),
 ('Intro voice, Vera (v2)','"One of eight. Statistically, you\'re the weakest component of this lab."','Probably fine as a joke; change only if wanted.'),
],[5.2,11.4,9.4])

# ---------- 9 ----------
d.add_heading('11. Impact / propagation list, step 1',1)
t=table(['Area','What changes','Files / examples','Effort'],[
 ('Chapter registry & hub wall','Add 2 rows (IDs 10 and 11, labels "3.5" and "5.5") and place the tiles in story order. Rearrange the grid to 5×2 (Option A) or keep 4 columns (Option B); phones stay at 2 columns. Update "Eight systems. Twenty-six giants…".','assets/js/chapters.js (PW_CHAPTERS), index.html (grid CSS, subtitle)','M'),
 ('Suit drawing & zones','Assign the free waist band to 3.5. Draw a new legs zone from the two leg outlines for 5.5 (Gerry: "we\'ll draw a new zone"). Two new tile icons.','index.html (#suit SVG), assets/js/icons.js, docs/authoring/CHAPTER-FROM-GAMOW.md (zone list)','S–M'),
 ('Progress & suit completion (10 parts)','Both new chapters count toward completion. "of 8" becomes "of 10" in the hub counter, segment bar (8 → 10) and save panel; markComplete and partsOnline loops must include IDs 10 and 11.','index.html, assets/js/store.js (REQ, markComplete), assets/js/save.js (partsOnline), assets/js/savepanel.js','M'),
 ('Save/restore IDs','Save/restore must accept the new IDs (cleanP keeps only ^[1-9]$ today); add display labels for 10 and 11 to the ROMAN lists. No migration or backward compatibility work (nothing deployed).','assets/js/save.js (cleanP, ROMAN), assets/js/savepanel.js (ROMAN)','S'),
 ('New chapter content','Two full chapters: picker page, 4–5 sub-files each (story, toy, SOURCE CODE, Field Test, patch notes), shared css/lib.','chapters/ch10, chapters/ch11 (new), copied from a recent chapter such as ch5','L (the main build)'),
 ('Story continuity hooks','Change the end-of-chapter NEXT lines: III.6 "NEXT Chapter IV" → 3.5, and V.5 "NEXT Chapter VI" → 5.5; opening callbacks in IV and VI only if wanted.','chapters/ch3/f6/index.html, chapters/ch5/f5/index.html (+ story.js lines)','S'),
 ('Toys & Field Tests list','Add entries for the new lessons; add "3.5" / "5.5" to the label list; ordering follows hub order.','toys.html, assets/js/toys-index.js','S'),
 ('VERA ASKS checkrides','Decided: a new checkride per new chapter (plan first, owner approval, as usual; heavier mid-high-school math flagged). Same tiers for each new chapter, each tier with its own pool belonging to that chapter; existing chapters\' pools unchanged. Pool sizes set in the checkride plans. Add 10 and 11 to preflightCounts. Jupiter stays locked. All Checkrides hub lists chapters with a fixed title map; add 3.5 and 5.5.','checkrides.html, assets/js/vera-config.js, new vera-data.js / vera.html per chapter, assets/js/vera-asks.js','M–L'),
 ('SOURCE CODE vault','New law cards (energy, centripetal, Hooke, SHM, rotation; circuits, capacitors, Kirchhoff, Doppler, lenses, standing waves). Vault groups by chapter number; needs the label map and placement in chapter order. Topic chips may need "Circuits" or "Rotation".','assets/js/sourcecode-data.js, assets/js/sourcecode.js (R8), source/index.html','M'),
 ('Math pop-ups','Likely reuse sin/cos, vectors, ln. Possible new tools: square root (period formulas), omega/period. Calculus only in DEEP CODE, as now.','assets/js/sourcecode.js (TOOLS), docs/authoring/MATH-POPUPS.md','S'),
 ('Lab Archive','Optional new records per new chapter (e.g. du Châtelet, Buys Ballot). Rows carry the chapter number; headings use a Roman list; thumbnails come from each record\'s first image.','archive/list.js, archive/records.js, archive/index.html, assets/js/arch-thumbs.js, new images assets/art/ch10|ch11/','S–M'),
 ('Professor / Demo Mode, SHOW ANSWERS','Admin console loops chapters 1–8 with its own Roman list and lesson counts; add the new IDs. Add SHOW ANSWERS keys for the new lessons. Demo unlock must include the new chapters.','assets/js/admin-console.js, assets/js/prof-answers.js','S–M'),
 ('Service worker / offline','Add every new page, script and image to the precache list; bump cache name and build label together.','sw.js, assets/js/admin.js (PW_BUILD)','S'),
 ('Intro teaser video','Notes only (section 10). Captions and speech to be changed later; no remake planned now.','assets/video/build-the-suit-teaser.mp4, assets/js/intro.js','later'),
 ('Chapter IX capstone','Decided: the new systems join IX. "Eight systems" becomes "ten systems" (IX hub tile, IX landing, IX.1 patch note); six flight stages and Kill One Law breakers include Gyros & Suspension and Comms & Optics. Tentative thought: possibly by swapping content with future Suit Boosters chapters (not planned; section 8).','assets/js/chapters.js (PW_CH9), chapters/ch9/…','S (text) to M (new lanes/breakers + art)'),
 ('Finale & suit complete','VIII finale text "Fourteen systems, eight chapters, one book"; SUIT COMPLETE on the Chapter VIII page must require 3.5 and 5.5 too.','chapters/finale/index.html, chapters/ch8/index.html, chapters/ch8/ch8lib.js','S'),
 ('Art & prompts','About 45–67 images per chapter today, so roughly 90–130 new images, plus 2 hub icons, the legs zone drawing and possibly IX art. Backups to the store and GitHub on a non-main branch.','tools/prompts-chN/, tools/sheets/, assets/art/chN/','L'),
 ('Tests','Hard-coded counts change: hub ".slot" count 9 → 11, segment count 8 → 10, "of 8" texts, SOURCE CODE deck 135 and "chapters I–VIII", "Eight systems… Twenty-six giants", offline cache list. Add new chapter tests and run the full regression at 3 sizes.','tools/test_*.py, tools/smoke4*.js','M'),
 ('Docs','Update chapter tables and counts; log decisions and new patches.','README.md, docs/HANDOVER.md, STATUS.md, PATCH-LIST.md, CHANGES.md, docs/CHAPTER-PLANS.md','S'),
],[4.0,11.2,8.6,2.2])

# ---------- 10 ----------
d.add_heading('12. Remaining open decisions',1)
for b in [
 'Build order: Applied Newton (3.5) first?',
]:
    bullet(b)
para('Suit placement (section 5: 3.5 on the waist band, 5.5 on a new legs zone) and hub layout (section 6: 5×2) are still suggestions; Gerry has not confirmed them.', size=9)
para('Not open, but not planned: Suit Boosters (entire chapters too advanced for high school) stays a change under consideration, outside step 1.', size=9)

out='/workspace/review-pack/interlude-chapters/build-the-suit-interlude-chapters-work-plan-v4.docx'
d.save(out); print('saved',out)
