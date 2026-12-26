/* Maths · Chapitre 6 — réglages et activités interactives (chargé avant ../suivi.js et ../app.js) */
window.YSRA_MATHS = {site: 'Maths chap 6', key: 'ysra.maths6', parts: {A:['a1','a2','a3'], B:['b1','b2','b3','b4'], C:['c1','c2','c3'], D:['d1','d2']}};
(() => {
'use strict';
const opts = L => L.map((p, i) => `<option value="${i}">${p.t}</option>`).join('');
const bande = (P, x1, y1, x2, y2, col) => { const c = P.c; c.fillStyle = col; c.fillRect(Math.min(P.X(x1), P.X(x2)), Math.min(P.Y(y1), P.Y(y2)), Math.abs(P.X(x2) - P.X(x1)), Math.abs(P.Y(y2) - P.Y(y1))); };

/* ---------- séries de questions ---------- */
function serie(L, q, brut){ return (el, T) => {
  const {$, $$, tex, shuffle} = T; let ord = shuffle(L), k = 0, sc = 0; const lab = a => brut ? a : tex(a);
  el.insertAdjacentHTML('beforeend', `<div class="readout" style="font-size:1.15rem"></div><div class="choices" data-c></div><div class="verdict"></div><div class="choices"><button class="btn" data-next>Suivante →</button></div>`);
  const r = $('.readout', el), v = $('.verdict', el), n = $('[data-next]', el), c = $('[data-c]', el);
  function show(){ const [f, ok, ko, w] = ord[k]; r.innerHTML = `${k + 1}/${ord.length} · ${q} ${tex('\\displaystyle ' + f)}`; v.textContent = ''; v.className = 'verdict'; n.style.display = 'none'; c.innerHTML = '';
    (brut ? [ok, ...ko].sort() : shuffle([ok, ...ko])).forEach(a => { const b = document.createElement('button'); b.className = 'btn ghost'; b.innerHTML = lab(a); b.onclick = () => { const g = a === ok; if (g) sc++; v.className = 'verdict ' + (g ? 'ok' : 'no'); v.innerHTML = (g ? '✔ Exact. ' : `✘ C’était « ${lab(ok)} ». `) + w + ` (score : ${sc}/${k + 1})`; $$('button', c).forEach(z => z.disabled = true); n.style.display = ''; n.textContent = k + 1 < ord.length ? 'Suivante →' : 'Recommencer'; }; c.append(b); }); }
  n.onclick = () => { if (++k >= ord.length) { k = 0; sc = 0; ord = shuffle(L); } show(); }; show(); }; }
const FI = 'forme indéterminée', OK = 'réponse directe';
const F1 = [
  ['x^2+x\\ \\text{ en }+\\infty', OK, [FI], '∞ + ∞ = +∞.'], ['x^2-x\\ \\text{ en }+\\infty', FI, [OK], '∞ − ∞. On factorise par x² : +∞.'],
  ['\\frac{e^x}x\\ \\text{ en }+\\infty', FI, [OK], '∞/∞. Croissances comparées : +∞.'], ['\\frac{e^x}x\\ \\text{ en }-\\infty', OK, [FI], '0/(−∞) = 0 : rien d’indéterminé.'],
  ['x\\ln x\\ \\text{ en }0^+', FI, [OK], '0 × (−∞). Croissances comparées : 0.'], ['\\frac{\\ln x}x\\ \\text{ en }0^+', OK, [FI], '−∞ divisé par 0⁺, soit −∞ × +∞ = −∞.'],
  ['\\frac{x^2-1}{x-1}\\ \\text{ en }1', FI, [OK], '0/0. On simplifie : x + 1 → 2.'], ['\\frac{x+1}{(x-1)^2}\\ \\text{ en }1', OK, [FI], '2/0⁺ = +∞.'],
  ['\\left(1+\\frac1x\\right)^x\\ \\text{ en }+\\infty', FI, [OK], '1^∞ : c’est exp(∞ × 0). La limite est e.'], ['e^{-x}\\cos x\\ \\text{ en }+\\infty', OK, [FI], '0 × bornée = 0 (cos n’a pas de limite, mais elle est bornée).'],
];
const EQ = [
  ['e^{3x}-1\\ \\text{ en }0', '3x', ['1', 'e^{3x}'], 'eᵘ − 1 ∼ u avec u = 3x → 0.'], ['\\ln(1+x^2)\\ \\text{ en }0', 'x^2', ['2x', 'x'], 'ln(1+u) ∼ u avec u = x².'],
  ['\\sqrt{1+4x}-1\\ \\text{ en }0', '2x', ['4x', '\\sqrt{4x}'], '√(1+u) − 1 ∼ u/2 avec u = 4x.'], ['\\ln x\\ \\text{ en }1', 'x-1', ['x', '0'], 'ln x = ln(1 + (x − 1)). Et on n’écrit jamais « ∼ 0 ».'],
  ['3x^2-5x+1\\ \\text{ en }+\\infty', '3x^2', ['-5x', '1'], 'En l’infini, le plus haut degré gagne.'], ['3x^2-5x+1\\ \\text{ en }0', '1', ['3x^2', '-5x'], 'Limite finie non nulle : on est équivalent à cette limite.'],
  ['3x^2-5x\\ \\text{ en }0', '-5x', ['3x^2', '0'], 'En 0, c’est le plus PETIT degré qui gagne.'], ['(1+x)^5-1\\ \\text{ en }0', '5x', ['x^5', '1'], '(1+x)^α − 1 ∼ αx.'],
  ['\\ln(1+\\frac1x)\\ \\text{ en }+\\infty', '\\frac1x', ['\\ln x', '1'], 'u = 1/x → 0.'], ['\\frac{x^2+1}{x^3-x}\\ \\text{ en }+\\infty', '\\frac1x', ['x', '1'], 'x²/x³.'],
  ['x^2-x\\ln x\\ \\text{ en }+\\infty', 'x^2', ['-x\\ln x', 'x'], 'Exemple du poly : ln x / x → 0.'], ['1-e^{-x}\\ \\text{ en }0', 'x', ['-x', '1'], '−(e⁻ˣ − 1) ∼ −(−x) = x.'],
];
const V = 'autorisé', I = 'interdit';
const DR = [
  ['\\text{multiplier deux équivalents}', V, [I], 'Produit : toujours permis.'], ['\\text{diviser deux équivalents}', V, [I], 'Quotient : permis (dénominateur non nul près du point).'],
  ['\\text{additionner deux équivalents}', I, [V], 'x² + x ∼ x² et −x² + 1 ∼ −x², mais la somme x + 1 ne se voit pas.'], ['f\\sim g\\Rightarrow e^f\\sim e^g', I, [V], 'x + 1 ∼ x, mais e^(x+1)/e^x = e.'],
  ['f\\sim g\\Rightarrow f^3\\sim g^3', V, [I], 'Puissance fixe : permis.'], ['f\\sim g\\Rightarrow f^x\\sim g^x', I, [V], 'L’exposant dépend de x : c’est une exponentielle cachée.'],
  ['x\\to x^2\\text{ dans }\\ln(1+x)\\sim x', V, [I], 'Changement de variable u = x² → 0.'], ['f(x)\\sim0', I, [V], 'Cela voudrait dire f nulle près du point.'],
  ['f\\to3\\Rightarrow f\\sim3', V, [I], 'Limite finie non nulle : permis.'], ['f\\sim g,\\ f\\to+\\infty\\Rightarrow\\ln f\\sim\\ln g', V, [I], 'Permis avec ln si la limite n’est pas 1.'],
];

/* ---------- A1 : le jeu ε / α ---------- */
const EP = [
  {t:'x² en 2 (limite 4)', f: x => x * x, a:2, l:4, al: e => Math.min(2 - Math.sqrt(Math.max(0, 4 - e)), Math.sqrt(4 + e) - 2), o:[0, 4, 0, 8]},
  {t:'2x + 1 en 1 (limite 3)', f: x => 2 * x + 1, a:1, l:3, al: e => e / 2, o:[-1, 3, -1, 7]},
  {t:'(x² − 1)/(x − 1) en 1 (limite 2, trou en 1)', f: x => x + 1, a:1, l:2, al: e => e, trou:1, o:[-1, 3, -1, 5]},
];
function epsilon(el, T){
  const {$, $$, tex, fmt, fmtTxt, Plot, TEAL, GOLD, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonction <select data-f>${opts(EP)}</select></label><label>exigence ε <input type="range" min="0.1" max="2" step="0.1" value="1" data-e><span></span></label></div><canvas class="plot" width="640" height="400"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {}), ie = $('[data-e]', el);
  function draw(){ const p = EP[$('[data-f]', el).value], e = +ie.value, al = p.al(e), o = p.o; ie.nextElementSibling.textContent = fmtTxt(e); P.set({xmin:o[0], xmax:o[1], ymin:o[2], ymax:o[3], sx:1, sy:1}); P.clear();
    bande(P, o[0], p.l - e, o[1], p.l + e, 'rgba(217,154,43,.2)'); bande(P, p.a - al, o[2], p.a + al, o[3], 'rgba(61,95,176,.18)'); P.curve(p.f, TEAL, {jump:50}); P.curve(p.f, TEAL, {w:6, from:p.a - al, to:p.a + al, jump:50}); P.point(p.a, p.l, p.trou ? '#fff' : TEAL);
    $('.readout', el).innerHTML = `Tu exiges ${tex(`|f(x)-${p.l}|\\leqslant${fmt(e)}`)} (bande jaune). Il suffit de prendre ${tex(`|x-${p.a}|\\leqslant\\alpha`)} avec ${tex(`\\alpha\\approx${fmt(al, 3)}`)} (bande bleue) : le morceau épais reste <b>entièrement dans la bande jaune</b>. Diminue ε : on trouve toujours un α.`; }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- A2 : à gauche, à droite ---------- */
const GD = [
  {t:'1 − x si x < 1, ln x si x > 1 (exemple du poly)', a:1, g: x => 1 - x, d: Math.log, G:0, D:0}, {t:'partie entière en 1', a:1, g: x => Math.floor(x), d: x => Math.floor(x), G:0, D:1, pg:0, pd:1},
  {t:'1/x en 0', a:0, g: x => 1 / x, d: x => 1 / x, G:-Infinity, D:Infinity}, {t:'|x|/x en 0', a:0, g: () => -1, d: () => 1, G:-1, D:1}, {t:'(eˣ − 1)/x en 0', a:0, g: x => Math.expm1(x) / x, d: x => Math.expm1(x) / x, G:1, D:1}, {t:'e^(1/x) en 0', a:0, g: x => Math.exp(1 / x), d: x => Math.exp(1 / x), G:0, D:Infinity},
];
function cotes(el, T){
  const {$, $$, tex, fmt, fmtTxt, Plot, TEAL, RED, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonction <select data-f>${opts(GD)}</select></label><label>distance h au point <input type="range" min="0.02" max="1.5" step="0.02" value="0.8" data-h><span></span></label></div><canvas class="plot" width="640" height="380"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-3, xmax:3, ymin:-3.5, ymax:3.5, sx:1, sy:1}), ih = $('[data-h]', el), L = v => v === Infinity ? '+\\infty' : v === -Infinity ? '-\\infty' : fmt(v);
  function draw(){ const p = GD[$('[data-f]', el).value], h = +ih.value, a = p.a, g = p.g(a - h), d = p.d(a + h); ih.nextElementSibling.textContent = fmtTxt(h); P.clear();
    P.curve(p.g, BLUE, {from:-3, to:a - .001, jump:.9, N:1200, w:3}); P.curve(p.d, RED, {from:a + .001, to:3, jump:.9, N:1200, w:3}); P.vline(a, '#9fb3bd', [4, 4], 1.2); if (Math.abs(g) < 3.4) P.point(a - h, g, BLUE); if (Math.abs(d) < 3.4) P.point(a + h, d, RED);
    const ok = p.G === p.D && isFinite(p.G);
    $('.readout', el).innerHTML = `Bleu, à gauche : ${tex(`f(${fmt(a - h)})\\approx${fmt(g)}\\to${L(p.G)}`)}. Rouge, à droite : ${tex(`f(${fmt(a + h)})\\approx${fmt(d)}\\to${L(p.D)}`)}. ` + (ok ? `<b class="k-ok">Mêmes limites finies : la limite existe, elle vaut ${tex(L(p.G))}.</b>` : '<b class="k-no">Pas de limite finie commune : ni limite finie, ni prolongement par continuité.</b>'); }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- A3 : à partir de quand ? ---------- */
const IN = [
  {t:'1 + 1/x (limite 1)', f: x => 1 + 1 / x, l:1, A: e => 1 / e}, {t:'(2x + 3)/(x + 1) (limite 2)', f: x => (2 * x + 3) / (x + 1), l:2, A: e => 1 / e - 1}, {t:'1 + 2·sin(x)/x (limite 1)', f: x => 1 + 2 * Math.sin(x) / x, l:1, A: e => 2 / e}, {t:'cos x (pas de limite)', f: Math.cos, l:0},
];
function seuil(el, T){
  const {$, $$, tex, fmt, fmtTxt, Plot, TEAL, RED} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonction <select data-f>${opts(IN)}</select></label><label>exigence ε <input type="range" min="0.1" max="1.2" step="0.05" value="0.5" data-e><span></span></label></div><canvas class="plot" width="640" height="340"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-1, xmax:24, ymin:-1.5, ymax:3.6, sx:5, sy:1}), ie = $('[data-e]', el);
  function draw(){ const p = IN[$('[data-f]', el).value], e = +ie.value; ie.nextElementSibling.textContent = fmtTxt(e); P.clear(); bande(P, 0, p.l - e, 24, p.l + e, 'rgba(217,154,43,.22)'); P.curve(p.f, TEAL, {from:.05, to:24, jump:3, N:900});
    if (p.A) { const A = Math.max(0, p.A(e)); P.vline(A, RED, [5, 4], 1.8); $('.readout', el).innerHTML = `Pour ${tex(`\\varepsilon=${fmt(e)}`)}, le seuil ${tex(`A=${fmt(A, 2)}`)} convient : à droite du trait rouge, la courbe <b>ne sort plus</b> de la bande. Plus ε est petit, plus A est grand, mais A existe toujours.`; }
    else $('.readout', el).innerHTML = e < 1 ? '<b class="k-no">Aucun seuil ne marche :</b> cos ressort toujours de la bande. Et ce serait pareil autour de n’importe quelle autre valeur.' : 'Ici la bande est assez large pour contenir tout cos. Mais il faut que ça marche pour <b>tous</b> les ε : baisse-le sous 1.'; }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- B2 : la course à l'infini ---------- */
const CO = [{t:'ln x', f: Math.log, n:'\\ln x'}, {t:'√x', f: Math.sqrt, n:'\\sqrt x'}, {t:'x', f: x => x, n:'x'}, {t:'x³', f: x => x ** 3, n:'x^3'}, {t:'eˣ', f: Math.exp, n:'e^x'}];
function course(el, T){
  const {$, $$, tex} = T; const nb = v => { if (v === 0) return '0'; const a = Math.abs(v); if (a >= .01 && a < 1e5) return v.toLocaleString('fr-FR', {maximumFractionDigits: a < 1 ? 4 : 1}).replace(',', '{,}').replace(/\s/g, '\\,'); const k = Math.floor(Math.log10(a)); return `${(v / 10 ** k).toFixed(1).replace('.', '{,}')}\\times10^{${k}}`; };
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>en haut <select data-u>${opts(CO)}</select></label><label>en bas <select data-v>${opts(CO)}</select></label><label>x <input type="range" min="0.5" max="2.8" step="0.05" value="1" data-x></label></div><div class="readout" data-t></div><div class="readout" data-r></div>`);
  const u = $('[data-u]', el), v = $('[data-v]', el), ix = $('[data-x]', el); u.value = 3; v.value = 4;
  function draw(){ const i = +u.value, j = +v.value, x = Math.round(10 ** +ix.value), a = CO[i], b = CO[j];
    $('[data-t]', el).innerHTML = `${tex(`x=${x}`)} : ` + CO.map(p => `${tex(`${p.n}\\approx${nb(p.f(x))}`)}`).join(' · ');
    $('[data-r]', el).innerHTML = `${tex(`\\dfrac{${a.n}}{${b.n}}\\approx${nb(a.f(x) / b.f(x))}`)}. ` + (i === j ? 'Le quotient vaut toujours 1.' : i < j ? '<b class="k-ok">Le bas gagne : la limite est 0.</b>' : '<b class="k-ok">Le haut gagne : la limite est +∞.</b>') + ' Ordre des forces en +∞ : ln x ≪ puissances de x ≪ eˣ.'; }
  $$('input,select', el).forEach(z => z.oninput = draw); draw();
}

/* ---------- B3 : les gendarmes ---------- */
const GE = [
  {t:'x·sin(1/x) en 0', f: x => x * Math.sin(1 / x), g: x => -Math.abs(x), h: Math.abs, o:[-1, 1, -1, 1], s:.5, l:'0', w:'x\\to0', e:'-|x|\\leqslant x\\sin\\tfrac1x\\leqslant|x|'},
  {t:'sin(x)/x en +∞', f: x => Math.sin(x) / x, g: x => -1 / x, h: x => 1 / x, o:[0, 30, -1.2, 1.2], s:5, l:'0', w:'x\\to+\\infty', e:'-\\tfrac1x\\leqslant\\tfrac{\\sin x}x\\leqslant\\tfrac1x'},
  {t:'E(x)/x en +∞', f: x => Math.floor(x) / x, g: x => 1 - 1 / x, h: () => 1, o:[0, 20, -.4, 1.5], s:5, l:'1', w:'x\\to+\\infty', e:'1-\\tfrac1x\\leqslant\\tfrac{E(x)}x\\leqslant1'},
  {t:'x·E(1/x) en 0⁺', f: x => x * Math.floor(1 / x), g: x => 1 - x, h: () => 1, o:[0, 1.2, -.2, 1.4], s:.5, l:'1', w:'x\\to0^+', e:'1-x\\leqslant xE(\\tfrac1x)\\leqslant1'},
];
function gendarmes(el, T){
  const {$, tex, Plot, TEAL, RED, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonction <select data-f>${opts(GE)}</select></label></div><canvas class="plot" width="640" height="380"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {}), s = $('[data-f]', el);
  function draw(){ const p = GE[s.value], z = (p.o[1] - p.o[0]) / 3000; P.set({xmin:p.o[0], xmax:p.o[1], ymin:p.o[2], ymax:p.o[3], sx:p.s, sy:.5}); P.clear(); const a = p.o[0] < 0 ? p.o[0] : z; P.curve(p.f, TEAL, {from:a, to:p.o[1], N:3000, w:2, jump:.6}); P.curve(p.g, BLUE, {from:a, to:p.o[1], w:2.6, jump:5}); P.curve(p.h, RED, {from:a, to:p.o[1], w:2.6, jump:5});
    $('.readout', el).innerHTML = `${tex(p.e)}. Les deux gendarmes (rouge et bleu) tendent vers ${tex(p.l)} quand ${tex(p.w)} : la courbe verte, coincée, <b>n’a pas le choix</b>. Sa limite est ${tex(p.l)}.`; }
  s.oninput = draw; draw();
}

/* ---------- C1 : zoomer sur deux équivalents ---------- */
const ZO = [
  {t:'eˣ − 1 et x', f: Math.expm1, g: x => x, F:'e^x-1', G:'x'}, {t:'ln(1 + x) et x', f: Math.log1p, g: x => x, F:'\\ln(1+x)', G:'x'}, {t:'√(1 + x) − 1 et x/2', f: x => x / (Math.sqrt(1 + x) + 1), g: x => x / 2, F:'\\sqrt{1+x}-1', G:'\\tfrac x2'},
  {t:'(1 + x)³ − 1 et 3x', f: x => 3 * x + 3 * x * x + x ** 3, g: x => 3 * x, F:'(1+x)^3-1', G:'3x'}, {t:'x² et x : même limite, mais pas équivalents', f: x => x * x, g: x => x, F:'x^2', G:'x', no:1},
];
function zoomeq(el, T){
  const {$, $$, tex, fmt, Plot, TEAL, RED} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>Fonctions <select data-f>${opts(ZO)}</select></label><label>zoom <input type="range" min="0" max="6" step="0.25" value="0" data-z></label></div><canvas class="plot" width="640" height="380"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {}), iz = $('[data-z]', el);
  function draw(){ const p = ZO[$('[data-f]', el).value], R = .95 / 2 ** +iz.value, x = R * .8, s0 = 10 ** Math.floor(Math.log10(R)), st = R / s0 > 5 ? s0 * 5 : R / s0 > 2 ? s0 * 2 : s0; P.set({xmin:-R, xmax:R, ymin:-R * 1.5, ymax:R * 1.5, sx:st, sy:st}); P.clear(); P.curve(p.g, RED, {jump:99, w:2.4}); P.curve(p.f, TEAL, {jump:99, w:3.4});
    $('.readout', el).innerHTML = `En ${tex(`x=${fmt(x, 3)}`)} : ${tex(`\\dfrac{${p.F}}{${p.G}}\\approx${fmt(p.f(x) / p.g(x), 3)}`)}. ` + (p.no ? '<b class="k-no">Le quotient tend vers 0, pas vers 1 :</b> les deux tendent vers 0, mais x² beaucoup plus vite.' : 'Zoome : les courbes se confondent et <b>le quotient tend vers 1</b>.'); }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}

/* ---------- D1 : lire les asymptotes ---------- */
const AS = [
  {t:'(2x + 1)/(x − 1)', f: x => (2 * x + 1) / (x - 1), v:[1], h:[2], n:'Verticale x = 1 (3 divisé par 0), horizontale y = 2 des deux côtés.'}, {t:'(eˣ + e⁻ˣ)/(eˣ − e⁻ˣ)', f: x => 1 / Math.tanh(x), v:[0], h:[1, -1], n:'Verticale x = 0 ; horizontale y = 1 en +∞ et y = −1 en −∞.'},
  {t:'1/(x² − 1)', f: x => 1 / (x * x - 1), v:[-1, 1], h:[0], n:'Deux verticales, et y = 0 en ±∞.'}, {t:'(x² − 1)/(x − 1)', f: x => x + 1, v:[], h:[], trou:1, n:'Pas de verticale en 1 : la fraction se simplifie en x + 1. Un dénominateur nul ne suffit pas !'}, {t:'ln x', f: x => x > 0 ? Math.log(x) : NaN, v:[0], h:[], n:'Verticale x = 0. En +∞, ln x tend vers +∞ : pas d’horizontale, même si ça monte lentement.'},
];
function asym(el, T){
  const {$, Plot, TEAL, RED, BLUE} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>f(x) = <select data-f>${opts(AS)}</select></label></div><canvas class="plot" width="640" height="400"></canvas><div class="choices"><button class="btn ghost" data-b>Montrer les asymptotes</button></div><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {xmin:-6, xmax:6, ymin:-5, ymax:6, sx:1, sy:1}), s = $('[data-f]', el); let on = false;
  function draw(){ const p = AS[s.value], z = [-6, ...p.v, 6]; P.clear(); for (let i = 0; i + 1 < z.length; i++) { const a = z[i] + (i ? 1e-3 : 0), b = z[i + 1] - (i + 2 < z.length ? 1e-3 : 0); if (!Number.isNaN(p.f((a + b) / 2))) P.curve(p.f, TEAL, {from:a, to:b, jump:30, N:1500}); } if (p.trou) P.point(1, 2, '#fff');
    if (on) { p.v.forEach(x => P.vline(x, RED, [6, 4], 2)); p.h.forEach(y => P.seg(-6, y, 6, y, BLUE, [6, 4], 2)); }
    $('.readout', el).innerHTML = on ? p.n : 'Où la courbe s’envole-t-elle ? Vers quelle hauteur se stabilise-t-elle ? Réponds de tête, puis vérifie.'; }
  s.oninput = () => { on = false; draw(); }; $('[data-b]', el).onclick = () => { on = true; draw(); }; draw();
}

/* ---------- D2 : quelle branche infinie ? ---------- */
const BR = [
  {t:'x + √(x² − 1)', f: x => x + Math.sqrt(x * x - 1), a:2, b:0, F:'x+\\sqrt{x^2-1}'}, {t:'(x² + 1)/(x − 1)', f: x => (x * x + 1) / (x - 1), a:1, b:1, F:'\\tfrac{x^2+1}{x-1}'}, {t:'√x + ln x', f: x => Math.sqrt(x) + Math.log(x), a:0, F:'\\sqrt x+\\ln x'}, {t:'x·ln x', f: x => x * Math.log(x), a:Infinity, F:'x\\ln x'}, {t:'x − √(2x)', f: x => x - Math.sqrt(2 * x), a:1, b:-Infinity, F:'x-\\sqrt{2x}'},
];
function branches(el, T){
  const {$, $$, tex, fmt, Plot, TEAL, RED} = T;
  el.insertAdjacentHTML('beforeend', `<div class="ctrl"><label>f(x) = <select data-f>${opts(BR)}</select></label><label>reculer <input type="range" min="1" max="5" step="0.1" value="1" data-z></label></div><canvas class="plot" width="640" height="380"></canvas><div class="readout"></div>`);
  const P = new Plot($('canvas', el), {}), iz = $('[data-z]', el), g = v => fmt(v, Math.abs(v) < 10 ? 3 : 0);
  function draw(){ const p = BR[$('[data-f]', el).value], X = 10 ** +iz.value, y = p.f(X), k = isFinite(p.a) ? Math.max(1.3, p.a * 1.2) : 5, st = 10 ** Math.floor(Math.log10(X)) * 2; P.set({xmin:-X * .06, xmax:X, ymin:-X * k * .08, ymax:X * k, sx:st, sy:st}); P.clear(); P.curve(p.f, TEAL, {from:1.02, to:X, jump:1e9, N:900});
    if (p.a && isFinite(p.a)) { const b = isFinite(p.b) ? p.b : 0; P.seg(0, b, X, p.a * X + b, RED, [7, 5], 2); }
    const n = Math.round(X); let m = `Étape 1 : ${tex(`\\dfrac{f(${n})}{${n}}\\approx${g(p.f(n) / n)}`)}. `;
    if (p.a === Infinity) m += 'Ce quotient tend vers +∞ (lentement) : <b>branche parabolique de direction (Oy)</b>.'; else if (p.a === 0) m += 'Ce quotient tend vers 0 : <b>branche parabolique de direction (Ox)</b>.';
    else { m += `Il tend vers ${tex(`a=${p.a}`)}. Étape 2 : ${tex(`f(${n})-${p.a === 1 ? '' : p.a}\\times${n}\\approx${g(p.f(n) - p.a * n)}`.replace('-\\times', '-'))}. ` + (isFinite(p.b) ? `Cette différence tend vers ${tex(`b=${p.b}`)} : <b>asymptote oblique</b> ${tex(`y=${p.a === 1 ? '' : p.a}x${p.b ? '+' + p.b : ''}`)}.` : `Cette différence tend vers −∞ : <b>branche parabolique de direction y = x</b>, sans asymptote.`); }
    $('.readout', el).innerHTML = m; }
  $$('input,select', el).forEach(i => i.oninput = draw); draw();
}
window.YSRA_ACTS = {epsilon, cotes, seuil, course, gendarmes, zoomeq, asym, branches, fi: serie(F1, 'Que donnent les règles pour', true), equiv: serie(EQ, 'Un équivalent de'), droit: serie(DR, '', true)};
})();
