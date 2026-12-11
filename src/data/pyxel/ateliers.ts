// Ateliers Pyxel (composant Pyxel), indexés par le nom du support Prof qui porte `composant: Pyxel`.
// L'élève écrit une ou plusieurs fonctions, les teste dans le worker Pyodide, puis le moteur fourni
// (ajouté après son code) les appelle dans le jeu.

export type AtelierPyxel = {
	id: string; // ancre du titre et nom du fichier téléchargé
	titre: string;
	consigne: string; // HTML court
	commandes: string; // rappel des touches, affiché sous l'écran
	depart: string;
	tests: string[];
	moteur: string;
};

const HEROS = `HEROS = [
    "00088000",
    "00888800",
    "00ffff00",
    "0f1ff1f0",
    "00ffff00",
    "08888880",
    "00c00c00",
    "00c00c00",
]`;

export const ateliersPyxel: Record<string, AtelierPyxel> = {
	'atelier-pyxel-deplacer-heros': {
		id: 'deplacer',
		titre: 'Déplacer le héros',
		consigne: 'Complétez <code>deplacer</code>, vérifiez les tests, puis lancez le jeu. Flèches gauche et droite pour déplacer le héros.',
		commandes: "Cliquez dans l'écran de jeu pour démarrer. Après une modification, « Lancer le jeu » relance avec votre nouveau code.",
		depart: `def deplacer(x, direction):
    """Renvoie la nouvelle abscisse du héros.
    x : abscisse actuelle, entier entre 0 et 120
    direction : -1 (gauche), 0 (immobile) ou 1 (droite)
    Le héros avance de 2 pixels sans sortir de l'écran.
    """
    return x + ...
`,
		tests: ['deplacer(60, 0) == 60', 'deplacer(60, 1) == 62', 'deplacer(60, -1) == 58', 'deplacer(0, -1) == 0', 'deplacer(1, -1) == 0', 'deplacer(120, 1) == 120', 'deplacer(119, 1) == 120'],
		moteur: `
import pyxel

${HEROS}

class Jeu:
    def __init__(self):
        pyxel.init(128, 128, title="Atelier")
        pyxel.images[0].set(0, 0, HEROS)
        self.x = 60
        pyxel.run(self.update, self.draw)

    def update(self):
        direction = 0
        if pyxel.btn(pyxel.KEY_LEFT):
            direction -= 1
        if pyxel.btn(pyxel.KEY_RIGHT):
            direction += 1
        self.x = deplacer(self.x, direction)

    def draw(self):
        pyxel.cls(1)
        pyxel.rect(0, 108, 128, 20, 3)
        pyxel.blt(self.x, 100, 0, 0, 0, 8, 8, 0)
        pyxel.text(4, 4, f"x = {self.x}", 7)

Jeu()
`,
	},

	'atelier-pyxel-compteur-8-bits': {
		id: 'compteur',
		titre: 'Le compteur 8 bits',
		consigne:
			"Le score du jeu est rangé sur <strong>8 bits</strong>, comme dans les bornes d'arcade des années 1980. Complétez <code>ajouter_8_bits</code> et <code>octet</code>, vérifiez les tests, puis lancez le jeu. Attrapez les pièces (petite : 10 points, grosse : 50) et regardez les voyants. Que se passe-t-il au-delà de 255 ?",
		commandes: "Cliquez dans l'écran de jeu pour démarrer, puis flèches gauche et droite. Après une modification, « Lancer le jeu » relance avec votre nouveau code.",
		depart: `def ajouter_8_bits(score, points):
    """Renvoie le score après l'ajout de points, sur 8 bits.
    score : entier entre 0 et 255
    points : entier positif
    Comme un compteur de 8 bits, le résultat repart de 0 après 255.
    """
    return ...


def octet(n):
    """Renvoie l'écriture binaire de n sur exactement 8 caractères.
    n : entier entre 0 et 255
    Exemple : octet(5) renvoie "00000101".
    """
    resultat = ""
    for i in range(8):
        resultat = str(...) + resultat
        n = ...
    return resultat
`,
		tests: [
			'ajouter_8_bits(0, 10) == 10',
			'ajouter_8_bits(250, 5) == 255',
			'ajouter_8_bits(250, 6) == 0',
			'ajouter_8_bits(200, 100) == 44',
			'octet(0) == "00000000"',
			'octet(5) == "00000101"',
			'octet(200) == "11001000"',
			'octet(255) == "11111111"',
			'octet(ajouter_8_bits(255, 1)) == "00000000"',
		],
		moteur: `
import pyxel

${HEROS}

class Jeu:
    def __init__(self):
        pyxel.init(128, 128, title="Compteur 8 bits")
        pyxel.images[0].set(0, 0, HEROS)
        self.x = 60
        self.score = 0
        self.alerte = 0
        self.pieces = []
        pyxel.run(self.update, self.draw)

    def update(self):
        if pyxel.btn(pyxel.KEY_LEFT):
            self.x = max(0, self.x - 2)
        if pyxel.btn(pyxel.KEY_RIGHT):
            self.x = min(120, self.x + 2)
        if pyxel.frame_count % 25 == 0:
            valeur = 50 if pyxel.rndi(0, 3) == 0 else 10
            self.pieces.append([pyxel.rndi(4, 120), 34, valeur])
        restantes = []
        for piece in self.pieces:
            piece[1] += 1
            if 98 <= piece[1] <= 108 and self.x - 3 <= piece[0] <= self.x + 11:
                avant = self.score
                self.score = ajouter_8_bits(self.score, piece[2])
                if self.score < avant:
                    self.alerte = 75
            elif piece[1] < 112:
                restantes.append(piece)
        self.pieces = restantes
        if self.alerte > 0:
            self.alerte -= 1

    def draw(self):
        pyxel.cls(1)
        pyxel.rect(0, 108, 128, 20, 3)
        bits = octet(self.score)
        if len(bits) == 8:
            for i in range(8):
                couleur = 10 if bits[i] == "1" else 5
                pyxel.rect(7 + i * 15, 4, 10, 10, couleur)
                pyxel.text(7 + i * 15, 16, str(2 ** (7 - i)), 7)
        else:
            pyxel.text(4, 6, "octet doit renvoyer 8 caracteres", 8)
        pyxel.text(4, 25, f"score = {self.score}   octet = {bits}", 7)
        for x, y, valeur in self.pieces:
            pyxel.circ(x, y, 4 if valeur == 50 else 2, 10 if valeur == 50 else 9)
        pyxel.blt(self.x, 100, 0, 0, 0, 8, 8, 0)
        if self.alerte > 0:
            pyxel.rect(24, 54, 80, 16, 0)
            pyxel.text(38, 60, "DEPASSEMENT !", 8 if pyxel.frame_count % 10 < 5 else 7)

Jeu()
`,
	},
	'atelier-pyxel-labyrinthe': {
		id: 'labyrinthe',
		titre: 'Où va le héros ?',
		consigne:
			"Projet de l'année : un héros ramasse des pastilles dans un labyrinthe, des fantômes le poursuivent. Le moteur du jeu a besoin de <code>case_suivante</code> pour déplacer chaque personnage. Une position est un <strong>tuple</strong> <code>(ligne, colonne)</code> ; la ligne 0 est en haut. Complétez la fonction, vérifiez les tests, puis lancez le jeu.",
		commandes:
			"Cliquez dans l'écran de jeu pour démarrer, puis flèches pour déplacer le héros. R : rejouer. Démonstration : L amène au niveau 255, puis N passe au niveau suivant. Après une modification, « Lancer le jeu » relance avec votre nouveau code.",
		depart: `def case_suivante(position, direction):
    """Renvoie la position voisine dans la direction donnée, sous forme de tuple.
    position : tuple (ligne, colonne) ; la ligne 0 est en haut
    direction : "haut", "bas", "gauche" ou "droite"
    """
    ligne, col = position
    if direction == "droite":
        return (ligne, col + 1)
    ...
`,
		tests: [
			'case_suivante((9, 10), "droite") == (9, 11)',
			'case_suivante((9, 10), "haut") == (8, 10)',
			'case_suivante((9, 10), "bas") == (10, 10)',
			'case_suivante((9, 10), "gauche") == (9, 9)',
			'case_suivante((0, 0), "gauche") == (0, -1)',
		],
		moteur: `
import pyxel

# --- Fonctions du projet (version du professeur) ---
POINTS_PASTILLE = 10
DIRECTIONS = ("haut", "bas", "gauche", "droite")


# === A : carte ===

def convertir_carte(lignes):
    """Liste de chaînes -> liste de listes de caractères (une nouvelle grille)."""
    return [list(ligne) for ligne in lignes]


def lire_case(carte, ligne, col):
    """Renvoie le caractère de la case (ligne, col).
    Précondition : la case est dans la grille."""
    assert 0 <= ligne < len(carte) and 0 <= col < len(carte[0]), "case hors de la grille"
    return carte[ligne][col]


def est_mur(carte, ligne, col):
    """Renvoie True si la case est un mur. Une case hors de la grille compte comme un mur."""
    if not (0 <= ligne < len(carte) and 0 <= col < len(carte[0])):
        return True
    return carte[ligne][col] == "#"


def compter_pastilles(carte):
    """Renvoie le nombre de pastilles ('.') qui restent dans la carte."""
    total = 0
    for rangee in carte:
        for case in rangee:
            if case == ".":
                total = total + 1
    return total


def manger(carte, ligne, col):
    """Si la case contient une pastille, le remplace par une case vide et renvoie les points
    gagnés ; sinon renvoie 0."""
    if carte[ligne][col] == ".":
        carte[ligne][col] = " "
        return POINTS_PASTILLE
    return 0


def peut_avancer(carte, position, direction):
    """Renvoie True si la case voisine dans cette direction n'est pas un mur."""
    ligne, col = case_suivante(position, direction)
    return not est_mur(carte, ligne, col)


def collision(heros, fantomes):
    """Renvoie True si le héros occupe la même case qu'un des fantômes."""
    for f in fantomes:
        if f == heros:
            return True
    return False


def nouvelle_partie():
    """Renvoie l'état d'une partie qui commence."""
    return {"score": 0, "vies": 3, "niveau": 1}


def niveau_suivant(partie):
    """Passe au niveau suivant. Le niveau est rangé sur un octet : après 255 vient 0."""
    partie["niveau"] = (partie["niveau"] + 1) % 256


# --- Moteur ---
CARTE = [
    "#####################",
    "#.........#.........#",
    "#.###.###.#.###.###.#",
    "#...................#",
    "#.###.#.#####.#.###.#",
    "#.....#...F...#.....#",
    "#####.###.#.###.#####",
    "#.........F.........#",
    "#.###.#.#####.#.###.#",
    "#...#.....H.....#...#",
    "###.#.#.#####.#.#.###",
    "#.....#...#...#.....#",
    "#####################",
]

TAILLE = 8                      # pixels par case
HAUT_INFOS = 10                 # bandeau du score
LARGEUR = len(CARTE[0]) * TAILLE
HAUTEUR = len(CARTE) * TAILLE + HAUT_INFOS
OPPOSE = {"haut": "bas", "bas": "haut", "gauche": "droite", "droite": "gauche"}
TOUCHES = {pyxel.KEY_UP: "haut", pyxel.KEY_DOWN: "bas",
           pyxel.KEY_LEFT: "gauche", pyxel.KEY_RIGHT: "droite"}

jeu = {}


def charger_niveau():
    """Recharge la carte et replace les personnages (le score et les vies restent)."""
    carte = convertir_carte(CARTE)
    jeu["fantomes"] = []
    for ligne in range(len(carte)):
        for col in range(len(carte[0])):
            if carte[ligne][col] == "H":
                jeu["depart"] = (ligne, col)
                carte[ligne][col] = " "
            elif carte[ligne][col] == "F":
                jeu["fantomes"].append([(ligne, col), "gauche"])
                carte[ligne][col] = " "
    jeu["depart_fantomes"] = [b[0] for b in jeu["fantomes"]]
    jeu["carte"] = carte
    jeu["heros"] = jeu["depart"]
    jeu["direction"] = None


def demarrer_partie():
    jeu["partie"] = nouvelle_partie()
    jeu["fin"] = False
    charger_niveau()


def deplacer_fantome(fantome):
    """Au hasard parmi les directions libres, sans faire demi-tour sauf impasse."""
    position, direction = fantome
    libres = [d for d in DIRECTIONS if peut_avancer(jeu["carte"], position, d)]
    sans_demi_tour = [d for d in libres if d != OPPOSE[direction]]
    choix = sans_demi_tour or libres
    if choix:
        direction = choix[pyxel.rndi(0, len(choix) - 1)]
        fantome[0] = case_suivante(position, direction)
        fantome[1] = direction


def perdre_vie():
    partie = jeu["partie"]
    partie["vies"] = partie["vies"] - 1
    if partie["vies"] <= 0:
        jeu["fin"] = True
        return
    jeu["heros"] = jeu["depart"]
    jeu["direction"] = None
    for fantome, depart in zip(jeu["fantomes"], jeu["depart_fantomes"]):
        fantome[0] = depart


def update():
    partie = jeu["partie"]
    if pyxel.btnp(pyxel.KEY_R):
        demarrer_partie()
    if jeu["fin"]:
        return
    if pyxel.btnp(pyxel.KEY_N):
        niveau_suivant(partie)
        charger_niveau()
    if pyxel.btnp(pyxel.KEY_L):
        partie["niveau"] = 255
        charger_niveau()
    for touche, direction in TOUCHES.items():
        if pyxel.btn(touche):
            jeu["direction"] = direction

    if pyxel.frame_count % 8 == 0 and jeu["direction"]:
        if peut_avancer(jeu["carte"], jeu["heros"], jeu["direction"]):
            jeu["heros"] = case_suivante(jeu["heros"], jeu["direction"])
            ligne, col = jeu["heros"]
            partie["score"] = partie["score"] + manger(jeu["carte"], ligne, col)

    lenteur = max(6, 14 - partie["niveau"] % 8)        # les fantômes accélèrent
    if pyxel.frame_count % lenteur == 0:
        for fantome in jeu["fantomes"]:
            deplacer_fantome(fantome)

    if collision(jeu["heros"], [b[0] for b in jeu["fantomes"]]):
        perdre_vie()
    elif compter_pastilles(jeu["carte"]) == 0:
        niveau_suivant(partie)
        charger_niveau()


def ecran(position):
    """Coin haut-gauche en pixels d'une case (ligne, col)."""
    ligne, col = position
    return col * TAILLE, ligne * TAILLE + HAUT_INFOS


def dessiner_heros(x, y):
    pyxel.circ(x + 3, y + 3, 3, 11)
    pyxel.pset(x + 2, y + 2, 0)
    pyxel.pset(x + 5, y + 2, 0)
    pyxel.line(x + 2, y + 5, x + 4, y + 5, 3)


def dessiner_fantome(x, y):
    pyxel.circ(x + 3, y + 3, 3, 12)                    # tête arrondie
    pyxel.rect(x, y + 3, 7, 4, 12)                     # drap
    pyxel.pset(x + 1, y + 7, 12)                       # bas ondulé
    pyxel.pset(x + 3, y + 7, 12)
    pyxel.pset(x + 5, y + 7, 12)
    pyxel.pset(x + 2, y + 3, 0)                        # yeux
    pyxel.pset(x + 4, y + 3, 0)


def dessiner_ecran_casse():
    """Niveau 0 : le compteur sur 8 bits a débordé, la moitié droite part en vrille."""
    nb_lignes, nb_cols = len(jeu["carte"]), len(jeu["carte"][0])
    for ligne in range(nb_lignes):
        for col in range(nb_cols // 2, nb_cols):
            x, y = ecran((ligne, col))
            code = (ligne * 37 + col * 11) % 16
            pyxel.rect(x, y, TAILLE, TAILLE, code)
            pyxel.text(x + 2, y + 1, "0123456789ABCDEF"[(ligne + col) % 16], 15 - code)


def draw():
    pyxel.cls(0)
    partie = jeu["partie"]
    for ligne, rangee in enumerate(jeu["carte"]):
        for col, case in enumerate(rangee):
            x, y = ecran((ligne, col))
            if case == "#":
                pyxel.rect(x, y, TAILLE, TAILLE, 1)
                pyxel.rectb(x, y, TAILLE, TAILLE, 5)
            elif case == ".":
                pyxel.rect(x + 3, y + 3, 2, 2, 7)
    for fantome in jeu["fantomes"]:
        dessiner_fantome(*ecran(fantome[0]))
    dessiner_heros(*ecran(jeu["heros"]))
    if partie["niveau"] == 0:
        dessiner_ecran_casse()

    pyxel.text(2, 2, f"SCORE {partie['score']}", 7)
    pyxel.text(70, 2, f"NIVEAU {partie['niveau']}", 10)
    pyxel.text(126, 2, f"VIES {partie['vies']}", 11)
    if jeu["fin"]:
        pyxel.rect(20, HAUTEUR // 2 - 8, LARGEUR - 40, 18, 0)
        pyxel.text(48, HAUTEUR // 2 - 4, "PARTIE TERMINEE", 8)
        pyxel.text(44, HAUTEUR // 2 + 4, "R pour rejouer", 7)


pyxel.init(LARGEUR, HAUTEUR, title="Labyrinthe NSI", fps=60)
demarrer_partie()
pyxel.run(update, draw)

`,
	},
};

// Étape 2 du projet : même moteur, mais est_mur et peut_avancer viennent de l'élève, et la ligne 7
// s'ouvre sur les deux bords (un tunnel) : sans contrôle des bornes, l'indice -1 lit l'autre bord.
const remplacer = (texte: string, avant: string, apres: string) => {
	if (!texte.includes(avant)) throw new Error(`Moteur Pyxel : « ${avant.slice(0, 40)} » introuvable`);
	return texte.replace(avant, apres);
};
const moteurLaby = ateliersPyxel['atelier-pyxel-labyrinthe'].moteur;
const debutEstMur = moteurLaby.indexOf('def est_mur(');
const finEstMur = moteurLaby.indexOf('def compter_pastilles(');
const debutAvancer = moteurLaby.indexOf('def peut_avancer(');
const finAvancer = moteurLaby.indexOf('def collision(');
ateliersPyxel['atelier-pyxel-heros-avancer'] = {
	id: 'avancer',
	titre: 'Le héros peut-il avancer ?',
	consigne:
		"Étape 2 du projet. La carte est une <strong>grille</strong> : une liste de lignes, et <code>carte[ligne][col]</code> est le caractère d'une case (<code>#</code> mur, <code>.</code> pastille, espace vide). Écrivez <code>est_mur</code>, puis <code>peut_avancer</code>, qui utilise votre <code>case_suivante</code> de l'étape 1. Attention : cette carte a un <strong>tunnel</strong> ouvert sur les deux bords. Une case hors de la grille doit compter comme un mur… sinon, lancez le jeu, prenez le tunnel et observez.",
	commandes:
		"Cliquez dans l'écran de jeu pour démarrer, puis flèches pour déplacer le héros. Le tunnel est sur la ligne du milieu, à gauche et à droite. R : rejouer. Après une modification, « Lancer le jeu » relance avec votre nouveau code.",
	depart: `def case_suivante(position, direction):
    """Étape 1 : renvoie la position voisine, sous forme de tuple (ligne, colonne)."""
    ligne, col = position
    if direction == "haut":
        return (ligne - 1, col)
    if direction == "bas":
        return (ligne + 1, col)
    if direction == "gauche":
        return (ligne, col - 1)
    return (ligne, col + 1)


def est_mur(carte, ligne, col):
    """Renvoie True si la case (ligne, col) de la carte est un mur "#".
    Une case hors de la grille compte comme un mur.
    carte : liste de lignes, chaque ligne est une liste de caractères
    """
    ...


def peut_avancer(carte, position, direction):
    """Renvoie True si la case voisine de position, dans cette direction,
    n'est pas un mur. Utilise case_suivante et est_mur.
    """
    ...
`,
	tests: [
		'est_mur([list("####"), list("#.  "), list("####")], 0, 1) == True',
		'est_mur([list("####"), list("#.  "), list("####")], 1, 1) == False',
		'est_mur([list("####"), list("#.  "), list("####")], 1, 3) == False',
		'est_mur([list("####"), list("#.  "), list("####")], 1, 4) == True',
		'est_mur([list("####"), list("#.  "), list("####")], 1, -1) == True',
		'est_mur([list("####"), list("#.  "), list("####")], -1, 1) == True',
		'peut_avancer([list("####"), list("#.  "), list("####")], (1, 1), "droite") == True',
		'peut_avancer([list("####"), list("#.  "), list("####")], (1, 1), "haut") == False',
		'peut_avancer([list("####"), list("#.  "), list("####")], (1, 3), "droite") == False',
	],
	moteur: remplacer(
		moteurLaby.slice(0, debutEstMur) + moteurLaby.slice(finEstMur, debutAvancer) + moteurLaby.slice(finAvancer),
		'    "#.........F.........#",',
		'    " .........F......... ",',
	),
};

export const titresPyxel = (nom: string) => {
	const a = ateliersPyxel[nom];
	return a ? [{ depth: 2, slug: a.id, text: a.titre }] : [];
};
