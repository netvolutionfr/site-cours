<section id="le-tuple" class="slide title">
<h2>Le tuple</h2>
<h3 id="définition-intérêt-manipulation-et-différences-avec-la-liste">Définition,
intérêt, manipulation et différences avec la liste</h3>
</section>
<section id="objectifs" class="slide concept">
<h2>Objectifs</h2>
<ul>
<li>Définir un tuple et dire à quoi il sert.</li>
<li>Décomposer un tuple dans plusieurs variables, lire ses valeurs, le
parcourir.</li>
<li>Choisir entre un tuple et une liste, et justifier ce choix.</li>
</ul>
<p><strong>Prérequis</strong> — Les listes (P01-P02) et la fonction
<code>case_suivante</code> écrite lundi (P03).</p>
</section>
<section id="ce-que-nous-avons-écrit-lundi" class="slide code">
<h2>Ce que nous avons écrit lundi</h2>
<div class="sourceCode" id="cb1"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb1-1"><a href="#cb1-1" aria-hidden="true" tabindex="-1"></a><span class="kw">def</span> case_suivante(ligne, col, direction):</span>
<span id="cb1-2"><a href="#cb1-2" aria-hidden="true" tabindex="-1"></a>    <span class="cf">if</span> direction <span class="op">==</span> <span class="st">&quot;droite&quot;</span>:</span>
<span id="cb1-3"><a href="#cb1-3" aria-hidden="true" tabindex="-1"></a>        <span class="cf">return</span> (ligne, col <span class="op">+</span> <span class="dv">1</span>)</span>
<span id="cb1-4"><a href="#cb1-4" aria-hidden="true" tabindex="-1"></a>    <span class="cf">if</span> direction <span class="op">==</span> <span class="st">&quot;haut&quot;</span>:</span>
<span id="cb1-5"><a href="#cb1-5" aria-hidden="true" tabindex="-1"></a>        <span class="cf">return</span> (ligne <span class="op">-</span> <span class="dv">1</span>, col)</span>
<span id="cb1-6"><a href="#cb1-6" aria-hidden="true" tabindex="-1"></a>    <span class="cf">if</span> direction <span class="op">==</span> <span class="st">&quot;bas&quot;</span>:</span>
<span id="cb1-7"><a href="#cb1-7" aria-hidden="true" tabindex="-1"></a>        <span class="cf">return</span> (ligne <span class="op">+</span> <span class="dv">1</span>, col)</span>
<span id="cb1-8"><a href="#cb1-8" aria-hidden="true" tabindex="-1"></a>    <span class="cf">return</span> (ligne, col <span class="op">-</span> <span class="dv">1</span>)</span>
<span id="cb1-9"><a href="#cb1-9" aria-hidden="true" tabindex="-1"></a></span>
<span id="cb1-10"><a href="#cb1-10" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(case_suivante(<span class="dv">9</span>, <span class="dv">10</span>, <span class="st">&quot;droite&quot;</span>))  <span class="co"># (9, 11)</span></span></code></pre></div>
<p>Une fonction ne renvoie qu’<strong>une</strong> valeur. Ici, cette
valeur unique est <code>(9, 11)</code> : un objet qui contient deux
nombres.</p>
</section>
<section id="définition" class="slide definition">
<h2>Définition</h2>
<p>Un <strong>tuple</strong> (ou p-uplet) est une suite
<strong>ordonnée</strong> de valeurs, de <strong>taille fixe</strong>,
que l’on <strong>ne peut pas modifier</strong> après sa création.</p>
<table>
<thead>
<tr>
<th>Écriture</th>
<th>Ce que c’est</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>(9, 11)</code></td>
<td>un tuple de deux entiers</td>
</tr>
<tr>
<td><code>(&quot;Ada&quot;, 17, &quot;1G&quot;)</code></td>
<td>un tuple de trois valeurs de types différents</td>
</tr>
<tr>
<td><code>9, 11</code></td>
<td>aussi un tuple : les parenthèses sont facultatives</td>
</tr>
<tr>
<td><code>(5,)</code></td>
<td>un tuple d’une seule valeur : la virgule est obligatoire</td>
</tr>
</tbody>
</table>
<p><code>type((9, 11))</code> affiche
<code>&lt;class &#39;tuple&#39;&gt;</code>. Attention : <code>(5)</code> est
l’entier 5, pas un tuple.</p>
</section>
<section id="à-quoi-sert-un-tuple" class="slide concept">
<h2>À quoi sert un tuple ?</h2>
<p>Un tuple regroupe des valeurs qui <strong>vont ensemble</strong> et
forment un tout. Chaque place a un sens convenu.</p>
<table>
<thead>
<tr>
<th>Donnée</th>
<th>Tuple</th>
<th>Convention</th>
</tr>
</thead>
<tbody>
<tr>
<td>La position du héros</td>
<td><code>(9, 10)</code></td>
<td>(ligne, colonne)</td>
</tr>
<tr>
<td>Une date</td>
<td><code>(11, 12, 2026)</code></td>
<td>(jour, mois, année)</td>
</tr>
<tr>
<td>Une couleur à l’écran</td>
<td><code>(255, 128, 0)</code></td>
<td>(rouge, vert, bleu)</td>
</tr>
<tr>
<td>Le bilan d’une partie</td>
<td><code>(40, 2)</code></td>
<td>(total, manches réussies)</td>
</tr>
</tbody>
</table>
<p>Deux usages : <strong>renvoyer plusieurs valeurs</strong> depuis une
fonction, et <strong>protéger</strong> des valeurs qui ne doivent pas
changer par erreur.</p>
</section>
<section id="décomposer-un-tuple" class="slide code">
<h2>Décomposer un tuple</h2>
<div class="sourceCode" id="cb2"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb2-1"><a href="#cb2-1" aria-hidden="true" tabindex="-1"></a>a, b <span class="op">=</span> (<span class="dv">1</span>, <span class="dv">12</span>)</span>
<span id="cb2-2"><a href="#cb2-2" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(a)   <span class="co"># 1</span></span>
<span id="cb2-3"><a href="#cb2-3" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(b)   <span class="co"># 12</span></span>
<span id="cb2-4"><a href="#cb2-4" aria-hidden="true" tabindex="-1"></a></span>
<span id="cb2-5"><a href="#cb2-5" aria-hidden="true" tabindex="-1"></a>ligne, col <span class="op">=</span> case_suivante(<span class="dv">9</span>, <span class="dv">10</span>, <span class="st">&quot;haut&quot;</span>)</span>
<span id="cb2-6"><a href="#cb2-6" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(ligne, col)   <span class="co"># 8 10</span></span>
<span id="cb2-7"><a href="#cb2-7" aria-hidden="true" tabindex="-1"></a></span>
<span id="cb2-8"><a href="#cb2-8" aria-hidden="true" tabindex="-1"></a>j, m, a <span class="op">=</span> (<span class="dv">11</span>, <span class="dv">12</span>, <span class="dv">2026</span>)   <span class="co"># 3 variables, 3 valeurs</span></span>
<span id="cb2-9"><a href="#cb2-9" aria-hidden="true" tabindex="-1"></a>x, y <span class="op">=</span> (<span class="dv">1</span>, <span class="dv">2</span>, <span class="dv">3</span>)           <span class="co"># ValueError</span></span></code></pre></div>
<p>La première valeur va dans la première variable, la deuxième dans la
deuxième. Il faut <strong>autant de variables que de
valeurs</strong>.</p>
</section>
<section id="manipuler-un-tuple" class="slide code">
<h2>Manipuler un tuple</h2>
<div class="sourceCode" id="cb3"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb3-1"><a href="#cb3-1" aria-hidden="true" tabindex="-1"></a>date <span class="op">=</span> (<span class="dv">11</span>, <span class="dv">12</span>, <span class="dv">2026</span>)</span>
<span id="cb3-2"><a href="#cb3-2" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(date[<span class="dv">0</span>])        <span class="co"># 11</span></span>
<span id="cb3-3"><a href="#cb3-3" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(date[<span class="op">-</span><span class="dv">1</span>])       <span class="co"># 2026, le dernier</span></span>
<span id="cb3-4"><a href="#cb3-4" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(<span class="bu">len</span>(date))      <span class="co"># 3</span></span>
<span id="cb3-5"><a href="#cb3-5" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(<span class="dv">12</span> <span class="kw">in</span> date)     <span class="co"># True</span></span>
<span id="cb3-6"><a href="#cb3-6" aria-hidden="true" tabindex="-1"></a><span class="cf">for</span> valeur <span class="kw">in</span> date:   <span class="co"># parcours</span></span>
<span id="cb3-7"><a href="#cb3-7" aria-hidden="true" tabindex="-1"></a>    <span class="bu">print</span>(valeur)</span>
<span id="cb3-8"><a href="#cb3-8" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(date <span class="op">+</span> (<span class="dv">8</span>, <span class="dv">0</span>))  <span class="co"># (11, 12, 2026, 8, 0)</span></span></code></pre></div>
<p>Tout ce qui <strong>lit</strong> une liste fonctionne aussi sur un
tuple. <code>+</code> ne modifie pas <code>date</code> : il crée un
<strong>nouveau</strong> tuple.</p>
</section>
<section id="un-tuple-ne-se-modifie-pas" class="slide warning">
<h2>Un tuple ne se modifie pas</h2>
<div class="sourceCode" id="cb4"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb4-1"><a href="#cb4-1" aria-hidden="true" tabindex="-1"></a>position <span class="op">=</span> (<span class="dv">9</span>, <span class="dv">10</span>)</span>
<span id="cb4-2"><a href="#cb4-2" aria-hidden="true" tabindex="-1"></a>position[<span class="dv">1</span>] <span class="op">=</span> <span class="dv">11</span>     <span class="co"># TypeError</span></span>
<span id="cb4-3"><a href="#cb4-3" aria-hidden="true" tabindex="-1"></a>position.append(<span class="dv">3</span>)   <span class="co"># AttributeError</span></span></code></pre></div>
<p>Python refuse : <em>‘tuple’ object does not support item
assignment</em>.</p>
<p>Pour déplacer le héros, on ne modifie pas le tuple : on en
<strong>crée un nouveau</strong> et on le range dans la variable.</p>
<div class="sourceCode" id="cb5"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb5-1"><a href="#cb5-1" aria-hidden="true" tabindex="-1"></a>position <span class="op">=</span> (position[<span class="dv">0</span>], position[<span class="dv">1</span>] <span class="op">+</span> <span class="dv">1</span>)  <span class="co"># (9, 11)</span></span>
<span id="cb5-2"><a href="#cb5-2" aria-hidden="true" tabindex="-1"></a>position <span class="op">=</span> case_suivante(position[<span class="dv">0</span>], position[<span class="dv">1</span>], <span class="st">&quot;droite&quot;</span>)</span></code></pre></div>
</section>
<section id="tuple-ou-liste" class="slide compare">
<h2>Tuple ou liste ?</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th></th>
<th>Liste</th>
<th>Tuple</th>
</tr>
</thead>
<tbody>
<tr>
<td>Écriture</td>
<td><code>[9, 11]</code></td>
<td><code>(9, 11)</code></td>
</tr>
<tr>
<td>Taille</td>
<td>variable : <code>append</code> ajoute une valeur</td>
<td>fixée à la création</td>
</tr>
<tr>
<td>Modifier une case</td>
<td><code>liste[0] = 3</code> fonctionne</td>
<td><code>TypeError</code></td>
</tr>
<tr>
<td>Lire, <code>len</code>, <code>in</code>, <code>for</code></td>
<td>oui</td>
<td>oui</td>
</tr>
<tr>
<td>Usage typique</td>
<td>une <strong>série</strong> de valeurs du même genre, qui grandit :
des scores, une playlist</td>
<td>un <strong>enregistrement</strong> : chaque place a son sens, comme
une position, une date ou un bilan</td>
</tr>
</tbody>
</table>
<p>On peut combiner les deux : les positions des fantômes forment une
<strong>liste de tuples</strong>, <code>[(5, 10), (7, 10)]</code>.</p>
</section>
<section id="exercice-1-prévoir" class="slide activity">
<h2>Exercice 1 — Prévoir</h2>
<p>10 min · seul, sur papier, puis vérification dans EduPython.</p>
<p><strong>À produire :</strong> la sortie de chaque ligne, ou le nom de
l’erreur.</p>
<div class="sourceCode" id="cb6"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb6-1"><a href="#cb6-1" aria-hidden="true" tabindex="-1"></a>date <span class="op">=</span> (<span class="dv">11</span>, <span class="dv">12</span>, <span class="dv">2026</span>)</span>
<span id="cb6-2"><a href="#cb6-2" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(date[<span class="dv">1</span>], <span class="bu">len</span>(date), date[<span class="op">-</span><span class="dv">1</span>])</span>
<span id="cb6-3"><a href="#cb6-3" aria-hidden="true" tabindex="-1"></a>j, m, a <span class="op">=</span> date</span>
<span id="cb6-4"><a href="#cb6-4" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(a <span class="op">-</span> <span class="dv">2009</span>)</span>
<span id="cb6-5"><a href="#cb6-5" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(<span class="dv">2026</span> <span class="kw">in</span> date, (<span class="dv">12</span>, <span class="dv">11</span>) <span class="op">==</span> (<span class="dv">11</span>, <span class="dv">12</span>))</span>
<span id="cb6-6"><a href="#cb6-6" aria-hidden="true" tabindex="-1"></a><span class="bu">print</span>(date <span class="op">+</span> (<span class="dv">8</span>,))</span>
<span id="cb6-7"><a href="#cb6-7" aria-hidden="true" tabindex="-1"></a>date[<span class="dv">0</span>] <span class="op">=</span> <span class="dv">12</span></span></code></pre></div>
</section>
<section id="exercice-2-tuple-ou-liste" class="slide activity">
<h2>Exercice 2 — Tuple ou liste ?</h2>
<p>5 min · seul, à l’écrit.</p>
<p><strong>À produire :</strong> pour chaque donnée, « tuple » ou «
liste », avec une justification en quelques mots.</p>
<ol type="1">
<li>Les scores d’une partie, manche après manche.</li>
<li>La position du héros.</li>
<li>Votre date de naissance.</li>
<li>Une playlist à laquelle on ajoute des titres.</li>
<li>Les dimensions de la carte, 13 lignes et 21 colonnes.</li>
<li>Les positions des deux fantômes.</li>
</ol>
</section>
<section id="exercice-3-les-cases-voisines" class="slide activity">
<h2>Exercice 3 — Les cases voisines</h2>
<p>15 min · seul, dans EduPython, avec votre
<code>case_suivante(position, direction)</code> de lundi.</p>
<p><strong>À produire :</strong> <code>voisines(position)</code>, qui
renvoie la <strong>liste</strong> des quatre positions voisines, dans
l’ordre haut, bas, gauche, droite.</p>
<div class="sourceCode" id="cb7"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb7-1"><a href="#cb7-1" aria-hidden="true" tabindex="-1"></a><span class="cf">assert</span> voisines((<span class="dv">9</span>, <span class="dv">10</span>)) <span class="op">==</span> [(<span class="dv">8</span>, <span class="dv">10</span>), (<span class="dv">10</span>, <span class="dv">10</span>), (<span class="dv">9</span>, <span class="dv">9</span>), (<span class="dv">9</span>, <span class="dv">11</span>)]</span>
<span id="cb7-2"><a href="#cb7-2" aria-hidden="true" tabindex="-1"></a><span class="cf">assert</span> <span class="bu">len</span>(voisines((<span class="dv">0</span>, <span class="dv">0</span>))) <span class="op">==</span> <span class="dv">4</span></span></code></pre></div>
<p><strong>Extension :</strong>
<code>deplacer_tous(positions, direction)</code> renvoie la liste des
nouvelles positions de tous les fantômes. Une compréhension suffit.</p>
</section>
<section id="le-tuple-en-résumé" class="slide summary">
<h2>Le tuple en résumé</h2>
<ul>
<li>Un tuple est une suite ordonnée de valeurs, de taille fixe, non
modifiable : <code>(9, 11)</code>.</li>
<li>Il regroupe des valeurs qui forment un tout, chacune à une place
convenue.</li>
<li>On le décompose avec <code>a, b = (1, 12)</code>, autant de
variables que de valeurs.</li>
<li>On le lit comme une liste : indice, <code>len</code>,
<code>in</code>, <code>for</code>. On ne le modifie pas : on en crée un
nouveau.</li>
<li>Liste pour une série qui grandit, tuple pour un enregistrement.</li>
</ul>
<p>À l’oral : quelle donnée du jeu rangeriez-vous dans un tuple, et
pourquoi ?</p>
</section>
