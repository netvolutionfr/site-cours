<section id="auditer-une-politique-de-sauvegarde" class="slide title">
<h2>Auditer une politique de sauvegarde</h2>
<h3 id="besoins-règle-3-2-1-rançongiciel">Besoins, règle 3-2-1,
rançongiciel</h3>
</section>
<section id="objectifs" class="slide concept">
<h2>Objectifs</h2>
<ul>
<li><strong>Confronter</strong> une politique de sauvegarde aux besoins
exprimés (RPO, RTO) et à la règle 3-2-1.</li>
<li><strong>Prévoir</strong> ce qu’un rançongiciel laisse intact, et ce
qu’il emporte.</li>
<li><strong>Formuler</strong> des recommandations hiérarchisées, chacune
reliée à un risque.</li>
</ul>
<p><strong>Prérequis :</strong> RPO, RTO, empreinte, vus avec « Serveur
perdu ». Aucune VM : toutes les données sont dans la fiche P14.</p>
</section>
<section id="le-cas-une-association-daide-à-domicile" class="slide concept">
<h2>Le cas : une association d’aide à domicile</h2>
<ul>
<li>25 salariés ; les aides à domicile reçoivent chaque jour leurs
interventions depuis un <strong>planning</strong>.</li>
<li>Au siège : un serveur Windows (annuaire Active Directory, partages
de fichiers, base du planning), un <strong>NAS</strong>, des
postes.</li>
<li>Messagerie hébergée en ligne : Microsoft 365.</li>
<li>Document A : la politique décrite par la directrice. Document B :
les besoins. Document C : le mercredi 25 novembre, 8 h 40.</li>
</ul>
<p>Vous êtes le technicien du prestataire : vous auditez
<strong>avant</strong> de reconstruire.</p>
</section>
<section id="une-politique-de-sauvegarde-cest-quoi" class="slide concept">
<h2>Une politique de sauvegarde, c’est quoi ?</h2>
<p>Pour <strong>chaque donnée</strong>, six questions. Auditer, c’est
vérifier les réponses une par une.</p>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Question</th>
<th>Exemple de réponse</th>
<th>Ce qu’on vérifie</th>
</tr>
</thead>
<tbody>
<tr>
<td>Quoi ?</td>
<td>base clients, partages</td>
<td>rien d’oublié (messagerie, certificats)</td>
</tr>
<tr>
<td>Quand ?</td>
<td>chaque nuit, toutes les 4 h</td>
<td>la fréquence tient le RPO</td>
</tr>
<tr>
<td>Où ?</td>
<td>NAS, stockage objet, disque débranché</td>
<td>supports différents, une copie hors site</td>
</tr>
<tr>
<td>Combien de temps ?</td>
<td>30 jours, 12 mois</td>
<td>assez de générations</td>
</tr>
<tr>
<td>Qui y accède ?</td>
<td>compte de sauvegarde dédié</td>
<td>hors d’atteinte d’un compte volé</td>
</tr>
<tr>
<td>Comment restaurer ?</td>
<td>procédure écrite, testée</td>
<td>test daté, durée mesurée</td>
</tr>
</tbody>
</table>
</section>
<section id="partir-des-besoins-pas-de-loutil" class="slide concept">
<h2>Partir des besoins, pas de l’outil</h2>
<p>Les objectifs se demandent au <strong>métier</strong>, activité par
activité : c’est l’<strong>analyse d’impact</strong> (en anglais BIA,
<em>Business Impact Analysis</em>).</p>
<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr>
<th>Question posée au responsable</th>
<th>Ce qu’elle fixe</th>
</tr>
</thead>
<tbody>
<tr>
<td>« Si cette activité s’arrête, que se passe-t-il, et au bout de
combien de temps est-ce grave ? »</td>
<td>le <strong>RTO</strong></td>
</tr>
<tr>
<td>« Si vous perdez les dernières heures de saisie, pouvez-vous les
refaire ? Combien ? »</td>
<td>le <strong>RPO</strong></td>
</tr>
<tr>
<td>« Qui est touché : clients, salariés, personnes aidées ? »</td>
<td>la priorité entre activités</td>
</tr>
</tbody>
</table>
<p>L’informaticien propose les moyens et leur coût ; le responsable
arbitre.</p>
</section>
<section id="comparer-besoin-et-politique-la-méthode" class="slide compare">
<h2>Comparer besoin et politique : la méthode</h2>
<p>Si tout fonctionne, la <strong>perte maximale</strong> est
l’intervalle entre deux sauvegardes <strong>réussies et stockées
ailleurs</strong>.</p>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Politique observée</th>
<th>Perte maximale</th>
<th>Besoin de 24 h ?</th>
</tr>
</thead>
<tbody>
<tr>
<td>sauvegarde chaque nuit vers un NAS</td>
<td>24 h</td>
<td>couvert, de justesse</td>
</tr>
<tr>
<td>sauvegarde le dimanche seulement</td>
<td>7 jours</td>
<td>non couvert</td>
</tr>
<tr>
<td>export toutes les heures… sur le même disque</td>
<td>non bornée si le disque est perdu</td>
<td>non couvert</td>
</tr>
<tr>
<td>sauvegarde chaque nuit, échecs jamais lus</td>
<td>inconnue</td>
<td>non démontré</td>
</tr>
</tbody>
</table>
<p>Une copie sur la même machine n’est pas une sauvegarde : elle
disparaît avec l’original.</p>
</section>
<section id="compter-les-copies" class="slide">
<h2>Compter les copies</h2>
</section>
<section id="la-règle-3-2-1" class="slide concept">
<h2>La règle 3-2-1</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Chiffre</th>
<th>Exigence</th>
<th>Contre quoi elle protège</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>3</strong></td>
<td>trois copies des données (l’original compris)</td>
<td>la panne d’une copie</td>
</tr>
<tr>
<td><strong>2</strong></td>
<td>sur deux supports différents</td>
<td>la panne d’une technologie (disque, contrôleur)</td>
</tr>
<tr>
<td><strong>1</strong></td>
<td>dont une hors du site</td>
<td>l’incendie, le vol, l’inondation du local</td>
</tr>
</tbody>
</table>
<p>Compter les copies <strong>réelles et à jour</strong> : une copie de
deux mois ou une copie sur le même disque ne vaut pas une copie de
plus.</p>
</section>
<section id="ce-qui-ressemble-à-une-copie-et-nen-est-pas-une" class="slide warning">
<h2>Ce qui ressemble à une copie… et n’en est pas une</h2>
<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr>
<th>Fausse copie</th>
<th>Pourquoi elle ne compte pas</th>
</tr>
</thead>
<tbody>
<tr>
<td>un RAID 1 (disques en miroir)</td>
<td>une suppression ou un chiffrement est recopié instantanément sur
l’autre disque</td>
</tr>
<tr>
<td>un dossier synchronisé (OneDrive, Dropbox,
<code>rclone sync</code>)</td>
<td>il recopie aussi les fichiers abîmés ou chiffrés</td>
</tr>
<tr>
<td>un export rangé sur le même serveur</td>
<td>il disparaît avec le serveur</td>
</tr>
<tr>
<td>une copie hors site de deux mois</td>
<td>elle existe, mais la perte est de deux mois</td>
</tr>
<tr>
<td>une sauvegarde jamais restaurée</td>
<td>on ne sait pas si elle est utilisable</td>
</tr>
</tbody>
</table>
<p>Une copie compte si elle est <strong>à jour</strong>,
<strong>ailleurs</strong> et <strong>hors d’atteinte</strong>.</p>
</section>
<section id="exercice-1-la-politique-face-aux-besoins" class="slide activity">
<h2>Exercice 1 — La politique face aux besoins</h2>
<p><strong>10 min · seul · sur papier · fiche P14</strong></p>
<p><strong>À produire :</strong> pour chaque activité, la perte maximale
permise et « couvert / non couvert » ; le comptage 3-2-1 pour les
partages et pour le planning.</p>
<ol type="1">
<li>Questions 1 et 2.</li>
<li>Raisonner « si tout fonctionne » : on cherche le meilleur cas.</li>
</ol>
</section>
<section id="le-rançongiciel" class="slide">
<h2>Le rançongiciel</h2>
</section>
<section id="le-rançongiciel-première-cause-de-restauration" class="slide concept">
<h2>Le rançongiciel, première cause de restauration</h2>
<p>Un <strong>rançongiciel</strong> chiffre les données puis exige une
rançon contre la clé. Depuis quelques années, il vise <strong>d’abord
les sauvegardes</strong> : sans elles, la victime n’a plus d’autre
choix.</p>
<ul>
<li>Entrée la plus fréquente : identifiants volés (hameçonnage), accès
distant exposé, faille non corrigée.</li>
<li>L’attaquant agit <strong>avec les droits du compte volé</strong> :
administrateur du domaine = tout le domaine.</li>
<li>Les victimes en France : collectivités, hôpitaux, PME, associations
(rapports annuels de l’ANSSI).</li>
<li>Payer ne garantit ni la clé ni l’absence de fuite : les données sont
souvent exfiltrées avant.</li>
</ul>
<p>Conséquence : la question n’est plus seulement « ai-je une copie ? »
mais « <strong>ma copie survit-elle au compte volé ?</strong> »</p>
</section>
<section id="une-attaque-type-étape-par-étape" class="slide compare">
<h2>Une attaque type, étape par étape</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Étape</th>
<th>Ce que fait l’attaquant</th>
<th>Ce qui l’aurait arrêté</th>
</tr>
</thead>
<tbody>
<tr>
<td>1. Accès</td>
<td>vole un mot de passe (hameçonnage)</td>
<td>double authentification</td>
</tr>
<tr>
<td>2. Droits</td>
<td>obtient un compte administrateur</td>
<td>comptes d’administration séparés</td>
</tr>
<tr>
<td>3. Repérage</td>
<td>cherche sauvegardes et NAS</td>
<td>sauvegardes invisibles du domaine</td>
</tr>
<tr>
<td>4. Destruction</td>
<td>efface les sauvegardes joignables</td>
<td>copie hors ligne ou immuable</td>
</tr>
<tr>
<td>5. Chiffrement</td>
<td>vole puis chiffre les données</td>
<td>détection, journaux surveillés</td>
</tr>
</tbody>
</table>
<p>L’attaquant s’en prend <strong>d’abord</strong> aux sauvegardes
(étapes 3 et 4).</p>
</section>
<section id="ce-que-le-rançongiciel-atteint" class="slide full-image">
<h2>Ce que le rançongiciel atteint</h2>
<figure>
<img role="img" aria-label="Le compte compromis chiffre tout ce qu’il peut écrire ; seules les copies hors ligne, immuables ou tirées par un serveur dédié survivent." src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDY2MCIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9InRpdGxlIGRlc2MiPgogIDx0aXRsZSBpZD0idGl0bGUiPkNlIHF1J3VuIHJhbsOnb25naWNpZWwgYXR0ZWludCA6IHRvdXQgY2UgcXVlIGxlIGNvbXB0ZSBjb21wcm9taXMgcGV1dCDDqWNyaXJlPC90aXRsZT4KICA8ZGVzYyBpZD0iZGVzYyI+VW4gYXR0YXF1YW50IGFnaXQgYXZlYyB1biBjb21wdGUgZCdhZG1pbmlzdHJhdGlvbiB2b2zDqS4gSWwgY2hpZmZyZSB0b3V0IGNlIHF1ZSBjZSBjb21wdGUgcGV1dCDDqWNyaXJlIDogbGVzIHBhcnRhZ2VzIGRlIGZpY2hpZXJzLCB1biBwYXJ0YWdlIGRlIHNhdXZlZ2FyZGUgbW9udMOpIGVuIGxlY3RldXIgcsOpc2VhdSwgdW4gZG9zc2llciBzeW5jaHJvbmlzw6kgdmVycyBsZSBjbG91ZCBxdWkgcmVjb3BpZSBsZXMgZmljaGllcnMgY2hpZmZyw6lzLCB1biBleHBvcnQgZGUgYmFzZSByYW5nw6kgc3VyIGxlIG3Dqm1lIHNlcnZldXIuIFJlc3RlbnQgaG9ycyBkJ2F0dGVpbnRlIGxlcyBjb3BpZXMgc2FucyBjaGVtaW4gZCfDqWNyaXR1cmUgZGVwdWlzIGNlIGNvbXB0ZSA6IHVuIGRpc3F1ZSBkw6licmFuY2jDqSBlbiByb3RhdGlvbiwgdW4gc3RvY2thZ2UgaW1tdWFibGUgZG9udCBsYSByw6l0ZW50aW9uIGludGVyZGl0IGwnZWZmYWNlbWVudCwgdW5lIHNhdXZlZ2FyZGUgdGlyw6llIHBhciB1biBzZXJ2ZXVyIGTDqWRpw6kgYXZlYyBzZXMgcHJvcHJlcyBpZGVudGlmaWFudHMgZXQgdW5lIGRvdWJsZSBhdXRoZW50aWZpY2F0aW9uLiBVbmUgY29waWUgbmUgY29tcHRlIHF1ZSBzaSBlbGxlIHN1cnZpdCDDoCBsJ2luY2lkZW50IDogcsOoZ2xlIDMtMi0xLTEtMC48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhciIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8iPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iI0Q5NUM1OSIvPjwvbWFya2VyPgogIDwvZGVmcz4KICA8c3R5bGU+CiAgICAuem9uZXtmaWxsOiNmZmY7c3Ryb2tlOiMxNzIwMzM7c3Ryb2tlLXdpZHRoOjIuNX0KICAgIC5rb3tmaWxsOiNGQkVDRUM7c3Ryb2tlOiNEOTVDNTk7c3Ryb2tlLXdpZHRoOjJ9CiAgICAub2t7ZmlsbDojRUFGNkVFO3N0cm9rZTojMUU4NDQ5O3N0cm9rZS13aWR0aDoyfQogICAgLmh7Zm9udDo3MDAgMTZweCBBcmlhbCxzYW5zLXNlcmlmO2ZpbGw6IzE3MjAzM30KICAgIC50e2ZvbnQ6NTAwIDEzLjVweCBBcmlhbCxzYW5zLXNlcmlmO2ZpbGw6IzNjNGI1Y30KICAgIC5je2ZvbnQ6NjAwIDEzcHggbW9ub3NwYWNlO2ZpbGw6IzE2NGQ3OX0KICAgIC5iYWR7Zm9udDo3MDAgMTMuNXB4IEFyaWFsLHNhbnMtc2VyaWY7ZmlsbDojRDk1QzU5fQogICAgLmd7Zm9udDo3MDAgMTMuNXB4IEFyaWFsLHNhbnMtc2VyaWY7ZmlsbDojMUU4NDQ5fQogICAgLnRhZ3R7Zm9udDo3MDAgMTRweCBBcmlhbCxzYW5zLXNlcmlmO2ZpbGw6I2ZmZn0KICA8L3N0eWxlPgogIDxyZWN0IHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjY2MCIgZmlsbD0iI0Y3RjhGQSIvPgoKICA8IS0tIEF0dGFxdWFudCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iMTkwIiB3aWR0aD0iMjUwIiBoZWlnaHQ9IjE3MCIgcng9IjE0IiBmaWxsPSIjRDk1QzU5Ii8+CiAgPHRleHQgeD0iNDIiIHk9IjIyNCIgY2xhc3M9InRhZ3QiPkNPTVBURSBBRE1JTklTVFJBVEVVUjwvdGV4dD4KICA8dGV4dCB4PSI0MiIgeT0iMjQ0IiBjbGFzcz0idGFndCI+Q09NUFJPTUlTPC90ZXh0PgogIDx0ZXh0IHg9IjQyIiB5PSIyNzYiIGZpbGw9IiNmZmYiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMy41Ij5tb3QgZGUgcGFzc2Ugc2Fpc2kgc3VyPC90ZXh0PgogIDx0ZXh0IHg9IjQyIiB5PSIyOTYiIGZpbGw9IiNmZmYiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMy41Ij51bmUgZmF1c3NlIHBhZ2UgZGUgY29ubmV4aW9uPC90ZXh0PgogIDx0ZXh0IHg9IjQyIiB5PSIzMzAiIGZpbGw9IiNmZmYiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMy41IiBmb250LXdlaWdodD0iNzAwIj7DqWNyaXQgcGFydG91dCBvw7kgaWwgYSBkZXMgZHJvaXRzPC90ZXh0PgoKICA8IS0tIFpvbmUgYXR0ZWludGUgLS0+CiAgPHJlY3QgY2xhc3M9InpvbmUiIHg9IjMyMCIgeT0iMjAiIHdpZHRoPSI0NDAiIGhlaWdodD0iNDkwIiByeD0iMTQiLz4KICA8cmVjdCBmaWxsPSIjRDk1QzU5IiB4PSIzMjAiIHk9IjIwIiB3aWR0aD0iNDQwIiBoZWlnaHQ9IjM2IiByeD0iMTQiLz48cmVjdCBmaWxsPSIjRDk1QzU5IiB4PSIzMjAiIHk9IjQwIiB3aWR0aD0iNDQwIiBoZWlnaHQ9IjE2Ii8+CiAgPHRleHQgeD0iMzM2IiB5PSI0NCIgY2xhc3M9InRhZ3QiPkpPSUdOQUJMRSBQQVIgQ0UgQ09NUFRFIMK3IENISUZGUsOJPC90ZXh0PgoKICA8cmVjdCBjbGFzcz0ia28iIHg9IjM0MCIgeT0iNzIiIHdpZHRoPSI0MDAiIGhlaWdodD0iOTIiIHJ4PSIxMCIvPgogIDx0ZXh0IHg9IjM1NiIgeT0iOTgiIGNsYXNzPSJoIj5QYXJ0YWdlcyBkZSBmaWNoaWVyczwvdGV4dD4KICA8dGV4dCB4PSIzNTYiIHk9IjEyMCIgY2xhc3M9ImMiPmZhY3R1cmUucGRmIOKGkiBmYWN0dXJlLnBkZi5sb2NrZWQ8L3RleHQ+CiAgPHRleHQgeD0iMzU2IiB5PSIxNDQiIGNsYXNzPSJ0Ij5sYSBwcm9kdWN0aW9uLCBjaWJsZSDDqXZpZGVudGU8L3RleHQ+CgogIDxyZWN0IGNsYXNzPSJrbyIgeD0iMzQwIiB5PSIxNzgiIHdpZHRoPSI0MDAiIGhlaWdodD0iOTgiIHJ4PSIxMCIvPgogIDx0ZXh0IHg9IjM1NiIgeT0iMjA0IiBjbGFzcz0iaCI+U2F1dmVnYXJkZSBzdXIgdW4gcGFydGFnZSBtb250w6k8L3RleHQ+CiAgPHRleHQgeD0iMzU2IiB5PSIyMjYiIGNsYXNzPSJ0Ij5sZWN0ZXVyIHLDqXNlYXUgb3V2ZXJ0IGVuIHBlcm1hbmVuY2U8L3RleHQ+CiAgPHRleHQgeD0iMzU2IiB5PSIyNDYiIGNsYXNzPSJ0Ij5hdmVjIHVuIGNvbXB0ZSBxdWkgYSBsZSBkcm9pdCBkJ8OpY3JpcmU8L3RleHQ+CiAgPHRleHQgeD0iMzU2IiB5PSIyNjYiIGNsYXNzPSJiYWQiPmNoaWZmcsOpZSBlbiBtw6ptZSB0ZW1wcyBxdWUgbCdvcmlnaW5hbDwvdGV4dD4KCiAgPHJlY3QgY2xhc3M9ImtvIiB4PSIzNDAiIHk9IjI5MCIgd2lkdGg9IjQwMCIgaGVpZ2h0PSI5OCIgcng9IjEwIi8+CiAgPHRleHQgeD0iMzU2IiB5PSIzMTYiIGNsYXNzPSJoIj5Db3BpZSBzeW5jaHJvbmlzw6llIHZlcnMgbGUgY2xvdWQ8L3RleHQ+CiAgPHRleHQgeD0iMzU2IiB5PSIzMzgiIGNsYXNzPSJ0Ij5sYSBzeW5jaHJvbmlzYXRpb24gcmVuZCBsYSBjb3BpZSBpZGVudGlxdWUgOjwvdGV4dD4KICA8dGV4dCB4PSIzNTYiIHk9IjM1OCIgY2xhc3M9InQiPmVsbGUgZW52b2llIGxlcyBmaWNoaWVycyBjaGlmZnLDqXM8L3RleHQ+CiAgPHRleHQgeD0iMzU2IiB5PSIzNzgiIGNsYXNzPSJiYWQiPmV0IHJlbXBsYWNlIGxlcyBib25uZXMgdmVyc2lvbnM8L3RleHQ+CgogIDxyZWN0IGNsYXNzPSJrbyIgeD0iMzQwIiB5PSI0MDIiIHdpZHRoPSI0MDAiIGhlaWdodD0iOTIiIHJ4PSIxMCIvPgogIDx0ZXh0IHg9IjM1NiIgeT0iNDI4IiBjbGFzcz0iaCI+RXhwb3J0IHJhbmfDqSBzdXIgbGUgbcOqbWUgc2VydmV1cjwvdGV4dD4KICA8dGV4dCB4PSIzNTYiIHk9IjQ1MCIgY2xhc3M9InQiPm3Dqm1lIGRpc3F1ZSwgbcOqbWVzIGRyb2l0cyA6PC90ZXh0PgogIDx0ZXh0IHg9IjM1NiIgeT0iNDcwIiBjbGFzcz0iYmFkIj51bmUgY29waWUsIG1haXMgcGFzIHVuZSBzYXV2ZWdhcmRlPC90ZXh0PgoKICA8cGF0aCBkPSJNMjc2IDI1MCBMMzM0IDExOCIgc3Ryb2tlPSIjRDk1QzU5IiBzdHJva2Utd2lkdGg9IjMuNSIgbWFya2VyLWVuZD0idXJsKCNhcikiLz4KICA8cGF0aCBkPSJNMjc2IDI2MiBMMzM0IDIyOCIgc3Ryb2tlPSIjRDk1QzU5IiBzdHJva2Utd2lkdGg9IjMuNSIgbWFya2VyLWVuZD0idXJsKCNhcikiLz4KICA8cGF0aCBkPSJNMjc2IDI5MCBMMzM0IDMzOCIgc3Ryb2tlPSIjRDk1QzU5IiBzdHJva2Utd2lkdGg9IjMuNSIgbWFya2VyLWVuZD0idXJsKCNhcikiLz4KICA8cGF0aCBkPSJNMjc2IDMxMCBMMzM0IDQ0NiIgc3Ryb2tlPSIjRDk1QzU5IiBzdHJva2Utd2lkdGg9IjMuNSIgbWFya2VyLWVuZD0idXJsKCNhcikiLz4KCiAgPCEtLSBCYXJyacOocmUgLS0+CiAgPHBhdGggZD0iTTc4MCAzMCBMNzgwIDUwMCIgc3Ryb2tlPSIjMTcyMDMzIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1kYXNoYXJyYXk9IjEwIDciLz4KICA8cmVjdCB4PSI3NjgiIHk9IjIyNiIgd2lkdGg9IjI0IiBoZWlnaHQ9IjEyMCIgZmlsbD0iI2ZmZiIvPgogIDx0ZXh0IHg9Ijc4NiIgeT0iMjQwIiBjbGFzcz0iaCIgdHJhbnNmb3JtPSJyb3RhdGUoOTAgNzg2IDI0MCkiPmF1Y3VuIGNoZW1pbjwvdGV4dD4KCiAgPCEtLSBab25lIGhvcnMgZCdhdHRlaW50ZSAtLT4KICA8cmVjdCBjbGFzcz0iem9uZSIgeD0iODAwIiB5PSIyMCIgd2lkdGg9IjM3NiIgaGVpZ2h0PSI0OTAiIHJ4PSIxNCIvPgogIDxyZWN0IGZpbGw9IiMxRTg0NDkiIHg9IjgwMCIgeT0iMjAiIHdpZHRoPSIzNzYiIGhlaWdodD0iMzYiIHJ4PSIxNCIvPjxyZWN0IGZpbGw9IiMxRTg0NDkiIHg9IjgwMCIgeT0iNDAiIHdpZHRoPSIzNzYiIGhlaWdodD0iMTYiLz4KICA8dGV4dCB4PSI4MTYiIHk9IjQ0IiBjbGFzcz0idGFndCI+SE9SUyBEJ0FUVEVJTlRFIMK3IFNVUlZJVDwvdGV4dD4KCiAgPHJlY3QgY2xhc3M9Im9rIiB4PSI4MTgiIHk9IjcyIiB3aWR0aD0iMzQwIiBoZWlnaHQ9IjEyOCIgcng9IjEwIi8+CiAgPHRleHQgeD0iODM0IiB5PSI5OCIgY2xhc3M9ImgiPkNvcGllIGhvcnMgbGlnbmU8L3RleHQ+CiAgPHRleHQgeD0iODM0IiB5PSIxMjAiIGNsYXNzPSJ0Ij5kaXNxdWUgZMOpYnJhbmNow6kgYXByw6hzIGxhIGNvcGllLDwvdGV4dD4KICA8dGV4dCB4PSI4MzQiIHk9IjE0MCIgY2xhc3M9InQiPnJvdGF0aW9uIHBsYW5pZmnDqWUgKHBhcyDCqyBxdWFuZCBvbiB5IHBlbnNlIMK7KTwvdGV4dD4KICA8dGV4dCB4PSI4MzQiIHk9IjE2MCIgY2xhc3M9InQiPm91IGJhbmRlIChMVE8pIHJhbmfDqWUgaG9ycyBzaXRlPC90ZXh0PgogIDx0ZXh0IHg9IjgzNCIgeT0iMTg0IiBjbGFzcz0iZyI+cmllbiBuZSBwZXV0IGwnw6ljcmlyZTwvdGV4dD4KCiAgPHJlY3QgY2xhc3M9Im9rIiB4PSI4MTgiIHk9IjIxNCIgd2lkdGg9IjM0MCIgaGVpZ2h0PSIxMjgiIHJ4PSIxMCIvPgogIDx0ZXh0IHg9IjgzNCIgeT0iMjQwIiBjbGFzcz0iaCI+U3RvY2thZ2UgaW1tdWFibGU8L3RleHQ+CiAgPHRleHQgeD0iODM0IiB5PSIyNjIiIGNsYXNzPSJ0Ij52ZXJyb3VpbGxhZ2UgZCdvYmpldHMgKFMzIE9iamVjdCBMb2NrKSw8L3RleHQ+CiAgPHRleHQgeD0iODM0IiB5PSIyODIiIGNsYXNzPSJ0Ij5pbnN0YW50YW7DqXMgaW1tdWFibGVzIGQndW4gTkFTPC90ZXh0PgogIDx0ZXh0IHg9IjgzNCIgeT0iMzAyIiBjbGFzcz0idCI+csOpdGVudGlvbiBmaXjDqWUgOiAzMCBqb3VycywgcGFyIGV4ZW1wbGU8L3RleHQ+CiAgPHRleHQgeD0iODM0IiB5PSIzMjYiIGNsYXNzPSJnIj7DqWNyaXJlIG91aSwgZWZmYWNlciBub248L3RleHQ+CgogIDxyZWN0IGNsYXNzPSJvayIgeD0iODE4IiB5PSIzNTYiIHdpZHRoPSIzNDAiIGhlaWdodD0iMTM4IiByeD0iMTAiLz4KICA8dGV4dCB4PSI4MzQiIHk9IjM4MiIgY2xhc3M9ImgiPlNhdXZlZ2FyZGUgwqsgdGlyw6llIMK7PC90ZXh0PgogIDx0ZXh0IHg9IjgzNCIgeT0iNDA0IiBjbGFzcz0idCI+dW4gc2VydmV1ciBkZSBzYXV2ZWdhcmRlIGTDqWRpw6kgdmllbnQ8L3RleHQ+CiAgPHRleHQgeD0iODM0IiB5PSI0MjQiIGNsYXNzPSJ0Ij5jaGVyY2hlciBsZXMgZG9ubsOpZXMgOyBzZXMgaWRlbnRpZmlhbnRzPC90ZXh0PgogIDx0ZXh0IHg9IjgzNCIgeT0iNDQ0IiBjbGFzcz0idCI+c29udCBob3JzIGR1IGRvbWFpbmUsIGF2ZWMgZG91YmxlPC90ZXh0PgogIDx0ZXh0IHg9IjgzNCIgeT0iNDY0IiBjbGFzcz0idCI+YXV0aGVudGlmaWNhdGlvbjwvdGV4dD4KICA8dGV4dCB4PSI4MzQiIHk9IjQ4NCIgY2xhc3M9ImciPmxhIHByb2R1Y3Rpb24gbmUgbGUgdm9pdCBwYXM8L3RleHQ+CgogIDwhLS0gU3ludGjDqHNlIC0tPgogIDxyZWN0IHg9IjI0IiB5PSI1MzAiIHdpZHRoPSIxMTUyIiBoZWlnaHQ9IjEwOCIgcng9IjEyIiBmaWxsPSIjZmZmIiBzdHJva2U9IiMxNzIwMzMiIHN0cm9rZS13aWR0aD0iMiIvPgogIDxyZWN0IHg9IjI0IiB5PSI1MzAiIHdpZHRoPSIxMTUyIiBoZWlnaHQ9IjM0IiByeD0iMTIiIGZpbGw9IiMzNTY4RDQiLz48cmVjdCB4PSIyNCIgeT0iNTUwIiB3aWR0aD0iMTE1MiIgaGVpZ2h0PSIxNCIgZmlsbD0iIzM1NjhENCIvPgogIDx0ZXh0IHg9IjQyIiB5PSI1NTMiIGNsYXNzPSJ0YWd0Ij5VTkUgQ09QSUUgTkUgQ09NUFRFIFFVRSBTSSBFTExFIFNVUlZJVCDDgCBMJ0lOQ0lERU5UPC90ZXh0PgogIDx0ZXh0IHg9IjQyIiB5PSI1OTAiIGNsYXNzPSJoIj5Sw6hnbGUgMy0yLTEtMS0wPC90ZXh0PgogIDx0ZXh0IHg9IjE5MCIgeT0iNTkwIiBjbGFzcz0idCI+MyBjb3BpZXMgwrcgMiBzdXBwb3J0cyDCtyAxIGhvcnMgc2l0ZSDCtyA8dHNwYW4gZm9udC13ZWlnaHQ9IjcwMCI+MSBob3JzIGxpZ25lIG91IGltbXVhYmxlPC90c3Bhbj4gwrcgPHRzcGFuIGZvbnQtd2VpZ2h0PSI3MDAiPjAgZXJyZXVyPC90c3Bhbj4gYXUgZGVybmllciB0ZXN0IGRlIHJlc3RhdXJhdGlvbjwvdGV4dD4KICA8dGV4dCB4PSI0MiIgeT0iNjE4IiBjbGFzcz0idCI+UXVlc3Rpb24gw6AgcG9zZXIgw6AgY2hhcXVlIGNvcGllIDogwqsgbGUgY29tcHRlIHZvbMOpIHBldXQtaWwgbCfDqWNyaXJlIG91IGwnZWZmYWNlciA/IMK7IFNpIG91aSwgZWxsZSB0b21iZSBhdmVjIGxhIHByb2R1Y3Rpb24uPC90ZXh0Pgo8L3N2Zz4K" alt="Le compte compromis chiffre tout ce qu’il peut écrire ; seules les copies hors ligne, immuables ou tirées par un serveur dédié survivent." />
<figcaption aria-hidden="true">Le compte compromis chiffre tout ce qu’il
peut écrire ; seules les copies hors ligne, immuables ou tirées par un
serveur dédié survivent.</figcaption>
</figure>
</section>
<section id="les-solutions-du-marché" class="slide compare">
<h2>Les solutions du marché</h2>
<p>Aucun outil ne remplace la politique : qui peut écrire où, et qui
teste la restauration.</p>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Solution</th>
<th>Éditeur ou projet</th>
<th>Ce qui protège du rançongiciel</th>
</tr>
</thead>
<tbody>
<tr>
<td>Veeam Backup &amp; Replication</td>
<td>Veeam</td>
<td>dépôt Linux immuable, bande</td>
</tr>
<tr>
<td>Proxmox Backup Server</td>
<td>Proxmox</td>
<td>serveur dédié, sauvegarde tirée</td>
</tr>
<tr>
<td>Hyper Backup</td>
<td>Synology</td>
<td>instantanés immuables</td>
</tr>
<tr>
<td>restic, BorgBackup</td>
<td>logiciels libres</td>
<td>chiffrement, dépôt en ajout seul</td>
</tr>
<tr>
<td>Object Lock</td>
<td>AWS S3, OVHcloud, Scaleway</td>
<td>effacement interdit avant échéance</td>
</tr>
</tbody>
</table>
</section>
<section id="exercice-2-le-mercredi-du-rançongiciel" class="slide activity">
<h2>Exercice 2 — Le mercredi du rançongiciel</h2>
<p><strong>15 min · seul · sur papier · fiche P14</strong></p>
<p><strong>À produire :</strong> copie par copie, chiffrée ou non et
pourquoi ; la perte de données si l’on restaure la seule copie
restante.</p>
<ol type="1">
<li>Question 3, a à d.</li>
<li>Pour chaque copie : « le compte volé pouvait-il l’écrire ? »</li>
</ol>
</section>
<section id="recommander" class="slide">
<h2>Recommander</h2>
</section>
<section id="une-recommandation-quatre-éléments" class="slide compare">
<h2>Une recommandation, quatre éléments</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Élément</th>
<th>Question</th>
<th>Exemple tiré de « Serveur perdu »</th>
</tr>
</thead>
<tbody>
<tr>
<td>Faiblesse</td>
<td>quel fait constaté ?</td>
<td>l’échec de la copie n’est signalé nulle part</td>
</tr>
<tr>
<td>Risque</td>
<td>que peut-il arriver ?</td>
<td>une nuit sans sauvegarde inaperçue : RPO non tenu</td>
</tr>
<tr>
<td>Mesure</td>
<td>quelle action précise ?</td>
<td>vérifier l’empreinte, alerter en cas d’échec</td>
</tr>
<tr>
<td>Priorité</td>
<td>quand ?</td>
<td>1 : cette semaine</td>
</tr>
</tbody>
</table>
<p><strong>Pas une mesure :</strong> « sauvegarder plus », « sécuriser
le NAS ». Une mesure se vérifie.</p>
</section>
<section id="prioriser" class="slide concept">
<h2>Prioriser</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Priorité</th>
<th>Quand</th>
<th>Critères</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>1</strong></td>
<td>cette semaine</td>
<td>le risque est grave et déjà réalisé, ou sans aucune protection ; la
mesure est rapide</td>
</tr>
<tr>
<td><strong>2</strong></td>
<td>ce trimestre</td>
<td>améliore une protection qui existe ; demande un achat, une
procédure, une formation</td>
</tr>
</tbody>
</table>
<p>Classer d’abord ce qui rend la <strong>restauration possible</strong>
(une copie qui survit), puis ce qui réduit la <strong>perte</strong>
(RPO), puis ce qui accélère la <strong>reprise</strong> (RTO).</p>
</section>
<section id="exercice-3-recommander" class="slide activity">
<h2>Exercice 3 — Recommander</h2>
<p><strong>20 min · seul · sur papier · fiche P14</strong></p>
<p><strong>À produire :</strong> le tableau de cinq faiblesses (risque,
mesure, priorité), puis la note de 6 à 8 lignes à la directrice.</p>
<ol type="1">
<li>Question 4 : chaque ligne s’appuie sur un fait du document A ou
C.</li>
<li>Note : ce qui n’est pas protégé, ce que l’attaque a montré, trois
mesures dans l’ordre.</li>
</ol>
</section>
<section id="restitution-laudit" class="slide question">
<h2>Restitution — L’audit</h2>
<ul>
<li>Quel besoin du document B la politique couvre-t-elle vraiment ?</li>
<li>Pourquoi les sauvegardes du NAS sont-elles tombées avec le reste
?</li>
<li>Vos trois priorités, dans l’ordre, chacune reliée à un fait du
document C.</li>
</ul>
</section>
<section id="à-retenir" class="slide summary">
<h2>À retenir</h2>
<ol type="1">
<li>Une politique répond pour chaque donnée à : quoi, quand, où, combien
de temps, qui, comment restaurer.</li>
<li>Les besoins (RPO, RTO) viennent du métier ; la perte maximale est
l’intervalle entre deux copies réussies et stockées ailleurs.</li>
<li>RAID, synchronisation, copie sur le même serveur ne sont pas des
sauvegardes.</li>
<li>Un rançongiciel détruit d’abord les sauvegardes joignables : une
copie hors ligne ou immuable est indispensable.</li>
<li>Une recommandation : faiblesse, risque, mesure vérifiable,
priorité.</li>
</ol>
</section>
