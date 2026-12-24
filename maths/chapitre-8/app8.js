/* Maths · Chapitre 8 — réglages et activités interactives (chargé avant ../suivi.js et ../app.js) */
window.YSRA_MATHS = {site: 'Maths chap 8', key: 'ysra.maths8', parts: {A:['a1','a2'], B:['b1','b2','b3','b4'], C:['c1','c2','c3'], D:['d1','d2','d3','d4']}};
(() => {
'use strict';
const PI = Math.PI, H = PI / 2;
const opts = L => L.map((p, i) => `<option value="${i}">${p.t}</option>`).join('');
const cote = d => Math.round(d * 180 / PI);

/* ---------- A1 : de la sécante à la tangente ---------- */
const TG = [
  {t:'x²', f: x => x * x, d: x => 2 * x, o:{xmin:-3, xmax:4, ymin:-3, ymax:9}, a:-2, b:2},
  {t:'x³ − 3x', f: x => x ** 3 - 3 * x, d: x => 3 * x * x - 3, o:{xmin:-3, xmax:3.5, ymin:-6, ymax:8}, a:-1.8, b:2},
  {t:'eˣ', f: Math.exp, d: Math.exp, o:{xmin:-3, xmax:3, ymin:-2, ymax:8}, a:-2, b:1.5},
  {t:'sin x', f: Math.sin, d: Math.cos, o:{xmin:-4, xmax:5, ymin:-2.5, ymax:2.5}, a:-3, b:3},
];
function secante(el, T){
  const {$, $$, tex, fmt, fmtTxt, Plot, TEAL, GOLD, RED, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>f(x) = <select data-f>${opts(TG)}</select></label><label>x₀ <input type="range" min="0" max="1" step="0.05" value="0.75" data-a><span></span></label><label>écart h <input type="range" min="0" max="1.6" step="0.02" value="1.4" data-h><span></span></label></div><canvas class="plot" width="640" height="400"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {}), ia = $('[data-a]', el), ih = $('[data-h]', el);
  function draw(){ const p = TG[$('[data-f]', el).value], a = Math.round((p.a + (p.b - p.a) * +ia.value) * 10) / 10, h = +ih.value; ia.nextElementSibling.textContent = fmtTxt(a); ih.nextElementSibling.textContent = fmtTxt(h);
    const fa = p.f(a), m = h ? (p.f(a + h) - fa) / h : p.d(a), L = 9; P.set({...p.o, sx:1, sy:1}); P.clear(); P.curve(p.f, TEAL, {jump:50});
    P.seg(a - L, fa - L * p.d(a), a + L, fa + L * p.d(a), RED, [6, 5], 1.8);
    if (h) { P.seg(a - L, fa - L * m, a + L, fa + L * m, GOLD, [], 2.2); P.point(a + h, p.f(a + h), '#9a6a12', 'M'); } P.point(a, fa, BLUE, 'A');
    $('.readout', el).innerHTML = h ? `Pente de la droite (AM), en jaune : ${tex(`\\dfrac{f(${fmt(a)}+h)-f(${fmt(a)})}{h}\\approx${fmt(m, 3)}`)}. Pente de la tangente, en rouge : ${tex(`f'(${fmt(a)})\\approx${fmt(p.d(a), 3)}`)}. <b>Fais glisser h vers 0.</b>` :
      `<b class="k-ok">M a rejoint A : la droite est devenue la tangente.</b> Sa pente est ${tex(`f'(${fmt(a)})\\approx${fmt(p.d(a), 3)}`)}.`; }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- A2 : pente à gauche, pente à droite ---------- */
const GD = [
  {t:'|x|', f: Math.abs, g:'-1', d:'1', w:'Les deux pentes existent mais sont différentes : <b>pas dérivable en 0</b> (un angle).', k:0},
  {t:'x²', f: x => x * x, g:'0', d:'0', w:'Mêmes pentes : <b>dérivable en 0</b>, tangente horizontale.', k:1},
  {t:'x·|x|', f: x => x * Math.abs(x), g:'0', d:'0', w:'Mêmes pentes, malgré la valeur absolue : <b>dérivable en 0</b>.', k:1},
  {t:'√|x|', f: x => Math.sqrt(Math.abs(x)), g:'-\\infty', d:'+\\infty', w:'Les pentes sont infinies : <b>pas dérivable en 0</b>, demi-tangentes verticales.', k:0},
  {t:'x² si x ≤ 0, x si x > 0', f: x => x <= 0 ? x * x : x, g:'0', d:'1', w:'Continue, mais pentes 0 et 1 : <b>pas dérivable en 0</b>.', k:0},
  {t:'exp(−1/x²), et 0 en 0 (08.1)', f: x => x ? Math.exp(-1 / (x * x)) : 0, g:'0', d:'0', w:'Mêmes pentes : <b>dérivable en 0</b>. La courbe est extrêmement plate près de 0.', k:1},
];
function gauchedroite(el, T){
  const {$, $$, tex, fmt, fmtTxt, Plot, TEAL, GOLD, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>f(x) = <select data-f>${opts(GD)}</select></label><label>écart h <input type="range" min="0.02" max="1.5" step="0.02" value="1" data-h><span></span></label></div><canvas class="plot" width="640" height="360"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-2, xmax:2, ymin:-1.2, ymax:1.8, sx:.5, sy:.5}), ih = $('[data-h]', el);
  function draw(){ const p = GD[$('[data-f]', el).value], h = +ih.value, md = p.f(h) / h, mg = p.f(-h) / -h; ih.nextElementSibling.textContent = fmtTxt(h);
    P.clear(); P.curve(p.f, TEAL, {jump:50, N:2000}); P.seg(0, 0, 3, 3 * md, GOLD, [], 2.2); P.seg(0, 0, -3, -3 * mg, BLUE, [], 2.2); P.point(h, p.f(h), '#9a6a12'); P.point(-h, p.f(-h), BLUE); P.point(0, 0);
    $('.readout', el).innerHTML = `Pente à gauche (bleu) : ${tex(`${fmt(mg, 2)}\\ \\to\\ ${p.g}`)}. Pente à droite (jaune) : ${tex(`${fmt(md, 2)}\\ \\to\\ ${p.d}`)} quand ${tex('h\\to0')}.<br><span class="${p.k ? 'k-ok' : 'k-no'}">${p.w}</span>`; }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- B2 : entraînement aux dérivées ---------- */
const DV = [
  ['x\\,e^x', '(x+1)e^x', ['e^x', 'x\\,e^x'], 'Produit : u′v + uv′ = eˣ + x eˣ.'],
  ['\\dfrac{\\ln x}{x}', '\\dfrac{1-\\ln x}{x^2}', ['\\dfrac1x', '\\dfrac{\\ln x-1}{x^2}'], 'Quotient : (1/x · x − ln x · 1)/x².'],
  ['e^{x^2}', '2x\\,e^{x^2}', ['e^{x^2}', 'x^2e^{x^2-1}'], 'Composée : u′eᵘ avec u = x².'],
  ['\\ln(x^2+1)', '\\dfrac{2x}{x^2+1}', ['\\dfrac1{x^2+1}', '\\dfrac{1}{2x}'], 'Composée : u′/u.'],
  ['\\sqrt{x^2+1}', '\\dfrac{x}{\\sqrt{x^2+1}}', ['\\dfrac{1}{2\\sqrt{x^2+1}}', '\\dfrac{2x}{\\sqrt{x^2+1}}'], 'u′/(2√u) = 2x/(2√(x²+1)).'],
  ['(3x+1)^5', '15(3x+1)^4', ['5(3x+1)^4', '15(3x+1)^5'], 'n u′ uⁿ⁻¹, avec u′ = 3.'],
  ['\\sin(3x)', '3\\cos(3x)', ['\\cos(3x)', '-3\\cos(3x)'], 'u′ cos(u), avec u′ = 3.'],
  ['\\cos(x^2)', '-2x\\sin(x^2)', ['-\\sin(x^2)', '2x\\sin(x^2)'], '−u′ sin(u), avec u′ = 2x.'],
  ['\\tan(2x)', '2\\left(1+\\tan^2(2x)\\right)', ['1+\\tan^2(2x)', '\\dfrac{2}{1+\\tan^2(2x)}'], 'u′(1 + tan²u), avec u′ = 2.'],
  ['\\text{Arctan}(x^2)', '\\dfrac{2x}{1+x^4}', ['\\dfrac{1}{1+x^4}', '\\dfrac{2x}{1+x^2}'], 'u′/(1 + u²), avec u² = x⁴.'],
  ['\\text{Arcsin}(2x)', '\\dfrac{2}{\\sqrt{1-4x^2}}', ['\\dfrac{1}{\\sqrt{1-4x^2}}', '\\dfrac{2}{\\sqrt{1-2x^2}}'], 'u′/√(1 − u²), avec u² = 4x².'],
  ['\\dfrac{1}{x^2+1}', '\\dfrac{-2x}{(x^2+1)^2}', ['\\dfrac{2x}{(x^2+1)^2}', '\\dfrac{1}{2x}'], '(1/u)′ = −u′/u².'],
];
function derive(el, T){
  const {$, $$, tex, shuffle} = T; let ord = shuffle(DV), k = 0, sc = 0;
  el.insertAdjacentHTML('beforeend', `<div class="readout" style="font-size:1.15rem"></div><div class="choices" data-c></div><div class="verdict"></div><div class="choices"><button class="btn" data-next>Suivante →</button></div>`);
  const r = $('.readout', el), v = $('.verdict', el), n = $('[data-next]', el), c = $('[data-c]', el);
  function show(){ const [f, ok, ko, w] = ord[k]; r.innerHTML = `${k + 1}/${ord.length} · Dérivée de ${tex(f)} ?`; v.textContent = ''; v.className = 'verdict'; n.style.display = 'none'; c.innerHTML = '';
    shuffle([ok, ...ko]).forEach(a => { const b = document.createElement('button'); b.className = 'btn ghost'; b.innerHTML = tex(a); b.onclick = () => { const g = a === ok; if (g) sc++; v.className = 'verdict ' + (g ? 'ok' : 'no'); v.innerHTML = (g ? '✔ Exact. ' : `✘ C’était ${tex(ok)}. `) + w + ` (score : ${sc}/${k + 1})`; $$('button', c).forEach(z => z.disabled = true); n.style.display = ''; n.textContent = k + 1 < ord.length ? 'Suivante →' : 'Recommencer'; }; c.append(b); }); }
  n.onclick = () => { if (++k >= ord.length) { k = 0; sc = 0; ord = shuffle(DV); } show(); }; show();
}

/* ---------- B3 : pente de f, pente de f⁻¹ ---------- */
const RD = [
  {t:'eˣ et ln x', f: Math.exp, d: Math.exp, a:-1.5, b:1.3, n:'\\ln'},
  {t:'x² (x ≥ 0) et √x', f: x => x >= 0 ? x * x : NaN, d: x => 2 * x, a:0, b:1.9, n:'\\sqrt{\\ }'},
  {t:'x³ et racine cubique', f: x => x ** 3, d: x => 3 * x * x, a:-1.4, b:1.5, n:'f^{-1}'},
  {t:'sin (sur [−π/2 ; π/2]) et Arcsin', f: x => Math.abs(x) <= H + 1e-9 ? Math.sin(x) : NaN, d: Math.cos, a:-H, b:H, n:'\\text{Arcsin}'},
];
function pentes(el, T){
  const {$, $$, tex, fmt, Plot, TEAL, GOLD, RED} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Couple <select data-f>${opts(RD)}</select></label><label>x₀ <input type="range" min="0" max="1" step="0.02" value="0.75" data-a></label></div><canvas class="plot" width="480" height="480" style="max-width:480px"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-2.5, xmax:4, ymin:-2.5, ymax:4, sx:1, sy:1});
  function draw(){ const p = RD[$('[data-f]', el).value], a = p.a + (p.b - p.a) * +$('[data-a]', el).value, y = p.f(a), m = Math.abs(p.d(a)) < 1e-6 ? 0 : p.d(a), L = 1.3 / Math.hypot(1, m), z = m === 0;
    P.clear(); P.curve(x => x, '#c9d3d8', {dash:[6, 5], w:1.4}); P.curve(p.f, TEAL, {jump:50});
    const c = P.c; c.strokeStyle = GOLD; c.lineWidth = 2.4; c.beginPath(); let pen = false; for (let i = 0; i <= 1500; i++) { const x = -3 + 7.2 * i / 1500, v = p.f(x); if (!isFinite(v) || Math.abs(v) > 30) { pen = false; continue; } pen ? c.lineTo(P.X(v), P.Y(x)) : c.moveTo(P.X(v), P.Y(x)); pen = true; } c.stroke();
    P.seg(a - L, y - L * m, a + L, y + L * m, RED, [], 3); P.seg(y - L * m, a - L, y + L * m, a + L, RED, [], 3); P.point(a, y, TEAL); P.point(y, a, '#9a6a12');
    $('.readout', el).innerHTML = `Sur f (vert), en ${tex(`x_0\\approx${fmt(a)}`)} : pente ${tex(`f'(x_0)\\approx${fmt(m)}`)}. Sur la réciproque (jaune), en ${tex(`y_0=f(x_0)\\approx${fmt(y)}`)} : ` + (z ? `<b class="k-no">tangente verticale. ${tex("f'(x_0)=0")}, donc la réciproque n’est pas dérivable en ${tex('y_0')}.</b>` : `pente ${tex(`\\dfrac1{${fmt(m)}}\\approx${fmt(1 / m)}`)}. <b>Les pentes sont inverses l’une de l’autre.</b>`); }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- C1 : le cercle et les courbes ---------- */
function cercle(el, T){
  const {$, tex, fmt, Plot, TEAL, GOLD, RED} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>angle x <input type="range" min="-360" max="360" step="5" value="50" data-a><span></span></label></div><canvas class="plot" width="640" height="300"></canvas><div class="readout"></div>`);
  const cv = $('canvas', el), P = new Plot(cv, {xmin:-9.4, xmax:9.4, ymin:-1.7, ymax:1.7}), i = $('[data-a]', el);
  function draw(){ const d = +i.value, x = d * PI / 180, c = P.c, R = 80, cx = 105, cy = 150, s = Math.sin(x), k = Math.cos(x); i.nextElementSibling.textContent = d + '°';
    c.fillStyle = '#fff'; c.fillRect(0, 0, 640, 300); c.strokeStyle = '#7d8c99'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(10, cy); c.lineTo(200, cy); c.moveTo(cx, 50); c.lineTo(cx, 250); c.stroke(); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
    const ln = (a, b, e, f, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(a, b); c.lineTo(e, f); c.stroke(); };
    ln(cx, cy, cx + R * k, cy - R * s, '#14314c', 2); ln(cx, cy, cx + R * k, cy, GOLD, 5); ln(cx + R * k, cy, cx + R * k, cy - R * s, TEAL, 5);
    const X = t => 225 + (t + 2 * PI) / (4 * PI) * 405, Y = v => cy - R * v; ln(225, cy, 630, cy, '#7d8c99', 1.2); ln(X(0), 50, X(0), 250, '#7d8c99', 1.2);
    [[Math.sin, TEAL], [Math.cos, GOLD]].forEach(([f, col]) => { c.strokeStyle = col; c.lineWidth = 2.4; c.beginPath(); for (let n = 0; n <= 300; n++) { const t = -2 * PI + 4 * PI * n / 300; n ? c.lineTo(X(t), Y(f(t))) : c.moveTo(X(t), Y(f(t))); } c.stroke(); });
    ln(X(x), 60, X(x), 240, '#c9d3d8', 1.2); const u = .8; ln(X(x - u), Y(s - u * k), X(x + u), Y(s + u * k), RED, 2.4);
    [[s, TEAL], [k, '#9a6a12']].forEach(([v, col]) => { c.fillStyle = col; c.beginPath(); c.arc(X(x), Y(v), 5, 0, 7); c.fill(); });
    c.fillStyle = '#647587'; c.font = '11px Inter,sans-serif'; [['−2π', -2 * PI], ['−π', -PI], ['π', PI], ['2π', 2 * PI - .35]].forEach(([t, v]) => c.fillText(t, X(v) + 2, cy + 13));
    $('.readout', el).innerHTML = `${tex(`\\sin x\\approx${fmt(s)}`)} (vert, hauteur), ${tex(`\\cos x\\approx${fmt(k)}`)} (jaune, horizontale). La tangente rouge à la courbe de sin a pour pente ${tex(`\\approx${fmt(k)}`)} : <b>c’est exactement cos x</b>. Voilà ce que dit ${tex("\\sin'=\\cos")}.`; }
  i.oninput = draw; draw();
}

/* ---------- C3 : zoom sur 0 ---------- */
const EQ = [
  {t:'sin x et x', f: Math.sin, g: x => x, n:'\\sin x', e:'x'}, {t:'tan x et x', f: x => Math.abs(x) < H ? Math.tan(x) : NaN, g: x => x, n:'\\tan x', e:'x'},
  {t:'eˣ − 1 et x', f: x => Math.exp(x) - 1, g: x => x, n:'e^x-1', e:'x'}, {t:'ln(1 + x) et x', f: x => x > -1 ? Math.log(1 + x) : NaN, g: x => x, n:'\\ln(1+x)', e:'x'},
  {t:'Arcsin x et x', f: x => Math.abs(x) <= 1 ? Math.asin(x) : NaN, g: x => x, n:'\\text{Arcsin}\\,x', e:'x'}, {t:'cos x − 1 et −x²/2', f: x => Math.cos(x) - 1, g: x => -x * x / 2, n:'\\cos x-1', e:'-\\frac{x^2}2'},
];
function zoom0(el, T){
  const {$, $$, tex, fmt, Plot, TEAL, GOLD} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Comparer <select data-f>${opts(EQ)}</select></label><label>zoom <input type="range" min="0" max="4" step="0.1" value="0" data-z></label></div><canvas class="plot" width="640" height="340"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {});
  function draw(){ const p = EQ[$('[data-f]', el).value], z = 2 ** +$('[data-z]', el).value, r = 3 / z, sq = p.e !== 'x', st = z < 2 ? 1 : z < 4 ? .5 : z < 9 ? .25 : .1, h = sq ? r * r / 2 : r * .7, x = r / 3;
    P.set({xmin:-r, xmax:r, ymin:sq ? -h * 1.3 : -h, ymax:sq ? h * .3 : h, sx:st, sy:sq ? Math.max(.02, h / 4) : st}); P.clear(); P.curve(p.g, GOLD, {jump:50, w:5}); P.curve(p.f, TEAL, {jump:50}); P.point(0, 0);
    $('.readout', el).innerHTML = `En ${tex(`x\\approx${fmt(x, 3)}`)}, le quotient ${tex(`\\dfrac{${p.n}}{${p.e}}\\approx${fmt(p.f(x) / p.g(x), 3)}`)}. Plus on zoome, plus il se rapproche de 1 : ${tex(`${p.n}\\underset{0}{\\sim}${p.e}`)}.`; }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- D1-D3 : fabriquer Arcsin, Arccos, Arctan ---------- */
const AR = [
  {t:'sin et Arcsin', f: Math.sin, g: Math.asin, a:-H, b:H, n:'\\sin', r:'\\text{Arcsin}', I:'[-\\tfrac{\\pi}2\\,;\\tfrac{\\pi}2]', J:'[-1\\,;1]'},
  {t:'cos et Arccos', f: Math.cos, g: Math.acos, a:0, b:PI, n:'\\cos', r:'\\text{Arccos}', I:'[0\\,;\\pi]', J:'[-1\\,;1]'},
  {t:'tan et Arctan', f: x => Math.tan(x), g: Math.atan, a:-H + .06, b:H - .06, n:'\\tan', r:'\\text{Arctan}', I:']{-\\tfrac{\\pi}2}\\,;\\tfrac{\\pi}2[', J:'\\mathbb R'},
];
function arcs(el, T){
  const {$, $$, tex, fmt, Plot, TEAL, GOLD, RED} = T, d0 = +(el.dataset.k || 0);
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonction <select data-f>${opts(AR)}</select></label><label>angle θ <input type="range" min="0" max="1" step="0.01" value="0.8" data-a></label></div><canvas class="plot" width="480" height="480" style="max-width:480px"></canvas><div class="readout"></div>`);
  $('[data-f]', el).value = d0;
  const P = new Plot($('canvas', el), {xmin:-4, xmax:4, ymin:-4, ymax:4, sx:1, sy:1});
  function draw(){ const p = AR[$('[data-f]', el).value], a = p.a + (p.b - p.a) * +$('[data-a]', el).value, y = p.f(a);
    P.clear(); P.curve(x => x, '#d5dde1', {dash:[6, 5], w:1.3}); P.curve(p.f, '#c3d0d6', {w:1.6, jump:4}); P.curve(p.f, TEAL, {from:p.a, to:p.b, w:4, jump:50}); P.curve(x => { const v = p.g(x); return isNaN(v) ? NaN : v; }, GOLD, {w:3, jump:50, N:3000});
    if (p.n === '\\tan') { P.hline(H, RED, [4, 4], 1.2); P.hline(-H, RED, [4, 4], 1.2); }
    if (Math.abs(y) < 4) { P.seg(a, y, y, a, '#647587'); P.point(a, y, TEAL); P.point(y, a, '#9a6a12'); }
    $('.readout', el).innerHTML = `${tex(`${p.n}(${fmt(a)})\\approx${fmt(y)}`)}, donc ${tex(`${p.r}(${fmt(y)})\\approx${fmt(a)}`)} (soit ${cote(a)}°).<br>En gris, ${tex(p.n)} entière : pas bijective. En vert, le morceau gardé sur ${tex(p.I)} : bijection sur ${tex(p.J)}. En jaune, sa réciproque ${tex(p.r)}.`; }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- 08.9 : Arcsin(sin x), etc. ---------- */
const SC = [
  {t:'u(x) = Arccos(cos x)', f: x => Math.acos(Math.cos(x)), n:'\\cos', r:'\\text{Arccos}', a:0, b:PI, w:'Paire, 2π-périodique : des triangles entre 0 et π.'},
  {t:'v(x) = Arcsin(sin x)', f: x => Math.asin(Math.sin(x)), n:'\\sin', r:'\\text{Arcsin}', a:-H, b:H, w:'Impaire, 2π-périodique : des zigzags entre −π/2 et π/2.'},
  {t:'w(x) = Arctan(tan x)', f: x => Math.atan(Math.tan(x)), n:'\\tan', r:'\\text{Arctan}', a:-H, b:H, w:'Impaire, π-périodique : des morceaux parallèles, avec un trou en chaque π/2 + kπ.'},
];
function scie(el, T){
  const {$, $$, tex, fmt, Plot, TEAL, GOLD, RED} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonction <select data-f>${opts(SC)}</select></label><label>x <input type="range" min="-9" max="9" step="0.1" value="4" data-a></label></div><canvas class="plot" width="640" height="330"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-9.6, xmax:9.6, ymin:-4, ymax:4, sx:1, sy:1});
  function draw(){ const p = SC[$('[data-f]', el).value], x = Math.round(+$('[data-a]', el).value * 10) / 10, y = p.f(x), id = Math.abs(y - x) < 1e-9;
    P.clear(); P.curve(t => t, '#c9d3d8', {dash:[6, 5], w:1.4}); P.curve(p.f, TEAL, {jump:1.5, N:4000}); P.curve(p.f, GOLD, {from:p.a + .001, to:p.b - .001, w:5, jump:50}); P.point(x, y, RED);
    $('.readout', el).innerHTML = `${tex(`${p.r}(${p.n}(${fmt(x)}))\\approx${fmt(y)}`)} : ` + (id ? '<b class="k-ok">on retrouve x, car on est dans le bon intervalle (en jaune).</b>' : '<b class="k-no">on ne retrouve pas x, car x n’est pas dans l’intervalle jaune.</b>') + ' ' + p.w; }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- D4 : le triangle rectangle ---------- */
const TR = [
  {t:'θ = Arcsin x', o:'x', h:'1', a:'√(1−x²)', max:.95, v: x => [x, Math.sqrt(1 - x * x), 1], s:'\\cos\\theta=\\sqrt{1-x^2},\\quad\\tan\\theta=\\dfrac{x}{\\sqrt{1-x^2}}', d:'\\sin\\theta=x=\\dfrac{x}{1}'},
  {t:'θ = Arccos x', o:'√(1−x²)', h:'1', a:'x', max:.95, v: x => [Math.sqrt(1 - x * x), x, 1], s:'\\sin\\theta=\\sqrt{1-x^2},\\quad\\tan\\theta=\\dfrac{\\sqrt{1-x^2}}{x}', d:'\\cos\\theta=x=\\dfrac{x}{1}'},
  {t:'θ = Arctan x', o:'x', h:'√(1+x²)', a:'1', max:2, v: x => [x, 1, Math.sqrt(1 + x * x)], s:'\\cos\\theta=\\dfrac{1}{\\sqrt{1+x^2}},\\quad\\sin\\theta=\\dfrac{x}{\\sqrt{1+x^2}}', d:'\\tan\\theta=x=\\dfrac{x}{1}'},
];
function triangle(el, T){
  const {$, $$, tex, fmt, fmtTxt, TEAL, GOLD, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>On pose <select data-f>${opts(TR)}</select></label><label>x <input type="range" min="0.1" max="1" step="0.01" value="0.6" data-a><span></span></label></div><div class="diag"></div><div class="readout"></div>`);
  function draw(){ const p = TR[$('[data-f]', el).value], i = $('[data-a]', el), x = Math.round(+i.value * p.max * 100) / 100, [o, a, h] = p.v(x), k = Math.min(230 / a, 170 / o, 210 / h * 1.2), X = 70, Y = 210, A = a * k, O = o * k; i.nextElementSibling.textContent = fmtTxt(x);
    $('.diag', el).innerHTML = `<svg viewBox="0 0 400 245" style="max-width:420px"><polygon points="${X},${Y} ${X + A},${Y} ${X + A},${Y - O}" fill="#eef3f4" stroke="#14314c" stroke-width="2"/><line x1="${X}" y1="${Y}" x2="${X + A}" y2="${Y}" stroke="${GOLD}" stroke-width="4"/><line x1="${X + A}" y1="${Y}" x2="${X + A}" y2="${Y - O}" stroke="${TEAL}" stroke-width="4"/><path d="M${X + A - 12},${Y}v-12h12" fill="none" stroke="#14314c"/><text x="${X + 24}" y="${Y - 6}" font-weight="700">θ</text><text x="${X + A / 2}" y="${Y + 22}" text-anchor="middle" fill="#9a6a12" font-weight="700">${p.a}</text><text x="${X + A + 8}" y="${Y - O / 2 + 4}" fill="${TEAL}" font-weight="700">${p.o}</text><text x="${X + A / 2 - 10}" y="${Y - O / 2 - 10}" text-anchor="end" fill="${BLUE}" font-weight="700">${p.h}</text></svg>`;
    $('.readout', el).innerHTML = `On sait que ${tex(p.d)} : cela fixe deux côtés. Pythagore donne le troisième. On lit ${tex(p.s)}.<br>Ici, pour ${tex(`x=${fmt(x)}`)} : ${tex(`\\cos\\theta\\approx${fmt(a / h)}`)}, ${tex(`\\sin\\theta\\approx${fmt(o / h)}`)}, ${tex(`\\tan\\theta\\approx${fmt(o / a)}`)}.`; }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

window.YSRA_ACTS = {secante, gauchedroite, derive, pentes, cercle, zoom0, arcs, scie, triangle};
})();
