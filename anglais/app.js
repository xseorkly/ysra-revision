/* Bloc anglais : lecture à voix haute, cartes de vocabulaire, QCM de vocabulaire, entraînement à l'essai */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const get = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

/* Écouter un texte anglais */
if ('speechSynthesis' in window) $$('.say').forEach(b => b.onclick = () => {
  const on = b.dataset.on; speechSynthesis.cancel(); $$('.say').forEach(x => { delete x.dataset.on; x.textContent = '🔊 Écouter'; });
  if (on) return;
  const u = new SpeechSynthesisUtterance($('.en', b.closest('.card')).textContent); u.lang = 'en-GB'; u.rate = .9;
  u.onend = () => { delete b.dataset.on; b.textContent = '🔊 Écouter'; };
  b.dataset.on = 1; b.textContent = '⏹ Arrêter'; speechSynthesis.speak(u);
}); else $$('.say').forEach(b => b.hidden = true);

/* Vocabulaire : lu dans les tableaux de la page */
const V = $$('.voc tbody tr').map(tr => [tr.cells[0].textContent, tr.cells[1].textContent]);

const F = $('#cartes');
if (F && V.length) {
  let sens = 1, pile, i, vu, su;
  F.innerHTML = '<button type="button" class="flash"><small></small><b></b><small class="aide"></small></button><div class="ctrl"><button type="button" class="btn" data-a="ok">✔ Je sais</button><button type="button" class="btn ghost" data-a="no">↺ À revoir</button><button type="button" class="btn ghost" data-a="sens">Inverser le sens</button><span class="score" role="status"></span></div>';
  const card = $('.flash', F), [s1, s2] = $$('small', card), w = $('b', card), sc = $('.score', F), bs = $$('[data-a=ok],[data-a=no]', F);
  const show = () => {
    const fin = !pile.length; bs.forEach(b => b.disabled = fin);
    if (fin) { s1.textContent = ''; w.textContent = 'Paquet terminé 🎉'; w.lang = 'fr'; s2.textContent = 'Clique pour recommencer'; sc.textContent = `${su} / ${V.length} sus`; return; }
    const en = sens ? vu : !vu; w.textContent = pile[0][en ? 0 : 1]; w.lang = en ? 'en' : 'fr';
    s1.textContent = en ? 'Anglais' : 'Français'; s2.textContent = vu ? 'La réponse' : 'Clique pour voir la réponse';
    sc.textContent = `${su} / ${V.length} sus`;
  };
  const start = () => { pile = shuffle(V); su = 0; vu = false; show(); };
  card.onclick = () => { if (!pile.length) return start(); vu = !vu; show(); };
  $('[data-a=ok]', F).onclick = () => { pile.shift(); su++; vu = false; show(); };
  $('[data-a=no]', F).onclick = () => { pile.push(pile.shift()); vu = false; show(); };
  $('[data-a=sens]', F).onclick = () => { sens = sens ? 0 : 1; vu = false; show(); };
  start();
}

const Q = $('#qcm');
if (Q && V.length) {
  const N = 12, label = Q.dataset.label; let done, good, miss, t0, sent;
  const report = () => {
    if (!window.ysraTrack || !done || sent === done) return; sent = done; const full = done === N;
    window.ysraTrack('note', { serie: label + (full ? ' — terminé' : ` — interrompu (${done} questions faites sur ${N})`), score: good, total: done, pourcentage: Math.round(good / done * 100), a_revoir: miss.join(' | '), duree_min: Math.round((Date.now() - t0) / 60000) });
  };
  Q._flush = report;
  const build = () => {
    if (done && done < N) report();
    done = good = sent = 0; miss = []; t0 = Date.now();
    Q.innerHTML = '<div class="bar"><progress max="' + N + '" value="0" aria-label="Avancement"></progress><span class="score" role="status">0 / ' + N + '</span><button type="button" class="btn ghost">↻ Nouveau tirage</button></div><div></div><div class="result" role="status"></div>';
    $('.bar button', Q).onclick = build; const wrap = Q.children[1];
    shuffle(V).slice(0, N).forEach((v, k) => {
      const d = document.createElement('fieldset'); d.className = 'q'; d.style.cssText = 'border-width:1px 0 0;margin:0;padding-inline:0;min-width:0';
      const lg = document.createElement('legend'); lg.className = 'qt'; lg.textContent = `${k + 1}. Comment dit-on « ${v[1]} » ?`; d.append(lg);
      shuffle([v, ...shuffle(V.filter(x => x !== v)).slice(0, 3)]).forEach(o => {
        const l = document.createElement('label'), inp = document.createElement('input'), sp = document.createElement('span');
        inp.type = 'radio'; inp.name = 'v' + k; sp.textContent = o[0]; sp.lang = 'en'; l.append(inp, sp); d.append(l); l._ok = o === v;
      });
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn'; btn.textContent = 'Valider';
      const fb = document.createElement('div'); fb.className = 'fb'; d.append(btn, fb); wrap.append(d);
      btn.onclick = () => {
        const c = $('input:checked', d); fb.classList.add('show');
        if (!c) { fb.textContent = 'Choisis une réponse.'; return; }
        const ok = c.parentNode._ok; $$('label', d).forEach(l => { if (l._ok) l.classList.add('good'); else if ($('input', l).checked) l.classList.add('bad'); $('input', l).disabled = true; });
        btn.disabled = true; done++; if (ok) good++; else miss.push(v[0]);
        fb.textContent = `${ok ? '✔ Juste' : '✘ Pas tout à fait'} : ${v[0]} = ${v[1]}`;
        $('progress', Q).value = done; $('.score', Q).textContent = `${good} juste${good > 1 ? 's' : ''} · ${done} / ${N}`;
        if (done === N) { const r = $('.result', Q); r.classList.add('show'); r.innerHTML = `<div class="big">${good} / ${N}</div>`; const p = document.createElement('p'); p.textContent = miss.length ? 'À revoir : ' + miss.join(' · ') : 'Tout est juste, bravo !'; r.append(p); report(); }
      };
    });
  };
  build();
}

/* Entraînement : sujet au hasard, compteur de mots, brouillon gardé sur l'appareil seulement */
const E = $('#essai');
if (E) {
  const sel = $('select', E), ta = $('textarea', E), out = $('.compte', E), aide = $('.aide', E), K = 'ysra.anglais.essai.';
  const LIENS = ['first', 'however', 'indeed', 'for example', 'what is more', 'moreover', 'on the other hand', 'having said that', 'although', 'despite', 'yet', 'therefore', 'in other words', 'as a result', 'finally', 'to conclude', 'in conclusion', 'to sum up', 'in a nutshell'];
  const maj = () => {
    const t = ta.value.trim(), n = t ? t.split(/\s+/).filter(w => /[\w]/.test(w)).length : 0, p = t ? t.split(/\n+/).filter(x => x.trim()).length : 0;
    const l = LIENS.filter(x => new RegExp('\\b' + x + '\\b', 'i').test(t));
    out.textContent = `${n} mot${n > 1 ? 's' : ''} / 500`; out.style.color = n >= 500 ? 'var(--ok)' : '';
    aide.textContent = `${p} paragraphe${p > 1 ? 's' : ''} (vise 6) · ${l.length} mot${l.length > 1 ? 's' : ''} de liaison (vise 6 ou plus)${l.length ? ' : ' + l.join(', ') : ''}`;
  };
  const charge = () => { ta.value = get(K + sel.selectedIndex, ''); maj(); };
  ta.oninput = () => { set(K + sel.selectedIndex, ta.value); maj(); };
  sel.onchange = charge;
  $('[data-a=hasard]', E).onclick = () => { sel.selectedIndex = Math.floor(Math.random() * sel.options.length); charge(); };
  charge();
}
})();
