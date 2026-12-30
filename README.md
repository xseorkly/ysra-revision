# YSRA Révision — SEVES 2026–2027

Site interactif de révision pour l'UE Sciences et enjeux environnementaux (Université de Strasbourg).

Contenu du site : 18 fiches approfondies, 100 QCM thématiques, trois examens blancs, 36 questions d'annales comparées adaptées, corrigés et suivi local des résultats.

Le site est accessible via GitHub Pages : https://xseorkly.github.io/ysra-revision/

## Organisation

- `index.html` : page d'accueil unique avec les blocs **Sciences et enjeux environnementaux** (dossier `seves/`), **Géosciences 1 – Structure de la Terre** (site séparé : https://xseorkly.github.io/G-osciences1-Structure-de-la-Terre/), **Python pas à pas** (dossier `python/`), **Maths · Chapitre 5** (dossier `maths/`) et **Chapitre 7** (dossier `maths/chapitre-7/`), **SQL pas à pas** (site séparé : https://xseorkly.github.io/sql1/), **Devoirs de chimie** (dossier `chimie/`) et **TP Chimie expérimentale 1** (dossier `tp-chimie-experimentale/`).
- `maths/` : **Applications et fonctions usuelles** (CPES L1, chapitre 5), le poly repris notion par notion.
  - `maths/index.html` : sommaire et lexique des symboles ; `applications.html` (partie A), `fonctions-reelles.html` (partie B), `fonctions-usuelles.html` (partie C) ; `essentiel.html` (fiche résumé imprimable) ; `qcm.html` (25 questions tirées dans une banque de 60) ; `devoir.html` (devoir type de 7 exercices de prépa, sources citées, corrigé détaillé).
  - Les exercices de la feuille du prof (05.1 à 05.11) sont corrigés dans les fiches B et C (blocs `.profex`, ancres `#ex05-…`), avec un tableau récapitulatif dans `maths/index.html#exos-prof`.
  - `maths/app.js` : QCM, graphes et activités interactives ; formules affichées avec KaTeX (jsDelivr) ; `maths/suivi.js` : même suivi Apps Script que les autres pages (site « Maths chap 5 »).
  - Format des questions dans les pages : `<div data-a="2" data-part="A4">énoncé<ul><li>choix…</li></ul><p class="e">explication</p></div>` (`data-a` = numéro(s) des bonnes réponses, à partir de 1).
- `maths/chapitre-6/` : **Limites et comparaison de fonctions** (CPES L1, chapitre 6), même modèle : `synthese.html`, `limites.html` (A1-A3), `calculer.html` (B1-B4), `equivalents.html` (C1-C3), `branches-infinies.html` (D1-D2), `essentiel.html`, `qcm.html` (banque de 60), `devoir.html`. Pas de TD fourni : 16 exercices types sourcés (ancres `#ext1` à `#ext16`), activités et réglages dans `app6.js`.
- `maths/chapitre-7/` : **Bijections et continuité** (CPES L1, chapitre 7), même modèle que le chapitre 5.
  - `bijections.html` (partie A, fiches A1-A5), `continuite.html` (partie B, B1-B4), `theoreme-bijection.html` (partie C, C1-C2), `essentiel.html`, `qcm.html` (25 questions tirées dans une banque de 63), `devoir.html` (7 exercices sourcés).
  - Exercices du prof 07.1 à 07.11 dans les fiches (ancres `#ex07-…`), récapitulatif dans `index.html#exos-prof`.
  - Réutilise `maths/style.css`, `maths/app.js` et `maths/suivi.js` ; `app7.js`, chargé avant eux, contient les activités propres au chapitre et les réglages (`YSRA_MATHS` : site de suivi « Maths chap 7 », progression).
  - `synthese.html` : le chapitre expliqué simplement en 8 étapes, avec un exercice de CC2 commenté.
- `maths/chapitre-8/` : **Dérivation et fonctions trigonométriques** (CPES L1, chapitre 8), même modèle : `synthese.html`, `derivabilite.html` (A1-A2), `calculs.html` (B1-B4), `trigonometrie.html` (C1-C3), `reciproques.html` (D1-D4), `essentiel.html`, `qcm.html` (banque de 57), `devoir.html`. Exercices du prof 08.1 à 08.10 (ancres `#ex08-…`), activités et réglages dans `app8.js`.
- `maths/chapitre-15/` : **Intégration sur un segment** (CPES L1, chapitre 15), même modèle : `synthese.html`, `primitives.html` (A1-A3), `integrale.html` (B1-B3), `techniques.html` (C1-C3), `inegalites-riemann.html` (D1-D2), `essentiel.html`, `qcm.html` (banque de 62), `devoir.html`. Exercices du prof 15.1 à 15.12 (ancres `#ex15-…`), activités et réglages dans `app15.js`.
- `maths/annales/` : sujets de CC2 (2023-2024 et rattrapage 2025-2026) corrigés ; les exercices de bijection sont aussi dans la fiche C1 du chapitre 7.
- `maths/cc-general/` : CC général sur les chapitres 5, 6, 7, 8 et 15. Sujet A (CC blanc de 2 h, variantes des exercices de CC2) et sujet B (les 10 exercices d’origine, par chapitre), corrigés.
- `maths/fiche-a-recopier/` : fiche courte à recopier à la main, chapitres 5, 6, 7, 8 et 15 (une page A4 par chapitre), page web et PDF `fiche-maths-a-recopier.pdf`.
- `chimie/` : **Devoirs de chimie** (CPES L1), sujets et corrigés détaillés en PDF, téléchargeables depuis `chimie/index.html`.
  - `chimie/docs/` : chapitre 3 (corrigé du DM « Autour du limonène », devoir 2 h, devoir complet 3 h) chapitre 4 (devoir complet 3 h) et chapitre 5 (cours expliqué, contrôle commun et contrôle commun bis tiré de sujets de concours), chaque devoir en sujet seul et en corrigé ; `devoirs-chimie.zip` regroupe tous les PDF.
- `anglais/` : **Réussir l’essai** (évaluation d'anglais, 4 thèmes) : `methode.html`, une page par thème, `fiches.html` (5 fiches imprimables, PDF dans `anglais/docs/`).
  - Pages **générées** : modifier `anglais/_source/themes.py` (thèmes) ou `build.py` (méthode, accueil), puis lancer `python3 anglais/_source/build.py`. Le PDF s'obtient en imprimant `fiches.html`.
  - Réutilise `maths/style.css` et `maths/suivi.js` (site de suivi « Anglais essai »).
- `seves/index.html` : le site de révision SEVES. Les anciens liens avec un `#` sont redirigés automatiquement.
- `seves/bloc3/index.html` : bloc 3 (énergies, économie circulaire, Anthropocène) : 8 fiches, une synthèse, 85 QCM, 3 examens blancs. Suivi sous le nom de site `SEVES-B3`. Fiche complète : `seves/docs/fiches-revision-bloc3.pdf`.
- `python/` : **Python pas à pas** (CPES L1), cours pour grands débutants et corrigé du CC2 du 19/12/2023. 8 chapitres, 10 exercices avec aides progressives, 20 entraînements, Python exécuté dans le navigateur (Pyodide, chargé depuis jsDelivr).
  - `python/index.html` : les chapitres ; `python/app.js` : navigation et activités ; `python/style.css` : mise en forme.
  - Page « Examen blanc » (`#/blanc`) : sujet inédit de 10 fonctions (`python/_source/blanc_data.py`), chrono, mode papier, note sur 20 et correction.
  - `python/data.js` est **généré** : ne pas le modifier à la main. Le contenu des exercices et le générateur sont dans `python/_source/` : `python3 python/_source/build.py python/_source python/data.js`.

Les questions d'annales comparées sont des exercices originaux inspirés de ressources universitaires extérieures, et non des sujets officiels de l'UE strasbourgeoise. Les PDF complémentaires font partie du pack ZIP remis séparément.
