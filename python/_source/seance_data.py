# -*- coding: utf-8 -*-
"""Partie « S'entraîner » : exercices tirés de la feuille des séances du 1er et du 15 décembre
(listes, fonctions, dictionnaires, tracés). build.py vérifie chaque solution sur ses tests."""

NOTES = "[12, 8, 15, 10, 17, 9, 14, 11]"

def skel(signature, avant=""):
    s = "def " + signature + ":\n    # à compléter ...\n    return None  # à modifier\n"
    return (avant + "\n\n" + s) if avant else s

def donne(*codes):
    return "# Fonctions déjà écrites (tu peux t'en servir) :\n" + "\n\n".join(codes)

def X(ref, titre, etoiles, enonce, sig, tests, indice, solution, explication, prelude=None):
    d = dict(ref=ref, titre=titre, etoiles=etoiles, enonce=enonce, tests=tests, indice=indice,
             solution=solution, explication=explication)
    d['squelette'] = skel(sig, donne(prelude) if prelude else "")
    if prelude:
        d['prelude'] = prelude
    return d

def Q(q, options, ok, why):
    return dict(q=q, options=options, ok=ok, why=why)

# ------------------------------------------------------------------ fonctions réutilisées
F_FAHR = """def fahrenheit(c):
    return 1.8 * c + 32"""
F_BISS = """def est_bissextile(a):
    return (a % 4 == 0 and a % 100 != 0) or a % 400 == 0"""
F_PREM = """def est_premier(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True"""
F_CHIF = """def chiffres(n):
    s = str(n)
    while len(s) < 4:
        s = "0" + s
    resultat = []
    for c in s:
        resultat.append(int(c))
    return resultat"""
F_NOMB = """def nombre(c):
    s = ""
    for x in c:
        s = s + str(x)
    return int(s)"""
F_KAP = """def kaprekar(n):
    c = chiffres(n)
    grand = nombre(sorted(c, reverse=True))
    petit = nombre(sorted(c))
    return grand - petit"""
F_SUITE = """def suite_kaprekar(n):
    resultat = [n]
    while n != 6174:
        n = kaprekar(n)
        resultat.append(n)
    return resultat"""
F_COMPTE = """def compte(t):
    nb = {}
    for x in t:
        if x in nb:
            nb[x] = nb[x] + 1
        else:
            nb[x] = 1
    return nb"""
F_MENTION = """def mention(note):
    if note >= 16:
        return "Très bien"
    elif note >= 14:
        return "Bien"
    elif note >= 12:
        return "Assez bien"
    elif note >= 10:
        return "Passable"
    else:
        return "Insuffisant\""""

SEANCE = [
# ================================================================== A. Listes
dict(id="s1", nav="Listes : parcourir et compter", titre="Listes : parcourir, additionner, compter",
 intro="Exercices 1 à 6 de la feuille. Tous utilisent la liste des 8 notes <code>notes = " + NOTES + "</code> ou des petites listes. Rappel : <code>for x in t</code> quand seules les <strong>valeurs</strong> comptent, <code>for i in range(len(t))</code> quand il faut la <strong>position</strong> ou le <strong>voisin</strong>.",
 qcm=[Q("<code>notes = " + NOTES + "</code>. Que vaut <code>notes[-1]</code> ?", ["12", "11", "17", "IndexError"], 1,
        "L'indice -1 désigne le dernier élément : 11."),
      Q("Combien d'éléments a <code>range(len(notes))</code> pour 8 notes, et quel est le dernier indice ?", ["8 éléments, dernier indice 8", "8 éléments, dernier indice 7", "7 éléments, dernier indice 7"], 1,
        "<code>range(8)</code> donne 0, 1, …, 7 : 8 valeurs, et le dernier indice vaut toujours <code>len(t) - 1</code>.")],
 exos=[
  X("Feuille, ex. 2", "Somme à la main", 1,
    "Écris <code>somme_liste(t)</code> qui renvoie la somme des nombres de <code>t</code>, <strong>sans</strong> utiliser <code>sum</code>. Avec les notes, on doit obtenir 96.",
    "somme_liste(t)",
    [("somme_liste(" + NOTES + ")", "96", "Les 8 notes"), ("somme_liste([])", "0", "Liste vide"), ("somme_liste([-3, 3, 5])", "5", "Avec un négatif")],
    "C'est l'accumulateur : une variable <code>s = 0</code> <strong>avant</strong> la boucle, <code>s = s + x</code> dans la boucle, <code>return s</code> après.",
    """def somme_liste(t):
    s = 0
    for x in t:
        s = s + x
    return s""",
    "Le total démarre à 0, grossit à chaque tour, et on le renvoie une fois la boucle terminée."),
  X("Feuille, ex. 2 et 14", "La moyenne", 1,
    "Écris <code>moyenne(t)</code> qui renvoie la moyenne des nombres de <code>t</code> (on suppose <code>t</code> non vide). Avec les notes : <code>12.0</code>.",
    "moyenne(t)",
    [("moyenne(" + NOTES + ")", "12.0", "Les 8 notes"), ("moyenne([12, 8, 16])", "12.0", "Exemple du cours"), ("moyenne([10, 20])", "15.0", "Deux notes")],
    "Calcule la somme avec une boucle, puis divise par <code>len(t)</code>. Attention : la division se fait <strong>après</strong> la boucle.",
    """def moyenne(t):
    s = 0
    for x in t:
        s = s + x
    return s / len(t)""",
    "<code>/</code> donne toujours un nombre à virgule : 96 / 8 vaut <code>12.0</code>, pas 12."),
  X("Feuille, ex. 3", "Indice du maximum", 2,
    "Écris <code>indice_max(t)</code> qui renvoie l'<strong>indice</strong> du plus grand élément de <code>t</code> (le premier s'il y a des ex æquo), sans <code>max</code>. Avec les notes : 4 (la note 17).",
    "indice_max(t)",
    [("indice_max(" + NOTES + ")", "4", "Les 8 notes"), ("indice_max([5, 9, 9, 1])", "1", "Ex æquo : le premier"), ("indice_max([-4, -2, -8])", "1", "Que des négatifs"), ("indice_max([7])", "0", "Un seul élément")],
    "Il faut la position : parcours par indices. Garde <code>im</code>, l'indice du meilleur vu jusqu'ici, en commençant par <code>im = 0</code>. Si <code>t[i] > t[im]</code>, alors <code>im = i</code>.",
    """def indice_max(t):
    im = 0
    for i in range(len(t)):
        if t[i] > t[im]:
            im = i
    return im""",
    "On compare avec <code>&gt;</code> strict : en cas d'égalité, on garde le premier indice. Commencer à 0 (et pas avec une valeur comme 0) marche aussi avec des nombres négatifs."),
  X("Feuille, ex. 4", "Compter et filtrer", 1,
    "Écris <code>au_moins(t, seuil)</code> qui renvoie la liste des éléments de <code>t</code> supérieurs ou égaux à <code>seuil</code>, dans l'ordre. Avec les notes et 10 : <code>[12, 15, 10, 17, 14, 11]</code>.",
    "au_moins(t, seuil)",
    [("au_moins(" + NOTES + ", 10)", "[12, 15, 10, 17, 14, 11]", "Notes ≥ 10"), ("len(au_moins(" + NOTES + ", 10))", "6", "6 notes au moins égales à 10"), ("au_moins([3, 4], 10)", "[]", "Aucune"), ("au_moins([10], 10)", "[10]", "Égal au seuil : gardé")],
    "Liste vide, boucle sur les valeurs, et un <code>if x &gt;= seuil:</code> avant le <code>append</code>.",
    """def au_moins(t, seuil):
    res = []
    for x in t:
        if x >= seuil:
            res.append(x)
    return res""",
    "C'est un filtre : la liste obtenue peut être plus courte que <code>t</code>. Pour compter, il suffit ensuite de prendre <code>len(...)</code>."),
  X("Feuille, ex. 5", "La liste des carrés", 1,
    "Écris <code>carres(n)</code> qui renvoie la liste des carrés des entiers de 1 à <code>n</code>. <code>carres(3)</code> vaut <code>[1, 4, 9]</code> ; pour <code>n = 20</code>, le dernier vaut 400 et la somme 2870.",
    "carres(n)",
    [("carres(3)", "[1, 4, 9]", "Exemple"), ("carres(20)[-1]", "400", "Dernier élément pour 20"), ("sum(carres(20))", "2870", "Somme pour 20"), ("len(carres(20))", "20", "20 éléments")],
    "Pour aller de 1 à n inclus : <code>range(1, n + 1)</code> (la borne de fin est exclue).",
    """def carres(n):
    res = []
    for i in range(1, n + 1):
        res.append(i * i)
    return res""",
    "<code>range(1, n + 1)</code> donne 1, 2, …, n. Avec <code>range(n)</code>, on aurait 0 à n − 1."),
  X("Feuille, ex. 6 a", "Les matins de gel", 1,
    "Écris <code>nb_gel(t)</code> qui compte les températures <strong>strictement</strong> négatives de <code>t</code>.",
    "nb_gel(t)",
    [("nb_gel([3, -1, 0, -2, 4])", "2", "0 ne compte pas"), ("nb_gel([])", "0", "Liste vide"), ("nb_gel([-5, -0.5])", "2", "Décimaux")],
    "Un compteur qui démarre à 0, et <code>compteur = compteur + 1</code> seulement si <code>x &lt; 0</code>.",
    """def nb_gel(t):
    compteur = 0
    for x in t:
        if x < 0:
            compteur = compteur + 1
    return compteur""",
    "« Strictement négative » : <code>&lt; 0</code>, donc 0 n'est pas compté (comme le jour 5 du graphique, qui est sur le seuil)."),
  X("Feuille, ex. 6 b", "Les écarts d'un jour à l'autre", 2,
    "Écris <code>ecarts(t)</code> qui renvoie la liste des variations <code>t[i + 1] - t[i]</code>. Pour 14 températures, on obtient 13 écarts. <code>ecarts([3, 5, 2])</code> vaut <code>[2, -3]</code>.",
    "ecarts(t)",
    [("ecarts([3, 5, 2])", "[2, -3]", "Exemple"), ("len(ecarts(list(range(14))))", "13", "14 valeurs → 13 écarts"), ("ecarts([4])", "[]", "Une seule valeur")],
    "On regarde le voisin <code>t[i + 1]</code> : il faut s'arrêter un cran avant la fin, donc <code>range(len(t) - 1)</code>. Sinon : <code>IndexError</code> au dernier tour.",
    """def ecarts(t):
    res = []
    for i in range(len(t) - 1):
        res.append(t[i + 1] - t[i])
    return res""",
    "C'est l'erreur classique de la feuille : avec <code>range(len(t))</code>, le dernier tour demande <code>t[len(t)]</code>, qui n'existe pas."),
  X("Feuille, ex. 6 c", "La plus forte hausse", 3,
    "Écris <code>plus_forte_hausse(t)</code> qui renvoie l'indice <code>i</code> tel que <code>t[i + 1] - t[i]</code> soit le plus grand (le premier en cas d'égalité). <code>plus_forte_hausse([3, 5, 2, -1, 8])</code> vaut 3 (de −1 à 8).",
    "plus_forte_hausse(t)",
    [("plus_forte_hausse([3, 5, 2, -1, 8])", "3", "Exemple"), ("plus_forte_hausse([1, 4, 2, 5])", "0", "Égalité : le premier"), ("plus_forte_hausse([9, 7, 6])", "1", "Que des baisses : la moins forte")],
    "Mélange de l'exercice précédent (on parcourt <code>range(len(t) - 1)</code>) et de l'indice du maximum : on garde le meilleur indice <code>im</code> et on compare les écarts.",
    """def plus_forte_hausse(t):
    im = 0
    for i in range(len(t) - 1):
        if t[i + 1] - t[i] > t[im + 1] - t[im]:
            im = i
    return im""",
    "Les deux indices concernés sont <code>im</code> et <code>im + 1</code>. Sur la feuille, la hausse de 5 °C est entre les indices 10 et 11, soit du jour 11 au jour 12."),
 ]),
# ================================================================== A suite
dict(id="s2", nav="Listes : construire, trier", titre="Listes : construire, trier, chaînes et chiffres",
 intro="Exercices 7 à 11 de la feuille : Fibonacci, tri, médiane, chaînes ↔ listes, chiffres d'un nombre. Rappel : <code>sorted(t)</code> renvoie une nouvelle liste ; <code>t.sort()</code> trie <code>t</code> et renvoie <code>None</code>.",
 qcm=[Q("<code>t = [5, 3, 8]</code> puis <code>u = sorted(t)</code>. Que vaut <code>t</code> ?", ["[3, 5, 8]", "[5, 3, 8]", "None"], 1,
        "<code>sorted</code> ne touche pas à <code>t</code> : il renvoie une nouvelle liste triée, rangée dans <code>u</code>."),
      Q("Que vaut <code>\"\".join(sorted(\"python\"))</code> ?", ["\"hnopty\"", "['h', 'n', 'o', 'p', 't', 'y']", "\"python\""], 0,
        "<code>sorted</code> donne la liste des lettres triées, et <code>\"\".join</code> les recolle en une chaîne.")],
 exos=[
  X("Feuille, ex. 7", "Fibonacci", 2,
    "Écris <code>fibonacci(n)</code> qui renvoie la liste des <code>n</code> premiers termes (n ≥ 2), en partant de <code>[0, 1]</code> : chaque terme est la somme des deux précédents. <code>fibonacci(5)</code> vaut <code>[0, 1, 1, 2, 3]</code> ; le 20e terme vaut 4181.",
    "fibonacci(n)",
    [("fibonacci(5)", "[0, 1, 1, 2, 3]", "Exemple"), ("fibonacci(20)[-1]", "4181", "Le 20e terme"), ("len(fibonacci(20))", "20", "20 termes"), ("fibonacci(2)", "[0, 1]", "Seulement le départ")],
    "Pars de <code>fib = [0, 1]</code> et ajoute <code>fib[-1] + fib[-2]</code> tant que la liste a moins de <code>n</code> éléments. Combien de tours de boucle ? <code>n - 2</code>.",
    """def fibonacci(n):
    fib = [0, 1]
    for i in range(n - 2):
        fib.append(fib[-1] + fib[-2])
    return fib""",
    "<code>fib[-1]</code> et <code>fib[-2]</code> sont toujours les deux derniers termes, puisque la liste grandit à chaque tour."),
  X("Feuille, ex. 9 c", "La place d'une note", 2,
    "Écris <code>place(note, t)</code> qui renvoie la place de <code>note</code> dans le classement (ordre décroissant) : 1 pour la meilleure. Avec les notes, la place de 14 est 3.",
    "place(note, t)",
    [("place(14, " + NOTES + ")", "3", "Place de 14"), ("place(17, " + NOTES + ")", "1", "La meilleure"), ("place(8, " + NOTES + ")", "8", "La dernière")],
    "Construis le classement avec <code>sorted(t, reverse=True)</code>, puis cherche la note avec <code>.index(...)</code>. N'oublie pas : les indices commencent à 0, les places à 1.",
    """def place(note, t):
    classement = sorted(t, reverse=True)
    return classement.index(note) + 1""",
    "C'est exactement la ligne du cours <code>classement.index(15) + 1</code>."),
  X("Feuille, ex. 9 d", "La médiane", 2,
    "Écris <code>mediane(t)</code>. On trie <code>t</code> ; si la longueur est impaire, la médiane est l'élément du milieu ; si elle est paire, c'est la moyenne des deux éléments du milieu. Avec les 8 notes : 11.5.",
    "mediane(t)",
    [("mediane(" + NOTES + ")", "11.5", "Les 8 notes"), ("mediane([3, 1, 2])", "2", "Longueur impaire"), ("mediane([4, 1])", "2.5", "Deux éléments")],
    "Avec <code>s = sorted(t)</code> et <code>n = len(s)</code> : le milieu est à l'indice <code>n // 2</code>. Si <code>n</code> est pair, l'autre élément du milieu est à <code>n // 2 - 1</code>.",
    """def mediane(t):
    s = sorted(t)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    return (s[n // 2 - 1] + s[n // 2]) / 2""",
    "Pour 8 notes triées <code>[8, 9, 10, 11, 12, 14, 15, 17]</code> : indices 3 et 4, soit (11 + 12) / 2 = 11.5."),
  X("Feuille, ex. 10 c", "Anagrammes", 1,
    "Écris <code>sont_anagrammes(m1, m2)</code> qui renvoie <code>True</code> si les deux mots ont les mêmes lettres une fois triées. « chien » et « niche » : <code>True</code> ; « chien » et « chienne » : <code>False</code>.",
    "sont_anagrammes(m1, m2)",
    [("sont_anagrammes('chien', 'niche')", "True", "chien / niche"), ("sont_anagrammes('chien', 'chienne')", "False", "chien / chienne"), ("sont_anagrammes('', '')", "True", "Deux mots vides")],
    "Une comparaison vaut déjà <code>True</code> ou <code>False</code> : <code>return sorted(m1) == sorted(m2)</code> suffit, sans <code>if</code>.",
    """def sont_anagrammes(m1, m2):
    return sorted(m1) == sorted(m2)""",
    "<code>sorted</code> fonctionne sur une chaîne et renvoie la liste de ses lettres triées : on compare deux listes."),
  X("Feuille, ex. 10 d", "Le mot le plus long", 2,
    "Écris <code>mot_le_plus_long(phrase)</code> qui découpe la phrase en mots avec <code>split</code> et renvoie le plus long (le premier en cas d'égalité).",
    "mot_le_plus_long(phrase)",
    [("mot_le_plus_long('le petit chat dort')", "'petit'", "Exemple"), ("mot_le_plus_long('le chat dort')", "'chat'", "Égalité : le premier"), ("mot_le_plus_long('un')", "'un'", "Un seul mot")],
    "<code>mots = phrase.split()</code>, puis la même idée que le maximum : garde <code>meilleur = mots[0]</code> et remplace-le si <code>len(m) &gt; len(meilleur)</code>.",
    """def mot_le_plus_long(phrase):
    mots = phrase.split()
    meilleur = mots[0]
    for m in mots:
        if len(m) > len(meilleur):
            meilleur = m
    return meilleur""",
    "On compare les <strong>longueurs</strong> (<code>len</code>), pas les mots eux-mêmes : <code>'chat' &gt; 'dort'</code> comparerait l'ordre alphabétique."),
  X("Feuille, ex. 11 a-b", "Somme des chiffres", 2,
    "Écris <code>somme_chiffres(n)</code> qui renvoie la somme des chiffres de l'entier <code>n</code>. Pour 3524 : 3 + 5 + 2 + 4 = 14.",
    "somme_chiffres(n)",
    [("somme_chiffres(3524)", "14", "Exemple"), ("somme_chiffres(7)", "7", "Un seul chiffre"), ("somme_chiffres(1000)", "1", "Avec des zéros")],
    "Un nombre ne se parcourt pas, une chaîne si : <code>for c in str(n):</code>. Chaque <code>c</code> est un caractère comme <code>\"5\"</code> : convertis-le avec <code>int(c)</code> avant d'additionner.",
    """def somme_chiffres(n):
    s = 0
    for c in str(n):
        s = s + int(c)
    return s""",
    "Sans <code>int(c)</code>, on aurait <code>0 + \"3\"</code> : <code>TypeError</code>. Rappel : <code>\"3\" + \"5\"</code> vaut <code>\"35\"</code>."),
  X("Feuille, ex. 11 c", "Le plus grand nombre avec ces chiffres", 2,
    "Écris <code>plus_grand(n)</code> qui renvoie le plus grand nombre que l'on peut écrire avec les chiffres de <code>n</code>. <code>plus_grand(3524)</code> vaut 5432.",
    "plus_grand(n)",
    [("plus_grand(3524)", "5432", "Exemple"), ("plus_grand(1070)", "7100", "Avec des zéros"), ("plus_grand(9)", "9", "Un chiffre")],
    "Le circuit complet du cours : nombre → chaîne (<code>str</code>) → liste triée (<code>sorted(..., reverse=True)</code>) → chaîne (<code>\"\".join</code>) → nombre (<code>int</code>).",
    """def plus_grand(n):
    lettres = sorted(str(n), reverse=True)
    return int("".join(lettres))""",
    "<code>sorted(\"3524\", reverse=True)</code> donne <code>['5', '4', '3', '2']</code> : des caractères, que <code>join</code> peut recoller."),
 ]),
# ================================================================== B. Fonctions
dict(id="s3", nav="Fonctions", titre="Fonctions : return, tests, une fonction qui en appelle une autre",
 intro="Exercices 12 à 18 de la feuille. Une fonction de calcul se termine par <code>return</code> : c'est le programme principal qui décide d'afficher. Une fonction-test renvoie directement une comparaison (<code>True</code> ou <code>False</code>).",
 qcm=[Q("<code>def f(x):<br>&nbsp;&nbsp;&nbsp;&nbsp;print(2 * x)</code><br>Que vaut <code>f(4) + 1</code> ?", ["9", "Affiche 8, puis TypeError", "8"], 1,
        "<code>f</code> affiche 8 mais ne renvoie rien : elle renvoie <code>None</code>, et <code>None + 1</code> provoque un <code>TypeError</code> (exercice 13)."),
      Q("Que se passe-t-il pour les lignes placées après un <code>return</code> exécuté ?", ["Elles s'exécutent quand même", "Elles ne sont pas exécutées : la fonction est terminée", "Elles s'exécutent au prochain appel"], 1,
        "<code>return</code> termine immédiatement la fonction. On s'en sert pour répondre dès que l'on sait (exercice 17).")],
 exos=[
  X("Feuille, ex. 12", "Celsius en Fahrenheit", 1,
    "Écris <code>fahrenheit(c)</code> qui renvoie 1,8 × c + 32. <code>fahrenheit(100)</code> vaut 212.0 et <code>fahrenheit(-40)</code> vaut -40.0.",
    "fahrenheit(c)",
    [("fahrenheit(100)", "212.0", "100 °C"), ("fahrenheit(-40)", "-40.0", "-40 °C : même valeur"), ("fahrenheit(0)", "32.0", "0 °C")],
    "En Python, la virgule décimale s'écrit avec un point : <code>1.8</code>. Une seule ligne : <code>return ...</code>.",
    F_FAHR,
    "Pas de <code>print</code> : la fonction <strong>rend</strong> la valeur, qu'on pourra réutiliser (par exemple dans une liste)."),
  X("Feuille, ex. 12", "Toute une liste en Fahrenheit", 2,
    "En utilisant <code>fahrenheit</code>, écris <code>liste_fahrenheit(t)</code> qui renvoie la liste des températures de <code>t</code> converties (arrondies à 0,1 près avec <code>round(..., 1)</code>). <code>liste_fahrenheit([3, 5, 2])</code> vaut <code>[37.4, 41.0, 35.6]</code>.",
    "liste_fahrenheit(t)",
    [("liste_fahrenheit([3, 5, 2])", "[37.4, 41.0, 35.6]", "Début de la feuille"), ("liste_fahrenheit([])", "[]", "Liste vide"), ("liste_fahrenheit([-40, 100])", "[-40.0, 212.0]", "Valeurs connues")],
    "Recette « Transformer » : liste vide, boucle, et dans l'<code>append</code> on <strong>appelle</strong> la fonction : <code>round(fahrenheit(c), 1)</code>.",
    """def liste_fahrenheit(t):
    res = []
    for c in t:
        res.append(round(fahrenheit(c), 1))
    return res""",
    "Une fonction peut en appeler une autre : <code>fahrenheit</code> est une brique déjà testée, qu'on n'a pas besoin de réécrire.",
    prelude=F_FAHR),
  X("Feuille, ex. 15", "Année bissextile", 2,
    "Écris <code>est_bissextile(a)</code> qui renvoie <code>True</code> si l'année est divisible par 4 mais pas par 100, ou divisible par 400. 2024 : <code>True</code> ; 1900 : <code>False</code> ; 2000 : <code>True</code>.",
    "est_bissextile(a)",
    [("est_bissextile(2024)", "True", "2024"), ("est_bissextile(1900)", "False", "1900 : divisible par 100"), ("est_bissextile(2000)", "True", "2000 : divisible par 400"), ("est_bissextile(2023)", "False", "2023")],
    "« a divisible par 4 » s'écrit <code>a % 4 == 0</code>. Combine avec <code>and</code>, <code>or</code> et <code>!=</code>, et renvoie directement le résultat de la comparaison.",
    F_BISS,
    "Pas besoin de <code>if ... return True else return False</code> : la condition vaut déjà <code>True</code> ou <code>False</code>."),
  X("Feuille, ex. 15", "Compter les années bissextiles", 2,
    "En utilisant <code>est_bissextile</code>, écris <code>nb_bissextiles(debut, fin)</code> qui compte les années bissextiles de <code>debut</code> à <code>fin</code> <strong>incluses</strong>. De 1901 à 2100 : 49.",
    "nb_bissextiles(debut, fin)",
    [("nb_bissextiles(1901, 2100)", "49", "De 1901 à 2100"), ("nb_bissextiles(2024, 2024)", "1", "Une seule année"), ("nb_bissextiles(2021, 2023)", "0", "Aucune")],
    "Un compteur, et une boucle <code>for a in range(debut, fin + 1):</code> (le <code>+ 1</code> pour inclure <code>fin</code>). Dans le <code>if</code>, appelle la fonction : <code>if est_bissextile(a):</code>.",
    """def nb_bissextiles(debut, fin):
    compteur = 0
    for a in range(debut, fin + 1):
        if est_bissextile(a):
            compteur = compteur + 1
    return compteur""",
    "On écrit <code>if est_bissextile(a):</code> et pas <code>if est_bissextile(a) == True:</code> : c'est déjà un booléen.",
    prelude=F_BISS),
  X("Feuille, ex. 16", "La mention", 1,
    "Écris <code>mention(note)</code> : « Très bien » à partir de 16, « Bien » à partir de 14, « Assez bien » à partir de 12, « Passable » à partir de 10, « Insuffisant » en dessous. <code>mention(15)</code> vaut <code>\"Bien\"</code>.",
    "mention(note)",
    [("mention(15)", "'Bien'", "15"), ("mention(16)", "'Très bien'", "16 : pile la limite"), ("mention(12)", "'Assez bien'", "12"), ("mention(10)", "'Passable'", "10"), ("mention(9.5)", "'Insuffisant'", "9.5")],
    "Teste du plus haut au plus bas avec <code>if</code> / <code>elif</code> / <code>else</code> : dès qu'un test est vrai, les suivants ne sont pas regardés.",
    F_MENTION,
    "L'ordre compte : si on testait <code>note &gt;= 10</code> en premier, 17 serait « Passable »."),
  X("Feuille, ex. 17", "Nombre premier", 2,
    "Écris <code>est_premier(n)</code> qui renvoie <code>True</code> si <code>n</code> est premier (n ≥ 2 et aucun diviseur entre 2 et n − 1). 97 est premier ; 91 ne l'est pas (7 × 13).",
    "est_premier(n)",
    [("est_premier(97)", "True", "97"), ("est_premier(91)", "False", "91 = 7 × 13"), ("est_premier(2)", "True", "2"), ("est_premier(1)", "False", "1 n'est pas premier")],
    "Boucle sur les diviseurs possibles <code>d</code> de 2 à n − 1. Dès qu'un <code>d</code> divise <code>n</code> (<code>n % d == 0</code>), <code>return False</code>. Si la boucle se termine, <code>return True</code> — aligné avec le <code>for</code>.",
    F_PREM,
    "Le <code>return False</code> dans la boucle arrête tout dès qu'on a trouvé un diviseur. Le <code>return True</code> n'est atteint que si aucun diviseur n'a été trouvé."),
  X("Feuille, ex. 17", "Les premiers jusqu'à n", 2,
    "En utilisant <code>est_premier</code>, écris <code>premiers_jusqua(n)</code> qui renvoie la liste des nombres premiers inférieurs ou égaux à <code>n</code>. Jusqu'à 100 il y en a 25.",
    "premiers_jusqua(n)",
    [("premiers_jusqua(10)", "[2, 3, 5, 7]", "Jusqu'à 10"), ("len(premiers_jusqua(100))", "25", "25 premiers jusqu'à 100"), ("premiers_jusqua(1)", "[]", "Aucun")],
    "Filtre : liste vide, <code>for k in range(2, n + 1):</code>, et <code>append(k)</code> si <code>est_premier(k)</code>.",
    """def premiers_jusqua(n):
    res = []
    for k in range(2, n + 1):
        if est_premier(k):
            res.append(k)
    return res""",
    "On construit le programme par briques : chacune fait une seule chose et se teste seule.",
    prelude=F_PREM),
  X("Feuille, ex. 18", "Le rang", 2,
    "Écris <code>rang(x, t)</code> qui renvoie 1 + le nombre de valeurs de <code>t</code> <strong>strictement</strong> plus grandes que <code>x</code>. Avec les notes, les rangs de 17, 12 et 8 sont 1, 4 et 8. Ex æquo : <code>rang(10, [12, 10, 15, 10])</code> vaut 3.",
    "rang(x, t)",
    [("rang(17, " + NOTES + ")", "1", "17"), ("rang(12, " + NOTES + ")", "4", "12"), ("rang(8, " + NOTES + ")", "8", "8"), ("rang(10, [12, 10, 15, 10])", "3", "Ex æquo")],
    "Un compteur qui démarre à 1 (ou à 0, et on ajoute 1 à la fin). On compte les <code>y</code> de <code>t</code> tels que <code>y &gt; x</code>. Attention à l'ordre des arguments : <code>x</code> d'abord, <code>t</code> ensuite.",
    """def rang(x, t):
    r = 1
    for y in t:
        if y > x:
            r = r + 1
    return r""",
    "Avec <code>&gt;</code> strict, deux 10 ont le même rang (3). Appeler <code>rang(t, x)</code> par erreur donnerait <code>TypeError: 'int' object is not iterable</code>."),
 ]),
# ================================================================== Kaprekar
dict(id="s4", nav="Le théorème 6174", titre="Le théorème 6174 (Kaprekar) en quatre briques",
 intro="Exercices 19 à 21 de la feuille. On prend un nombre de 4 chiffres pas tous égaux, on range ses chiffres dans l'ordre décroissant puis croissant, et on soustrait le petit du grand. On recommence : en 7 étapes au plus, on arrive à 6174, qui ne bouge plus (7641 − 1467 = 6174). Un résultat de moins de 4 chiffres se complète par des zéros : 999 se lit 0999. Chaque brique s'appuie sur les précédentes, qui te sont données dans l'éditeur.",
 qcm=[Q("Pourquoi faut-il écarter 1111, 2222, … ?", ["Ils sont trop grands", "Leurs chiffres sont tous égaux : grand − petit = 0, et on n'atteint jamais 6174", "Ils arrivent à 6174 en 0 étape"], 1,
        "1111 − 1111 = 0, puis 0 donne 0 : la suite ne s'arrête jamais si l'on attend 6174 (boucle infinie avec <code>while</code>).")],
 exos=[
  X("Feuille, ex. 19", "Les 4 chiffres d'un nombre", 2,
    "Écris <code>chiffres(n)</code> qui renvoie la liste des 4 chiffres de <code>n</code>, sous forme d'entiers. Si l'écriture a moins de 4 caractères, on colle des <code>\"0\"</code> devant. <code>chiffres(999)</code> vaut <code>[0, 9, 9, 9]</code>.",
    "chiffres(n)",
    [("chiffres(3524)", "[3, 5, 2, 4]", "3524"), ("chiffres(999)", "[0, 9, 9, 9]", "999 se lit 0999"), ("chiffres(7)", "[0, 0, 0, 7]", "Un seul chiffre")],
    "<code>s = str(n)</code>, puis <code>while len(s) &lt; 4: s = \"0\" + s</code>. Ensuite, recette « Transformer » sur les caractères avec <code>int(c)</code>.",
    F_CHIF,
    "On complète la <strong>chaîne</strong> (le nombre 0999 n'existe pas, mais la chaîne <code>\"0999\"</code> si)."),
  X("Feuille, ex. 19", "Recoller les chiffres", 2,
    "Écris <code>nombre(c)</code>, l'opération inverse : à partir d'une liste de chiffres, renvoie le nombre. <code>nombre([5, 4, 3, 2])</code> vaut 5432 et <code>nombre([0, 9, 9, 9])</code> vaut 999.",
    "nombre(c)",
    [("nombre([5, 4, 3, 2])", "5432", "Exemple"), ("nombre([0, 9, 9, 9])", "999", "Zéro de tête"), ("nombre([7])", "7", "Un chiffre")],
    "Construis une chaîne : <code>s = \"\"</code>, puis <code>s = s + str(x)</code> pour chaque chiffre, et enfin <code>int(s)</code>. (<code>join</code> ne marche pas directement : les éléments ne sont pas des chaînes.)",
    F_NOMB,
    "<code>int(\"0999\")</code> vaut 999 : le zéro de tête disparaît tout seul."),
  X("Feuille, ex. 20", "Une étape de Kaprekar", 2,
    "En utilisant <code>chiffres</code>, <code>sorted</code> et <code>nombre</code>, écris <code>kaprekar(n)</code> qui renvoie le grand nombre moins le petit. 3524 donne 3087 ; 6174 donne 6174 ; 1000 donne 999 ; 999 donne 8991.",
    "kaprekar(n)",
    [("kaprekar(3524)", "3087", "3524"), ("kaprekar(6174)", "6174", "6174 ne bouge plus"), ("kaprekar(1000)", "999", "1000 → 1000 − 0001"), ("kaprekar(999)", "8991", "999 → 9990 − 0999")],
    "Trois lignes : <code>c = chiffres(n)</code>, le grand avec <code>nombre(sorted(c, reverse=True))</code>, le petit avec <code>nombre(sorted(c))</code>.",
    F_KAP,
    "Chaque brique fait une seule chose : <code>kaprekar</code> ne fait que les assembler.",
    prelude=F_CHIF + "\n\n" + F_NOMB),
  X("Feuille, ex. 21 a", "La suite jusqu'à 6174", 3,
    "Écris <code>suite_kaprekar(n)</code> qui renvoie la liste des valeurs obtenues à partir de <code>n</code>, jusqu'à 6174 (inclus). <code>suite_kaprekar(3524)</code> vaut <code>[3524, 3087, 8352, 6174]</code>.",
    "suite_kaprekar(n)",
    [("suite_kaprekar(3524)", "[3524, 3087, 8352, 6174]", "3524"), ("suite_kaprekar(6174)", "[6174]", "Déjà arrivé"), ("len(suite_kaprekar(2026)) - 1", "6", "2026 demande 6 étapes")],
    "On ne sait pas combien de tours il faut : c'est un <code>while n != 6174:</code>. On part de <code>res = [n]</code>, et à chaque tour <code>n = kaprekar(n)</code> puis <code>res.append(n)</code>.",
    F_SUITE,
    "Le nombre d'étapes est <code>len(suite) - 1</code> (la première valeur n'est pas une étape). Avec 1111, ce <code>while</code> ne s'arrêterait jamais.",
    prelude=F_CHIF + "\n\n" + F_NOMB + "\n\n" + F_KAP),
  X("Feuille, ex. 21 b-c", "Le maximum d'étapes", 3,
    "Écris <code>premier_a_7_etapes()</code> qui parcourt les <code>n</code> de 1000 à 9999 qui ne sont pas multiples de 1111 et renvoie le premier qui demande 7 étapes. (Réponse attendue : 1004.)",
    "premier_a_7_etapes()",
    [("premier_a_7_etapes()", "1004", "Le premier à 7 étapes")],
    "Boucle <code>for n in range(1000, 10000):</code>, on saute les multiples de 1111 (<code>n % 1111 == 0</code>), et dès que <code>len(suite_kaprekar(n)) - 1 == 7</code>, on fait <code>return n</code>.",
    """def premier_a_7_etapes():
    for n in range(1000, 10000):
        if n % 1111 != 0:
            if len(suite_kaprekar(n)) - 1 == 7:
                return n""",
    "Le <code>return</code> dans la boucle arrête la recherche dès le premier trouvé. Sur la feuille : 8991 nombres testés, 7 étapes au maximum.",
    prelude=F_CHIF + "\n\n" + F_NOMB + "\n\n" + F_KAP + "\n\n" + F_SUITE),
 ]),
# ================================================================== C. Dictionnaires
dict(id="s5", nav="Dictionnaires", titre="Dictionnaires : lire par la clé, compter",
 intro="Exercices 22 à 24 de la feuille. Un dictionnaire se lit par la <strong>clé</strong> : <code>d[cle]</code>. <code>d[cle] = valeur</code> ajoute la paire si la clé est nouvelle et remplace la valeur sinon. <code>cle in d</code> teste la présence d'une clé, et <code>for k in d</code> parcourt les clés.",
 qcm=[Q("<code>capitales = {\"France\": \"Paris\", \"Allemagne\": \"Bonn\", \"Italie\": \"Rome\"}</code>. Après <code>capitales[\"Espagne\"] = \"Madrid\"</code> et <code>capitales[\"Allemagne\"] = \"Berlin\"</code>, que vaut <code>len(capitales)</code> ?", ["5", "4", "3"], 1,
        "L'Espagne est une nouvelle clé (on passe à 4), l'Allemagne existe déjà : sa valeur est remplacée, le nombre de paires ne change pas."),
      Q("Que vaut <code>\"Suisse\" in capitales</code> ?", ["True", "False", "KeyError"], 1,
        "<code>in</code> teste la présence d'une clé, sans erreur : <code>False</code>. C'est <code>capitales[\"Suisse\"]</code> qui donnerait une <code>KeyError</code>."),
      Q("Que vaut <code>\"Rome\" in capitales</code> ?", ["True", "False"], 1,
        "<code>in</code> regarde les <strong>clés</strong> (les pays), pas les valeurs (les villes).")],
 exos=[
  X("Feuille, ex. 22", "Capitale ou « inconnue »", 1,
    "Écris <code>capitale(d, pays)</code> qui renvoie la capitale du pays si le pays est une clé de <code>d</code>, et <code>\"inconnue\"</code> sinon.",
    "capitale(d, pays)",
    [("capitale({'France': 'Paris', 'Italie': 'Rome'}, 'Italie')", "'Rome'", "Italie"), ("capitale({'France': 'Paris'}, 'Suisse')", "'inconnue'", "Clé absente"), ("capitale({}, 'France')", "'inconnue'", "Dictionnaire vide")],
    "Teste d'abord avec <code>if pays in d:</code>, sinon <code>d[pays]</code> provoque une <code>KeyError</code>.",
    """def capitale(d, pays):
    if pays in d:
        return d[pays]
    return "inconnue\"""",
    "Le deuxième <code>return</code> n'est atteint que si le premier ne l'a pas été : pas besoin de <code>else</code>."),
  X("Feuille, ex. 22", "Retrouver le pays d'une ville", 2,
    "Écris <code>pays_de(d, ville)</code> qui renvoie le pays dont <code>ville</code> est la capitale, ou <code>None</code> si aucun. On ne peut pas lire un dictionnaire « par la valeur » : il faut parcourir les clés.",
    "pays_de(d, ville)",
    [("pays_de({'France': 'Paris', 'Italie': 'Rome'}, 'Rome')", "'Italie'", "Rome"), ("pays_de({'France': 'Paris'}, 'Lyon')", "None", "Ville absente")],
    "<code>for p in d:</code> donne chaque pays. Si <code>d[p] == ville</code>, on a trouvé : <code>return p</code>. Après la boucle : <code>return None</code>.",
    """def pays_de(d, ville):
    for p in d:
        if d[p] == ville:
            return p
    return None""",
    "C'est le parcours d'un dictionnaire de la feuille : <code>for pays in capitales: print(pays, capitales[pays])</code>, avec un test en plus."),
  X("Feuille, ex. 23", "Le compteur de lettres", 2,
    "Écris <code>compte_lettres(mot)</code> qui renvoie le dictionnaire des effectifs des lettres du mot. <code>compte_lettres(\"banane\")</code> vaut <code>{'b': 1, 'a': 2, 'n': 2, 'e': 1}</code>. Pour « anticonstitutionnellement » : 11 lettres différentes, et n et t apparaissent 5 fois.",
    "compte_lettres(mot)",
    [("compte_lettres('banane')", "{'b': 1, 'a': 2, 'n': 2, 'e': 1}", "banane"), ("len(compte_lettres('anticonstitutionnellement'))", "11", "11 lettres différentes"), ("compte_lettres('anticonstitutionnellement')['n']", "5", "n : 5 fois"), ("compte_lettres('anticonstitutionnellement')['t']", "5", "t : 5 fois")],
    "Le motif du compteur : <code>nb = {}</code>, puis pour chaque lettre : si elle est déjà une clé, <code>nb[lettre] = nb[lettre] + 1</code> ; sinon <code>nb[lettre] = 1</code>.",
    """def compte_lettres(mot):
    nb = {}
    for lettre in mot:
        if lettre in nb:
            nb[lettre] = nb[lettre] + 1
        else:
            nb[lettre] = 1
    return nb""",
    "Sans le <code>if</code>, la première fois <code>nb[lettre] + 1</code> provoquerait une <code>KeyError</code> : la clé n'existe pas encore."),
  X("Feuille, ex. 24", "Le compteur pour n'importe quelle liste", 2,
    "Écris <code>compte(t)</code>, qui renvoie le dictionnaire des effectifs des valeurs de <code>t</code>. Appliqué aux mentions des 8 notes, il donne 2 Insuffisant, 2 Passable, 1 Assez bien, 2 Bien, 1 Très bien.",
    "compte(t)",
    [("compte(['a', 'b', 'a'])", "{'a': 2, 'b': 1}", "Petit exemple"), ("compte([])", "{}", "Liste vide"),
     ("compte([mention(n) for n in " + NOTES + "])", "{'Assez bien': 1, 'Insuffisant': 2, 'Bien': 2, 'Très bien': 1, 'Passable': 2}", "Les mentions des 8 notes")],
    "Exactement le même code que <code>compte_lettres</code> : un dictionnaire fonctionne avec des lettres, des nombres ou des mots comme clés.",
    F_COMPTE,
    "En SQL, c'est <code>SELECT valeur, COUNT(*) ... GROUP BY valeur</code>. La fonction <code>mention</code> est donnée dans l'éditeur pour le dernier test.",
    prelude=F_MENTION),
  X("Pour s'entraîner", "La lettre la plus fréquente", 3,
    "En utilisant <code>compte</code>, écris <code>plus_frequente(mot)</code> qui renvoie la lettre qui apparaît le plus souvent. <code>plus_frequente(\"banana\")</code> vaut <code>'a'</code>.",
    "plus_frequente(mot)",
    [("plus_frequente('banana')", "'a'", "banana"), ("plus_frequente('zzz')", "'z'", "Une seule lettre"), ("plus_frequente('mississipi')", "'i'", "mississipi")],
    "Construis <code>nb = compte(mot)</code>, puis cherche la clé dont la valeur est la plus grande : parcours <code>for k in nb:</code> avec une variable <code>meilleure</code>.",
    """def plus_frequente(mot):
    nb = compte(mot)
    meilleure = mot[0]
    for k in nb:
        if nb[k] > nb[meilleure]:
            meilleure = k
    return meilleure""",
    "On compare les <strong>effectifs</strong> <code>nb[k]</code>, et on renvoie la <strong>clé</strong> <code>k</code>.",
    prelude=F_COMPTE),
 ]),
# ================================================================== Plus loin
dict(id="s6", nav="Pour aller plus loin", titre="Pour aller plus loin",
 intro="Les trois exercices de l'encadré final de la feuille.",
 qcm=[],
 exos=[
  X("Plus loin, ex. 1", "Palindrome", 2,
    "Écris <code>est_palindrome(mot)</code> qui renvoie <code>True</code> si le mot se lit pareil dans les deux sens. <code>est_palindrome(\"ressasser\")</code> vaut <code>True</code>. Indice de la feuille : <code>t.reverse()</code> retourne une liste sur place.",
    "est_palindrome(mot)",
    [("est_palindrome('ressasser')", "True", "ressasser"), ("est_palindrome('python')", "False", "python"), ("est_palindrome('a')", "True", "Une lettre")],
    "Une chaîne ne se modifie pas : passe par une liste. <code>t = list(mot)</code>, <code>t.reverse()</code> (sans <code>t = ...</code> !), puis compare <code>t</code> avec <code>list(mot)</code>.",
    """def est_palindrome(mot):
    t = list(mot)
    t.reverse()
    return t == list(mot)""",
    "Piège : <code>t = t.reverse()</code> mettrait <code>None</code> dans <code>t</code>. <code>reverse</code>, comme <code>sort</code> et <code>append</code>, modifie sur place et ne renvoie rien."),
  X("Plus loin, ex. 2", "Tri par sélection", 3,
    "Écris <code>tri_selection(t)</code>, sans <code>sorted</code> ni <code>sort</code> : tant qu'il reste des éléments, on retire le plus petit avec <code>reste.pop(i)</code> et on l'ajoute au résultat. La liste <code>t</code> ne doit pas être modifiée.",
    "tri_selection(t)",
    [("tri_selection(" + NOTES + ")", "[8, 9, 10, 11, 12, 14, 15, 17]", "Les notes triées"), ("tri_selection([])", "[]", "Liste vide"), ("tri_selection([3, 1, 3])", "[1, 3, 3]", "Avec un doublon"), ("_apres(tri_selection, [3, 1, 2])", "[3, 1, 2]", "t n'est pas modifiée")],
    "Travaille sur une copie : <code>reste = t.copy()</code>. Puis <code>while len(reste) &gt; 0:</code> ; trouve l'indice <code>im</code> du plus petit (comme <code>indice_max</code>, avec <code>&lt;</code>), et fais <code>res.append(reste.pop(im))</code>.",
    """def tri_selection(t):
    reste = t.copy()
    res = []
    while len(reste) > 0:
        im = 0
        for i in range(len(reste)):
            if reste[i] < reste[im]:
                im = i
        res.append(reste.pop(im))
    return res""",
    "Sans <code>.copy()</code>, <code>reste = t</code> donnerait deux noms pour la même liste, et <code>pop</code> viderait <code>t</code> (exercice 8 : le piège de la copie)."),
  X("Plus loin, ex. 3", "Kaprekar à 3 chiffres", 3,
    "Le théorème existe aussi à 3 chiffres. Écris <code>suite3(n)</code> qui renvoie la suite à partir d'un nombre de 3 chiffres (pas tous égaux) jusqu'à la constante <strong>495</strong>. <code>suite3(352)</code> vaut <code>[352, 297, 693, 594, 495]</code>.",
    "suite3(n)",
    [("suite3(352)", "[352, 297, 693, 594, 495]", "352"), ("suite3(495)", "[495]", "Déjà arrivé"), ("len(suite3(100)) - 1", "6", "100 : 6 étapes, le maximum")],
    "Même chose qu'à 4 chiffres, en complétant à 3 caractères. Tu peux tout écrire dans une seule fonction : <code>s = str(n)</code>, <code>while len(s) &lt; 3</code>, puis <code>int(\"\".join(sorted(s, reverse=True))) - int(\"\".join(sorted(s)))</code>.",
    """def suite3(n):
    res = [n]
    while n != 495:
        s = str(n)
        while len(s) < 3:
            s = "0" + s
        n = int("".join(sorted(s, reverse=True))) - int("".join(sorted(s)))
        res.append(n)
    return res""",
    "Ici on garde les chiffres sous forme de caractères : <code>join</code> peut les recoller directement. Le maximum est de 6 étapes."),
 ]),
# ================================================================== Prédire / tracés
dict(id="s7", nav="Prédire et tracer (QCM)", titre="Qu'affiche ce code ? Et les tracés Matplotlib",
 intro="Pas d'éditeur ici : des questions comme au QCM, sur les pièges de la feuille et sur les tracés (Matplotlib ne tourne pas dans cette page ; teste les tracés dans Spyder).",
 qcm=[Q("<code>t = [1, 2, 3]<br>t = t.append(4)</code><br>Que vaut <code>t</code> ?", ["[1, 2, 3, 4]", "None", "[4]"], 1,
        "<code>append</code> modifie sur place et ne renvoie rien : on a rangé <code>None</code> dans <code>t</code>. Il fallait écrire seulement <code>t.append(4)</code>."),
      Q("<code>a = [1, 2, 3]<br>b = a<br>b.append(4)</code><br>Que vaut <code>a</code> ?", ["[1, 2, 3]", "[1, 2, 3, 4]", "None"], 1,
        "<code>b = a</code> ne copie pas : ce sont deux noms pour la même liste. Avec <code>b = a.copy()</code>, <code>a</code> resterait <code>[1, 2, 3]</code> (exercice 8)."),
      Q("Que vaut <code>\"3\" + \"5\"</code> ?", ["8", "\"35\"", "TypeError"], 1,
        "Deux chaînes se collent bout à bout. <code>3 + 5</code> (sans guillemets) vaudrait 8."),
      Q("<code>notes.sort()</code> : que renvoie cette instruction ?", ["La liste triée", "None, mais notes est triée", "None, et notes n'a pas changé"], 1,
        "<code>sort</code> trie la liste elle-même et ne renvoie rien. C'est <code>sorted(notes)</code> qui renvoie une nouvelle liste (exercice 9 e)."),
      Q("<code>t = [10, 20, 30, 40]</code>. Que vaut <code>t[1:3]</code> ?", ["[20, 30]", "[10, 20, 30]", "[20, 30, 40]"], 0,
        "Une tranche prend les indices 1 et 2 : la borne de fin est exclue."),
      Q("<code>x = [1, 2, 3, 4, 5]</code> et <code>y = [1, 4, 9, 16, 25]</code>. Avec <code>plt.plot(x, y, \"o\")</code>, quelles sont les coordonnées du point d'indice 2 ?", ["(2, 4)", "(3, 9)", "(9, 3)"], 1,
        "Le point d'indice <code>i</code> a pour coordonnées <code>(x[i], y[i])</code> : <code>x[2] = 3</code> et <code>y[2] = 9</code>."),
      Q("Quel style trace les points <strong>reliés</strong> par des segments ?", ["\"o\"", "\"-\"", "\"o-\"", "\"k--\""], 2,
        "<code>\"o\"</code> marque les points, <code>\"-\"</code> trace les segments : <code>\"o-\"</code> fait les deux. <code>\"k--\"</code> est un trait noir en pointillés (le seuil de gel)."),
      Q("<code>plt.plot([1, 2, 3], [4, 5])</code> provoque :", ["IndexError: list index out of range", "ValueError: x and y must have same first dimension", "Aucune erreur, le dernier point est ignoré"], 1,
        "Un tracé, ce sont deux listes de même longueur. Ici <code>x</code> a 3 éléments et <code>y</code> 2."),
      Q("Pour le tir au panier, on calcule la hauteur tous les 10 cm, de 0 m à 5 m inclus. Combien de points ?", ["50", "51", "500"], 1,
        "0 ; 0,1 ; … ; 5 : 50 intervalles de 10 cm, donc 51 points (on compte les deux bouts)."),
      Q("Sur le graphique Celsius → Fahrenheit, en quel point l'abscisse et l'ordonnée ont-elles la même valeur ?", ["(0, 32)", "(-40, -40)", "(100, 212)"], 1,
        "1,8 × (−40) + 32 = −40 : à −40, les deux échelles donnent la même valeur."),
      Q("Quelle ligne donne une légende à l'axe vertical ?", ["plt.title(\"Carré\")", "plt.ylabel(\"Carré\")", "plt.xlabel(\"Carré\")"], 1,
        "<code>ylabel</code> pour l'axe vertical (les ordonnées), <code>xlabel</code> pour l'axe horizontal, <code>title</code> pour le titre."),
      Q("Tu obtiens <code>NameError: name 'moyenne' is not defined</code>. Cause la plus probable ?", ["Un return oublié", "La cellule qui contient le def n'a pas été exécutée", "Une liste vide"], 1,
        "Un <code>return</code> oublié donne un <code>TypeError</code> avec <code>NoneType</code>. Le <code>NameError</code> signifie que Python ne connaît pas encore la fonction.")],
 exos=[]),
]
