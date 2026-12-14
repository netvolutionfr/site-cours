<section id="nommer-les-informations" class="slide title">
<h2>Nommer les informations</h2>
<h3 id="le-dictionnaire-létat-de-la-partie-et-les-bilans-des-joueurs">Le
dictionnaire : l’état de la partie et les bilans des joueurs</h3>
</section>
<section id="objectifs" class="slide concept">
<h2>Objectifs</h2>
<ul>
<li>Construire un dictionnaire, lire et modifier une valeur par sa
clé.</li>
<li>Parcourir un dictionnaire avec <code>keys()</code>,
<code>values()</code> et <code>items()</code>.</li>
<li>Choisir entre tuple, liste et dictionnaire pour représenter une
donnée.</li>
</ul>
<p><strong>Prérequis</strong> — Listes et parcours (P01-P02), tuples
(P03), grilles (P04).</p>
</section>
<section id="problème-lequel-est-le-score" class="slide concept">
<h2>Problème — Lequel est le score ?</h2>
<p>Le jeu doit retenir l’état de la partie. Avec un tuple :</p>
<div class="sourceCode" id="cb1"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb1-1"><a href="#cb1-1" aria-hidden="true" tabindex="-1"></a>partie <span class="op">=</span> (<span class="dv">120</span>, <span class="dv">2</span>, <span class="dv">3</span>)</span></code></pre></div>
<p>Le score est-il 120, 3 ou 2 ? Il faut se souvenir de l’ordre convenu.
Et <code>bilans(grille, 12)</code> renvoie
<code>[(40, 2), (31, 0)]</code> : lequel des deux nombres est le total
?</p>
<p><strong>On voudrait écrire <code>partie[&quot;score&quot;]</code> plutôt que
<code>partie[0]</code>.</strong></p>
</section>
<section id="le-dictionnaire" class="slide definition">
<h2>Le dictionnaire</h2>
<p>Un <strong>dictionnaire</strong> associe des <strong>clés</strong> à
des <strong>valeurs</strong>. Chaque couple clé-valeur est une
<strong>entrée</strong>.</p>
<div class="sourceCode" id="cb2"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb2-1"><a href="#cb2-1" aria-hidden="true" tabindex="-1"></a>partie <span class="op">=</span> {<span class="st">&quot;score&quot;</span>: <span class="dv">120</span>, <span class="st">&quot;vies&quot;</span>: <span class="dv">2</span>, <span class="st">&quot;niveau&quot;</span>: <span class="dv">3</span>}</span>
<span id="cb2-2"><a href="#cb2-2" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(partie[<span class="st">&quot;score&quot;</span>])     <span class="co"># 120</span></span></code></pre></div>
<table>
<thead>
<tr>
<th>Terme</th>
<th>Dans l’exemple</th>
</tr>
</thead>
<tbody>
<tr>
<td>clé</td>
<td><code>&quot;score&quot;</code>, <code>&quot;vies&quot;</code>,
<code>&quot;niveau&quot;</code></td>
</tr>
<tr>
<td>valeur</td>
<td><code>120</code>, <code>2</code>, <code>3</code></td>
</tr>
<tr>
<td>entrée</td>
<td><code>&quot;vies&quot;: 2</code></td>
</tr>
</tbody>
</table>
<p>On accède à une valeur <strong>par sa clé</strong>, jamais par une
position.</p>
</section>
<section id="lire-modifier-ajouter" class="slide code">
<h2>Lire, modifier, ajouter</h2>
<div class="sourceCode" id="cb3"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb3-1"><a href="#cb3-1" aria-hidden="true" tabindex="-1"></a>partie <span class="op">=</span> {<span class="st">&quot;score&quot;</span>: <span class="dv">0</span>, <span class="st">&quot;vies&quot;</span>: <span class="dv">3</span>, <span class="st">&quot;niveau&quot;</span>: <span class="dv">1</span>}</span>
<span id="cb3-2"><a href="#cb3-2" aria-hidden="true" tabindex="-1"></a></span>
<span id="cb3-3"><a href="#cb3-3" aria-hidden="true" tabindex="-1"></a>partie[<span class="st">&quot;score&quot;</span>] <span class="op">=</span> partie[<span class="st">&quot;score&quot;</span>] <span class="op">+</span> <span class="dv">10</span>   <span class="co"># modifier</span></span>
<span id="cb3-4"><a href="#cb3-4" aria-hidden="true" tabindex="-1"></a>partie[<span class="st">&quot;vies&quot;</span>] <span class="op">=</span> partie[<span class="st">&quot;vies&quot;</span>] <span class="op">-</span> <span class="dv">1</span></span>
<span id="cb3-5"><a href="#cb3-5" aria-hidden="true" tabindex="-1"></a>partie[<span class="st">&quot;bonus&quot;</span>] <span class="op">=</span> <span class="va">True</span>                   <span class="co"># ajouter</span></span>
<span id="cb3-6"><a href="#cb3-6" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(partie)</span>
<span id="cb3-7"><a href="#cb3-7" aria-hidden="true" tabindex="-1"></a><span class="co"># {&#39;score&#39;: 10, &#39;vies&#39;: 2, &#39;niveau&#39;: 1, &#39;bonus&#39;: True}</span></span>
<span id="cb3-8"><a href="#cb3-8" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(<span class="bu">len</span>(partie))          <span class="co"># 4 entrées</span></span>
<span id="cb3-9"><a href="#cb3-9" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(<span class="st">&quot;vies&quot;</span> <span class="kw">in</span> partie)     <span class="co"># True : in teste les clés</span></span></code></pre></div>
<p><code>d[cle] = valeur</code> <strong>crée</strong> l’entrée si la clé
n’existe pas, <strong>remplace</strong> la valeur sinon.</p>
</section>
<section id="une-clé-qui-nexiste-pas" class="slide warning">
<h2>Une clé qui n’existe pas</h2>
<div class="sourceCode" id="cb4"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb4-1"><a href="#cb4-1" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(partie[<span class="st">&quot;vie&quot;</span>])</span>
<span id="cb4-2"><a href="#cb4-2" aria-hidden="true" tabindex="-1"></a><span class="co"># KeyError: &#39;vie&#39;</span></span></code></pre></div>
<p>Une faute de frappe dans une clé provoque <code>KeyError</code>.
Avant de lire une clé qui peut manquer, on teste :</p>
<div class="sourceCode" id="cb5"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb5-1"><a href="#cb5-1" aria-hidden="true" tabindex="-1"></a><span class="cf">if</span> <span class="st">&quot;record&quot;</span> <span class="kw">in</span> partie:</span>
<span id="cb5-2"><a href="#cb5-2" aria-hidden="true" tabindex="-1"></a>    <span class="bu">print</span>(partie[<span class="st">&quot;record&quot;</span>])</span></code></pre></div>
</section>
<section id="parcourir-un-dictionnaire" class="slide code">
<h2>Parcourir un dictionnaire</h2>
<div class="sourceCode" id="cb6"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb6-1"><a href="#cb6-1" aria-hidden="true" tabindex="-1"></a>partie <span class="op">=</span> {<span class="st">&quot;score&quot;</span>: <span class="dv">120</span>, <span class="st">&quot;vies&quot;</span>: <span class="dv">2</span>, <span class="st">&quot;niveau&quot;</span>: <span class="dv">3</span>}</span>
<span id="cb6-2"><a href="#cb6-2" aria-hidden="true" tabindex="-1"></a></span>
<span id="cb6-3"><a href="#cb6-3" aria-hidden="true" tabindex="-1"></a><span class="cf">for</span> cle <span class="kw">in</span> partie.keys():        <span class="co"># les clés</span></span>
<span id="cb6-4"><a href="#cb6-4" aria-hidden="true" tabindex="-1"></a>    <span class="bu">print</span>(cle)</span>
<span id="cb6-5"><a href="#cb6-5" aria-hidden="true" tabindex="-1"></a><span class="cf">for</span> valeur <span class="kw">in</span> partie.values():   <span class="co"># les valeurs</span></span>
<span id="cb6-6"><a href="#cb6-6" aria-hidden="true" tabindex="-1"></a>    <span class="bu">print</span>(valeur)</span>
<span id="cb6-7"><a href="#cb6-7" aria-hidden="true" tabindex="-1"></a><span class="cf">for</span> cle, valeur <span class="kw">in</span> partie.items():   <span class="co"># les couples</span></span>
<span id="cb6-8"><a href="#cb6-8" aria-hidden="true" tabindex="-1"></a>    <span class="bu">print</span>(cle, <span class="st">&quot;:&quot;</span>, valeur)</span></code></pre></div>
<p><code>items()</code> donne des couples <code>(clé, valeur)</code> :
on les <strong>décompose</strong> comme un tuple.
<code>for cle in partie</code> parcourt aussi les clés.</p>
</section>
<section id="une-fonction-qui-modifie-le-dictionnaire" class="slide code">
<h2>Une fonction qui modifie le dictionnaire</h2>
<div class="sourceCode" id="cb7"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb7-1"><a href="#cb7-1" aria-hidden="true" tabindex="-1"></a><span class="kw">def</span> niveau_suivant(partie):</span>
<span id="cb7-2"><a href="#cb7-2" aria-hidden="true" tabindex="-1"></a>    <span class="co">&quot;&quot;&quot;Passe au niveau suivant. Le niveau est rangé</span></span>
<span id="cb7-3"><a href="#cb7-3" aria-hidden="true" tabindex="-1"></a><span class="co">    sur un octet : après 255 vient 0.&quot;&quot;&quot;</span></span>
<span id="cb7-4"><a href="#cb7-4" aria-hidden="true" tabindex="-1"></a>    partie[<span class="st">&quot;niveau&quot;</span>] <span class="op">=</span> (partie[<span class="st">&quot;niveau&quot;</span>] <span class="op">+</span> <span class="dv">1</span>) <span class="op">%</span> <span class="dv">256</span></span>
<span id="cb7-5"><a href="#cb7-5" aria-hidden="true" tabindex="-1"></a></span>
<span id="cb7-6"><a href="#cb7-6" aria-hidden="true" tabindex="-1"></a>p <span class="op">=</span> {<span class="st">&quot;score&quot;</span>: <span class="dv">0</span>, <span class="st">&quot;vies&quot;</span>: <span class="dv">3</span>, <span class="st">&quot;niveau&quot;</span>: <span class="dv">255</span>}</span>
<span id="cb7-7"><a href="#cb7-7" aria-hidden="true" tabindex="-1"></a>niveau_suivant(p)</span>
<span id="cb7-8"><a href="#cb7-8" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(p[<span class="st">&quot;niveau&quot;</span>])     <span class="co"># 0</span></span></code></pre></div>
<p>La fonction ne renvoie rien : elle <strong>modifie</strong> le
dictionnaire reçu, comme une liste. C’est le compteur sur 8 bits de
SQ01, et une fonction du projet.</p>
</section>
<section id="tuple-liste-ou-dictionnaire" class="slide compare">
<h2>Tuple, liste ou dictionnaire ?</h2>
<table>
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<thead>
<tr>
<th></th>
<th>Tuple</th>
<th>Liste</th>
<th>Dictionnaire</th>
</tr>
</thead>
<tbody>
<tr>
<td>Accès</td>
<td>par position</td>
<td>par position</td>
<td>par clé</td>
</tr>
<tr>
<td>Modifiable</td>
<td>non</td>
<td>oui</td>
<td>oui</td>
</tr>
<tr>
<td>Taille</td>
<td>fixe</td>
<td>variable</td>
<td>variable</td>
</tr>
<tr>
<td>Exemple du jeu</td>
<td>position <code>(9, 10)</code></td>
<td>les fantômes</td>
<td>l’état de la partie</td>
</tr>
</tbody>
</table>
<p>Question à se poser : les valeurs forment-elles une
<strong>série</strong> (liste), un petit <strong>paquet à places
fixes</strong> (tuple), ou des <strong>champs nommés</strong>
(dictionnaire) ?</p>
</section>
<section id="des-dictionnaires-dans-un-dictionnaire" class="slide code">
<h2>Des dictionnaires dans un dictionnaire</h2>
<div class="sourceCode" id="cb8"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb8-1"><a href="#cb8-1" aria-hidden="true" tabindex="-1"></a>bilans <span class="op">=</span> {</span>
<span id="cb8-2"><a href="#cb8-2" aria-hidden="true" tabindex="-1"></a>    <span class="st">&quot;Iris&quot;</span>: {<span class="st">&quot;total&quot;</span>: <span class="dv">40</span>, <span class="st">&quot;reussites&quot;</span>: <span class="dv">2</span>},</span>
<span id="cb8-3"><a href="#cb8-3" aria-hidden="true" tabindex="-1"></a>    <span class="st">&quot;Noah&quot;</span>: {<span class="st">&quot;total&quot;</span>: <span class="dv">31</span>, <span class="st">&quot;reussites&quot;</span>: <span class="dv">0</span>},</span>
<span id="cb8-4"><a href="#cb8-4" aria-hidden="true" tabindex="-1"></a>}</span>
<span id="cb8-5"><a href="#cb8-5" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(bilans[<span class="st">&quot;Iris&quot;</span>][<span class="st">&quot;total&quot;</span>])     <span class="co"># 40</span></span>
<span id="cb8-6"><a href="#cb8-6" aria-hidden="true" tabindex="-1"></a>bilans[<span class="st">&quot;Lina&quot;</span>] <span class="op">=</span> {<span class="st">&quot;total&quot;</span>: <span class="dv">35</span>, <span class="st">&quot;reussites&quot;</span>: <span class="dv">1</span>}</span>
<span id="cb8-7"><a href="#cb8-7" aria-hidden="true" tabindex="-1"></a></span>
<span id="cb8-8"><a href="#cb8-8" aria-hidden="true" tabindex="-1"></a><span class="cf">for</span> nom, fiche <span class="kw">in</span> bilans.items():</span>
<span id="cb8-9"><a href="#cb8-9" aria-hidden="true" tabindex="-1"></a>    <span class="bu">print</span>(nom, fiche[<span class="st">&quot;total&quot;</span>], fiche[<span class="st">&quot;reussites&quot;</span>])</span></code></pre></div>
<p>La clé est le nom du joueur ; la valeur est sa fiche, elle-même un
dictionnaire.</p>
</section>
<section id="exercice-1-prévoir" class="slide activity">
<h2>Exercice 1 — Prévoir</h2>
<p>10 min · seul, sur papier, puis vérification dans EduPython.</p>
<p><strong>À produire :</strong> ce qu’affiche chaque ligne, ou
l’erreur.</p>
<div class="sourceCode" id="cb9"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb9-1"><a href="#cb9-1" aria-hidden="true" tabindex="-1"></a>d <span class="op">=</span> {<span class="st">&quot;score&quot;</span>: <span class="dv">50</span>, <span class="st">&quot;vies&quot;</span>: <span class="dv">1</span>}</span>
<span id="cb9-2"><a href="#cb9-2" aria-hidden="true" tabindex="-1"></a>d[<span class="st">&quot;vies&quot;</span>] <span class="op">=</span> d[<span class="st">&quot;vies&quot;</span>] <span class="op">+</span> <span class="dv">2</span></span>
<span id="cb9-3"><a href="#cb9-3" aria-hidden="true" tabindex="-1"></a>d[<span class="st">&quot;niveau&quot;</span>] <span class="op">=</span> <span class="dv">4</span></span>
<span id="cb9-4"><a href="#cb9-4" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(d[<span class="st">&quot;vies&quot;</span>], <span class="bu">len</span>(d))</span>
<span id="cb9-5"><a href="#cb9-5" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(<span class="st">&quot;score&quot;</span> <span class="kw">in</span> d, <span class="dv">50</span> <span class="kw">in</span> d)</span>
<span id="cb9-6"><a href="#cb9-6" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(d[<span class="st">&quot;Score&quot;</span>])</span></code></pre></div>
</section>
<section id="exercice-2-létat-de-la-partie" class="slide activity">
<h2>Exercice 2 — L’état de la partie</h2>
<p>15 min · seul, dans EduPython. Ces fonctions serviront au jeu.</p>
<p><strong>À produire :</strong> <code>nouvelle_partie()</code>, qui
renvoie <code>{&quot;score&quot;: 0, &quot;vies&quot;: 3, &quot;niveau&quot;: 1}</code>, puis
<code>perdre_vie(partie)</code>, qui retire une vie et renvoie
<code>True</code> s’il n’en reste plus.</p>
<div class="sourceCode" id="cb10"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb10-1"><a href="#cb10-1" aria-hidden="true" tabindex="-1"></a>p <span class="op">=</span> nouvelle_partie()</span>
<span id="cb10-2"><a href="#cb10-2" aria-hidden="true" tabindex="-1"></a><span class="cf">assert</span> p <span class="op">==</span> {<span class="st">&quot;score&quot;</span>: <span class="dv">0</span>, <span class="st">&quot;vies&quot;</span>: <span class="dv">3</span>, <span class="st">&quot;niveau&quot;</span>: <span class="dv">1</span>}</span>
<span id="cb10-3"><a href="#cb10-3" aria-hidden="true" tabindex="-1"></a><span class="cf">assert</span> perdre_vie(p) <span class="op">==</span> <span class="va">False</span> <span class="kw">and</span> p[<span class="st">&quot;vies&quot;</span>] <span class="op">==</span> <span class="dv">2</span></span>
<span id="cb10-4"><a href="#cb10-4" aria-hidden="true" tabindex="-1"></a>p[<span class="st">&quot;vies&quot;</span>] <span class="op">=</span> <span class="dv">1</span></span>
<span id="cb10-5"><a href="#cb10-5" aria-hidden="true" tabindex="-1"></a><span class="cf">assert</span> perdre_vie(p) <span class="op">==</span> <span class="va">True</span></span></code></pre></div>
</section>
<section id="exercice-3-le-stock-du-food-truck" class="slide activity">
<h2>Exercice 3 — Le stock du food-truck</h2>
<p>20 min · seul, sur le site de cours (ou dans EduPython).</p>
<p>En fin de service, un food-truck note ce qu’il lui reste : chaque clé
est un article, chaque valeur le nombre d’exemplaires restants.</p>
<div class="sourceCode" id="cb11"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb11-1"><a href="#cb11-1" aria-hidden="true" tabindex="-1"></a>stock <span class="op">=</span> {<span class="st">&quot;crepe&quot;</span>: <span class="dv">12</span>, <span class="st">&quot;gaufre&quot;</span>: <span class="dv">0</span>, <span class="st">&quot;churros&quot;</span>: <span class="dv">7</span>, <span class="st">&quot;beignet&quot;</span>: <span class="dv">0</span>}</span></code></pre></div>
<ol type="1">
<li><code>total(stock)</code> renvoie le nombre d’exemplaires restants,
tous articles confondus.</li>
<li><code>ruptures(stock)</code> renvoie la liste des articles dont il
ne reste rien.</li>
<li><strong>Extension :</strong> <code>plus_grand_stock(stock)</code>
renvoie l’article le plus abondant (dernier test).</li>
</ol>
</section>
<section id="exercice-3-à-compléter-et-tester" class="slide code">
<h2>Exercice 3 — À compléter et tester</h2>
<section class="exo-py" data-lettre>
<div class="editeur"><textarea wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Votre code Python">stock = {&quot;crepe&quot;: 12, &quot;gaufre&quot;: 0, &quot;churros&quot;: 7, &quot;beignet&quot;: 0}

def total(stock):
    ...

def ruptures(stock):
    ...</textarea><div class="barre"><button type="button" data-action="tester">▶ Tester</button><button type="button" data-action="executer">Exécuter</button><button type="button" data-action="indenter" title="Insérer 4 espaces">⇥ Indenter</button><button type="button" data-action="reset">Recommencer</button></div><pre class="sortie" hidden></pre><div class="resultats" aria-live="polite"></div></div><script type="application/json" class="tests">["total(stock) == 19","total({}) == 0","ruptures(stock) == [\"gaufre\", \"beignet\"]","ruptures({\"crepe\": 3}) == []","plus_grand_stock(stock) == \"crepe\""]</script></section>
</section>
<section id="nommer-les-informations-1" class="slide summary">
<h2>Nommer les informations</h2>
<ul>
<li>Un dictionnaire associe des clés à des valeurs :
<code>{&quot;score&quot;: 0, &quot;vies&quot;: 3}</code>.</li>
<li><code>d[cle]</code> lit, <code>d[cle] = valeur</code> modifie ou
ajoute ; une clé absente provoque <code>KeyError</code>.</li>
<li><code>in</code> teste les <strong>clés</strong> ;
<code>keys()</code>, <code>values()</code>, <code>items()</code> pour
parcourir.</li>
<li>Une fonction peut modifier le dictionnaire qu’elle reçoit.</li>
<li>Série : liste ; places fixes : tuple ; champs nommés :
dictionnaire.</li>
</ul>
<p>À l’oral : pourquoi <code>partie[&quot;score&quot;]</code> vaut mieux que
<code>partie[0]</code> ?</p>
</section>
<div class="py-etat" id="py-etat" aria-live="polite">Chargement de Python… (quelques secondes, une seule fois)</div>
<script>
// Exercices Python : Pyodide dans un worker (module, exigé par Pyodide ≥ 314), pour pouvoir arrêter une boucle infinie.
(() => {
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v314.0.7/full/";
const DELAI_MS = 4000;
const HARNESS = String.raw`
import json, sys

AIDES = {
    "IndentationError": "Vérifiez les espaces en début de ligne : le bloc sous def, if, for ou while doit être décalé de 4 espaces.",
    "SyntaxError": "Python ne comprend pas cette ligne : deux-points oubliés après if/for/while/def, parenthèse ou guillemet non fermé ?",
    "NameError": "Un nom est inconnu : faute de frappe, variable utilisée avant d'avoir reçu une valeur, ou fonction mal nommée ?",
    "TypeError": "Opération entre types incompatibles (texte et nombre ?) ou mauvais nombre de paramètres.",
    "ZeroDivisionError": "Division par zéro.",
    "UnboundLocalError": "Variable utilisée avant d'avoir reçu une valeur dans la fonction : initialisez-la avant la boucle.",
}

def _msg(e):
    nom = type(e).__name__
    ligne = getattr(e, "lineno", None)
    if ligne is None:
        tb = e.__traceback__
        while tb:
            if tb.tb_frame.f_code.co_filename == "<votre code>":
                ligne = tb.tb_lineno
            tb = tb.tb_next
    texte = f"{nom} : {getattr(e, 'msg', None) or e}"
    if ligne:
        texte += f" (ligne {ligne})"
    return {"texte": texte, "aide": AIDES.get(nom, "")}

def _run(code, tests):
    ns = {"__name__": "__main__"}
    r = {"erreur": None, "tests": []}
    try:
        exec(compile(code, "<votre code>", "exec"), ns)
    except BaseException as e:
        r["erreur"] = _msg(e)
        return json.dumps(r)
    for t in tests:
        appel, attendu = t.rsplit(" == ", 1) if " == " in t else (t, "True")
        item = {"appel": appel.strip(), "attendu": attendu.strip(), "ok": False, "aide": ""}
        try:
            v = eval(appel, ns)
            item["obtenu"] = repr(v)
            item["ok"] = bool(v == eval(attendu, ns))
            if v is None:
                item["aide"] = "La fonction renvoie None : manque-t-il return ? print affiche, mais ne renvoie pas le résultat."
        except BaseException as e:
            m = _msg(e)
            item["obtenu"], item["aide"] = m["texte"], m["aide"]
        r["tests"].append(item)
    return json.dumps(r)

_run(CODE, json.loads(TESTS))
`;
const SOURCE_WORKER = `
import { loadPyodide } from "${PYODIDE}pyodide.mjs";
const pret = loadPyodide({ indexURL: "${PYODIDE}" });
pret.then(() => postMessage({ pret: true }), err => postMessage({ echec: String(err) }));
onmessage = async (e) => {
  const py = await pret;
  let sortie = "";
  py.setStdout({ batched: s => { sortie += s + "\\n"; } });
  py.setStderr({ batched: s => { sortie += s + "\\n"; } });
  py.globals.set("CODE", e.data.code);
  py.globals.set("TESTS", JSON.stringify(e.data.tests));
  try {
    const res = py.runPython(e.data.harness);
    postMessage({ id: e.data.id, sortie, res: JSON.parse(res) });
  } catch (err) {
    postMessage({ id: e.data.id, sortie, res: { erreur: { texte: String(err), aide: "" }, tests: [] } });
  }
};`;
const url = URL.createObjectURL(new Blob([SOURCE_WORKER], { type: "text/javascript" }));
const etat = document.getElementById("py-etat");
let worker, pret, attente = null, compteur = 0;

function demarrer() {
  worker = new Worker(url, { type: "module" });
  worker.onerror = (e) => { etat.textContent = "Python n'a pas pu démarrer (" + (e.message || "erreur") + ") : rechargez la page."; etat.className = "py-etat ko"; };
  pret = new Promise((ok) => {
    worker.onmessage = (e) => {
      if (e.data.pret) { etat.textContent = "Python est prêt."; etat.className = "py-etat ok"; ok(); return; }
      if (e.data.echec) { etat.textContent = "Python n'a pas pu se charger : vérifiez la connexion puis rechargez la page."; etat.className = "py-etat ko"; return; }
      if (attente && e.data.id === attente.id) { clearTimeout(attente.minuteur); attente.ok(e.data); attente = null; }
    };
  });
}
demarrer();

async function executer(code, tests) {
  await pret;
  return new Promise((ok) => {
    const id = ++compteur;
    const minuteur = setTimeout(() => {
      worker.terminate();
      attente = null;
      etat.textContent = "Redémarrage de Python…"; etat.className = "py-etat";
      demarrer();
      ok({ sortie: "", res: { erreur: { texte: "Le programme tourne depuis plus de " + DELAI_MS / 1000 + " secondes et a été arrêté.", aide: "Boucle infinie ? Vérifiez que la condition du while finit par devenir fausse (la variable testée doit changer dans la boucle)." }, tests: [] } });
    }, DELAI_MS);
    attente = { id, ok, minuteur };
    worker.postMessage({ id, code, tests, harness: HARNESS });
  });
}

function stocker(cle, valeur) { try { localStorage.setItem(cle, valeur); } catch (e) {} }
function lire(cle) { try { return localStorage.getItem(cle); } catch (e) { return null; } }
function texte(balise, contenu, classe) { const el = document.createElement(balise); el.textContent = contenu; if (classe) el.className = classe; return el; }

const lettres = [];
function majCoffre() {
  document.querySelectorAll(".coffre").forEach(c => {
    const cases = c.querySelector(".cases") || c.appendChild(texte("p", "", "cases"));
    cases.textContent = lettres.map(l => l.ouverte ? l.valeur : "_").join(" ");
  });
}

// Coloration en superposition : une couche colorée, sans pointeur, par-dessus la zone de saisie au texte transparent.
const MOTS_PY = new Set("False None True and as assert break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
const FONCS_PY = new Set("print len range input int float str list dict tuple bool abs min max sum sorted round type enumerate zip".split(" "));
const JETON_PY = /(#[^\n]*)|([rbfuRBFU]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?))|(\b\d+(?:\.\d+)?\b)|([\p{L}_][\p{L}\p{N}_]*)|([^#"'\p{L}\p{N}_]+|[\s\S])/gu;
const echapper = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function colorerPy(code) {
  const html = code.replace(JETON_PY, (t, com, txt, nb, mot) => {
    const c = com ? "com" : txt ? "txt" : nb ? "nb" : MOTS_PY.has(mot) ? "mot" : FONCS_PY.has(mot) ? "fn" : "";
    return c ? `<span class="py-${c}">${echapper(t)}</span>` : echapper(t);
  });
  return html + "\n"; // une dernière ligne vide garde sa hauteur
}

document.querySelectorAll(".exo-py").forEach((exo, i) => {
  const zone = exo.querySelector("textarea");
  zone.setAttribute("wrap", "off");
  const enveloppe = document.createElement("div");
  enveloppe.className = "zone-py";
  const couche = document.createElement("pre");
  couche.className = "coloration";
  couche.setAttribute("aria-hidden", "true");
  zone.replaceWith(enveloppe);
  const gouttiere = document.createElement("pre");
  gouttiere.className = "gouttiere";
  gouttiere.setAttribute("aria-hidden", "true");
  enveloppe.append(zone, couche, gouttiere);
  const st = getComputedStyle(zone);
  Object.assign(couche.style, { font: st.font, padding: st.padding, borderWidth: st.borderWidth, tabSize: st.tabSize });
  Object.assign(gouttiere.style, { font: st.font, paddingTop: st.paddingTop, borderTopWidth: st.borderTopWidth });
  let nbLignes = 0;
  const defiler = () => { couche.scrollLeft = zone.scrollLeft; couche.scrollTop = gouttiere.scrollTop = zone.scrollTop; };
  const peindre = () => {
    couche.innerHTML = colorerPy(zone.value);
    const n = zone.value.split("\n").length;
    if (n !== nbLignes) { nbLignes = n; gouttiere.textContent = Array.from({ length: n }, (_, k) => k + 1).join("\n") + "\n"; }
    defiler();
  };
  zone.addEventListener("scroll", defiler);
  const depart = zone.value;
  const cle = "exo-py:" + location.pathname + ":" + i;
  const sauve = lire(cle);
  if (sauve !== null) zone.value = sauve;
  // La zone suit la hauteur du code : plus besoin de l'agrandir à la main.
  const ajuster = () => { peindre(); if (!zone.offsetParent) return; zone.style.height = "auto"; zone.style.height = zone.scrollHeight + 2 + "px"; };
  ajuster();
  const tests = JSON.parse(exo.querySelector("script.tests").textContent);
  const sortie = exo.querySelector(".sortie");
  const resultats = exo.querySelector(".resultats");
  const lettre = { valeur: exo.dataset.lettre, ouverte: lire(cle + ":ok") === "1" };
  if (lettre.valeur) lettres.push(lettre);

  function inserer(txt) { zone.setRangeText(txt, zone.selectionStart, zone.selectionEnd, "end"); zone.focus(); stocker(cle, zone.value); ajuster(); }
  zone.addEventListener("input", () => { stocker(cle, zone.value); ajuster(); });
  zone.addEventListener("keydown", (e) => {
    if (e.key === "Tab") { e.preventDefault(); inserer("    "); }
    if (e.key === "Enter") {
      const debut = zone.value.lastIndexOf("\n", zone.selectionStart - 1) + 1;
      const ligne = zone.value.slice(debut, zone.selectionStart);
      const retrait = ligne.match(/^ */)[0] + (ligne.trimEnd().endsWith(":") ? "    " : "");
      e.preventDefault(); inserer("\n" + retrait);
    }
  });

  exo.querySelector(".barre").addEventListener("click", async (e) => {
    const action = e.target.dataset.action;
    if (!action) return;
    if (action === "indenter") return inserer("    ");
    if (action === "reset") { if (confirm("Revenir au code de départ ?")) { zone.value = depart; stocker(cle, depart); ajuster(); resultats.replaceChildren(); sortie.hidden = true; } return; }
    resultats.replaceChildren(texte("p", "Exécution…"));
    const { sortie: out, res } = await executer(zone.value, action === "tester" ? tests : []);
    sortie.hidden = !out;
    sortie.textContent = out;
    resultats.replaceChildren();
    if (res.erreur) {
      resultats.append(texte("p", res.erreur.texte, "ko"));
      if (res.erreur.aide) resultats.append(texte("p", res.erreur.aide, "aide"));
      return;
    }
    if (action !== "tester") { if (!out) resultats.append(texte("p", "Programme exécuté, rien n'a été affiché.")); return; }
    const table = document.createElement("table");
    const entete = table.insertRow();
    ["", "Appel", "Attendu", "Obtenu"].forEach(t => entete.append(texte("th", t)));
    res.tests.forEach(t => {
      const tr = table.insertRow();
      tr.className = t.ok ? "ok" : "ko";
      [t.ok ? "✓" : "✗", t.appel, t.attendu, t.obtenu].forEach(v => tr.insertCell().textContent = v);
      if (t.aide) { const a = table.insertRow(); const c = a.insertCell(); c.colSpan = 4; c.textContent = t.aide; c.className = "aide"; }
    });
    resultats.append(table);
    const reussis = res.tests.filter(t => t.ok).length;
    if (reussis === res.tests.length) {
      resultats.append(texte("p", "Tous les tests passent." + (lettre.valeur ? " Serrure ouverte : lettre « " + lettre.valeur + " »." : ""), "ok"));
      lettre.ouverte = true; stocker(cle + ":ok", "1"); majCoffre();
    } else {
      resultats.append(texte("p", reussis + " test(s) sur " + res.tests.length + " : lisez la ligne ✗, corrigez, retestez.", "ko"));
    }
  });
});
majCoffre();
})();
</script>
