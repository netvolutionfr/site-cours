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
<p>20 min · seul, dans EduPython.</p>
<p>En fin de service, un food-truck note ce qu’il lui reste : chaque clé
est un article, chaque valeur le nombre d’exemplaires restants.</p>
<div class="sourceCode" id="cb11"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb11-1"><a href="#cb11-1" aria-hidden="true" tabindex="-1"></a>stock <span class="op">=</span> {<span class="st">&quot;crepe&quot;</span>: <span class="dv">12</span>, <span class="st">&quot;gaufre&quot;</span>: <span class="dv">0</span>, <span class="st">&quot;churros&quot;</span>: <span class="dv">7</span>, <span class="st">&quot;beignet&quot;</span>: <span class="dv">0</span>}</span>
<span id="cb11-2"><a href="#cb11-2" aria-hidden="true" tabindex="-1"></a><span class="cf">assert</span> total(stock) <span class="op">==</span> <span class="dv">19</span></span>
<span id="cb11-3"><a href="#cb11-3" aria-hidden="true" tabindex="-1"></a><span class="cf">assert</span> ruptures(stock) <span class="op">==</span> [<span class="st">&quot;gaufre&quot;</span>, <span class="st">&quot;beignet&quot;</span>]</span></code></pre></div>
<ol type="1">
<li><code>total(stock)</code> renvoie le nombre d’exemplaires restants,
tous articles confondus.</li>
<li><code>ruptures(stock)</code> renvoie la liste des articles dont il
ne reste rien.</li>
<li><strong>Extension :</strong> <code>plus_grand_stock(stock)</code>
renvoie l’article le plus abondant, ici <code>&quot;crepe&quot;</code>.</li>
</ol>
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
