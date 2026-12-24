import re,os,zipfile,io,shutil,html
from pypdf import PdfReader,PdfWriter
from lib import *
S='/home/claude/ysra-revision';C=S+'/chimie';DD=C+'/docs'
for f in os.listdir('out'): shutil.copy('out/'+f,DD)
def pg(f): return len(PdfReader(f'{DD}/{f}.pdf').pages)
def mo(f): return fr(max(.1,round(os.path.getsize(f'{DD}/{f}')/1e6,1)))
# recueil
old=os.popen(f'cd {S} && git show 7f1339c:chimie/docs/recueil-devoirs-chimie.pdf > /tmp/old.pdf').read()
r=PdfReader('/tmp/old.pdf');assert len(r.pages)==252
cur=253;new=[]
for t,a,b in(('TD n° 7 · Mécanismes','ch7-td7-enonces','ch7-td7-corrige'),('Exercices supplémentaires','ch7-exercices-enonces','ch7-exercices-corrige'),('Contrôle commun · 2 h','ch7-controle-sujet','ch7-controle-corrige'),('Contrôle de synthèse · 2 h','synthese-ch567-sujet','synthese-ch567-corrige')):
    pa=cur;cur+=pg(a)+pg(a)%2;pb=cur;cur+=pg(b)+pg(b)%2;new.append((t,a,b,pa,pb))
rows=[['Chapitre','Devoir','Énoncé','Corrigé'],['Chapitre 3','DM « Autour du limonène » (TD 3, ex. 11)','—','p. 3'],['Chapitre 3','Devoir surveillé · 2 h','p. 31','p. 37'],['Chapitre 3','Devoir complet · 3 h','p. 59','p. 69'],['Chapitre 4','Devoir complet · 3 h','p. 103','p. 115'],['Chapitre 5','Contrôle commun · 2 h','p. 159','p. 163'],['Chapitre 5','Contrôle commun bis · 2 h','p. 177','p. 181'],['Chapitre 6','TD n° 6 · Cinétique','p. 195','p. 201'],['Chapitre 6','Exercices supplémentaires','p. 221','p. 227'],['Chapitre 6','Contrôle commun · 2 h','p. 239','p. 243']]+[['Chapitres 5 à 7' if 'synthèse' in t else 'Chapitre 7',t,f'p. {x}',f'p. {y}'] for t,_,_,x,y in new]
open('cover.html','w').write(doc('Recueil','<div class="cov" style="padding-top:20pt">'+head('CPES L1 · Chimie · 2026-2027','Recueil des devoirs de chimie',sub='Pour chaque devoir : l’énoncé complet, puis le corrigé détaillé, exercice par exercice. Chaque partie commence sur une page de droite (impression recto verso).')+tab(rows,'t',True)+'<p class="sub">Le DM limonène n’a pas d’énoncé séparé : son corrigé reprend chaque question.</p></div>'))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();q=b.new_page();q.goto(f'file://{B}/cover.html');q.pdf(path='cover.pdf',prefer_css_page_size=True,print_background=True)
cv=PdfReader('cover.pdf');assert len(cv.pages)==1
w=PdfWriter();w.append(r,pages=(0,252),import_outline=True);w.insert_page(cv.pages[0],0);w.remove_page(1)
for t,a,b,x,y in new:
    par=None
    for lab,f,p0 in(('Énoncé',a,x),('Corrigé',b,y)):
        assert len(w.pages)==p0-1,(len(w.pages),p0)
        w.append(PdfReader(f'{DD}/{f}.pdf'),import_outline=False)
        if len(w.pages)%2: w.add_blank_page(595,842)
        if par is None: par=w.add_outline_item(('Chapitres 5 à 7 · ' if 'synthèse' in t else 'Chapitre 7 · ')+t,p0-1)
        w.add_outline_item(lab,p0-1,parent=par)
w.add_metadata({'/Title':'Recueil des devoirs de chimie CPES L1 — énoncés et corrigés'});w.write(DD+'/recueil-devoirs-chimie.pdf');NR=len(w.pages)
# zip : mêmes fichiers + chapitre 6
os.system(f'cd {S} && git show 7f1339c:chimie/docs/devoirs-chimie.zip > /tmp/old.zip')
with zipfile.ZipFile('/tmp/old.zip') as z,zipfile.ZipFile(DD+'/devoirs-chimie.zip','w',zipfile.ZIP_DEFLATED) as o:
    for n in z.namelist(): o.writestr(n,z.read(n))
    for f in sorted(os.listdir('out')):
        if f.startswith(('ch7','synthese')): o.write('out/'+f,f)
# page
i=os.popen(f'cd {S} && git show 7f1339c:chimie/index.html').read()
SV=re.search(r'<svg .*?</svg>',i,re.S).group(0)
def d(n,f,dl,m=None,ess=0):
    k=pg(f);m=m or f'PDF · {k} page{"s" if k>1 else ""} · {mo(f+".pdf")} Mo'
    return f'<div class="doc{" ess" if ess else ""}"><div><span class="n">{n}</span><span class="m">{m}</span></div><div class="btns"><a class="btn dl" href="docs/{f}.pdf" download="{dl}.pdf">{SV}Télécharger</a><a class="btn" href="docs/{f}.pdf" target="_blank" rel="noopener">Ouvrir</a></div></div>\n'
def dv(tag,h,p,*x): return f'<div class="devoir">\n<div class="tag">{tag}</div>\n<h3>{h}</h3>\n<p>{p}</p>\n<div class="docs">\n{"".join(x)}</div>\n</div>\n\n'
sec='''<section class="chap" aria-labelledby="ch7">
<div class="band"><span class="logo" aria-hidden="true">C7</span><div><span class="t">Chapitre 7</span><h2 id="ch7">Mécanismes réactionnels</h2></div></div>
<div class="devoirs">

'''+dv('Cours expliqué · à lire avant le TD','Acte élémentaire, profil énergétique, catalyse, AEQS, pré-équilibre, étape déterminante, enzymes','Le poly repris pas à pas, avec toutes les parties laissées vides rédigées. La fiche de synthèse « L’essentiel » résume tout en 2 pages.',d('Cours expliqué','ch7-cours-explique','Cours_Ch7_Mecanismes'),d('L’essentiel (fiche de synthèse)','ch7-essentiel','Essentiel_Ch7_Mecanismes'))+dv('TD n° 7 · 10 exercices','Le TD du professeur, corrigé en détail','Pentaoxyde d’azote, oxydation et réduction de NO, peroxyde, chloration d’un alcane, enzyme, propanone, 2-chloroéthanol, ozone, chlorure de sulfuryle.',d('Énoncés','ch7-td7-enonces','TD7_Mecanismes_Enonces'),d('Corrigé détaillé','ch7-td7-corrige','TD7_Mecanismes_Corrige'))+dv('Exercices supplémentaires · 8 exercices','D’autres exercices sur le modèle du TD','Chlorure de sulfuryle, profil énergétique, phosgène, éthanal, HBr, chlore et ozone, enzyme, équilibre. Chaque exercice indique celui du TD auquel il ressemble.',d('Énoncés','ch7-exercices-enonces','Exercices_Ch7_Mecanismes_Enonces'),d('Corrigé détaillé','ch7-exercices-corrige','Exercices_Ch7_Mecanismes_Corrige'))+dv('Contrôle commun · 2 h · noté sur 40','Tout le chapitre 7 : cours, profil, pré-équilibre, chaîne radicalaire, enzyme','Cinq exercices : questions de cours, 2-bromo-2-méthylpropane, bromure de nitrosyle, trichlorométhane, anhydrase carbonique.',d('À lire avant : l’essentiel pour ce devoir','ch7-controle-essentiel','Essentiel_Controle_Ch7','PDF · 1 page · méthodes pour chaque question',1),d('Sujet','ch7-controle-sujet','Controle_Ch7_Sujet'),d('Corrigé détaillé','ch7-controle-corrige','Controle_Ch7_Corrige'))+'</div>\n</section>\n\n'
sec+='''<section class="chap" aria-labelledby="synthese">
<div class="band"><span class="logo" aria-hidden="true">5-7</span><div><span class="t">Chapitres 5, 6 et 7</span><h2 id="synthese">Contrôle de synthèse</h2></div></div>
<div class="devoirs">

'''+dv('Contrôle commun de synthèse · 2 h · noté sur 40','Cristaux, cinétique et mécanismes dans un même sujet','Six exercices : questions de cours, palladium, fluorine, iodure et peroxodisulfate, NO<sub>2</sub> et CO, ozone. Le chapitre 5 compte pour environ 15 points sur 40.',d('À lire avant : l’essentiel pour ce devoir','synthese-ch567-essentiel','Essentiel_Controle_Synthese_Ch5_Ch6_Ch7','PDF · 1 page · méthodes pour chaque question',1),d('Sujet','synthese-ch567-sujet','Controle_Synthese_Ch5_Ch6_Ch7_Sujet'),d('Corrigé détaillé','synthese-ch567-corrige','Controle_Synthese_Ch5_Ch6_Ch7_Corrige'))+'</div>\n</section>\n\n'
m='<section class="chap eval" aria-labelledby="eval">';assert i.count(m)==1;i=i.replace(m,sec+m)
e=dv('Chapitre 7','Mécanismes réactionnels','6 exercices : questions de cours, NO et dihydrogène, pentaoxyde d’azote, substitution radicalaire, profil énergétique, enzyme.',d('Énoncés','eval-ch7-enonces','Special_evaluation_Ch7_Enonces'),d('Énoncés + corrigés','eval-ch7-enonces-corriges','Special_evaluation_Ch7_Enonces_Corriges'))
k=i.rindex('</div>\n</section>');i=i[:k]+e+i[k:]
for a,b in(('ch3_ch4_ch5_ch6.zip','ch3_ch4_ch5_ch6_ch7.zip'),(re.search(r'ZIP, [\d,]+ Mo',i).group(0),f'ZIP, {mo("devoirs-chimie.zip")} Mo'),(re.search(r'252 p\., [\d,]+ Mo',i).group(0),f'{NR} p., {mo("recueil-devoirs-chimie.pdf")} Mo')):
    assert i.count(a)==1,a;i=i.replace(a,b)
open(C+'/index.html','w').write(i)
h=open(S+'/index.html').read().replace('Chapitres 3, 4, 5 et 6<','Chapitres 3, 4, 5, 6 et 7<');open(S+'/index.html','w').write(h)
for l in re.findall(r'href="(docs/[^"]+)"',i): assert os.path.exists(C+'/'+l),l
print(NR,new,mo('devoirs-chimie.zip'))
