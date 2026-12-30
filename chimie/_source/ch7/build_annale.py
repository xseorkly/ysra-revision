import annale,io
from lib import *
from playwright.sync_api import sync_playwright
from pypdf import PdfReader,PdfWriter
with sync_playwright() as p:
    pg=p.chromium.launch().new_page();open(B+'/annale.html','w').write(doc('Annale CC4 2026 – Guide',annale.body()));pg.goto(f'file://{B}/annale.html');pg.evaluate('document.fonts.ready')
    print(pg.evaluate('[...window.E,...[...document.querySelectorAll(".katex-error")].map(x=>x.title)]'))
    f='<div style="font:7px Liberation Sans;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#333"><span>CPES · Annale CC n° 4 de chimie (6 mars 2026) · Guide et corrigé détaillé des questions utiles</span><span>page <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'
    x=pg.pdf(prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',footer_template=f)
w=PdfWriter();w.append(io.BytesIO(x));w.add_metadata({'/Title':'Annale CC4 2026 – Guide et corrigé détaillé'});w.write('/home/claude/cc4/guide.pdf');print(len(w.pages))
