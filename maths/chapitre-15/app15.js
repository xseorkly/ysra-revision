/* Maths · Chapitre 15 — réglages et activités interactives (chargé avant ../suivi.js et ../app.js) */
window.YSRA_MATHS = {site: 'Maths chap 15', key: 'ysra.maths15', parts: {A:['a1','a2','a3'], B:['b1','b2','b3'], C:['c1','c2','c3'], D:['d1','d2']}};
(() => {
'use strict';
const PI = Math.PI;
const opts = L => L.map((p, i) => `<option value="${i}">${p.t}</option>`).join('');
/* aire signée sous la courbe : vert au-dessus de l'axe, rouge en dessous */
function aire(P, f, a, b, pos = 'rgba(17,123,131,.28)', neg = 'rgba(178,68,47,.28)'){
  if (a > b) [a, b] = [b, a]; const c = P.c, n = 400;
  [[pos, 1], [neg, -1]].forEach(([col, s]) => { c.fillStyle = col; c.beginPath(); c.moveTo(P.X(a), P.Y(0)); for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); c.lineTo(P.X(x), P.Y(s > 0 ? Math.max(0, y) : Math.min(0, y))); } c.lineTo(P.X(b), P.Y(0)); c.closePath(); c.fill(); });
}
const simpson = (f, a, b, n = 400) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };

/* ---------- A1 : la famille des primitives ---------- */
const FA = [
  {t:'2x', f:'2x', F: x => x * x, n:'x^2', d: x => 2 * x}, {t:'cos x', f:'\\cos x', F: Math.sin, n:'\\sin x', d: Math.cos},
  {t:'eˣ', f:'e^x', F: Math.exp, n:'e^x', d: Math.exp}, {t:'3x² − 3', f:'3x^2-3', F: x => x ** 3 - 3 * x, n:'x^3-3x', d: x => 3 * x * x - 3},
];
function famille(el, T){
  const {$, $$, tex, fmt, fmtTxt, Plot, TEAL, RED} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>f(x) = <select data-f>${opts(FA)}</select></label><label>constante k <input type="range" min="-3" max="3" step="0.5" value="1" data-k><span></span></label><label>x <input type="range" min="-2" max="2" step="0.1" value="1" data-x><span></span></label></div><canvas class="plot" width="640" height="400"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-3.5, xmax:3.5, ymin:-5, ymax:6, sx:1, sy:1}), ik = $('[data-k]', el), ix = $('[data-x]', el);
  function draw(){ const p = FA[$('[data-f]', el).value], k = +ik.value, x = +ix.value, m = p.d(x), L = .8; ik.nextElementSibling.textContent = fmtTxt(k); ix.nextElementSibling.textContent = fmtTxt(x);
    P.clear(); for (let j = -3; j <= 3; j++) P.curve(t => p.F(t) + j, '#c3d0d6', {w:1.4, jump:50}); P.curve(t => p.F(t) + k, TEAL, {w:3.4, jump:50}); P.vline(x, '#9fb3bd', [4, 4], 1.2);
    for (let j = -3; j <= 3; j++) P.seg(x - L, p.F(x) + j - L * m, x + L, p.F(x) + j + L * m, RED, [], 1.8); P.point(x, p.F(x) + k, TEAL);
    $('.readout', el).innerHTML = `En vert : ${tex(`F(x)=${p.n}${k ? (k > 0 ? '+' : '-') + fmt(Math.abs(k)) : ''}`)}. En ${tex(`x=${fmt(x)}`)}, toutes les courbes ont la <b>même pente</b> ${tex(`f(${fmt(x)})\\approx${fmt(m)}`)} : ce sont toutes des primitives de ${tex(p.f)}. Une seule passe par un point donné.`; }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- séries de questions (A2 et C1) ---------- */
const PR = [
  ['e^{-3x}', '-\\frac13e^{-3x}', ['-3e^{-3x}', 'e^{-3x}'], 'On divise par −3 pour compenser le u′.'],
  ['2x\\,e^{x^2}', 'e^{x^2}', ['x^2e^{x^2}', '2e^{x^2}'], 'Forme u′eᵘ avec u = x².'],
  ['\\dfrac{2x}{x^2+1}', '\\ln(x^2+1)', ['\\text{Arctan}(x^2)', '\\dfrac{-1}{(x^2+1)^2}'], 'Forme u′/u.'],
  ['\\dfrac{\\ln x}{x}', '\\frac12(\\ln x)^2', ['\\ln(\\ln x)', '\\dfrac{1-\\ln x}{x^2}'], 'Forme u′u avec u = ln x.'],
  ['\\sin(2x)', '-\\frac12\\cos(2x)', ['\\frac12\\cos(2x)', '-2\\cos(2x)'], 'La primitive de sin est −cos, et on divise par 2.'],
  ['\\dfrac{1}{x^3}', '-\\dfrac{1}{2x^2}', ['\\ln|x^3|', '-\\dfrac{3}{x^4}'], 'x⁻³ donne x⁻²/(−2).'],
  ['\\cos x\\,\\sin^2x', '\\frac13\\sin^3x', ['-\\frac13\\sin^3x', '\\sin^3x'], 'Forme u′u² avec u = sin x.'],
  ['\\dfrac{1}{1+4x^2}', '\\frac12\\text{Arctan}(2x)', ['\\ln(1+4x^2)', '\\text{Arctan}(2x)'], '4x² = (2x)², et on divise par 2.'],
  ['\\dfrac{x}{\\sqrt{x^2+1}}', '\\sqrt{x^2+1}', ['\\ln\\sqrt{x^2+1}', '2\\sqrt{x^2+1}'], 'Forme u′/(2√u) avec u = x² + 1.'],
  ['\\tan x', '-\\ln|\\cos x|', ['1+\\tan^2x', '\\ln|\\cos x|'], 'tan = −u′/(−u)… : sin/cos = −(cos)′/cos.'],
  ['(3x+1)^4', '\\frac1{15}(3x+1)^5', ['\\frac15(3x+1)^5', '12(3x+1)^3'], 'On divise par 5 et par u′ = 3.'],
  ['\\ln x', 'x\\ln x-x', ['\\dfrac1x', '\\frac12(\\ln x)^2'], 'À connaître (intégration par parties).'],
];
const IP = [
  ['\\int x\\,e^x\\,dx', 'v=x', ['v=e^x'], 'x devient 1 en dérivant : il ne reste que ∫eˣ.'],
  ['\\int x\\ln x\\,dx', 'v=\\ln x', ['v=x'], 'On ne veut pas primitiver ln. On le dérive : 1/x.'],
  ['\\int\\text{Arctan}(x)\\,dx', 'v=\\text{Arctan}(x),\\ u\'=1', ['v=1,\\ u\'=\\text{Arctan}(x)'], 'L’astuce du « 1 » : u = x.'],
  ['\\int x^2\\sin x\\,dx', 'v=x^2', ['v=\\sin x'], 'Le degré baisse à chaque fois : il faudra deux IPP.'],
  ['\\int x\\,\\text{Arctan}(x)\\,dx', 'v=\\text{Arctan}(x)', ['v=x'], 'Arctan devient 1/(1+x²), une fraction.'],
  ['\\int\\ln x\\,dx', 'v=\\ln x,\\ u\'=1', ['v=1,\\ u\'=\\ln x'], 'Même astuce que pour Arctan.'],
  ['\\int x\\,e^{x^2}\\,dx', '\\text{aucune IPP}', ['v=x', 'v=e^{x^2}'], 'C’est ½u′eᵘ : primitive directe ½e^(x²). Regarde toujours d’abord !'],
];
function serie(L, q){ return (el, T) => {
  const {$, $$, tex, shuffle} = T; let ord = shuffle(L), k = 0, sc = 0;
  el.insertAdjacentHTML('beforeend', `<div class="readout" style="font-size:1.15rem"></div><div class="choices" data-c></div><div class="verdict"></div><div class="choices"><button class="btn" data-next>Suivante →</button></div>`);
  const r = $('.readout', el), v = $('.verdict', el), n = $('[data-next]', el), c = $('[data-c]', el);
  function show(){ const [f, ok, ko, w] = ord[k]; r.innerHTML = `${k + 1}/${ord.length} · ${q} ${tex('\\displaystyle ' + f)}`; v.textContent = ''; v.className = 'verdict'; n.style.display = 'none'; c.innerHTML = '';
    shuffle([ok, ...ko]).forEach(a => { const b = document.createElement('button'); b.className = 'btn ghost'; b.innerHTML = tex(a); b.onclick = () => { const g = a === ok; if (g) sc++; v.className = 'verdict ' + (g ? 'ok' : 'no'); v.innerHTML = (g ? '✔ Exact. ' : `✘ C’était ${tex(ok)}. `) + w + ` (score : ${sc}/${k + 1})`; $$('button', c).forEach(z => z.disabled = true); n.style.display = ''; n.textContent = k + 1 < ord.length ? 'Suivante →' : 'Recommencer'; }; c.append(b); }); }
  n.onclick = () => { if (++k >= ord.length) { k = 0; sc = 0; ord = shuffle(L); } show(); }; show(); }; }
PR[9][3] = 'sin x / cos x, c’est −(cos)′/cos : forme −u′/u.';

/* ---------- B1 : l'intégrale, une aire avec un signe ---------- */
const AI = [
  {t:'x²', f: x => x * x, F: x => x ** 3 / 3, n:'\\tfrac{x^3}3'}, {t:'x', f: x => x, F: x => x * x / 2, n:'\\tfrac{x^2}2'},
  {t:'cos x', f: Math.cos, F: Math.sin, n:'\\sin x'}, {t:'x³ − 3x', f: x => x ** 3 - 3 * x, F: x => x ** 4 / 4 - 1.5 * x * x, n:'\\tfrac{x^4}4-\\tfrac{3x^2}2'}, {t:'eˣ − 1', f: x => Math.exp(x) - 1, F: x => Math.exp(x) - x, n:'e^x-x'},
];
function aires(el, T){
  const {$, $$, tex, fmt, fmtTxt, Plot, TEAL, BLUE, RED} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>f(x) = <select data-f>${opts(AI)}</select></label><label>a <input type="range" min="-2" max="2" step="0.1" value="-1" data-a><span></span></label><label>b <input type="range" min="-2" max="2" step="0.1" value="2" data-b><span></span></label></div><canvas class="plot" width="640" height="380"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-3, xmax:3, ymin:-3.5, ymax:5, sx:1, sy:1}), ia = $('[data-a]', el), ib = $('[data-b]', el);
  function draw(){ const p = AI[$('[data-f]', el).value], a = +ia.value, b = +ib.value; ia.nextElementSibling.textContent = fmtTxt(a); ib.nextElementSibling.textContent = fmtTxt(b);
    P.clear(); aire(P, p.f, a, b); P.curve(p.f, TEAL, {jump:50}); P.vline(a, BLUE, [4, 4], 1.4); P.vline(b, RED, [4, 4], 1.4);
    $('.readout', el).innerHTML = `${tex(`\\displaystyle\\int_{${fmt(a)}}^{${fmt(b)}}f(x)\\,dx=\\Big[${p.n}\\Big]_{${fmt(a)}}^{${fmt(b)}}\\approx${fmt(p.F(b) - p.F(a))}`)}. Le vert compte <b>plus</b>, le rouge compte <b>moins</b>.` + (a > b ? ' <b class="k-no">Ici a &gt; b : tout change de signe.</b>' : a === b ? ' Bornes égales : l’intégrale vaut 0.' : ''); }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- B3 : la fonction φ(x) = ∫ de a à x ---------- */
const BO = [
  {t:'cos t, depuis 0', f: Math.cos, a:0}, {t:'t² − 1, depuis 0', f: x => x * x - 1, a:0}, {t:'e^(cos t), depuis 0 (exercice 15.6)', f: x => Math.exp(Math.cos(x)), a:0}, {t:'1/(1 + t²), depuis 0 : c’est Arctan', f: x => 1 / (1 + x * x), a:0},
];
function borne(el, T){
  const {$, $$, tex, fmt, fmtTxt, Plot, TEAL, GOLD, RED} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>f(t) = <select data-f>${opts(BO)}</select></label><label>x <input type="range" min="-3" max="3" step="0.1" value="1.2" data-x><span></span></label></div><canvas class="plot" width="640" height="420"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-3.6, xmax:3.6, ymin:-4.5, ymax:4.5, sx:1, sy:1}), ix = $('[data-x]', el);
  function draw(){ const p = BO[$('[data-f]', el).value], x = +ix.value, F = t => t === p.a ? 0 : simpson(p.f, p.a, t, 40), y = F(x), m = p.f(x), L = 1 / Math.hypot(1, m); ix.nextElementSibling.textContent = fmtTxt(x);
    P.clear(); aire(P, p.f, p.a, x); P.curve(p.f, TEAL, {jump:50, w:2.2}); P.curve(F, GOLD, {jump:50, w:3.4, N:240}); P.vline(x, '#9fb3bd', [4, 4], 1.2); P.seg(x - L, y - L * m, x + L, y + L * m, RED, [], 3); P.point(x, m, TEAL); P.point(x, y, '#9a6a12');
    $('.readout', el).innerHTML = `En vert f, en jaune ${tex('\\varphi(x)=\\int_0^xf(t)\\,dt')}. Ici ${tex(`\\varphi(${fmt(x)})\\approx${fmt(y)}`)} et la pente rouge de ${tex('\\varphi')} vaut ${tex(`f(${fmt(x)})\\approx${fmt(m)}`)} : <b>φ′ = f</b>. ` + (x < 0 ? 'À gauche de 0, les bornes sont à l’envers : une aire positive compte en négatif.' : m > 0 ? 'f est positive : φ monte.' : 'f est négative : φ descend.'); }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- C2 : même aire, autre variable ---------- */
const CV = [
  {t:'∫ cos x · sin²x dx sur [0 ; π/2], u = sin x', g: x => Math.cos(x) * Math.sin(x) ** 2, h: u => u * u, a:0, b:PI / 2, ph: Math.sin, G:'\\cos x\\,\\sin^2x', H:'u^2', o:[-.2, 1.8, -.15, 1.2]},
  {t:'∫ x·e^(x²) dx sur [0 ; 1], u = x²', g: x => x * Math.exp(x * x), h: u => Math.exp(u) / 2, a:0, b:1, ph: x => x * x, G:'x\\,e^{x^2}', H:'\\tfrac12e^u', o:[-.2, 1.5, -.3, 2.9]},
  {t:'∫ (ln x)/x dx sur [1 ; e²], u = ln x', g: x => Math.log(x) / x, h: u => u, a:1, b:Math.E ** 2, ph: Math.log, G:'\\tfrac{\\ln x}x', H:'u', o:[-.5, 8, -.3, 2.3]},
  {t:'∫ cos³x · sin²x dx sur [0 ; π/2], u = sin x (exemple du poly)', g: x => Math.cos(x) ** 3 * Math.sin(x) ** 2, h: u => (1 - u * u) * u * u, a:0, b:PI / 2, ph: Math.sin, G:'\\cos^3x\\,\\sin^2x', H:'(1-u^2)u^2', o:[-.2, 1.8, -.05, .32]},
];
function chgvar(el, T){
  const {$, $$, tex, fmt, Plot, TEAL, GOLD, RED, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Intégrale <select data-f>${opts(CV)}</select></label><label>avancer x <input type="range" min="0" max="1" step="0.02" value="0.6" data-x></label></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px"><canvas class="plot" width="400" height="300" data-l></canvas><canvas class="plot" width="400" height="300" data-r></canvas></div><div class="readout"></div>`);
  const P = new Plot($('[data-l]', el), {}), Q = new Plot($('[data-r]', el), {});
  function draw(){ const p = CV[$('[data-f]', el).value], x = p.a + (p.b - p.a) * +$('[data-x]', el).value, u = p.ph(x), ua = p.ph(p.a), ub = p.ph(p.b), st = v => v > 4 ? 2 : v > 2 ? 1 : v > .5 ? .5 : .1;
    const o = {xmin:p.o[0], xmax:p.o[1], ymin:p.o[2], ymax:p.o[3], sx:st(p.o[1]), sy:st(p.o[3])}; P.set(o); Q.set({...o, xmin:ub > 1 ? -.3 : -.15, xmax:ub > 1 ? 2.4 : 1.2, sx:.5});
    P.clear(); aire(P, p.g, p.a, x); P.curve(p.g, TEAL, {from:p.a, to:p.b, jump:50}); P.vline(x, RED, [4, 4], 1.4);
    Q.clear(); aire(Q, p.h, ua, u, 'rgba(217,154,43,.32)'); Q.curve(p.h, GOLD, {from:ua, to:ub, jump:50}); Q.vline(u, RED, [4, 4], 1.4);
    const A = x === p.a ? 0 : simpson(p.g, p.a, x), B = u === ua ? 0 : simpson(p.h, ua, u);
    $('.readout', el).innerHTML = `À gauche ${tex(p.G)}, à droite ${tex(p.H)}. Quand x va jusqu’à ${tex(`${fmt(x)}`)}, u va jusqu’à ${tex(`${fmt(u)}`)}. Aire verte ${tex(`\\approx${fmt(A, 3)}`)}, aire jaune ${tex(`\\approx${fmt(B, 3)}`)} : <b>toujours égales</b>. Les courbes et les <b>bornes</b> ont changé, pas l’aire.`; }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- C3 : paire, impaire, périodique ---------- */
const PA = [
  {t:'x² (paire)', f: x => x * x / 2, k:'p'}, {t:'cos x (paire)', f: Math.cos, k:'p'}, {t:'x³ − 2x (impaire)', f: x => x ** 3 - 2 * x, k:'i'}, {t:'sin x (impaire)', f: Math.sin, k:'i'}, {t:'eˣ/2 (ni l’un ni l’autre)', f: x => Math.exp(x) / 2, k:'n'},
];
function parite(el, T){
  const {$, $$, tex, fmt, fmtTxt, Plot, TEAL, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>f(x) = <select data-f>${opts(PA)}</select></label><label>a <input type="range" min="0.2" max="2.4" step="0.1" value="1.8" data-a><span></span></label></div><canvas class="plot" width="640" height="360"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-3, xmax:3, ymin:-3, ymax:4, sx:1, sy:1}), ia = $('[data-a]', el);
  function draw(){ const p = PA[$('[data-f]', el).value], a = +ia.value, g = simpson(p.f, -a, 0), d = simpson(p.f, 0, a); ia.nextElementSibling.textContent = fmtTxt(a);
    P.clear(); aire(P, p.f, -a, a); P.curve(p.f, TEAL, {jump:50}); P.vline(-a, BLUE, [4, 4], 1.4); P.vline(a, BLUE, [4, 4], 1.4);
    $('.readout', el).innerHTML = `Gauche ${tex(`\\approx${fmt(g)}`)}, droite ${tex(`\\approx${fmt(d)}`)}, total ${tex(`\\approx${fmt(Math.abs(g + d) < 1e-9 ? 0 : g + d)}`)}. ` + (p.k === 'p' ? '<b class="k-ok">Paire : deux moitiés identiques, le total est le double de la droite.</b>' : p.k === 'i' ? '<b class="k-ok">Impaire : les deux moitiés s’annulent, le total est 0.</b>' : 'Aucune symétrie : pas de raccourci.'); }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- D1 : encadrer par deux rectangles ---------- */
const MO = [
  {t:'e^(−x²) sur [0 ; 1]', f: x => Math.exp(-x * x), a:0, b:1, o:[-.3, 1.6, -.2, 1.4]}, {t:'1/x sur [1 ; 2]', f: x => 1 / x, a:1, b:2, o:[-.2, 2.6, -.2, 1.4]},
  {t:'e^(cos x) sur [0 ; 2] (exercice 15.6)', f: x => Math.exp(Math.cos(x)), a:0, b:2, o:[-.4, 2.8, -.4, 3.2]}, {t:'√(1 + x⁴) sur [0 ; 1]', f: x => Math.sqrt(1 + x ** 4), a:0, b:1, o:[-.3, 1.6, -.2, 1.8]},
];
function moyenne(el, T){
  const {$, $$, tex, fmt, Plot, TEAL, GOLD, RED, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonction <select data-f>${opts(MO)}</select></label></div><canvas class="plot" width="640" height="360"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {}), s = $('[data-f]', el);
  function draw(){ const p = MO[s.value], Y = Array.from({length: 401}, (_, i) => p.f(p.a + (p.b - p.a) * i / 400)), m = Math.min(...Y), M = Math.max(...Y), I = simpson(p.f, p.a, p.b), L = p.b - p.a; P.set({xmin:p.o[0], xmax:p.o[1], ymin:p.o[2], ymax:p.o[3], sx:.5, sy:.5}); P.clear();
    aire(P, () => M, p.a, p.b, 'rgba(178,68,47,.13)'); aire(P, p.f, p.a, p.b, 'rgba(217,154,43,.3)'); aire(P, () => m, p.a, p.b, 'rgba(61,95,176,.28)'); P.seg(p.a, M, p.b, M, RED, [], 2.4); P.seg(p.a, m, p.b, m, BLUE, [], 2.4); P.curve(p.f, TEAL, {from:p.a, to:p.b, w:3.4});
    $('.readout', el).innerHTML = `Petit rectangle bleu : ${tex(`m(b-a)\\approx${fmt(m * L)}`)}. Intégrale : ${tex(`\\approx${fmt(I, 3)}`)}. Grand rectangle rouge : ${tex(`M(b-a)\\approx${fmt(M * L)}`)}. L’aire sous la courbe est <b>coincée entre les deux</b>.`; }
  s.oninput = draw; draw();
}

/* ---------- D2 : sommes de Riemann ---------- */
const RI = [
  {t:'x² sur [0 ; 1]', f: x => x * x, a:0, b:1, v:1 / 3, n:'\\tfrac13', o:[-.15, 1.2, -.15, 1.2]}, {t:'1/(1 + x) sur [0 ; 1]', f: x => 1 / (1 + x), a:0, b:1, v:Math.LN2, n:'\\ln2', o:[-.15, 1.2, -.15, 1.2]},
  {t:'√(1 − x²) sur [0 ; 1] (exercice 15.12)', f: x => Math.sqrt(Math.max(0, 1 - x * x)), a:0, b:1, v:PI / 4, n:'\\tfrac{\\pi}4', o:[-.15, 1.2, -.15, 1.2]}, {t:'sin x sur [0 ; π]', f: Math.sin, a:0, b:PI, v:2, n:'2', o:[-.4, 3.6, -.2, 1.3]},
];
function riemann(el, T){
  const {$, $$, tex, fmt, Plot, TEAL, GOLD} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonction <select data-f>${opts(RI)}</select></label><label>n <input type="range" min="1" max="60" step="1" value="5" data-n><span></span></label><label>hauteur prise <select data-s><option value="0">à gauche (k de 0 à n−1)</option><option value="1">à droite (k de 1 à n)</option></select></label></div><canvas class="plot" width="640" height="380"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {}), i = $('[data-n]', el);
  function draw(){ const p = RI[$('[data-f]', el).value], n = +i.value, s = +$('[data-s]', el).value, h = (p.b - p.a) / n; let S = 0; i.nextElementSibling.textContent = n; P.set({xmin:p.o[0], xmax:p.o[1], ymin:p.o[2], ymax:p.o[3], sx:.5, sy:.5}); P.clear(); const c = P.c;
    for (let k = 0; k < n; k++) { const x = p.a + k * h, y = p.f(x + s * h); S += y * h; c.fillStyle = 'rgba(217,154,43,.35)'; c.strokeStyle = GOLD; c.lineWidth = 1; c.fillRect(P.X(x), P.Y(y), P.X(x + h) - P.X(x), P.Y(0) - P.Y(y)); c.strokeRect(P.X(x), P.Y(y), P.X(x + h) - P.X(x), P.Y(0) - P.Y(y)); }
    P.curve(p.f, TEAL, {from:p.a, to:p.b, w:3, N:1500});
    $('.readout', el).innerHTML = `${n} rectangle${n > 1 ? 's' : ''} de largeur ${tex(`\\frac{b-a}n\\approx${fmt(h, 3)}`)}. Somme des aires ${tex(`\\approx${fmt(S, 3)}`)}. Intégrale exacte ${tex(`${p.n}\\approx${fmt(p.v, 3)}`)}. Écart ${tex(`\\approx${fmt(Math.abs(S - p.v), 3)}`)}. <b>Augmente n</b> : l’écart tend vers 0.`; }
  $$('input,select', el).forEach(z => z.oninput = draw); draw();
}
window.YSRA_ACTS = {famille, prims: serie(PR, 'Une primitive de'), ippq: serie(IP, 'Que choisis-tu de dériver dans'), aires, borne, chgvar, parite, moyenne, riemann};
})();
