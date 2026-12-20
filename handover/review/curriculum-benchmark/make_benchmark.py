from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.section import WD_ORIENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

d=Document()
s=d.sections[0]
s.orientation=WD_ORIENT.LANDSCAPE
s.page_width, s.page_height = Cm(29.7), Cm(21.0)
for m in ('left_margin','right_margin','top_margin','bottom_margin'): setattr(s,m,Cm(1.3))
st=d.styles['Normal']; st.font.name='Calibri'; st.font.size=Pt(10)

def shade(cell,color):
    tcPr=cell._tc.get_or_add_tcPr(); sh=OxmlElement('w:shd')
    sh.set(qn('w:val'),'clear'); sh.set(qn('w:color'),'auto'); sh.set(qn('w:fill'),color); tcPr.append(sh)

d.add_heading('Build the Suit: physics curriculum benchmark',0)
p=d.add_paragraph('Prepared Wed Dec 16, 2026 (ET). Compares what Build the Suit (BTS) covers in Chapters I-IX with high-school physics curricula, roughly by grade, and marks college-level spillover.')

d.add_heading('1. Method and grade mapping',1)
d.add_paragraph('BTS content was taken from the live v32 working copy: the SOURCE CODE law cards (LITE and DEEP CODE), chapter files, toys, field tests and VERA ASKS questions. Curricula were read from official syllabus documents where possible, otherwise from reputable summaries of them (see Sources). '
 'Grade mapping: US high school = grades 9-12 (ages 14-18); the usual order is biology in 9th, chemistry in 10th and physics in 11th, with AP in 11th-12th. NGSS covers the whole 9-12 band. '
 'IB Diploma = years 1-2, roughly grades 11-12. '
 'South Korea: high school grades 10-12; Integrated Science in grade 10, then the general elective "Physics" (approx. grade 11) and the career electives "Mechanics and Energy" and "Electromagnetism and Quantum" (approx. grades 11-12). '
 'Singapore: O-Level / SEC Physics in Secondary 3-4 (approx. grades 9-10, ages 15-16); A-Level H2 Physics in Junior College years 1-2 (approx. grades 11-12, ages 17-18). '
 'Japan: high school grades 10-12; "Physics Basics" (approx. grade 10) then "Physics" (approx. grades 11-12). '
 '"Approx." marks a placement that is typical rather than fixed. Avram is 14, about US grade 9.')

d.add_heading('2. Benchmark matrix',1)
d.add_paragraph('BTS column: chapters, then depth. LITE = the default story, toys and cards; DEEP CODE = the optional full-formula tier, which is the only place calculus appears. '
 'Cells shaded orange and marked COLLEGE SPILLOVER = BTS goes beyond all the high-school curricula compared here.')

C='COLLEGE SPILLOVER: '
rows=[
('Kinematics & Newtonian mechanics',
 'I.2 lever, pulleys; II.2-II.3 falling, projectiles, pendulum; III.1 Newton\'s three laws, recoil. DEEP: calculus form of Newton 2, rocket equation with ln.',
 'NGSS HS-PS2 (Gr 9-12); AP1 & AP C Mechanics units 1-2, 5-7 (Gr 11-12)',
 'A.1-A.3 SL/HL; A.4 rigid bodies HL (Gr 11-12)',
 'Physics: forces, Newton, momentum; Mech & Energy: projectiles, circular motion (Gr 11-12 approx.)',
 'O-Level kinematics, dynamics, moments (Gr 9-10); H2 projectile, circular motion, oscillations (Gr 11-12)',
 'Physics Basics: motion, forces; Physics: projectiles, circular motion, SHM (Gr 10-12)'),
('Gravitation & orbits',
 'II.1 Kepler\'s laws; III.2-III.3 inverse square, orbits, escape speed, tides, precession. DEEP: Gauss\'s law for gravity (field form).',
 'NGSS HS-ESS1-4; AP C Mechanics (gravitation) (Gr 11-12)',
 'D.1 gravitational fields SL/HL (Gr 11-12)',
 'Mech & Energy: Kepler, satellites, escape speed (Gr 11-12 approx.)',
 'H2 gravitational fields (Gr 11-12)',
 'Physics: Kepler, universal gravitation (Gr 11-12)'),
('Energy, work & momentum',
 'Momentum: III.1 recoil, rocket. Mechanical energy (KE, PE, conservation) has no law card of its own; work appears in IV.2 (work into heat). Light for mechanics.',
 'NGSS HS-PS2-2, HS-PS3; AP1 & AP C units 3-4, 6 (Gr 11-12)',
 'A.2-A.3 SL/HL (Gr 11-12)',
 'Physics: work, energy, momentum conservation (Gr 11 approx.)',
 'O-Level energy (Gr 9-10); H2 collisions (Gr 11-12)',
 'Physics Basics: mechanical energy; Physics: momentum (Gr 10-12)'),
('Fluids',
 'I.3 density, Archimedes; III.4 Pascal, Bernoulli. Solid HS level.',
 'AP1 unit 8 Fluids (Gr 11-12); not a core NGSS item',
 'Not a separate topic (approx.)',
 'Not a named standard (approx.)',
 'O-Level pressure (Gr 9-10)',
 'Physics Basics: pressure, buoyancy (Gr 10)'),
('Thermodynamics & kinetic theory / entropy',
 'IV.1-IV.4 gas laws, heat capacity, first law, Carnot, second law, kinetic theory, random walk. Entropy as probability; DEEP: S = k ln W, dS >= dQ/T. LITE matches HS; statistical entropy goes further.',
 C+'statistical entropy. NGSS HS-PS3-4 (qualitative); AP2 unit 9 (Gr 11-12)',
 'B.1, B.3 SL/HL; B.4 thermodynamics HL (Gr 11-12)',
 'Physics: efficiency, perpetual motion (qualitative); Mech & Energy: ideal gas, first law, entropy (Gr 11-12 approx.)',
 'O-Level kinetic model, heat (Gr 9-10); H2 ideal gases, first law (Gr 11-12)',
 'Physics: kinetic theory, first law (Gr 11-12)'),
('Waves, sound & optics',
 'I.1 strings & pitch; I.4 reflection, refraction; III.5 dispersion, rainbow; III.6 interference, thin films, polarisation. DEEP: wave equation. No Doppler, lenses or standing waves as topics.',
 'NGSS HS-PS4; AP2 units 13-14 (Gr 11-12)',
 'C.1-C.5 SL/HL (Gr 11-12)',
 'Physics: interference, lenses; E&M & Quantum: diffraction, polarisation (Gr 11-12)',
 'O-Level waves, light (Gr 9-10); H2 superposition, polarisation (Gr 11-12)',
 'Physics: waves, sound, Doppler, light interference (Gr 11-12)'),
('Electricity & magnetism',
 'V.1-V.4 charge, Coulomb, cells, Ohm, currents & magnets, motors, electrolysis, induction, Faraday. DEEP: integral forms (Faraday, Ampere laws).',
 'NGSS HS-PS2-4/5; AP2 units 10-12; AP C E&M (Gr 11-12)',
 'B.5, D.2-D.3 SL/HL; D.4 induction HL (Gr 11-12)',
 'Physics: fields, circuits; E&M & Quantum: Lorentz force, induction (Gr 11-12)',
 'O-Level electricity & magnetism (Gr 9-10); H2 fields, circuits, induction (Gr 11-12)',
 'Physics: electric fields, potential, magnetic fields, induction (Gr 11-12)'),
('EM waves / Maxwell',
 'V.5 Maxwell\'s equations, light as an EM wave, Hertz. DEEP: all four equations in differential form (div, curl).',
 C+'Maxwell in differential form. Not in NGSS; AP C E&M names Maxwell\'s equations, mostly in integral form (Gr 12)',
 'Not as equations (approx.; HL induction covers related ideas)',
 'No Maxwell equations found in the standards (approx.)',
 'Not in H2 topic list (approx.)',
 'Physics: electrical oscillations and EM wave generation, touched on (Gr 11-12)'),
('Special relativity',
 'VI.1-VI.4 ether, Michelson-Morley, postulates, time dilation, length contraction, velocity addition, E = mc2, spacetime interval, light cone. DEEP: proper-time integral.',
 'Not in NGSS or AP Physics (college/modern physics)',
 'A.5 Galilean & special relativity, HL only, incl. spacetime diagrams (Gr 12)',
 'Physics: time dilation, length contraction (qualitative) (Gr 11 approx.)',
 'Not in O-Level or H2 topic lists (approx.)',
 'Mass-energy equivalence touched on; SR not a named item (approx.)'),
('General relativity',
 'VI.5 equivalence principle, curved spacetime, light bending; GPS toy. DEEP: Einstein field equation.',
 C+'field equation. Not in NGSS or AP',
 'Not in IB (approx.)',
 'Mech & Energy: equivalence principle, curved spacetime, black holes, gravitational time dilation (Gr 12 approx.); field equation not included',
 'Not covered (approx.)',
 'Not covered (approx.)'),
('Quantum & atomic',
 'IV.5 Wien, Stefan, spectra; VII.1-VII.7 electron, X-rays, Rutherford, Planck, photoelectric, Compton, Bohr, Pauli, de Broglie, uncertainty, tunnelling, Dirac/antimatter. DEEP: Schrodinger equation.',
 C+'Schrodinger equation. NGSS HS-PS4-3 (qualitative); AP2 unit 15 Modern Physics (Gr 11-12)',
 'E.1 SL/HL; E.2 quantum physics HL (Gr 11-12)',
 'Physics: energy levels, duality; E&M & Quantum: photoelectric, probability waves, tunnelling (Gr 11-12)',
 'H2 quantum: photons, de Broglie, wavefunctions, uncertainty, levels (Gr 11-12)',
 'Physics: photoelectric effect, electron diffraction, spectra (Gr 11-12)'),
('Nuclear & particle',
 'VIII.1-VIII.7 radioactivity, half-life, alpha tunnelling, neutrino, cyclotron, binding energy, fission & k, fusion, parity violation, particle zoo. DEEP: dN/dt = -lambda N.',
 C+'in depth (parity violation, particle zoo). NGSS HS-PS1-8; AP2 15.7-15.8 (Gr 11-12)',
 'E.3-E.5 SL/HL (Gr 11-12)',
 'Fusion in stars (E&M & Quantum) (Gr 11-12 approx.)',
 'O-Level radioactivity, fission, fusion (Gr 10); H2 nuclear physics (Gr 11-12)',
 'Physics Basics: fission, radiation; Physics: nuclei, decay (Gr 10-12)'),
('Math tools',
 'Pop-ups for sin, cos, tan, ln/log/e and vectors; plain-words keys for calculus symbols (d, partial, nabla, integral) in DEEP CODE only. VERA ASKS flags heavier items (logs, multi-step algebra, 1/n2).',
 'NGSS: algebra; AP1/AP2 algebra-based; AP C calculus-based (Gr 11-12)',
 'Algebra and trig; calculus not required (approx.)',
 'School math incl. calculus in advanced electives (approx.)',
 'H2 uses calculus ideas such as rates of change (approx.)',
 'High-school math; calculus in Math III (approx.)'),
('History & nature of science',
 'The core of BTS: every chapter tells the story of discovery, with DEPRECATED cards for old wrong laws, IX.2 "Nature is the ultimate referee" and IX.3 on free inquiry. Stronger than any syllabus here.',
 'NGSS nature-of-science connections (light)',
 'Nature of science strand (light)',
 'Some standards cite the history of science (light)',
 'Light (approx.)',
 'Light (approx.)'),
]

hdr=['Topic','Build the Suit (chapters, depth)','US: NGSS / AP','IB Physics (SL/HL)','South Korea','Singapore (O-Level / H2)','Japan']
t=d.add_table(rows=1,cols=len(hdr)); t.style='Table Grid'
for i,h in enumerate(hdr):
    c=t.rows[0].cells[i]; c.text=''; r=c.paragraphs[0].add_run(h); r.bold=True; r.font.size=Pt(9); shade(c,'D9E2F3')
for row in rows:
    cells=t.add_row().cells
    for i,v in enumerate(row):
        cells[i].text=''
        spill = v.startswith('COLLEGE SPILLOVER')
        if spill:
            a,b=v.split(': ',1)
            rr=cells[i].paragraphs[0].add_run(a+': '); rr.bold=True; rr.font.color.rgb=RGBColor(0xC0,0x50,0x00)
            cells[i].paragraphs[0].add_run(b); shade(cells[i],'FCE4D6')
        else:
            cells[i].paragraphs[0].add_run(v)
        for pp in cells[i].paragraphs:
            for rr in pp.runs: rr.font.size=Pt(8.5)
        if i==0: cells[i].paragraphs[0].runs[0].bold=True
widths=[3.0,6.2,3.8,3.3,3.6,3.6,3.5]
for row in t.rows:
    for i,w in enumerate(widths): row.cells[i].width=Cm(w)

d.add_paragraph()
d.add_heading('3. Takeaways',1)
for b in [
 'Ahead of grade: Avram is about 14 (US grade 9), yet LITE already covers most of a full HS physics course (Gr 11-12): Newton, Kepler, orbits, heat, E&M, waves/optics, quantum and nuclear basics.',
 'Special relativity (Ch VI) is ahead of most HS courses: only IB HL and Korea\'s general Physics include it; US AP, Singapore and Japan largely do not.',
 'COLLEGE SPILLOVER, mostly in DEEP CODE: Maxwell\'s equations in differential form (V.5), the Einstein field equation (VI.5), statistical entropy S = k ln W (IV.4), and the Schrodinger equation (VII.6). Gauss\'s law for gravity and the wave equation are also college-style.',
 'Nuclear & particle (Ch VIII) goes deeper than HS: neutrino, alpha decay by tunnelling, parity violation and the particle zoo are usually college or enrichment topics.',
 'Lighter than these curricula (gaps): mechanical energy (KE, PE, conservation) has no law card; circular motion and centripetal force; oscillations / simple harmonic motion; rotational dynamics; circuits beyond Ohm (series/parallel, capacitors, Kirchhoff); Doppler effect; lenses and image formation; sound waves beyond strings.',
 'Math: BTS explains trig, logs and vectors with pop-ups, which suits a 14-year-old meeting them early. Calculus stays in DEEP CODE, in line with AP C and college, not algebra-based HS courses.',
 'History and nature of science is BTS\'s distinctive strength: no curriculum here builds the physics around the story of discovery the way BTS does.',
 'BONUS: frontier items in IX.5 (quantum gravity, dark matter, arrow of time, cold fusion) are open research topics, beyond any syllabus.',
]:
    d.add_paragraph(b,style='List Bullet')

d.add_heading('4. Sources',1)
for s_ in [
 'BTS content: /workspace/v32-build (assets/js/sourcecode-data.js, chapters/ch1-ch9, archive/records.js, docs/authoring/MATH-POPUPS.md), read only.',
 'NGSS Physical Sciences: https://www.nextgenscience.org/discipline/physical-sciences ; HS-PS4-3: https://www.nextgenscience.org/pe/hs-ps4-3-waves-and-their-applications-technologies-information-transfer ; map: https://www.physiworld.com/ngss-physics/',
 'US course sequence: https://empowerly.com/faq/typical-order-of-science-classes-in-high-school',
 'AP Physics 1 CED: https://apcentral.collegeboard.org/pdf/ap-physics-1-course-and-exam-description.pdf',
 'AP Physics 2 Course at a Glance: https://apcentral.collegeboard.org/media/pdf/ap-physics-2-course-at-a-glance.pdf',
 'AP Physics C Mechanics: https://apcentral.collegeboard.org/media/pdf/ap-physics-c-mechanics-course-and-exam-description.pdf ; AP Physics C E&M: https://apcentral.collegeboard.org/media/pdf/ap-physics-c-electricity-and-magnetism-course-and-exam-description.pdf',
 'IB Physics (first assessment 2025), summary: https://ibphysics.in/guides/ib-physics-syllabus ; A.5 detail: https://www.clastify.com/knowledge-hub/ib-syllabus-topics/physics/a/a-5',
 'South Korea 2022 revised curriculum, summaries of the standards: https://namu.wiki/w/2022_개정_교육과정/과학과/고등학교/물리학 ; namu.wiki pages for 역학과 에너지 and 전자기와 양자',
 'Singapore H2 Physics 9478 topics: https://eclatinstitute.sg/blog/h2-physics-notes ; H2 quantum: https://www.miniphysics.com/a-level/h2-physics/quantum-physics ; O-Level/SEC Physics: https://ancourage.academy/articles/o-level-sec-physics-guide-singapore',
 'Japan Course of Study (2018) Physics Basics and Physics: https://digital-supporter.net/mirai-ai/highschool/butsuri-kiso.html ; https://digital-supporter.net/mirai-ai/highschool/butsuri.html',
]:
    pp=d.add_paragraph(s_,style='List Bullet')
    for rr in pp.runs: rr.font.size=Pt(9)

out='/workspace/review-pack/curriculum-benchmark/build-the-suit-curriculum-benchmark.docx'
d.save(out); print('saved',out)
