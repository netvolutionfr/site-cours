<section id="auditer-une-pile-docker-compose" class="slide title">
<h2>Auditer une pile Docker Compose</h2>
<h3 id="surface-dattaque-moindre-privilège-preuves">Surface d’attaque,
moindre privilège, preuves</h3>
<figure>
<img role="img" aria-label="Motif de couverture" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9InRpdGxlIGRlc2MiPgogIDx0aXRsZSBpZD0idGl0bGUiPkRldXggY2hlbWlucyBkJ2F0dGFxdWUgZGFucyBsYSBwaWxlIENvbXBvc2UgbGl2csOpZTwvdGl0bGU+CiAgPGRlc2MgaWQ9ImRlc2MiPkRlcHVpcyBJbnRlcm5ldCwgbCdhdHRhcXVhbnQgZGlzcG9zZSBkZSBkZXV4IGNoZW1pbnMuIENoZW1pbiAxIDogbGUgcG9ydCAzMzA2IHB1Ymxpw6kgbcOobmUgZGlyZWN0ZW1lbnQgw6AgTWFyaWFEQiwgZXQgbGUgbW90IGRlIHBhc3NlIHJvb3QgZmFpYmxlIGRvbm5lIHRvdXRlcyBsZXMgZG9ubsOpZXMuIENoZW1pbiAyIDogbGUgcG9ydCA4MDgwIHB1Ymxpw6kgbcOobmUgYXUgY29udGVuZXVyIHdlYiA7IHNpIHVuZSBmYWlsbGUgeSBwZXJtZXQgZCdleMOpY3V0ZXIgdW5lIGNvbW1hbmRlLCBsYSBzb2NrZXQgRG9ja2VyIG1vbnTDqWUgZGFucyBjZSBjb250ZW5ldXIgZG9ubmUgbGVzIGRyb2l0cyByb290IHN1ciBsZSBzZXJ2ZXVyIHdlYjAxLjwvZGVzYz4KICA8ZGVmcz4KICAgIDxtYXJrZXIgaWQ9InIiIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjYiIG1hcmtlckhlaWdodD0iNiIgb3JpZW50PSJhdXRvIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNEOTVDNTkiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9Im8iIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjYiIG1hcmtlckhlaWdodD0iNiIgb3JpZW50PSJhdXRvIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNCOTY1MEYiLz48L21hcmtlcj4KICA8L2RlZnM+CiAgPHN0eWxlPgogICAgLmh7Zm9udDo3MDAgMjFweCBBcmlhbCxzYW5zLXNlcmlmO2ZpbGw6IzE3MjAzM30KICAgIC50e2ZvbnQ6NTAwIDE3cHggQXJpYWwsc2Fucy1zZXJpZjtmaWxsOiMzYzRiNWN9CiAgICAuY3tmb250OjYwMCAxN3B4IG1vbm9zcGFjZTtmaWxsOiMxNjRkNzl9CiAgICAud3tmb250OjcwMCAxOXB4IEFyaWFsLHNhbnMtc2VyaWY7ZmlsbDojZmZmfQogICAgLncye2ZvbnQ6NTAwIDE3cHggQXJpYWwsc2Fucy1zZXJpZjtmaWxsOiNmZmZ9CiAgICAubjF7Zm9udDo3MDAgMThweCBBcmlhbCxzYW5zLXNlcmlmO2ZpbGw6I0I5NjUwRn0KICAgIC5uMntmb250OjcwMCAxOHB4IEFyaWFsLHNhbnMtc2VyaWY7ZmlsbDojRDk1QzU5fQogICAgLmJveHtmaWxsOiNmZmY7c3Ryb2tlOiMxNjRkNzk7c3Ryb2tlLXdpZHRoOjIuNX0KICA8L3N0eWxlPgogIDxyZWN0IHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iI0Y3RjhGQSIvPgogIDxyZWN0IHg9IjIwIiB5PSIxNzAiIHdpZHRoPSIyMDAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiMxNzIwMzMiLz4KICA8dGV4dCB4PSI0MCIgeT0iMjA4IiBjbGFzcz0idyI+SU5URVJORVQ8L3RleHQ+CiAgPHRleHQgeD0iNDAiIHk9IjI0NCIgY2xhc3M9IncyIj5VbiBzY2FubmVyIHRyb3V2ZTwvdGV4dD4KICA8dGV4dCB4PSI0MCIgeT0iMjY4IiBjbGFzcz0idzIiPmRldXggcG9ydHMgb3V2ZXJ0cyA6PC90ZXh0PgogIDx0ZXh0IHg9IjQwIiB5PSIzMDAiIGNsYXNzPSJ3MiI+ODA4MCBldCAzMzA2PC90ZXh0PgoKICA8cmVjdCB4PSI0MDAiIHk9IjIwIiB3aWR0aD0iNzgwIiBoZWlnaHQ9IjQ2MCIgcng9IjE2IiBmaWxsPSIjZmZmIiBzdHJva2U9IiMxNzIwMzMiIHN0cm9rZS13aWR0aD0iMyIvPgogIDx0ZXh0IHg9IjQyNCIgeT0iNTQiIGNsYXNzPSJoIj5TZXJ2ZXVyIHdlYjAxIChEZWJpYW4sIG1vdGV1ciBEb2NrZXIpPC90ZXh0PgoKICA8cmVjdCBjbGFzcz0iYm94IiB4PSI0MzAiIHk9IjgwIiB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE1MCIgcng9IjEyIi8+CiAgPHRleHQgeD0iNDUwIiB5PSIxMTIiIGNsYXNzPSJoIj5Db250ZW5ldXIgd2ViPC90ZXh0PgogIDx0ZXh0IHg9IjQ1MCIgeT0iMTQyIiBjbGFzcz0iYyI+YWRtaW5lcjpsYXRlc3Q8L3RleHQ+CiAgPHRleHQgeD0iNDUwIiB5PSIxNzAiIGNsYXNzPSJjIj51c2VyOiByb290PC90ZXh0PgogIDx0ZXh0IHg9IjQ1MCIgeT0iMjAyIiBjbGFzcz0idCI+c29ja2V0IERvY2tlciBtb250w6llPC90ZXh0PgoKICA8cmVjdCBjbGFzcz0iYm94IiB4PSI0MzAiIHk9IjMxMCIgd2lkdGg9IjMyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIvPgogIDx0ZXh0IHg9IjQ1MCIgeT0iMzQyIiBjbGFzcz0iaCI+Q29udGVuZXVyIGRiPC90ZXh0PgogIDx0ZXh0IHg9IjQ1MCIgeT0iMzcyIiBjbGFzcz0iYyI+bWFyaWFkYjpsYXRlc3Q8L3RleHQ+CiAgPHRleHQgeD0iNDUwIiB5PSI0MDAiIGNsYXNzPSJjIj5yb290IC8gZm9ybWF0aW9uMjAyNjwvdGV4dD4KICA8dGV4dCB4PSI0NTAiIHk9IjQzMiIgY2xhc3M9InQiPnBvcnQgU1FMIHB1Ymxpw6k8L3RleHQ+CgogIDxyZWN0IHg9IjkwMCIgeT0iODAiIHdpZHRoPSIyNTYiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiNEOTVDNTkiLz4KICA8dGV4dCB4PSI5MTgiIHk9IjExNCIgY2xhc3M9InciPk1PVEVVUiBET0NLRVI8L3RleHQ+CiAgPHRleHQgeD0iOTE4IiB5PSIxNDYiIGNsYXNzPSJ3MiI+Y3LDqWUgdW4gY29udGVuZXVyIHF1aTwvdGV4dD4KICA8dGV4dCB4PSI5MTgiIHk9IjE3MCIgY2xhc3M9IncyIj5tb250ZSBsZSBkaXNxdWUgZHUgc2VydmV1cjwvdGV4dD4KICA8dGV4dCB4PSI5MTgiIHk9IjIwNiIgY2xhc3M9InciPj0gcm9vdCBzdXIgd2ViMDE8L3RleHQ+CgogIDxyZWN0IHg9IjkwMCIgeT0iMzEwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjE1MCIgcng9IjEyIiBmaWxsPSIjRkRGMUUzIiBzdHJva2U9IiNCOTY1MEYiIHN0cm9rZS13aWR0aD0iMi41Ii8+CiAgPHRleHQgeD0iOTE4IiB5PSIzNDIiIGNsYXNzPSJoIj5Eb25uw6llczwvdGV4dD4KICA8dGV4dCB4PSI5MTgiIHk9IjM3NCIgY2xhc3M9InQiPmx1ZXMgOiBjb25maWRlbnRpYWxpdMOpPC90ZXh0PgogIDx0ZXh0IHg9IjkxOCIgeT0iNDAyIiBjbGFzcz0idCI+bW9kaWZpw6llcyA6IGludMOpZ3JpdMOpPC90ZXh0PgogIDx0ZXh0IHg9IjkxOCIgeT0iNDMwIiBjbGFzcz0idCI+ZWZmYWPDqWVzIDogZGlzcG9uaWJpbGl0w6k8L3RleHQ+CgogIDxnIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iNC41Ij4KICAgIDxwYXRoIGQ9Ik0yMjAgMjI1IEMzMDAgMjI1IDMyMCAxNTUgNDI0IDE1NSIgc3Ryb2tlPSIjRDk1QzU5IiBtYXJrZXItZW5kPSJ1cmwoI3IpIi8+CiAgICA8cGF0aCBkPSJNNzUwIDE1NSBIODk0IiBzdHJva2U9IiNEOTVDNTkiIG1hcmtlci1lbmQ9InVybCgjcikiLz4KICAgIDxwYXRoIGQ9Ik0xMDI4IDIzMCBWMzA0IiBzdHJva2U9IiNEOTVDNTkiIG1hcmtlci1lbmQ9InVybCgjcikiLz4KICAgIDxwYXRoIGQ9Ik0yMjAgMzAwIEMzMDAgMzAwIDMyMCAzODUgNDI0IDM4NSIgc3Ryb2tlPSIjQjk2NTBGIiBtYXJrZXItZW5kPSJ1cmwoI28pIi8+CiAgICA8cGF0aCBkPSJNNzUwIDM4NSBIODk0IiBzdHJva2U9IiNCOTY1MEYiIG1hcmtlci1lbmQ9InVybCgjbykiLz4KICA8L2c+CiAgPHRleHQgeD0iMjM2IiB5PSIxMzAiIGNsYXNzPSJuMiI+Q2hlbWluIDIgwrcgODA4MDwvdGV4dD4KICA8dGV4dCB4PSIyMzYiIHk9IjQzMCIgY2xhc3M9Im4xIj5DaGVtaW4gMSDCtyAzMzA2PC90ZXh0PgogIDx0ZXh0IHg9Ijc2NiIgeT0iMTQwIiBjbGFzcz0ibjIiPmRvY2tlci5zb2NrPC90ZXh0PgogIDx0ZXh0IHg9Ijc2NiIgeT0iMzYwIiBjbGFzcz0ibjEiPm1vdCBkZSBwYXNzZTwvdGV4dD4KCiAgPHJlY3QgeD0iMjAiIHk9IjUwMCIgd2lkdGg9IjExNjAiIGhlaWdodD0iODQiIHJ4PSIxMiIgZmlsbD0iI0VBRjRGQiIgc3Ryb2tlPSIjMjQ3MUEzIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NCIgeT0iNTM0IiBjbGFzcz0idCI+PHRzcGFuIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNCOTY1MEYiPkNoZW1pbiAxIDo8L3RzcGFuPiBkZXV4IHLDqWdsYWdlcyBzdWZmaXNlbnQsIHVuIHBvcnQgcHVibGnDqSBldCB1biBtb3QgZGUgcGFzc2UgZmFpYmxlLiBBdWN1bmUgZmFpbGxlIGxvZ2ljaWVsbGUgbidlc3QgbsOpY2Vzc2FpcmUuPC90ZXh0PgogIDx0ZXh0IHg9IjQ0IiB5PSI1NjQiIGNsYXNzPSJ0Ij48dHNwYW4gZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iI0Q5NUM1OSI+Q2hlbWluIDIgOjwvdHNwYW4+IGlsIGZhdXQgZCdhYm9yZCB1bmUgZmFpbGxlIGRhbnMgd2ViLiBMYSBzb2NrZXQgdHJhbnNmb3JtZSBhbG9ycyB1biBjb250ZW5ldXIgY29tcHJvbWlzIGVuIHNlcnZldXIgcGVyZHUuPC90ZXh0Pgo8L3N2Zz4K" alt="Motif de couverture" />
<figcaption aria-hidden="true">Motif de couverture</figcaption>
</figure>
</section>
<section id="objectifs" class="slide concept">
<h2>Objectifs</h2>
<ul>
<li><strong>Repérer</strong> dans un <code>compose.yaml</code> les
réglages qui exposent le serveur ou les données.</li>
<li><strong>Expliquer</strong> ce qu’un attaquant en ferait, en termes
de disponibilité, intégrité et confidentialité.</li>
<li><strong>Corriger</strong> la configuration, puis
<strong>prouver</strong> que la correction est active.</li>
</ul>
<p><strong>Prérequis :</strong> Docker et Compose (Bloc 2), proxy
inverse et nftables (P08), incident <code>web01</code> (P15).</p>
</section>
<section id="la-situation-web01-a-été-reconstruit" class="slide concept">
<h2>La situation : web01 a été reconstruit</h2>
<p>Après l’incident étudié hier, le serveur repart de zéro. L’équipe de
formation veut y remettre son registre des interventions : une interface
web, <strong>Adminer</strong>, et une base <strong>MariaDB</strong>.</p>
<ul>
<li>Un prestataire a livré un <code>compose.yaml</code>. Son message : «
Testé, ça marche. »</li>
<li>La mise en ligne est prévue ce soir.</li>
<li>On vous demande un avis <strong>avant</strong> l’ouverture du
service.</li>
</ul>
<p>« Ça marche » répond à une question de Bloc 2. La vôtre : <strong>que
se passe-t-il quand quelqu’un l’attaque ?</strong></p>
</section>
<section id="docker-relu-avec-les-yeux-du-bloc-3" class="slide compare">
<h2>Docker, relu avec les yeux du Bloc 3</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Brique</th>
<th>Ce qu’elle apporte</th>
<th>La question à poser</th>
</tr>
</thead>
<tbody>
<tr>
<td>Image</td>
<td>un logiciel prêt à lancer</td>
<td>qui l’a construite, et de quand date-t-elle ?</td>
</tr>
<tr>
<td>Port publié</td>
<td>un accès au service</td>
<td>depuis où est-il joignable ?</td>
</tr>
<tr>
<td>Réseau</td>
<td>les services se parlent</td>
<td>qui n’a pas besoin de parler à qui ?</td>
</tr>
<tr>
<td>Volume</td>
<td>des fichiers conservés</td>
<td>quel morceau du serveur est donné ?</td>
</tr>
<tr>
<td>Variable</td>
<td>un réglage simple</td>
<td>qui peut lire cette valeur ?</td>
</tr>
</tbody>
</table>
</section>
<section id="un-conteneur-nest-pas-une-machine-virtuelle" class="slide warning">
<h2>Un conteneur n’est pas une machine virtuelle</h2>
<p>Un conteneur est un processus du serveur, isolé par le noyau Linux.
Ce noyau est <strong>partagé</strong>.</p>
<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr>
<th>Par défaut dans un conteneur</th>
<th>Conséquence</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>root</code> est le même utilisateur 0 que sur le serveur</td>
<td>une évasion donne root sur le serveur</td>
</tr>
<tr>
<td>une partie des privilèges de root est conservée</td>
<td>plus de moyens pour l’attaquant</td>
</tr>
<tr>
<td>aucune limite de mémoire ni de processeur</td>
<td>un mineur de cryptomonnaie ralentit tout</td>
</tr>
<tr>
<td>accès à Internet autorisé</td>
<td>téléchargement d’outils, vol de données</td>
</tr>
</tbody>
</table>
<p>L’isolation existe, mais chaque réglage du fichier peut l’affaiblir
ou la renforcer.</p>
</section>
<section id="laudit" class="slide">
<h2>L’audit</h2>
</section>
<section id="le-fichier-livré-le-service-web" class="slide code">
<h2>Le fichier livré : le service web</h2>
<div class="sourceCode" id="cb1"><pre class="sourceCode yaml"><code class="sourceCode yaml"><span id="cb1-1"><a href="#cb1-1" aria-hidden="true" tabindex="-1"></a><span class="fu">services</span><span class="kw">:</span></span>
<span id="cb1-2"><a href="#cb1-2" aria-hidden="true" tabindex="-1"></a><span class="at">  </span><span class="fu">web</span><span class="kw">:</span></span>
<span id="cb1-3"><a href="#cb1-3" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">image</span><span class="kw">:</span><span class="at"> adminer:latest</span></span>
<span id="cb1-4"><a href="#cb1-4" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">user</span><span class="kw">:</span><span class="at"> root</span></span>
<span id="cb1-5"><a href="#cb1-5" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">ports</span><span class="kw">:</span></span>
<span id="cb1-6"><a href="#cb1-6" aria-hidden="true" tabindex="-1"></a><span class="at">      </span><span class="kw">-</span><span class="at"> </span><span class="st">&quot;8080:8080&quot;</span></span>
<span id="cb1-7"><a href="#cb1-7" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">volumes</span><span class="kw">:</span></span>
<span id="cb1-8"><a href="#cb1-8" aria-hidden="true" tabindex="-1"></a><span class="at">      </span><span class="kw">-</span><span class="at"> /var/run/docker.sock:/var/run/docker.sock</span></span></code></pre></div>
<p>Le prestataire précise : « La socket, c’est pour l’outil de
supervision qu’on ajoutera plus tard. »</p>
</section>
<section id="le-fichier-livré-la-base" class="slide code">
<h2>Le fichier livré : la base</h2>
<div class="sourceCode" id="cb2"><pre class="sourceCode yaml"><code class="sourceCode yaml"><span id="cb2-1"><a href="#cb2-1" aria-hidden="true" tabindex="-1"></a><span class="at">  </span><span class="fu">db</span><span class="kw">:</span></span>
<span id="cb2-2"><a href="#cb2-2" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">image</span><span class="kw">:</span><span class="at"> mariadb:latest</span></span>
<span id="cb2-3"><a href="#cb2-3" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">ports</span><span class="kw">:</span></span>
<span id="cb2-4"><a href="#cb2-4" aria-hidden="true" tabindex="-1"></a><span class="at">      </span><span class="kw">-</span><span class="at"> </span><span class="st">&quot;3306:3306&quot;</span></span>
<span id="cb2-5"><a href="#cb2-5" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">environment</span><span class="kw">:</span></span>
<span id="cb2-6"><a href="#cb2-6" aria-hidden="true" tabindex="-1"></a><span class="at">      </span><span class="fu">MARIADB_DATABASE</span><span class="kw">:</span><span class="at"> formation</span></span>
<span id="cb2-7"><a href="#cb2-7" aria-hidden="true" tabindex="-1"></a><span class="at">      </span><span class="fu">MARIADB_ROOT_PASSWORD</span><span class="kw">:</span><span class="at"> formation2026</span></span>
<span id="cb2-8"><a href="#cb2-8" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">volumes</span><span class="kw">:</span></span>
<span id="cb2-9"><a href="#cb2-9" aria-hidden="true" tabindex="-1"></a><span class="at">      </span><span class="kw">-</span><span class="at"> registre:/var/lib/mysql</span></span></code></pre></div>
<p>Le fichier est enregistré dans un dépôt Git partagé par toute
l’équipe.</p>
</section>
<section id="exercice-1-trouver-les-faiblesses" class="slide activity">
<h2>Exercice 1 : trouver les faiblesses</h2>
<p><strong>Tous ensemble · à l’oral, au tableau</strong></p>
<p><strong>À produire :</strong> un tableau commun avec au moins six
faiblesses.</p>
<ol type="1">
<li>Citez la <strong>ligne</strong> exacte : c’est le fait.</li>
<li>Dites ce qu’un attaquant en ferait : c’est le
<strong>risque</strong>.</li>
<li>Indiquez ce qui est touché : disponibilité, intégrité ou
confidentialité.</li>
</ol>
<p>Cherchez aussi ce qui <strong>manque</strong> dans le fichier.</p>
</section>
<section id="correction-le-service-web" class="slide compare">
<h2>Correction : le service web</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Fait</th>
<th>Risque</th>
<th>Touché</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>docker.sock</code> monté</td>
<td>le conteneur pilote Docker, donc le serveur entier</td>
<td>D, I, C</td>
</tr>
<tr>
<td><code>user: root</code></td>
<td>une faille donne tout de suite root dans le conteneur</td>
<td>I, C</td>
</tr>
<tr>
<td><code>8080:8080</code></td>
<td>Adminer joignable par tous, en HTTP, sans passer par le proxy</td>
<td>C</td>
</tr>
<tr>
<td><code>adminer:latest</code></td>
<td>version inconnue, qui change sans prévenir</td>
<td>D, I</td>
</tr>
</tbody>
</table>
<p>L’image Adminer prévoit un utilisateur ordinaire. Ici, quelqu’un a
<strong>ajouté</strong> <code>user: root</code>.</p>
</section>
<section id="correction-la-base-et-ce-qui-manque" class="slide compare">
<h2>Correction : la base et ce qui manque</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Fait</th>
<th>Risque</th>
<th>Touché</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>3306:3306</code></td>
<td>mots de passe testés depuis Internet</td>
<td>D, I, C</td>
</tr>
<tr>
<td>mot de passe dans le fichier</td>
<td>lisible dans Git, y compris dans l’historique</td>
<td>C</td>
</tr>
<tr>
<td>seul compte : <code>root</code></td>
<td>droits sur toutes les bases</td>
<td>I, C</td>
</tr>
<tr>
<td>aucun réseau déclaré</td>
<td>réseau commun, ouvert vers Internet</td>
<td>C</td>
</tr>
<tr>
<td>aucune limite</td>
<td>un service peut épuiser le serveur</td>
<td>D</td>
</tr>
</tbody>
</table>
</section>
<section id="deux-chemins-pour-lattaquant" class="slide full-image">
<h2>Deux chemins pour l’attaquant</h2>
<figure>
<img role="img" aria-label="Chemin 1 : le port 3306 publié et un mot de passe faible donnent les données. Chemin 2 : une faille dans le conteneur web, puis la socket Docker, donnent root sur le serveur." src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9InRpdGxlIGRlc2MiPgogIDx0aXRsZSBpZD0idGl0bGUiPkRldXggY2hlbWlucyBkJ2F0dGFxdWUgZGFucyBsYSBwaWxlIENvbXBvc2UgbGl2csOpZTwvdGl0bGU+CiAgPGRlc2MgaWQ9ImRlc2MiPkRlcHVpcyBJbnRlcm5ldCwgbCdhdHRhcXVhbnQgZGlzcG9zZSBkZSBkZXV4IGNoZW1pbnMuIENoZW1pbiAxIDogbGUgcG9ydCAzMzA2IHB1Ymxpw6kgbcOobmUgZGlyZWN0ZW1lbnQgw6AgTWFyaWFEQiwgZXQgbGUgbW90IGRlIHBhc3NlIHJvb3QgZmFpYmxlIGRvbm5lIHRvdXRlcyBsZXMgZG9ubsOpZXMuIENoZW1pbiAyIDogbGUgcG9ydCA4MDgwIHB1Ymxpw6kgbcOobmUgYXUgY29udGVuZXVyIHdlYiA7IHNpIHVuZSBmYWlsbGUgeSBwZXJtZXQgZCdleMOpY3V0ZXIgdW5lIGNvbW1hbmRlLCBsYSBzb2NrZXQgRG9ja2VyIG1vbnTDqWUgZGFucyBjZSBjb250ZW5ldXIgZG9ubmUgbGVzIGRyb2l0cyByb290IHN1ciBsZSBzZXJ2ZXVyIHdlYjAxLjwvZGVzYz4KICA8ZGVmcz4KICAgIDxtYXJrZXIgaWQ9InIiIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjYiIG1hcmtlckhlaWdodD0iNiIgb3JpZW50PSJhdXRvIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNEOTVDNTkiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9Im8iIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjYiIG1hcmtlckhlaWdodD0iNiIgb3JpZW50PSJhdXRvIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNCOTY1MEYiLz48L21hcmtlcj4KICA8L2RlZnM+CiAgPHN0eWxlPgogICAgLmh7Zm9udDo3MDAgMjFweCBBcmlhbCxzYW5zLXNlcmlmO2ZpbGw6IzE3MjAzM30KICAgIC50e2ZvbnQ6NTAwIDE3cHggQXJpYWwsc2Fucy1zZXJpZjtmaWxsOiMzYzRiNWN9CiAgICAuY3tmb250OjYwMCAxN3B4IG1vbm9zcGFjZTtmaWxsOiMxNjRkNzl9CiAgICAud3tmb250OjcwMCAxOXB4IEFyaWFsLHNhbnMtc2VyaWY7ZmlsbDojZmZmfQogICAgLncye2ZvbnQ6NTAwIDE3cHggQXJpYWwsc2Fucy1zZXJpZjtmaWxsOiNmZmZ9CiAgICAubjF7Zm9udDo3MDAgMThweCBBcmlhbCxzYW5zLXNlcmlmO2ZpbGw6I0I5NjUwRn0KICAgIC5uMntmb250OjcwMCAxOHB4IEFyaWFsLHNhbnMtc2VyaWY7ZmlsbDojRDk1QzU5fQogICAgLmJveHtmaWxsOiNmZmY7c3Ryb2tlOiMxNjRkNzk7c3Ryb2tlLXdpZHRoOjIuNX0KICA8L3N0eWxlPgogIDxyZWN0IHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iI0Y3RjhGQSIvPgogIDxyZWN0IHg9IjIwIiB5PSIxNzAiIHdpZHRoPSIyMDAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiMxNzIwMzMiLz4KICA8dGV4dCB4PSI0MCIgeT0iMjA4IiBjbGFzcz0idyI+SU5URVJORVQ8L3RleHQ+CiAgPHRleHQgeD0iNDAiIHk9IjI0NCIgY2xhc3M9IncyIj5VbiBzY2FubmVyIHRyb3V2ZTwvdGV4dD4KICA8dGV4dCB4PSI0MCIgeT0iMjY4IiBjbGFzcz0idzIiPmRldXggcG9ydHMgb3V2ZXJ0cyA6PC90ZXh0PgogIDx0ZXh0IHg9IjQwIiB5PSIzMDAiIGNsYXNzPSJ3MiI+ODA4MCBldCAzMzA2PC90ZXh0PgoKICA8cmVjdCB4PSI0MDAiIHk9IjIwIiB3aWR0aD0iNzgwIiBoZWlnaHQ9IjQ2MCIgcng9IjE2IiBmaWxsPSIjZmZmIiBzdHJva2U9IiMxNzIwMzMiIHN0cm9rZS13aWR0aD0iMyIvPgogIDx0ZXh0IHg9IjQyNCIgeT0iNTQiIGNsYXNzPSJoIj5TZXJ2ZXVyIHdlYjAxIChEZWJpYW4sIG1vdGV1ciBEb2NrZXIpPC90ZXh0PgoKICA8cmVjdCBjbGFzcz0iYm94IiB4PSI0MzAiIHk9IjgwIiB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE1MCIgcng9IjEyIi8+CiAgPHRleHQgeD0iNDUwIiB5PSIxMTIiIGNsYXNzPSJoIj5Db250ZW5ldXIgd2ViPC90ZXh0PgogIDx0ZXh0IHg9IjQ1MCIgeT0iMTQyIiBjbGFzcz0iYyI+YWRtaW5lcjpsYXRlc3Q8L3RleHQ+CiAgPHRleHQgeD0iNDUwIiB5PSIxNzAiIGNsYXNzPSJjIj51c2VyOiByb290PC90ZXh0PgogIDx0ZXh0IHg9IjQ1MCIgeT0iMjAyIiBjbGFzcz0idCI+c29ja2V0IERvY2tlciBtb250w6llPC90ZXh0PgoKICA8cmVjdCBjbGFzcz0iYm94IiB4PSI0MzAiIHk9IjMxMCIgd2lkdGg9IjMyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIvPgogIDx0ZXh0IHg9IjQ1MCIgeT0iMzQyIiBjbGFzcz0iaCI+Q29udGVuZXVyIGRiPC90ZXh0PgogIDx0ZXh0IHg9IjQ1MCIgeT0iMzcyIiBjbGFzcz0iYyI+bWFyaWFkYjpsYXRlc3Q8L3RleHQ+CiAgPHRleHQgeD0iNDUwIiB5PSI0MDAiIGNsYXNzPSJjIj5yb290IC8gZm9ybWF0aW9uMjAyNjwvdGV4dD4KICA8dGV4dCB4PSI0NTAiIHk9IjQzMiIgY2xhc3M9InQiPnBvcnQgU1FMIHB1Ymxpw6k8L3RleHQ+CgogIDxyZWN0IHg9IjkwMCIgeT0iODAiIHdpZHRoPSIyNTYiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiNEOTVDNTkiLz4KICA8dGV4dCB4PSI5MTgiIHk9IjExNCIgY2xhc3M9InciPk1PVEVVUiBET0NLRVI8L3RleHQ+CiAgPHRleHQgeD0iOTE4IiB5PSIxNDYiIGNsYXNzPSJ3MiI+Y3LDqWUgdW4gY29udGVuZXVyIHF1aTwvdGV4dD4KICA8dGV4dCB4PSI5MTgiIHk9IjE3MCIgY2xhc3M9IncyIj5tb250ZSBsZSBkaXNxdWUgZHUgc2VydmV1cjwvdGV4dD4KICA8dGV4dCB4PSI5MTgiIHk9IjIwNiIgY2xhc3M9InciPj0gcm9vdCBzdXIgd2ViMDE8L3RleHQ+CgogIDxyZWN0IHg9IjkwMCIgeT0iMzEwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjE1MCIgcng9IjEyIiBmaWxsPSIjRkRGMUUzIiBzdHJva2U9IiNCOTY1MEYiIHN0cm9rZS13aWR0aD0iMi41Ii8+CiAgPHRleHQgeD0iOTE4IiB5PSIzNDIiIGNsYXNzPSJoIj5Eb25uw6llczwvdGV4dD4KICA8dGV4dCB4PSI5MTgiIHk9IjM3NCIgY2xhc3M9InQiPmx1ZXMgOiBjb25maWRlbnRpYWxpdMOpPC90ZXh0PgogIDx0ZXh0IHg9IjkxOCIgeT0iNDAyIiBjbGFzcz0idCI+bW9kaWZpw6llcyA6IGludMOpZ3JpdMOpPC90ZXh0PgogIDx0ZXh0IHg9IjkxOCIgeT0iNDMwIiBjbGFzcz0idCI+ZWZmYWPDqWVzIDogZGlzcG9uaWJpbGl0w6k8L3RleHQ+CgogIDxnIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iNC41Ij4KICAgIDxwYXRoIGQ9Ik0yMjAgMjI1IEMzMDAgMjI1IDMyMCAxNTUgNDI0IDE1NSIgc3Ryb2tlPSIjRDk1QzU5IiBtYXJrZXItZW5kPSJ1cmwoI3IpIi8+CiAgICA8cGF0aCBkPSJNNzUwIDE1NSBIODk0IiBzdHJva2U9IiNEOTVDNTkiIG1hcmtlci1lbmQ9InVybCgjcikiLz4KICAgIDxwYXRoIGQ9Ik0xMDI4IDIzMCBWMzA0IiBzdHJva2U9IiNEOTVDNTkiIG1hcmtlci1lbmQ9InVybCgjcikiLz4KICAgIDxwYXRoIGQ9Ik0yMjAgMzAwIEMzMDAgMzAwIDMyMCAzODUgNDI0IDM4NSIgc3Ryb2tlPSIjQjk2NTBGIiBtYXJrZXItZW5kPSJ1cmwoI28pIi8+CiAgICA8cGF0aCBkPSJNNzUwIDM4NSBIODk0IiBzdHJva2U9IiNCOTY1MEYiIG1hcmtlci1lbmQ9InVybCgjbykiLz4KICA8L2c+CiAgPHRleHQgeD0iMjM2IiB5PSIxMzAiIGNsYXNzPSJuMiI+Q2hlbWluIDIgwrcgODA4MDwvdGV4dD4KICA8dGV4dCB4PSIyMzYiIHk9IjQzMCIgY2xhc3M9Im4xIj5DaGVtaW4gMSDCtyAzMzA2PC90ZXh0PgogIDx0ZXh0IHg9Ijc2NiIgeT0iMTQwIiBjbGFzcz0ibjIiPmRvY2tlci5zb2NrPC90ZXh0PgogIDx0ZXh0IHg9Ijc2NiIgeT0iMzYwIiBjbGFzcz0ibjEiPm1vdCBkZSBwYXNzZTwvdGV4dD4KCiAgPHJlY3QgeD0iMjAiIHk9IjUwMCIgd2lkdGg9IjExNjAiIGhlaWdodD0iODQiIHJ4PSIxMiIgZmlsbD0iI0VBRjRGQiIgc3Ryb2tlPSIjMjQ3MUEzIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NCIgeT0iNTM0IiBjbGFzcz0idCI+PHRzcGFuIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNCOTY1MEYiPkNoZW1pbiAxIDo8L3RzcGFuPiBkZXV4IHLDqWdsYWdlcyBzdWZmaXNlbnQsIHVuIHBvcnQgcHVibGnDqSBldCB1biBtb3QgZGUgcGFzc2UgZmFpYmxlLiBBdWN1bmUgZmFpbGxlIGxvZ2ljaWVsbGUgbidlc3QgbsOpY2Vzc2FpcmUuPC90ZXh0PgogIDx0ZXh0IHg9IjQ0IiB5PSI1NjQiIGNsYXNzPSJ0Ij48dHNwYW4gZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iI0Q5NUM1OSI+Q2hlbWluIDIgOjwvdHNwYW4+IGlsIGZhdXQgZCdhYm9yZCB1bmUgZmFpbGxlIGRhbnMgd2ViLiBMYSBzb2NrZXQgdHJhbnNmb3JtZSBhbG9ycyB1biBjb250ZW5ldXIgY29tcHJvbWlzIGVuIHNlcnZldXIgcGVyZHUuPC90ZXh0Pgo8L3N2Zz4K" alt="Chemin 1 : le port 3306 publié et un mot de passe faible donnent les données. Chemin 2 : une faille dans le conteneur web, puis la socket Docker, donnent root sur le serveur." />
<figcaption aria-hidden="true">Chemin 1 : le port 3306 publié et un mot
de passe faible donnent les données. Chemin 2 : une faille dans le
conteneur web, puis la socket Docker, donnent root sur le
serveur.</figcaption>
</figure>
</section>
<section id="le-mot-de-passe-se-lit-en-une-commande" class="slide terminal">
<h2>Le mot de passe se lit en une commande</h2>
<pre class="console"><code>$ docker inspect -f &#39;{{json .Config.Env}}&#39; registre-db-1
[&quot;MARIADB_DATABASE=formation&quot;,
 &quot;MARIADB_ROOT_PASSWORD=formation2026&quot;, ...]</code></pre>
<ul>
<li>Toute personne autorisée à utiliser Docker sur le serveur le
voit.</li>
<li>Il apparaît aussi dans les sauvegardes du fichier et dans
l’historique Git.</li>
<li>Retirer la ligne ne suffit pas : <strong>un secret publié doit être
changé.</strong></li>
</ul>
</section>
<section id="la-socket-docker-cest-root-sur-le-serveur" class="slide warning">
<h2>La socket Docker, c’est root sur le serveur</h2>
<p><code>/var/run/docker.sock</code> est la porte de commande du moteur
Docker. Celui qui peut y écrire peut demander la création d’un conteneur
qui monte <code>/</code>, le disque entier du serveur.</p>
<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr>
<th>Depuis le conteneur <code>web</code></th>
<th>Résultat observé en test</th>
</tr>
</thead>
<tbody>
<tr>
<td>interroger la socket</td>
<td>la version du moteur Docker s’affiche</td>
</tr>
<tr>
<td>demander la liste des conteneurs</td>
<td><strong>tous</strong> ceux du serveur, pas seulement le sien</td>
</tr>
</tbody>
</table>
<p>La monter « en lecture seule » ne protège pas : l’option vise le
fichier, pas les ordres envoyés.</p>
</section>
<section id="le-pare-feu-bloquera-le-port-3306" class="slide warning">
<h2>« Le pare-feu bloquera le port 3306 »</h2>
<p>Pas forcément. Docker ajoute ses propres règles pour les ports
publiés.</p>
<table>
<thead>
<tr>
<th>Trafic</th>
<th>Chaîne traversée</th>
<th>Votre règle <code>input</code> agit ?</th>
</tr>
</thead>
<tbody>
<tr>
<td>SSH vers le serveur</td>
<td><code>input</code></td>
<td>oui</td>
</tr>
<tr>
<td>Port publié d’un conteneur</td>
<td>redirection, puis <code>forward</code></td>
<td><strong>non</strong></td>
</tr>
</tbody>
</table>
<p>Un <code>policy drop</code> dans <code>input</code> peut donc laisser
la base ouverte. La première protection est de <strong>ne pas
publier</strong> le port, ou de le publier sur <code>127.0.0.1</code>.
Puis on teste depuis l’extérieur.</p>
</section>
<section id="le-durcissement" class="slide">
<h2>Le durcissement</h2>
</section>
<section id="le-moindre-privilège-réglage-par-réglage" class="slide compare">
<h2>Le moindre privilège, réglage par réglage</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Principe</th>
<th>Réglage Compose</th>
<th>Ce que l’attaquant perd</th>
</tr>
</thead>
<tbody>
<tr>
<td>Réduire l’exposition</td>
<td><code>127.0.0.1:…</code>, aucun <code>ports</code> sur
<code>db</code></td>
<td>l’accès direct</td>
</tr>
<tr>
<td>Cloisonner</td>
<td>réseau avec <code>internal: true</code></td>
<td>la sortie vers Internet</td>
</tr>
<tr>
<td>Retirer des droits</td>
<td><code>cap_drop</code>, <code>no-new-privileges</code></td>
<td>l’élévation de privilèges</td>
</tr>
<tr>
<td>Figer les fichiers</td>
<td><code>read_only</code>, <code>tmpfs</code></td>
<td>l’installation d’outils</td>
</tr>
<tr>
<td>Limiter les ressources</td>
<td><code>mem_limit</code>, <code>pids_limit</code></td>
<td>la saturation du serveur</td>
</tr>
</tbody>
</table>
<p>Aucune ligne ne suffit seule : c’est la <strong>défense en
profondeur</strong>.</p>
</section>
<section id="exercice-2-corriger-dans-quel-ordre" class="slide activity">
<h2>Exercice 2 : corriger dans quel ordre ?</h2>
<p><strong>Tous ensemble · au tableau</strong></p>
<p>Vous avez le temps de corriger <strong>trois</strong> points avant
l’ouverture de ce soir.</p>
<p><strong>À produire :</strong> trois corrections classées, avec la
ligne à écrire ou à supprimer.</p>
<ol type="1">
<li>Chacun choisit ses trois points, puis vote à main levée.</li>
<li>Pour chaque point retenu : quel chemin d’attaque est coupé ?</li>
<li>Que répondre au prestataire qui « a besoin » de la socket ?</li>
</ol>
</section>
<section id="correction-les-trois-priorités" class="slide compare">
<h2>Correction : les trois priorités</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Ordre</th>
<th>Correction</th>
<th>Pourquoi d’abord</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>supprimer <code>3306:3306</code> et changer le mot de passe</td>
<td>coupe le chemin 1, qui ne demande aucune faille</td>
</tr>
<tr>
<td>2</td>
<td>supprimer le montage de <code>docker.sock</code></td>
<td>une faille dans <code>web</code> ne donne plus le serveur</td>
</tr>
<tr>
<td>3</td>
<td>publier <code>web</code> sur <code>127.0.0.1</code></td>
<td>Adminer n’est plus visible d’Internet</td>
</tr>
</tbody>
</table>
<p><strong>Au prestataire :</strong> la supervision n’existe pas encore,
donc l’accès n’est pas justifié. On n’ouvre pas un droit « pour plus
tard ».</p>
</section>
<section id="le-service-web-corrigé" class="slide code">
<h2>Le service web corrigé</h2>
<div class="sourceCode" id="cb4"><pre class="sourceCode yaml"><code class="sourceCode yaml"><span id="cb4-1"><a href="#cb4-1" aria-hidden="true" tabindex="-1"></a><span class="at">  </span><span class="fu">web</span><span class="kw">:</span></span>
<span id="cb4-2"><a href="#cb4-2" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">image</span><span class="kw">:</span><span class="at"> adminer:5</span></span>
<span id="cb4-3"><a href="#cb4-3" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">ports</span><span class="kw">:</span><span class="at"> </span><span class="kw">[</span><span class="st">&quot;127.0.0.1:18080:8080&quot;</span><span class="kw">]</span></span>
<span id="cb4-4"><a href="#cb4-4" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">networks</span><span class="kw">:</span><span class="at"> </span><span class="kw">[</span><span class="at">frontal</span><span class="kw">,</span><span class="at"> donnees</span><span class="kw">]</span></span>
<span id="cb4-5"><a href="#cb4-5" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">read_only</span><span class="kw">:</span><span class="at"> </span><span class="ch">true</span></span>
<span id="cb4-6"><a href="#cb4-6" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">tmpfs</span><span class="kw">:</span><span class="at"> </span><span class="kw">[</span><span class="at">/tmp</span><span class="kw">]</span></span>
<span id="cb4-7"><a href="#cb4-7" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">cap_drop</span><span class="kw">:</span><span class="at"> </span><span class="kw">[</span><span class="at">ALL</span><span class="kw">]</span></span>
<span id="cb4-8"><a href="#cb4-8" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">security_opt</span><span class="kw">:</span><span class="at"> </span><span class="kw">[</span><span class="at">no-new-privileges:</span><span class="ch">true</span><span class="kw">]</span></span>
<span id="cb4-9"><a href="#cb4-9" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">mem_limit</span><span class="kw">:</span><span class="at"> 256m</span></span>
<span id="cb4-10"><a href="#cb4-10" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">pids_limit</span><span class="kw">:</span><span class="at"> </span><span class="dv">100</span></span></code></pre></div>
<p><code>user: root</code> et la socket ont disparu. L’administrateur
passe par un <strong>tunnel SSH</strong>.</p>
</section>
<section id="la-base-corrigée" class="slide code">
<h2>La base corrigée</h2>
<div class="sourceCode" id="cb5"><pre class="sourceCode yaml"><code class="sourceCode yaml"><span id="cb5-1"><a href="#cb5-1" aria-hidden="true" tabindex="-1"></a><span class="at">  </span><span class="fu">db</span><span class="kw">:</span></span>
<span id="cb5-2"><a href="#cb5-2" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">image</span><span class="kw">:</span><span class="at"> mariadb:11.4</span></span>
<span id="cb5-3"><a href="#cb5-3" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">environment</span><span class="kw">:</span></span>
<span id="cb5-4"><a href="#cb5-4" aria-hidden="true" tabindex="-1"></a><span class="at">      </span><span class="fu">MARIADB_DATABASE</span><span class="kw">:</span><span class="at"> formation</span></span>
<span id="cb5-5"><a href="#cb5-5" aria-hidden="true" tabindex="-1"></a><span class="at">      </span><span class="fu">MARIADB_USER</span><span class="kw">:</span><span class="at"> atelier</span></span>
<span id="cb5-6"><a href="#cb5-6" aria-hidden="true" tabindex="-1"></a><span class="at">      </span><span class="fu">MARIADB_PASSWORD_FILE</span><span class="kw">:</span><span class="at"> /run/secrets/atelier</span></span>
<span id="cb5-7"><a href="#cb5-7" aria-hidden="true" tabindex="-1"></a><span class="at">      </span><span class="fu">MARIADB_ROOT_PASSWORD_FILE</span><span class="kw">:</span><span class="at"> /run/secrets/admin</span></span>
<span id="cb5-8"><a href="#cb5-8" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">secrets</span><span class="kw">:</span><span class="at"> </span><span class="kw">[</span><span class="at">atelier</span><span class="kw">,</span><span class="at"> admin</span><span class="kw">]</span></span>
<span id="cb5-9"><a href="#cb5-9" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">networks</span><span class="kw">:</span><span class="at"> </span><span class="kw">[</span><span class="at">donnees</span><span class="kw">]</span></span>
<span id="cb5-10"><a href="#cb5-10" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">mem_limit</span><span class="kw">:</span><span class="at"> 512m</span></span></code></pre></div>
<p>Plus de <code>ports</code>. Le volume <code>registre</code> ne change
pas. Le compte <code>atelier</code> se limite à la base
<code>formation</code>.</p>
</section>
<section id="les-réseaux-et-les-secrets" class="slide code">
<h2>Les réseaux et les secrets</h2>
<div class="sourceCode" id="cb6"><pre class="sourceCode yaml"><code class="sourceCode yaml"><span id="cb6-1"><a href="#cb6-1" aria-hidden="true" tabindex="-1"></a><span class="fu">networks</span><span class="kw">:</span></span>
<span id="cb6-2"><a href="#cb6-2" aria-hidden="true" tabindex="-1"></a><span class="at">  </span><span class="fu">frontal</span><span class="kw">:</span><span class="at"> </span><span class="kw">{}</span></span>
<span id="cb6-3"><a href="#cb6-3" aria-hidden="true" tabindex="-1"></a><span class="at">  </span><span class="fu">donnees</span><span class="kw">:</span></span>
<span id="cb6-4"><a href="#cb6-4" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">internal</span><span class="kw">:</span><span class="at"> </span><span class="ch">true</span></span>
<span id="cb6-5"><a href="#cb6-5" aria-hidden="true" tabindex="-1"></a><span class="fu">secrets</span><span class="kw">:</span></span>
<span id="cb6-6"><a href="#cb6-6" aria-hidden="true" tabindex="-1"></a><span class="at">  </span><span class="fu">atelier</span><span class="kw">:</span></span>
<span id="cb6-7"><a href="#cb6-7" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">file</span><span class="kw">:</span><span class="at"> ./secrets/atelier</span></span>
<span id="cb6-8"><a href="#cb6-8" aria-hidden="true" tabindex="-1"></a><span class="at">  </span><span class="fu">admin</span><span class="kw">:</span></span>
<span id="cb6-9"><a href="#cb6-9" aria-hidden="true" tabindex="-1"></a><span class="at">    </span><span class="fu">file</span><span class="kw">:</span><span class="at"> ./secrets/admin</span></span></code></pre></div>
<ul>
<li><code>internal: true</code> : depuis <code>db</code>, une connexion
vers Internet échoue.</li>
<li>Le dossier <code>secrets/</code> est exclu de Git et lisible par son
seul propriétaire. Il reste <strong>en clair</strong> sur le
disque.</li>
</ul>
</section>
<section id="prouver-que-la-correction-est-active" class="slide compare">
<h2>Prouver que la correction est active</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Contrôle</th>
<th>Avant</th>
<th>Après</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>docker compose ps</code>, ligne <code>db</code></td>
<td><code>0.0.0.0:3306-&gt;3306/tcp</code></td>
<td><code>3306/tcp</code></td>
</tr>
<tr>
<td><code>docker compose exec web id</code></td>
<td><code>uid=0(root)</code></td>
<td><code>uid=100(adminer)</code></td>
</tr>
<tr>
<td>écrire un fichier dans <code>web</code></td>
<td>accepté</td>
<td><code>Read-only file system</code></td>
</tr>
<tr>
<td>variables de <code>db</code> avec <code>inspect</code></td>
<td>mot de passe lisible</td>
<td>chemin <code>/run/secrets/…</code></td>
</tr>
<tr>
<td>connexion de <code>db</code> vers Internet</td>
<td>réussie</td>
<td><code>Network is unreachable</code></td>
</tr>
</tbody>
</table>
<p><code>3306/tcp</code> sans flèche : le port existe dans le conteneur,
il n’est pas publié.</p>
</section>
<section id="et-limage-elle-même" class="slide">
<h2>Et l’image elle-même ?</h2>
</section>
<section id="pourquoi-éviter-latest" class="slide concept">
<h2>Pourquoi éviter latest ?</h2>
<p><code>latest</code> est une simple étiquette. Elle ne garantit ni la
version ni la stabilité.</p>
<table>
<thead>
<tr>
<th>Image demandée le 15 décembre 2026</th>
<th>Version obtenue</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>mariadb:11.4</code></td>
<td>MariaDB 11.4.14</td>
</tr>
<tr>
<td><code>mariadb:latest</code></td>
<td>MariaDB 13.0.2</td>
</tr>
</tbody>
</table>
<ul>
<li>Deux serveurs installés à deux dates différentes n’ont plus le même
logiciel.</li>
<li>Une base convertie par une version plus récente peut refuser le
retour en arrière.</li>
<li>Après un incident, on ne sait plus <strong>quelle version</strong>
tournait.</li>
</ul>
<p>On fixe une version, puis on la met à jour volontairement.</p>
</section>
<section id="analyser-une-image-avec-trivy" class="slide terminal">
<h2>Analyser une image avec Trivy</h2>
<pre class="console"><code>$ trivy image --severity HIGH,CRITICAL adminer:5</code></pre>
<p>Trivy compare les logiciels contenus dans l’image aux vulnérabilités
publiées (<strong>CVE</strong>).</p>
<table>
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<thead>
<tr>
<th>Image, analysée le 15 décembre 2026</th>
<th>Système de base</th>
<th>Critiques</th>
<th>Élevées</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>adminer:4.8.1</code></td>
<td>Debian 11, support terminé</td>
<td>78</td>
<td>338</td>
</tr>
<tr>
<td><code>adminer:5</code></td>
<td>Alpine 3.25</td>
<td>0</td>
<td>0</td>
</tr>
<tr>
<td><code>mariadb:11.4</code></td>
<td>Ubuntu 24.04</td>
<td>1</td>
<td>27</td>
</tr>
</tbody>
</table>
<p>Figer une version sans jamais la renouveler crée aussi un risque.</p>
</section>
<section id="exercice-3-faut-il-bloquer-la-mise-en-ligne" class="slide activity">
<h2>Exercice 3 : faut-il bloquer la mise en ligne ?</h2>
<p><strong>Tous ensemble · à l’oral</strong> · deux lignes du rapport
sur <code>mariadb:11.4</code></p>
<table>
<thead>
<tr>
<th>Vulnérabilité</th>
<th>Gravité</th>
<th>Composant</th>
<th>Corrigée ?</th>
</tr>
</thead>
<tbody>
<tr>
<td>CVE-2025-68121</td>
<td>critique</td>
<td>bibliothèque Go : connexions TLS</td>
<td>oui</td>
</tr>
<tr>
<td>CVE-2026-136270</td>
<td>élevée</td>
<td><code>libc6</code> : élévation de privilèges</td>
<td>oui</td>
</tr>
</tbody>
</table>
<p>Dans cette image, Go sert à <code>gosu</code>, un petit outil qui
change d’utilisateur au démarrage.</p>
<p><strong>À produire :</strong> pour chaque ligne, bloquer, planifier
ou accepter, avec une raison.</p>
</section>
<section id="correction-la-gravité-ne-décide-pas-seule" class="slide compare">
<h2>Correction : la gravité ne décide pas seule</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Vulnérabilité</th>
<th>Raisonnement</th>
<th>Décision</th>
</tr>
</thead>
<tbody>
<tr>
<td>critique, dans Go</td>
<td><code>gosu</code> n’ouvre aucune connexion TLS : le code touché ne
semble pas utilisé</td>
<td>planifier, noter la justification</td>
</tr>
<tr>
<td>élevée, dans <code>libc6</code></td>
<td>il faut déjà exécuter du code dans <code>db</code>, qui n’est pas
exposée</td>
<td>planifier à la prochaine image</td>
</tr>
</tbody>
</table>
<p>Pour trier : composant <strong>utilisé</strong> ?
<strong>joignable</strong> ? <strong>correctif</strong> disponible ?</p>
<p>Mettre à jour : <code>docker compose pull</code>, puis
<code>docker compose up -d</code>, puis rejouer les contrôles.</p>
</section>
<section id="restitution-votre-avis-à-la-responsable" class="slide question">
<h2>Restitution : votre avis à la responsable</h2>
<p><strong>Tous ensemble · une phrase par élément, au
tableau</strong></p>
<p>La responsable de la formation demande : « Alors, on ouvre ce soir ?
»</p>
<p><strong>À produire :</strong> un avis en quatre éléments, comme à
l’E7.</p>
<ol type="1">
<li>La <strong>faiblesse</strong>, avec la ligne qui la prouve.</li>
<li>Le <strong>risque</strong>, dit sans vocabulaire technique.</li>
<li>La <strong>mesure</strong> et le contrôle qui la vérifie.</li>
<li>La <strong>priorité</strong> : avant l’ouverture, ou plus tard.</li>
</ol>
</section>
<section id="à-retenir" class="slide summary">
<h2>À retenir</h2>
<ol type="1">
<li>Un fichier qui fonctionne peut livrer tout le serveur : on l’audite
avant l’ouverture.</li>
<li>Un port publié contourne les règles <code>input</code> : ne publier
que le nécessaire, sur <code>127.0.0.1</code>.</li>
<li>La socket Docker donne root sur le serveur. Un mot de passe écrit
dans le fichier est déjà perdu.</li>
<li>Moindre privilège : utilisateur ordinaire, droits retirés, réseau
interne, ressources limitées.</li>
<li>Une correction sans contrôle avant et après n’est pas une
preuve.</li>
</ol>
</section>
