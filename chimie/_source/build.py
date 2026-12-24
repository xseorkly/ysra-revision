import cours,fiche,exos,asyncio,sys,io,os
from lib import *
from playwright.sync_api import sync_playwright
from pypdf import PdfReader,PdfWriter
OUT=B+'/out';os.makedirs(OUT,exist_ok=True)
T='CPES 2026/2027 · Chapitre 6 · '
D=[('ch6-cours-explique','Chapitre 6 – Cinétique en réacteur fermé – Cours expliqué',cours.body(),'','Cours expliqué'),
('ch6-essentiel','Chapitre 6 – L’essentiel à connaître',fiche.essentiel(),'fiche','L’essentiel à connaître'),
('ch6-td6-enonces','TD 6 – Cinétique – Énoncés',exos.td(0),'sujet','TD 6 · Énoncés'),('ch6-td6-corrige','TD 6 – Cinétique – Corrigé détaillé',exos.td(1),'','TD 6 · Corrigé'),
('ch6-exercices-enonces','Exercices supplémentaires chapitre 6 – Énoncés',exos.sup(0),'sujet','Exercices supplémentaires · Énoncés'),('ch6-exercices-corrige','Exercices supplémentaires chapitre 6 – Corrigé détaillé',exos.sup(1),'','Exercices supplémentaires · Corrigé'),
('ch6-controle-essentiel','Contrôle commun chapitre 6 – L’essentiel',fiche.avant(),'av','Contrôle commun · avant le devoir'),
('ch6-controle-sujet','Contrôle commun chapitre 6 – Cinétique – Sujet',exos.cc(0),'sujet','Contrôle · Sujet'),('ch6-controle-corrige','Contrôle commun chapitre 6 – Cinétique – Corrigé détaillé',exos.cc(1),'','Contrôle · Corrigé')]
for c,s in((0,'enonces'),(1,'enonces-corriges')):
    D.append(('eval-ch6-'+s,'Spécial évaluation chapitre 6',exos.ev_cov(c)+'<div class="pb"></div>'+'<div class="av" style="margin:0">'+fiche.avant()+'</div><div class="pb"></div>'+exos.ev(c),'' if c else 'sujet','Spécial évaluation · '+('énoncés + corrigés' if c else 'énoncés')))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    for n,t,h,c,f in D:
        open(f'{B}/{n}.html','w').write(doc(t,h,c));pg.goto(f'file://{B}/{n}.html');pg.evaluate('document.fonts.ready')
        e=pg.evaluate('[...window.E,...[...document.querySelectorAll(".katex-error")].map(x=>x.title)]');
        over=pg.evaluate('''()=>{const o=[];document.body.style.width="180mm";document.querySelectorAll(".katex-display .katex-html,table,p,.box").forEach(x=>{const r=x.closest(".card,.i,body").getBoundingClientRect(),q=x.getBoundingClientRect();let w=x.matches(".katex-html")?Math.max(...[...x.children].map(z=>z.getBoundingClientRect().right)):q.right;if(w>r.right+1)o.push(x.textContent.slice(0,60)+" +"+Math.round(w-r.right))});document.body.style.width="";return o}''')
        ft='<div style="font:7px Liberation Sans;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#333"><span>'+T+f+'</span><span>page <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'
        x=pg.pdf(prefer_css_page_size=True,print_background=True,display_header_footer=True,header_template='<span></span>',footer_template=ft)
        w=PdfWriter();w.append(io.BytesIO(x));w.add_metadata({'/Title':t});w.compress_identical_objects();w.write(f'{OUT}/{n}.pdf')
        print(n,len(PdfReader(f'{OUT}/{n}.pdf').pages),'p',round(os.path.getsize(f'{OUT}/{n}.pdf')/1e6,2),'Mo',e,over)
