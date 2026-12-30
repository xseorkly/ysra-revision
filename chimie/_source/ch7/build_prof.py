import ccprof as cp_
import io
from lib import *
from playwright.sync_api import sync_playwright
from pypdf import PdfWriter
print(cp_.TOT,cp_.NQ,cp_.PE,cp_.aE,cp_.lu,cp_.kl/3,cp_.Ea,cp_.k20,cp_.t10)
G='CPES · Chapitres 5, 6 et 7 · CC blanc « façon prof » (entraînement, non officiel) · '
with sync_playwright() as p:
    pg=p.chromium.launch().new_page()
    for n,h,c,f in(('essentiel',cp_.avant(),'av','avant le devoir'),('sujet',cp_.sujet(),'pf','Sujet'),('corrige',cp_.corrige(),'','Corrigé')):
        s=doc('CC blanc chimie',h,c).replace("ibm-plex-serif/600.css\">","ibm-plex-serif/600.css\"><link rel=\"stylesheet\" href=\"node_modules/@fontsource/ibm-plex-serif/400.css\"><link rel=\"stylesheet\" href=\"node_modules/@fontsource/ibm-plex-serif/400-italic.css\">")
        open(f'{B}/prof-{n}.html','w').write(s);pg.goto(f'file://{B}/prof-{n}.html');pg.evaluate('document.fonts.ready')
        e=pg.evaluate('[...window.E,...[...document.querySelectorAll(".katex-error")].map(x=>x.title)]')
        ft='<div style="font:7px Liberation Sans;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#333"><span>'+G+f+'</span><span>page <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'
        w=PdfWriter();w.append(io.BytesIO(pg.pdf(prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',footer_template=ft)));w.add_metadata({'/Title':'CC blanc de chimie, chapitres 5 à 7 – '+f});w.write(f'/home/claude/cc4/cc-blanc-ch567-{n}.pdf');print(n,len(w.pages),e)
