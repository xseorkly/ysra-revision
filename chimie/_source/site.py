import re,os,zipfile,io,shutil,html
from pypdf import PdfReader,PdfWriter
from lib import *
S='/home/claude/ysra-revision';C=S+'/chimie';DD=C+'/docs'
for f in os.listdir('out'): shutil.copy('out/'+f,DD)
def pg(f): return len(PdfReader(f'{DD}/{f}.pdf').pages)
def mo(f): return fr(max(.1,round(os.path.getsize(f'{DD}/{f}')/1e6,1)))
# recueil
old=os.popen(f'cd {S} && git show HEAD:chimie/docs/recueil-devoirs-chimie.pdf > /tmp/old.pdf').read()
r=PdfReader('/tmp/old.pdf');assert len(r.pages)==194
cur=195;new=[]
for t,a,b in(('TD n° 6 · Cinétique','ch6-td6-enonces','ch6-td6-corrige'),('Exercices supplémentaires','ch6-exercices-enonces','ch6-exercices-corrige'),('Contrôle commun · 2 h','ch6-controle-sujet','ch6-controle-corrige')):
    pa=cur;cur+=pg(a)+pg(a)%2;pb=cur;cur+=pg(b)+pg(b)%2;new.append((t,a,b,pa,pb))
rows=[['Chapitre','Devoir','Énoncé','Corrigé'],['Chapitre 3','DM « Autour du limonène » (TD 3, ex. 11)','—','p. 3'],['Chapitre 3','Devoir surveillé · 2 h','p. 31','p. 37'],['Chapitre 3','Devoir complet · 3 h','p. 59','p. 69'],['Chapitre 4','Devoir complet · 3 h','p. 103','p. 115'],['Chapitre 5','Contrôle commun · 2 h','p. 159','p. 163'],['Chapitre 5','Contrôle commun bis · 2 h','p. 177','p. 181']]+[['Chapitre 6',t,f'p. {x}',f'p. {y}'] for t,_,_,x,y in new]
open('cover.html','w').write(doc('Recueil','<div class="cov" style="padding-top:20pt">'+head('CPES L1 · Chimie · 2026-2027','Recueil des devoirs de chimie',sub='Pour chaque devoir : l’énoncé complet, puis le corrigé détaillé, exercice par exercice. Chaque partie commence sur une page de droite (impression recto verso).')+tab(rows,'t',True)+'<p class="sub">Le DM limonène n’a pas d’énoncé séparé : son corrigé reprend chaque question.</p></div>'))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();q=b.new_page();q.goto(f'file://{B}/cover.html');q.pdf(path='cover.pdf',prefer_css_page_size=True,print_background=True)
cv=PdfReader('cover.pdf');assert len(cv.pages)==1
w=PdfWriter();w.append(r,pages=(0,194),import_outline=True);w.insert_page(cv.pages[0],0);w.remove_page(1)
for t,a,b,x,y in new:
    par=None
    for lab,f,p0 in(('Énoncé',a,x),('Corrigé',b,y)):
        assert len(w.pages)==p0-1,(len(w.pages),p0)
        w.append(PdfReader(f'{DD}/{f}.pdf'),import_outline=False)
        if len(w.pages)%2: w.add_blank_page(595,842)
        if par is None: par=w.add_outline_item('Chapitre 6 · '+t,p0-1)
        w.add_outline_item(lab,p0-1,parent=par)
w.add_metadata({'/Title':'Recueil des devoirs de chimie CPES L1 — énoncés et corrigés'});w.write(DD+'/recueil-devoirs-chimie.pdf');NR=len(w.pages)
# zip : mêmes fichiers + chapitre 6
os.system(f'cd {S} && git show HEAD:chimie/docs/devoirs-chimie.zip > /tmp/old.zip')
with zipfile.ZipFile('/tmp/old.zip') as z,zipfile.ZipFile(DD+'/devoirs-chimie.zip','w',zipfile.ZIP_DEFLATED) as o:
    for n in z.namelist(): o.writestr(n,z.read(n))
    for f in sorted(os.listdir('out')):
        if f.startswith('ch6'): o.write('out/'+f,f)
# page
i=os.popen(f'cd {S} && git show HEAD:chimie/index.html').read()
SV=re.search(r'<svg .*?</svg>',i,re.S).group(0)
def d(n,f,dl,m=None,ess=0):
    k=pg(f);m=m or f'PDF · {k} page{"s" if k>1 else ""} · {mo(f+".pdf")} Mo'
    return f'<div class="doc{" ess" if ess else ""}"><div><span class="n">{n}</span><span class="m">{m}</span></div><div class="btns"><a class="btn dl" href="docs/{f}.pdf" download="{dl}.pdf">{SV}Télécharger</a><a class="btn" href="docs/{f}.pdf" target="_blank" rel="noopener">Ouvrir</a></div></div>\n'
def dv(tag,h,p,*x): return f'<div class="devoir">\n<div class="tag">{tag}</div>\n<h3>{h}</h3>\n<p>{p}</p>\n<div class="docs">\n{"".join(x)}</div>\n</div>\n\n'
sec='''<section class="chap" aria-labelledby="ch6">
<div class="band"><span class="logo" aria-hidden="true">C6</span><div><span class="t">Chapitre 6</span><h2 id="ch6">Cinétique en réacteur fermé de composition uniforme</h2></div></div>
<div class="devoirs">

'''+dv('Cours expliqué · à lire avant le TD','Vitesse, ordres 0, 1 et 2, demi-réaction, Arrhenius, détermination d’un ordre','Le poly repris pas à pas, avec toutes les démonstrations, y compris les parties laissées vides. La fiche de synthèse « L’essentiel » résume tout en 2 pages.',d('Cours expliqué','ch6-cours-explique','Cours_Ch6_Cinetique'),d('L’essentiel (fiche de synthèse)','ch6-essentiel','Essentiel_Ch6_Cinetique'))+dv('TD n° 6 · 12 exercices','Le TD du professeur, corrigé en détail','Peroxodisulfate, NOBr, saponification, argent 110, N<sub>2</sub>O<sub>5</sub>, phosgène, fer(III) et iodure, iodoéthane, propanone, conductimétrie, 2-chloroéthanol, complexe du cobalt.',d('Énoncés','ch6-td6-enonces','TD6_Cinetique_Enonces'),d('Corrigé détaillé','ch6-td6-corrige','TD6_Cinetique_Corrige'))+dv('Exercices supplémentaires · 9 exercices','D’autres exercices sur le modèle du TD','Eau oxygénée, silanol, iode 131 et carbone 14, bromoalcanes, titrage, saccharose, butadiène, ammoniac. Chaque exercice indique celui du TD auquel il ressemble.',d('Énoncés','ch6-exercices-enonces','Exercices_Ch6_Cinetique_Enonces'),d('Corrigé détaillé','ch6-exercices-corrige','Exercices_Ch6_Cinetique_Corrige'))+dv('Contrôle commun · 2 h · noté sur 40','Tout le chapitre 6 : cours, pression, vitesses initiales, absorbance, conductivité','Cinq exercices : questions de cours, chlorure de sulfuryle, monoxyde d’azote, cristal violet, saponification.',d('À lire avant : l’essentiel pour ce devoir','ch6-controle-essentiel','Essentiel_Controle_Ch6','PDF · 1 page · méthodes pour chaque question',1),d('Sujet','ch6-controle-sujet','Controle_Ch6_Sujet'),d('Corrigé détaillé','ch6-controle-corrige','Controle_Ch6_Corrige'))+'</div>\n</section>\n\n'
m='<section class="chap eval" aria-labelledby="eval">';assert i.count(m)==1;i=i.replace(m,sec+m)
e=dv('Chapitre 6','Cinétique en réacteur fermé','5 exercices : questions de cours, peroxodisulfate, iodoéthane, bromoalcane et potasse, 2-chloroéthanol.',d('Énoncés','eval-ch6-enonces','Special_evaluation_Ch6_Enonces'),d('Énoncés + corrigés','eval-ch6-enonces-corriges','Special_evaluation_Ch6_Enonces_Corriges'))
k=i.rindex('</div>\n</section>');i=i[:k]+e+i[k:]
for a,b in(('ch3_ch4_ch5.zip','ch3_ch4_ch5_ch6.zip'),('ZIP, 5,0 Mo',f'ZIP, {mo("devoirs-chimie.zip")} Mo'),('194 p., 3,3 Mo',f'{NR} p., {mo("recueil-devoirs-chimie.pdf")} Mo')):
    assert i.count(a)==1,a;i=i.replace(a,b)
i=i.replace('a.btn.zip{','a.btn.zip{white-space:normal;',1)
open(C+'/index.html','w').write(i)
h=open(S+'/index.html').read().replace('Chapitres 3, 4 et 5</div><div class="ds">Devoirs','Chapitres 3, 4, 5 et 6</div><div class="ds">Cours, TD, devoirs');open(S+'/index.html','w').write(h)
for l in re.findall(r'href="(docs/[^"]+)"',i): assert os.path.exists(C+'/'+l),l
print(NR,new,mo('devoirs-chimie.zip'))
