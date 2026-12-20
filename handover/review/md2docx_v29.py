import re, sys
from docx import Document
from docx.shared import Pt, RGBColor, Cm, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import docx.opc.constants

SRC, OUT = sys.argv[1], sys.argv[2]
TITLE = "Build the Suit — Consolidated Review Sheet (v29)"
NAVY = RGBColor(0x1F, 0x2A, 0x44); SLATE = RGBColor(0x3E, 0x4C, 0x66)
ACCENT = "2F6FB0"; TEAL = RGBColor(0x1E, 0x5A, 0x7A); BODY = RGBColor(0x22, 0x22, 0x22)
FONT = "Calibri"

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Inches(8.5), Inches(11)
for a in ("left_margin", "right_margin"): setattr(sec, a, Inches(0.9))
sec.top_margin = Inches(0.9); sec.bottom_margin = Inches(0.85)

def set_font(style, size, color=None, bold=None):
    style.font.name = FONT; style.font.size = Pt(size)
    rpr = style.element.get_or_add_rPr()
    rf = rpr.find(qn('w:rFonts'))
    if rf is None: rf = OxmlElement('w:rFonts'); rpr.append(rf)
    for k in ('w:ascii','w:hAnsi','w:cs','w:eastAsia'): rf.set(qn(k), FONT)
    if color is not None: style.font.color.rgb = color
    if bold is not None: style.font.bold = bold

st = doc.styles
set_font(st['Normal'], 10.5, BODY)
st['Normal'].paragraph_format.space_after = Pt(4)
st['Normal'].paragraph_format.line_spacing = 1.12

def bottom_border(pPr, color, sz=8, space=2):
    pb = OxmlElement('w:pBdr'); b = OxmlElement('w:bottom')
    for k, v in (('val','single'),('sz',str(sz)),('space',str(space)),('color',color)): b.set(qn('w:'+k), v)
    pb.append(b); pPr.append(pb)

for name, size, color, before, after in (("Title",22,NAVY,0,6),("Heading 1",15,NAVY,16,6),("Heading 2",12.5,SLATE,12,4),("Heading 3",11,TEAL,8,3)):
    s = st[name]; set_font(s, size, color, True); s.font.italic = False
    pf = s.paragraph_format; pf.space_before = Pt(before); pf.space_after = Pt(after); pf.keep_with_next = True
    if name == "Heading 1": bottom_border(s.element.get_or_add_pPr(), ACCENT, 8, 3)
    if name == "Title":
        rpr = s.element.get_or_add_rPr()
        for t in rpr.findall(qn('w:spacing')): rpr.remove(t)
        bottom_border(s.element.get_or_add_pPr(), ACCENT, 12, 4)
for name in ("List Bullet","List Bullet 2","List Number"):
    s = st[name]; set_font(s, 10.5, BODY); s.paragraph_format.space_after = Pt(3)

def add_hyperlink(par, url, text, bold=False):
    rid = par.part.relate_to(url, docx.opc.constants.RELATIONSHIP_TYPE.HYPERLINK, is_external=True)
    h = OxmlElement('w:hyperlink'); h.set(qn('r:id'), rid)
    r = OxmlElement('w:r'); rpr = OxmlElement('w:rPr')
    rs = OxmlElement('w:rStyle'); rs.set(qn('w:val'), 'Hyperlink'); rpr.append(rs)
    c = OxmlElement('w:color'); c.set(qn('w:val'), ACCENT); rpr.append(c)
    u = OxmlElement('w:u'); u.set(qn('w:val'), 'single'); rpr.append(u)
    if bold: rpr.append(OxmlElement('w:b'))
    r.append(rpr); t = OxmlElement('w:t'); t.text = text; t.set(qn('xml:space'), 'preserve'); r.append(t)
    h.append(r); par._p.append(h)

TOK = re.compile(r'(\*\*.+?\*\*|`[^`]+`|(?<![\w*])\*[^*]+?\*(?![\w*])|https?://\S+)')
def add_inline(par, text, bold=False, color=None, size=None, ital=False):
    for part in TOK.split(text):
        if not part: continue
        b, i, code = bold, False, False
        if part.startswith('**') and part.endswith('**') and len(part) > 4:
            add_inline(par, part[2:-2], True, color, size, ital); continue
        if part.startswith('`') and part.endswith('`'): part = part[1:-1]; code = True
        elif part.startswith('http'):
            tail = ''
            while part and part[-1] in ').,': tail = part[-1] + tail; part = part[:-1]
            add_hyperlink(par, part, part, bold); 
            if tail: add_inline(par, tail, bold, color, size)
            continue
        elif part.startswith('*') and part.endswith('*') and len(part) > 2:
            add_inline(par, part[1:-1], bold, color, size, True); continue
        r = par.add_run(part); r.bold = b; r.italic = ital or i
        if code: r.font.color.rgb = TEAL
        elif color: r.font.color.rgb = color
        if size: r.font.size = Pt(size)

def cell_shade(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr(); sh = OxmlElement('w:shd')
    sh.set(qn('w:val'),'clear'); sh.set(qn('w:color'),'auto'); sh.set(qn('w:fill'),fill); tcPr.append(sh)

def table_props(tbl):
    tblPr = tbl._tbl.tblPr
    borders = OxmlElement('w:tblBorders')
    for e in ('top','left','bottom','right','insideH','insideV'):
        el = OxmlElement('w:'+e)
        if e in ('left','right','insideV'): el.set(qn('w:val'),'nil')
        else:
            el.set(qn('w:val'),'single'); el.set(qn('w:sz'),'12' if e in ('top','bottom') else '4')
            el.set(qn('w:color'), ACCENT if e in ('top','bottom') else 'D5DCE6')
        borders.append(el)
    tblPr.append(borders)
    mar = OxmlElement('w:tblCellMar')
    for e, v in (('top',70),('bottom',70),('left',110),('right',110)):
        el = OxmlElement('w:'+e); el.set(qn('w:w'),str(v)); el.set(qn('w:type'),'dxa'); mar.append(el)
    tblPr.append(mar)

USABLE = 6.7
def add_table(rows):
    hdr, body = rows[0], rows[1:]
    n = len(hdr)
    t = doc.add_table(rows=0, cols=n); t.alignment = WD_TABLE_ALIGNMENT.CENTER; t.autofit = False
    table_props(t)
    lens = [max(len(re.sub(r'[*`]','',r[c])) for r in rows) for c in range(n)]
    if n == 2: w = [2.3, USABLE-2.3]
    elif n == 3: w = [0.4, 1.8, USABLE-2.2]
    else: w = [1.5] + [(USABLE-1.5)/(n-1)]*(n-1)
    for ri, row in enumerate(rows):
        cells = t.add_row().cells
        trPr = t.rows[ri]._tr.get_or_add_trPr()
        trPr.append(OxmlElement('w:cantSplit'))
        if ri == 0: trPr.append(OxmlElement('w:tblHeader'))
        is_total = row[0].strip().lower() == 'total'
        for ci, txt in enumerate(row):
            c = cells[ci]; c.width = Inches(w[ci])
            p = c.paragraphs[0]; p.paragraph_format.space_after = Pt(0); p.paragraph_format.line_spacing = 1.05
            numeric = n >= 4 and ci > 0
            if numeric: p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            if ri == 0:
                cell_shade(c, "1F2A44"); add_inline(p, txt.replace('**',''), True, RGBColor(0xFF,0xFF,0xFF), 10)
            else:
                cell_shade(c, "E8EEF6" if is_total else ("F3F6FA" if ri % 2 == 0 else "FFFFFF"))
                add_inline(p, txt, is_total or (ci == 0 and n <= 3), None, 10)
            if ri == 0: p.paragraph_format.keep_with_next = True
    for ci in range(n):
        for c in t.columns[ci].cells: c.width = Inches(w[ci])
    grid = t._tbl.tblGrid
    for ci, gc in enumerate(grid.findall(qn('w:gridCol'))): gc.set(qn('w:w'), str(int(w[ci]*1440)))
    tblPr = t._tbl.tblPr
    tw = tblPr.find(qn('w:tblW'))
    if tw is None: tw = OxmlElement('w:tblW'); tblPr.append(tw)
    tw.set(qn('w:w'), str(int(USABLE*1440))); tw.set(qn('w:type'), 'dxa')
    lay = OxmlElement('w:tblLayout'); lay.set(qn('w:type'), 'fixed'); tblPr.append(lay)
    sp = doc.add_paragraph(); sp.paragraph_format.space_after = Pt(2)

def field(par, instr):
    for kind, val in (('begin',None),('instr',instr),('separate',None),('text','1'),('end',None)):
        r = par.add_run(); r.font.size = Pt(8.5); r.font.color.rgb = SLATE
        if kind == 'instr':
            it = OxmlElement('w:instrText'); it.set(qn('xml:space'),'preserve'); it.text = val; r._r.append(it)
        elif kind == 'text': r.text = val
        else:
            fc = OxmlElement('w:fldChar'); fc.set(qn('w:fldCharType'), kind); r._r.append(fc)

# header / footer
hp = sec.header.paragraphs[0]; hp.text = ''
r = hp.add_run(TITLE); r.font.size = Pt(8.5); r.font.color.rgb = SLATE
bottom_border(hp._p.get_or_add_pPr(), "C9D3E0", 4, 4)
fp = sec.footer.paragraphs[0]; fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = fp.add_run(TITLE + "   ·   Page "); r.font.size = Pt(8.5); r.font.color.rgb = SLATE
field(fp, 'PAGE'); r = fp.add_run(" of "); r.font.size = Pt(8.5); r.font.color.rgb = SLATE; field(fp, 'NUMPAGES')

lines = open(SRC, encoding='utf-8').read().splitlines()
i = 0; prev_kind = None
while i < len(lines):
    ln = lines[i]; s = ln.strip()
    if not s or s == '---': i += 1; continue
    if s.startswith('|'):
        rows = []
        while i < len(lines) and lines[i].strip().startswith('|'):
            cells = [c.strip() for c in lines[i].strip().strip('|').split('|')]
            if not all(re.fullmatch(r':?-+:?', c) for c in cells): rows.append(cells)
            i += 1
        add_table(rows); continue
    m = re.match(r'(#{1,3}) (.*)', s)
    if m:
        lvl = len(m.group(1)); text = m.group(2).replace('`','')
        if lvl == 1: p = doc.add_paragraph(style='Title'); add_inline(p, text)
        else: p = doc.add_heading(level=lvl-1); add_inline(p, text)
        i += 1; continue
    indent = len(ln) - len(ln.lstrip())
    m = re.match(r'- \[( |x)\] (.*)', s)
    if m:
        p = doc.add_paragraph(); p.paragraph_format.left_indent = Inches(0.25); p.paragraph_format.space_after = Pt(3)
        r = p.add_run(('☑' if m.group(1) == 'x' else '☐') + '  '); r.font.color.rgb = TEAL
        nxt = lines[i+1].strip() if i+1 < len(lines) else ''
        if nxt.startswith('- ['): p.paragraph_format.keep_with_next = True
        add_inline(p, m.group(2)); i += 1; continue
    if s.startswith('- '):
        p = doc.add_paragraph(style='List Bullet 2' if indent >= 2 else 'List Bullet')
        if indent >= 4: p.paragraph_format.left_indent = Inches(1.0)
        add_inline(p, s[2:]); i += 1; continue
    m = re.match(r'(\d+)\. (.*)', s)
    if m:
        p = doc.add_paragraph(); p.paragraph_format.left_indent = Inches(0.35); p.paragraph_format.first_line_indent = Inches(-0.3)
        p.paragraph_format.space_after = Pt(5)
        r = p.add_run(m.group(1) + '.'); r.bold = True; r.font.color.rgb = NAVY
        p.add_run('\t'); p.paragraph_format.tab_stops.add_tab_stop(Inches(0.35))
        add_inline(p, m.group(2)); i += 1; continue
    p = doc.add_paragraph()
    if s.startswith('**Updated') or s.startswith('**Live site'):
        p.paragraph_format.space_after = Pt(2)
    add_inline(p, s); i += 1

doc.core_properties.title = TITLE; doc.core_properties.author = "Gerry Hendley"
doc.save(OUT)
print("saved", OUT)
