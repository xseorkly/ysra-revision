import re,os
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt, io, numpy as np
B='/home/claude/ch7'
def dec(s):
    s=re.sub(r'(\d+(?:,\d+)?\\times\s?10\^(?:\{[^}]*\}|\d))',r'{\1}',s)
    return re.sub(r'\$\$.+?\$\$|\$[^$]+\$',lambda m:re.sub(r'(\d),(\d)',r'\1{,}\2',m.group(0)),s,flags=re.S)
CSS=open(B+'/style.css').read() if os.path.exists(B+'/style.css') else ''
HEAD='''<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>%s</title>
<link rel="stylesheet" href="node_modules/katex/dist/katex.min.css">
%s
<link rel="stylesheet" href="style.css">
<script src="node_modules/katex/dist/katex.min.js"></script><script src="node_modules/katex/dist/contrib/mhchem.min.js"></script><script src="node_modules/katex/dist/contrib/auto-render.min.js"></script></head><body class="%s">%s
<script>window.E=[];renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],macros:{"\\\\U":"\\\\,\\\\mathrm{#1}","\\\\M":"\\\\,\\\\mathrm{mol\\\\cdot L^{-1}}"},errorCallback:(m,e)=>window.E.push(m+' '+e)});</script></body></html>'''
FONTS=''.join(f'<link rel="stylesheet" href="node_modules/@fontsource/{f}/{w}.css">' for f,ws in {'ibm-plex-sans':(400,600,700),'ibm-plex-serif':(600,),'inter':(400,600,700,800)}.items() for w in (*ws,))
def doc(title,body,cls=''): return dec(HEAD%(title,FONTS,cls,body))
def head(eyebrow,h1,chips=(),sub=''):
    return f'<div class="eye">{eyebrow}</div><h1>{h1}</h1>'+(f'<p class="sub">{sub}</p>' if sub else '')+('<div class="chips">'+''.join(f'<span>{c}</span>' for c in chips)+'</div>' if chips else '')
def card(*x,h=None): return '<section class="card">'+(f'<h2>{h}</h2>' if h else '')+''.join(x)+'</section>'
def box(c,t,*x): return f'<div class="box {c}">'+(f'<div class="bt">{t}</div>' if t else '')+''.join(x)+'</div>'
know=lambda t,*x:box('know',t,*x)
note=lambda t,*x:box('note',t,*x)
keep=lambda t,*x:box('keep',t,*x)
trap=lambda x,t='Piège':f'<div class="box trap"><b>{t} :</b> {x}</div>'
rep=lambda x,t='Réponse':f'<div class="box rep"><b>{t} :</b> {x}</div>'
def tab(rows,cls='data',head=False):
    if cls=='data' and len(rows[0])>10: cls='data x'
    o=f'<table class="{cls}">'
    for i,r in enumerate(rows):
        g='th' if head and i==0 else 'td'
        o+='<tr>'+''.join((f'<th>{c}</th>' if cls[:4]=='data' and j==0 else f'<{g}>{c}</{g}>') for j,c in enumerate(r))+'</tr>'
    return o+'</table>'
def ul(*x): return '<ul>'+''.join(f'<li>{i}</li>' for i in x)+'</ul>'
def ol(*x): return '<ol>'+''.join(f'<li>{i}</li>' for i in x)+'</ol>'
P=lambda *x:''.join(f'<p>{i}</p>' for i in x)
# figures
plt.rcParams.update({'font.family':'Liberation Sans','font.size':9,'axes.spines.top':False,'axes.spines.right':False,'mathtext.fontset':'stixsans','axes.edgecolor':'#647587','axes.labelcolor':'#243c50','xtick.color':'#647587','ytick.color':'#647587','svg.fonttype':'path'})
N='#14314c';BL='#2b4a9b';G='#1f7a54';O='#c4460b'
_n=[0]
def svg(fig,cap='',w='62%'):
    _n[0]+=1; plt.rcParams['svg.hashsalt']=str(_n[0])
    f=io.StringIO();fig.savefig(f,format='svg',bbox_inches='tight');plt.close(fig)
    s=f.getvalue();s=s[s.index('<svg'):]
    p=f'f{_n[0]}_'
    s=re.sub(r'id="',f'id="{p}',s);s=re.sub(r'href="#',f'href="#{p}',s);s=re.sub(r'url\(#',f'url(#{p}',s)
    s=re.sub(r'<svg ([^>]*?)width="[^"]*"',r'<svg \1',s,1);s=re.sub(r'(<svg [^>]*?)height="[^"]*"',r'\1',s,1)
    return f'<figure style="width:{w}">{s}'+(f'<figcaption>{cap}</figcaption>' if cap else '')+'</figure>'
def fr(v): return str(v).replace('.',',')
from matplotlib.ticker import FuncFormatter
FF=FuncFormatter(lambda v,p:('%g'%round(v,8)).replace('.',',').replace('-','−'))
def reg(x,y,xl,yl,cap='',w='56%',scale=1):
    xl=xl.replace('⁻','$^{-}$');yl=yl.replace('⁻','$^{-}$');x=np.array(x,float);y=np.array(y,float);a,b=np.polyfit(x,y,1)
    fig,ax=plt.subplots(figsize=(4.6,2.5));m=.04*(x.max()-x.min());xx=np.array([x.min()-m,x.max()+m])
    ax.plot(xx,a*xx+b,color=BL,lw=1.4);ax.plot(x,y,'o',color=O,ms=5)
    ax.set_xlabel(xl);ax.set_ylabel(yl);ax.xaxis.set_major_formatter(FF);ax.yaxis.set_major_formatter(FF);ax.grid(alpha=.25,lw=.5)
    return svg(fig,cap,w)
_dec=dec
def dec(s):
    s=re.sub(r'\\ce\{(?:[^{}]|\{[^{}]*\})*\}',lambda m:m.group(0).replace('*','^{\\bullet}'),s)
    p=re.split(r'(\$\$.+?\$\$|\$[^$]+\$|<style.*?</style>|<script.*?</script>|<svg.*?</svg>|<[^>]*>)',s,flags=re.S)
    s=''.join(x if i%2 else re.sub(r' (?=[?!:;»])|(?<=«) ','\u00a0',re.sub(r'\((\d(?:,5)?) (pts?)\)','(\\1\u00a0\\2)',x)) for i,x in enumerate(p))
    return _dec(s)
def doc(title,body,cls=''): return dec(HEAD%(title,FONTS,cls,body))
def mec(*r):
    return '<table class="mec">'+''.join(f'<tr><td>$\\displaystyle\\ce{{{e}}}$</td><td>({i}){"&ensp;"+n if n else ""}</td></tr>' for i,(e,n) in enumerate([(x,'') if isinstance(x,str) else x for x in r],1))+'</table>'
def prof(ax,E,labels=(),color=BL,x0=0,lw=1.9,ls='-'):
    """E : énergies successives (réactifs, ET, IR, ET, ..., produits)"""
    X=[];Y=[]
    n=len(E);X+=[x0-.35,x0];Y+=[E[0]]*2
    for i in range(n-1):
        u=np.linspace(0,1,50);X+=list(x0+i+u);Y+=list(E[i]+(E[i+1]-E[i])*(1-np.cos(np.pi*u))/2)
    X+=[x0+n-1+.35];Y+=[E[-1]]
    ax.plot(X,Y,color=color,lw=lw,ls=ls)
    for i,t,dy in labels: ax.text(x0+i,E[i]+dy,t,ha='center',va='bottom' if dy>0 else 'top',fontsize=8.2,color=N)
def axe(ax,lo,hi,x1,yt=False):
    ax.set_xlim(-.7,x1);ax.set_ylim(lo,hi);ax.set_xticks([]);ax.set_xlabel('coordonnée réactionnelle (C.R.)');ax.set_ylabel('$E_p$'+(' (kJ/mol)' if yt else ''))
    if not yt: ax.set_yticks([])
def fl(ax,x,a,b,t,c=O,dx=.07):
    ax.annotate('',(x,b),(x,a),arrowprops=dict(arrowstyle='<->',color=c,lw=1.2,shrinkA=0,shrinkB=0));ax.text(x+dx,(a+b)/2,t,color=c,fontsize=9,va='center')
