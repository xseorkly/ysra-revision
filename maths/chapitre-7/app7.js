/* Maths · Chapitre 7 — réglages et activités interactives (chargé avant ../suivi.js et ../app.js) */
window.YSRA_MATHS = {site: 'Maths chap 7', key: 'ysra.maths7', parts: {A:['a1','a2','a3','a4','a5'], B:['b1','b2','b3','b4'], C:['c1','c2']}};
(() => {
'use strict';
const E = Math.floor;
const opts = (L, k = 't') => L.map((p, i) => `<option value="${i}">${p[k]}</option>`).join('');

/* ---------- A4 : injective, surjective, bijective ? (diagrammes) ---------- */
const DG = [
  {L:['1','2','3'], R:['a','b','c'], A:[[0,1],[1,0],[2,2]], r:'bij', why:'Chaque élément d’arrivée reçoit exactement une flèche : injective ET surjective.'},
  {L:['1','2'], R:['a','b','c'], A:[[0,0],[1,2]], r:'inj', why:'Aucun élément d’arrivée ne reçoit deux flèches (injective), mais b n’en reçoit aucune (pas surjective).'},
  {L:['1','2','3'], R:['a','b'], A:[[0,0],[1,0],[2,1]], r:'sur', why:'a et b sont tous les deux atteints (surjective), mais a reçoit deux flèches (pas injective).'},
  {L:['1','2','3'], R:['a','b','c'], A:[[0,0],[1,0],[2,2]], r:'rien', why:'a reçoit deux flèches (pas injective) et b n’en reçoit aucune (pas surjective).'},
  {L:['−2','0','2'], R:['0','4'], A:[[0,1],[1,0],[2,1]], r:'sur', why:'C’est x ↦ x² : 4 a deux antécédents (−2 et 2), donc pas injective. 0 et 4 sont atteints : surjective.'},
  {L:['x','y'], R:['5','6'], A:[[0,0],[1,0]], r:'rien', why:'5 reçoit deux flèches et 6 aucune : ni injective, ni surjective.'},
  {L:['Ali','Bea','Chen'], R:['place 1','place 2','place 3','place 4'], A:[[0,3],[1,0],[2,1]], r:'inj', why:'Une place par personne, jamais partagée (injective), mais la place 3 reste vide (pas surjective).'},
  {L:['0','1'], R:['0','1'], A:[[0,1],[1,0]], r:'bij', why:'x ↦ 1 − x sur {0, 1} : chaque élément est atteint exactement une fois.'},
];
function diag7(el, T){
  const {$, $$, diagSVG, shuffle} = T; const order = shuffle(DG); let k = 0, sc = 0, seen = 0;
  const N = {inj:'injective seulement', sur:'surjective seulement', bij:'bijective', rien:'ni l’un ni l’autre'};
  el.insertAdjacentHTML('beforeend', `<div class="diag"></div><div class="choices">${Object.entries(N).map(([v, t]) => `<button class="btn ghost" data-v="${v}">${t}</button>`).join('')}</div><div class="verdict"></div><div class="choices"><button class="btn" data-next>Diagramme suivant →</button></div>`);
  const v = $('.verdict', el), bts = $$('[data-v]', el), next = $('[data-next]', el);
  const show = () => { $('.diag', el).innerHTML = diagSVG(order[k % order.length]); v.className = 'verdict'; v.textContent = `Diagramme ${k % order.length + 1} / ${order.length}`; bts.forEach(b => b.disabled = false); next.style.display = 'none'; };
  bts.forEach(b => b.onclick = () => { const D = order[k % order.length], ok = b.dataset.v === D.r; seen++; if (ok) sc++; v.className = 'verdict ' + (ok ? 'ok' : 'no');
    v.innerHTML = (ok ? '✔ Bravo. ' : `✘ Non, elle est ${N[D.r].replace('ni l’un ni l’autre', 'ni injective ni surjective')}. `) + D.why + ` <span style="color:var(--mut);font-weight:500">(score : ${sc}/${seen})</span>`; bts.forEach(x => x.disabled = true); next.style.display = ''; });
  next.onclick = () => { k++; show(); }; show();
}

/* ---------- A2-A3 : test de la droite horizontale ---------- */
const cub = k => { // solutions de x³ − 3x = k
  if (Math.abs(k) < 2) { const t = Math.acos(k / 2) / 3; return [0, 1, 2].map(i => 2 * Math.cos(t - 2 * Math.PI * i / 3)).sort((a, b) => a - b); }
  if (Math.abs(k) === 2) return k > 0 ? [-1, 2] : [-2, 1];
  const s = Math.sign(k), a = Math.abs(k), u = Math.cbrt((a + Math.sqrt(a * a - 4)) / 2); return [s * (u + 1 / u)]; };
const HL = [
  {t:'x², de ℝ dans ℝ', f: x => x * x, F: () => true, s: k => k > 0 ? [-Math.sqrt(k), Math.sqrt(k)] : k === 0 ? [0] : [], r:'rien', w:'Deux antécédents si y > 0 (pas injective), aucun si y < 0 (pas surjective).'},
  {t:'x², de ℝ dans ℝ⁺', f: x => x * x, F: k => k >= 0, s: k => k > 0 ? [-Math.sqrt(k), Math.sqrt(k)] : [0], r:'sur', w:'Tous les y ≥ 0 sont atteints, mais deux fois quand y > 0.'},
  {t:'x², de ℝ⁺ dans ℝ', f: x => x >= 0 ? x * x : NaN, F: () => true, s: k => k >= 0 ? [Math.sqrt(k)] : [], r:'inj', w:'Jamais plus d’un antécédent, mais les y négatifs n’en ont aucun.'},
  {t:'x², de ℝ⁺ dans ℝ⁺', f: x => x >= 0 ? x * x : NaN, F: k => k >= 0, s: k => [Math.sqrt(k)], r:'bij', w:'Chaque y ≥ 0 a exactement un antécédent : √y.'},
  {t:'eˣ, de ℝ dans ℝ', f: Math.exp, F: () => true, s: k => k > 0 ? [Math.log(k)] : [], r:'inj', w:'Au plus un antécédent (ln y), mais aucun pour y ≤ 0.'},
  {t:'eˣ, de ℝ dans ]0 ; +∞[', f: Math.exp, F: k => k > 0, s: k => [Math.log(k)], r:'bij', w:'Chaque y > 0 a un seul antécédent : ln y.'},
  {t:'x³ − 3x, de ℝ dans ℝ', f: x => x ** 3 - 3 * x, F: () => true, s: cub, r:'sur', w:'Toute droite horizontale coupe la courbe, mais parfois trois fois.'},
];
function hline(el, T){
  const {$, $$, tex, fmt, Plot, TEAL, GOLD, RED} = T; const N = {inj:'injective seulement', sur:'surjective seulement', bij:'bijective', rien:'ni injective ni surjective'};
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Application <select data-f>${opts(HL)}</select></label><label>hauteur y <input type="range" min="-3.5" max="4.5" step="0.1" value="2.5" data-k></label></div>
  <canvas class="plot" width="640" height="380"></canvas><div class="readout"></div><p style="margin:8px 0 2px;font-weight:600">À toi : cette application est…</p><div class="choices">${Object.entries(N).map(([v, t]) => `<button class="btn ghost" data-r="${v}">${t}</button>`).join('')}</div><div class="verdict"></div>`);
  const P = new Plot($('canvas', el), {xmin:-4, xmax:4, ymin:-4, ymax:5, sx:1, sy:1}), v = $('.verdict', el), cur = () => HL[$('[data-f]', el).value];
  function draw(){ const p = cur(), k = Math.round(+$('[data-k]', el).value * 10) / 10, inF = p.F(k), S = inF ? p.s(k) : [];
    P.clear(); P.curve(p.f, TEAL, {jump:50}); P.hline(k, inF ? GOLD : '#c9d3d8'); S.forEach(x => { P.seg(x, k, x, 0); P.point(x, k, RED); });
    $('.readout', el).innerHTML = !inF ? `${tex(`y=${fmt(k)}`)} n’est <b>pas dans l’ensemble d’arrivée</b> : on ne s’en occupe pas.` :
      `${tex(`y=${fmt(k)}`)} a <b>${S.length === 0 ? 'aucun antécédent' : S.length === 1 ? 'exactement 1 antécédent' : S.length + ' antécédents'}</b>${S.length ? ' : ' + S.map(x => tex(`x${Number.isInteger(x) ? '=' : '\\approx '}${fmt(x)}`)).join(' ; ') : ''}. ${S.length === 0 ? 'Un seul y sans antécédent suffit pour dire « pas surjective ».' : S.length > 1 ? 'Un seul y avec deux antécédents suffit pour dire « pas injective ».' : 'Continue à déplacer la droite : il faut que ce soit pareil pour tous les y.'}`; }
  $$('[data-r]', el).forEach(b => b.onclick = () => { const p = cur(), ok = b.dataset.r === p.r; v.className = 'verdict ' + (ok ? 'ok' : 'no'); v.textContent = (ok ? '✔ Exact : ' : '✘ Non, elle est ') + N[p.r] + '. ' + p.w; });
  $$('input,select', el).forEach(i => i.oninput = () => { v.textContent = ''; v.className = 'verdict'; draw(); }); draw();
}

/* ---------- B1 : recoller les morceaux ---------- */
function saut(el, T){
  const {$, tex, fmt, fmtTxt, Plot, TEAL, GOLD} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>c <input type="range" min="-2" max="3" step="0.25" value="-1" data-c><span></span></label></div><canvas class="plot" width="640" height="360"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-2, xmax:3, ymin:-2, ymax:6, sx:1, sy:1}), ic = $('[data-c]', el);
  function draw(){ const c = +ic.value, ok = c === 1; ic.nextElementSibling.textContent = fmtTxt(c); P.clear(); P.curve(x => x + 1, TEAL, {to:1}); P.curve(x => x * x + c, GOLD, {from:1}); if (!ok) { P.seg(1, 2, 1, 1 + c); P.point(1, 2, TEAL, '', true); } P.point(1, 1 + c, '#9a6a12', 'f(1)');
    $('.readout', el).innerHTML = `${tex('f(x)=x+1')} si ${tex('x\\lt1')} (vert), ${tex(`f(x)=x^2${c < 0 ? '-' : '+'}${fmt(Math.abs(c))}`)} si ${tex('x\\geqslant1')} (jaune).<br>À gauche : ${tex('\\lim_{x\\to1^-}f(x)=2')}. À droite : ${tex(`\\lim_{x\\to1^+}f(x)=f(1)=${fmt(1 + c)}`)}. ` + (ok ? '<b class="k-ok">Tout est égal à 2 : f est continue en 1, les morceaux se recollent.</b>' : '<b class="k-no">Les deux limites sont différentes : il y a un saut, f n’est pas continue en 1.</b>'); }
  ic.oninput = draw; draw();
}

/* ---------- 07.10 : les quatre fonctions avec partie entière ---------- */
const PE = [
  {t:'f(x) = E(x)', f: E, o:{xmin:-4, xmax:4, ymin:-5, ymax:5}, c:'Un saut de hauteur 1 à chaque entier.'},
  {t:'g(x) = E(1/x)', f: x => x ? E(1 / x) : NaN, o:{xmin:-2, xmax:2, ymin:-6, ymax:6}, c:'Un saut en chaque 1/n (…, −1, −1/2, −1/3… et …, 1/3, 1/2, 1). Près de 0, les marches se resserrent à l’infini.'},
  {t:'h(x) = (−1)^E(x) · (x − E(x))', f: x => (E(x) % 2 ? -1 : 1) * (x - E(x)), o:{xmin:-4, xmax:4, ymin:-1.6, ymax:1.6}, c:'Le motif se répète tous les 2. En arrivant à un entier on est à ±1, puis on retombe à 0 : discontinue en chaque entier.'},
  {t:'l(x) = E(x) + √(x − E(x))', f: x => E(x) + Math.sqrt(x - E(x)), o:{xmin:-4, xmax:4, ymin:-5, ymax:5}, c:'Aucun saut : la racine monte exactement de 1 sur chaque intervalle. La courbe est d’un seul tenant.'},
];
function parties(el, T){
  const {$, Plot, TEAL, GOLD} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonction <select data-f>${opts(PE)}</select></label></div><canvas class="plot" width="640" height="380"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {}), s = $('[data-f]', el);
  function draw(){ const p = PE[s.value]; P.set({...p.o, sx:p.o.xmax > 2 ? 1 : .5, sy:p.o.ymax < 2 ? .5 : 1}); P.clear(); if (s.value === '3') P.curve(x => x, '#c9d3d8', {dash:[6, 5], w:1.4});
    P.curve(p.f, TEAL, {jump:.4, N:4000});
    if (s.value !== '1') for (let n = -4; n < 4; n++) P.point(n, p.f(n), GOLD); else [-1, -.5, 1, .5, 1 / 3, -1 / 3].forEach(x => P.point(x, Math.round(1 / x), GOLD));
    $('.readout', el).textContent = p.c + ' Les points jaunes sont les valeurs prises aux endroits délicats.'; }
  s.oninput = draw; draw();
}

/* ---------- B3 : valeurs intermédiaires ---------- */
const TV = [
  {t:'x³ − 3x + 1 sur [−2 ; 2] (continue)', f: x => x ** 3 - 3 * x + 1, a:-2, b:2, ok:true},
  {t:'eˣ − 2 sur [−1 ; 1,5] (continue)', f: x => Math.exp(x) - 2, a:-1, b:1.5, ok:true},
  {t:'E(x) sur [−1 ; 2] (PAS continue)', f: E, a:-1, b:2, ok:false},
];
function tvi(el, T){
  const {$, $$, tex, fmt, Plot, TEAL, GOLD, RED, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonction <select data-f>${opts(TV)}</select></label><label>valeur k visée <input type="range" min="0.02" max="0.98" step="0.02" value="0.26" data-k></label></div><canvas class="plot" width="640" height="380"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-3, xmax:3, ymin:-3, ymax:4, sx:1, sy:1});
  function draw(){ const p = TV[$('[data-f]', el).value], fa = p.f(p.a), fb = p.f(p.b), k = fa + (fb - fa) * +$('[data-k]', el).value, S = [];
    const n = 4000; let x0 = p.a, y0 = p.f(x0) - k; for (let i = 1; i <= n; i++) { const x = p.a + (p.b - p.a) * i / n, y = p.f(x) - k; if (p.ok ? y0 * y < 0 || y === 0 : Math.abs(y) < 1e-9 && !S.length) S.push(p.ok ? (x + x0) / 2 : x); x0 = x; y0 = y; }
    P.clear(); P.yband(Math.min(fa, fb), Math.max(fa, fb), '#f3dcae'); P.hline(k, GOLD); P.curve(p.f, TEAL, {from:p.a, to:p.b, jump:p.ok ? 50 : .5}); P.point(p.a, fa, BLUE, 'f(a)'); P.point(p.b, fb, BLUE, 'f(b)');
    if (p.ok) S.forEach(x => { P.seg(x, k, x, 0); P.point(x, k, RED); });
    $('.readout', el).innerHTML = `${tex(`f(a)=${fmt(fa)}`)}, ${tex(`f(b)\\approx${fmt(fb)}`)}, valeur visée ${tex(`k\\approx${fmt(k)}`)}. ` + (p.ok ? `<b class="k-ok">La courbe traverse la hauteur k ${S.length} fois</b> : ${S.map(x => tex(`x\\approx${fmt(x)}`)).join(' ; ')}. Le TVI garantit <b>au moins une</b> solution, il ne dit pas combien.` : S.length ? `Ici k est entier : la valeur est prise. Décale un peu k.` : `<b class="k-no">La courbe saute par-dessus k sans le toucher</b> : E(x) ne prend que des valeurs entières. Sans continuité, le TVI ne s’applique pas.`); }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- B4 : image d’un segment ---------- */
const SG = [{t:'x²', f: x => x * x, c:[0]}, {t:'x³ − 3x', f: x => x ** 3 - 3 * x, c:[-1, 1]}, {t:'x² − 2x', f: x => x * x - 2 * x, c:[1]}, {t:'2 − x (monotone)', f: x => 2 - x, c:[]}];
function segment(el, T){
  const {$, $$, tex, fmt, fmtTxt, Plot, TEAL, GOLD, RED, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>f(x) = <select data-f>${opts(SG)}</select></label><label>a <input type="range" min="-2.2" max="2.2" step="0.1" value="-1" data-a><span></span></label><label>b <input type="range" min="-2.2" max="2.2" step="0.1" value="2" data-b><span></span></label></div><canvas class="plot" width="640" height="380"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-3, xmax:3, ymin:-5, ymax:9, sx:1, sy:1}), ia = $('[data-a]', el), ib = $('[data-b]', el);
  function draw(){ const p = SG[$('[data-f]', el).value]; let a = +ia.value, b = +ib.value; ia.nextElementSibling.textContent = fmtTxt(a); ib.nextElementSibling.textContent = fmtTxt(b); if (a > b) [a, b] = [b, a];
    const C = [a, b, ...p.c.filter(x => x > a && x < b)].map(x => [x, p.f(x)]), m = C.reduce((u, v) => v[1] < u[1] ? v : u), M = C.reduce((u, v) => v[1] > u[1] ? v : u), lo = Math.min(p.f(a), p.f(b)), hi = Math.max(p.f(a), p.f(b)), naif = Math.abs(lo - m[1]) < 1e-9 && Math.abs(hi - M[1]) < 1e-9;
    P.clear(); P.curve(p.f, '#c3d0d6', {jump:50}); P.xband(a, b, TEAL); P.yband(m[1], M[1], GOLD); P.curve(p.f, TEAL, {from:a, to:b, w:4, jump:50}); P.point(M[0], M[1], RED, 'max'); P.point(m[0], m[1], BLUE, 'min');
    $('.readout', el).innerHTML = `min = ${tex(`f(${fmt(m[0])})=${fmt(m[1])}`)}, max = ${tex(`f(${fmt(M[0])})=${fmt(M[1])}`)}, donc ${tex(`f([${fmt(a)}\\,;${fmt(b)}])=[${fmt(m[1])}\\,;${fmt(M[1])}]`)} (en jaune). ` + (naif ? 'Ici, le min et le max sont aux extrémités.' : `<b class="k-no">Piège :</b> avec seulement f(a) et f(b), on aurait écrit ${tex(`[${fmt(lo)}\\,;${fmt(hi)}]`)}, ce qui est faux, car f n’est pas monotone sur ${tex(`[${fmt(a)}\\,;${fmt(b)}]`)}.`); }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- C1 : f, J = f(I) et f⁻¹ ---------- */
const R = Math.sqrt(Math.E);
const BJ = [
  {t:'3eˣ + 2 sur ℝ', f: x => 3 * Math.exp(x) + 2, g: y => y > 2 ? Math.log((y - 2) / 3) : NaN, a:-6, b:8, o:[-5, 8], J:']2\\,;+\\infty[', as:2, s:'croissante', w:'Limite 2 en −∞ (jamais atteinte), +∞ en +∞.'},
  {t:'x² sur [0 ; +∞[', f: x => x * x, g: y => y >= 0 ? Math.sqrt(y) : NaN, a:0, b:8, o:[-2, 7], J:'[0\\,;+\\infty[', pt:[0, 0], s:'croissante', w:'f(0) = 0 est atteint, limite +∞ en +∞.'},
  {t:'1/x sur ]0 ; +∞[', f: x => 1 / x, g: y => y > 0 ? 1 / y : NaN, a:0.02, b:8, o:[-2, 7], J:']0\\,;+\\infty[', as:0, s:'décroissante', w:'Limite +∞ en 0⁺ et 0 en +∞. Ici f⁻¹ = f : la courbe est son propre reflet.'},
  {t:'√(ln x)/x sur [√e ; +∞[ (exercice 07.9)', f: x => Math.sqrt(Math.log(x)) / x, a:R, b:12, o:[-0.5, 6], J:'\\left]0\\,;\\tfrac1{\\sqrt{2e}}\\right]', as:0, pt:[R, 1 / Math.sqrt(2 * Math.E)], s:'décroissante', w:'f(√e) = 1/√(2e) ≈ 0,43 est atteint, limite 0 en +∞ non atteinte.'},
];
function bij(el, T){
  const {$, tex, Plot, TEAL, GOLD, RED} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonction <select data-f>${opts(BJ)}</select></label><label><input type="checkbox" data-g checked> montrer f⁻¹</label></div><canvas class="plot" width="480" height="480" style="max-width:480px"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {}), s = $('[data-f]', el), cg = $('[data-g]', el);
  function draw(){ const p = BJ[s.value]; P.set({xmin:p.o[0], xmax:p.o[1], ymin:p.o[0], ymax:p.o[1], sx:1, sy:1}); P.clear();
    if (cg.checked) { P.curve(x => x, '#c9d3d8', {dash:[6, 5], w:1.4}); const c = P.c; c.strokeStyle = GOLD; c.lineWidth = 2.4; c.beginPath(); let pen = false; for (let i = 0; i <= 3000; i++) { const x = p.a + (p.b - p.a) * i / 3000, y = p.f(x); if (y > 30) { pen = false; continue; } pen ? c.lineTo(P.X(y), P.Y(x)) : c.moveTo(P.X(y), P.Y(x)); pen = true; } c.stroke(); }
    if (p.as !== undefined) P.hline(p.as, RED, [4, 4], 1.3); P.curve(p.f, TEAL, {from:p.a, to:p.b, jump:50, N:3000}); if (p.pt) { P.point(...p.pt, TEAL); if (cg.checked) P.point(p.pt[1], p.pt[0], '#9a6a12'); }
    $('.readout', el).innerHTML = `f (en vert) est continue et strictement ${p.s} sur I. ${p.w} Donc f est une bijection de I sur ${tex('J=f(I)=\\,' + p.J)}.` + (cg.checked ? ` En jaune, ${tex('f^{-1}')} : le reflet dans le miroir ${tex('y=x')}, elle aussi strictement ${p.s}.` : ''); }
  s.oninput = draw; cg.oninput = draw; draw();
}

/* ---------- C2 : la dichotomie ---------- */
const DI = [
  {t:'x²eˣ − 1 = 0 (exercice 07.7)', f: x => x * x * Math.exp(x) - 1, a:0, b:1, y:[-1.3, 2]},
  {t:'ln x + x = 0 (exercice 07.8)', f: x => x > 0 ? Math.log(x) + x : NaN, a:0.1, b:1, y:[-2.4, 1.4]},
  {t:'x³ + x − 1 = 0', f: x => x ** 3 + x - 1, a:0, b:1, y:[-1.3, 1.3]},
];
function dicho(el, T){
  const {$, tex, fmt, Plot, TEAL, GOLD, RED, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Équation <select data-f>${opts(DI)}</select></label><button class="btn" data-n>Couper en deux</button><button class="btn ghost" data-r>Recommencer</button></div><canvas class="plot" width="640" height="340"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {}), s = $('[data-f]', el); let a, b, n, msg;
  function draw(){ const p = DI[s.value]; P.set({xmin:-0.1, xmax:1.15, ymin:p.y[0], ymax:p.y[1], sx:.1, sy:.5}); P.clear(); P.xband(a, b, GOLD); P.curve(p.f, TEAL, {jump:50}); P.vline(a, BLUE, [4, 4], 1.3); P.vline(b, RED, [4, 4], 1.3); P.point(a, p.f(a), BLUE); P.point(b, p.f(b), RED);
    $('.readout', el).innerHTML = `Étape ${n} : ${tex(`\\alpha\\in[${fmt(a, 4)}\\,;${fmt(b, 4)}]`)}, largeur ${tex(fmt(b - a, 4))}. ${msg}`; $('[data-n]', el).disabled = n >= 10; }
  const reset = () => { const p = DI[s.value]; a = p.a; b = p.b; n = 0; msg = `${tex('f(a)\\lt0')} et ${tex('f(b)>0')} : la solution est entre les deux.`; draw(); };
  $('[data-n]', el).onclick = () => { const p = DI[s.value], m = (a + b) / 2, y = p.f(m); n++; msg = `Au milieu, ${tex(`f(${fmt(m, 4)})\\approx${fmt(y, 4)}`)} est ${y < 0 ? 'négatif : on garde la moitié droite.' : 'positif : on garde la moitié gauche.'}`; if (y < 0) a = m; else b = m; draw(); };
  $('[data-r]', el).onclick = reset; s.oninput = reset; reset();
}

window.YSRA_ACTS = {diag7, hline, saut, parties, tvi, segment, bij, dicho};
})();
