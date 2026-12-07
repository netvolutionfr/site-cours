<section id="restaurer-mesurer-survivre" class="slide title">
<h2>Restaurer, mesurer, survivre</h2>
<h3 id="sauvegarde-rpo-et-rto-rançongiciel">Sauvegarde, RPO et RTO,
rançongiciel</h3>
</section>
<section id="objectifs" class="slide concept">
<h2>Objectifs</h2>
<ul>
<li><strong>Choisir</strong> une sauvegarde exploitable en comparant les
empreintes.</li>
<li><strong>Mesurer</strong> un RPO et un RTO à partir des bons
instants, et les comparer aux objectifs.</li>
<li><strong>Auditer</strong> une politique de sauvegarde face à un
rançongiciel et hiérarchiser les corrections.</li>
</ul>
<p><strong>Prérequis :</strong> le service de novembre (Nginx en proxy
inverse HTTPS, conteneurs, DNS). Aucune VM aujourd’hui : toutes les
données sont dans les fiches.</p>
</section>
<section id="une-sauvegarde-jamais-restaurée-à-quoi-sert-elle" class="slide concept">
<h2>Une sauvegarde jamais restaurée, à quoi sert-elle ?</h2>
<p>Une <strong>sauvegarde</strong> est une copie ; une
<strong>restauration</strong> remet le service en état. Seule la seconde
intéresse les utilisateurs : une sauvegarde n’existe vraiment
qu’<strong>après</strong> une restauration réussie.</p>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>On croit avoir…</th>
<th>…mais en réalité</th>
<th>Ce qui l’aurait montré</th>
</tr>
</thead>
<tbody>
<tr>
<td>une sauvegarde chaque nuit</td>
<td>la copie a échoué en silence</td>
<td>une alerte sur échec</td>
</tr>
<tr>
<td>une archive complète</td>
<td>elle est tronquée</td>
<td>une relecture, un test de restauration</td>
</tr>
<tr>
<td>une copie hors site</td>
<td>elle date de deux mois</td>
<td>une rotation planifiée</td>
</tr>
<tr>
<td>tout ce qu’il faut</td>
<td>les certificats manquent</td>
<td>une restauration sur machine vierge</td>
</tr>
</tbody>
</table>
</section>
<section id="rpo-et-rto" class="slide definition">
<h2>RPO et RTO</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th></th>
<th>RPO — <em>Recovery Point Objective</em></th>
<th>RTO — <em>Recovery Time Objective</em></th>
</tr>
</thead>
<tbody>
<tr>
<td>Question</td>
<td>Combien de <strong>données</strong> peut-on perdre ?</td>
<td>Combien de <strong>temps</strong> le service peut-il s’arrêter
?</td>
</tr>
<tr>
<td>Se règle par</td>
<td>la fréquence des sauvegardes, la réplication</td>
<td>la procédure de reprise, le matériel prêt, l’automatisation</td>
</tr>
<tr>
<td>Fixé par</td>
<td>le métier, avant l’incident</td>
<td>le métier, avant l’incident</td>
</tr>
<tr>
<td>Mesuré</td>
<td>de la dernière sauvegarde exploitable à la perte</td>
<td>du début de l’interruption au service vérifié</td>
</tr>
</tbody>
</table>
<p>L’<strong>objectif</strong> se décide à l’avance ; la
<strong>mesure</strong> se fait après l’incident. On compare les
deux.</p>
</section>
<section id="des-objectifs-très-différents-selon-lactivité" class="slide compare">
<h2>Des objectifs très différents selon l’activité</h2>
<p>Plus l’objectif est court, plus il coûte : on ne protège pas tout au
même niveau.</p>
<table>
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<thead>
<tr>
<th>Activité</th>
<th>RPO visé</th>
<th>RTO visé</th>
<th>Moyens typiques</th>
</tr>
</thead>
<tbody>
<tr>
<td>Paiement en ligne</td>
<td>secondes</td>
<td>minutes</td>
<td>réplication, second site actif</td>
</tr>
<tr>
<td>Boutique en ligne</td>
<td>15 min à 1 h</td>
<td>1 à 4 h</td>
<td>sauvegardes fréquentes</td>
</tr>
<tr>
<td>Site vitrine</td>
<td>24 h</td>
<td>1 jour</td>
<td>sauvegarde nocturne</td>
</tr>
<tr>
<td>Comptabilité close</td>
<td>1 semaine</td>
<td>plusieurs jours</td>
<td>hebdomadaire, hors site</td>
</tr>
</tbody>
</table>
</section>
<section id="mesurer-à-partir-des-bons-instants" class="slide full-image">
<h2>Mesurer à partir des bons instants</h2>
<figure>
<img role="img" aria-label="Frise d’un incident : RPO de la dernière sauvegarde exploitable à la panne, RTO de la panne au service vérifié de l’extérieur." src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDY2MCIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9InRpdGxlIGRlc2MiPgogIDx0aXRsZSBpZD0idGl0bGUiPlJQTyBldCBSVE8gbWVzdXLDqXMgOiBjaG9pc2lyIGxlcyBib25zIGluc3RhbnRzIHN1ciBsYSBmcmlzZSBkJ3VuIGluY2lkZW50PC90aXRsZT4KICA8ZGVzYyBpZD0iZGVzYyI+RXhlbXBsZSA6IHVuIHNlcnZldXIgZGUgcsOpc2VydmF0aW9uIHBlcmQgc29uIGRpc3F1ZSBsZSBtYXJkaSDDoCAwOTozMC4gTGEgZGVybmnDqHJlIHNhdXZlZ2FyZGUgZXhwbG9pdGFibGUgZGF0ZSBkdSBsdW5kaSDDoCAyMjowMCA6IGxlIFJQTyBtZXN1csOpIHZhIGRlIDIyOjAwIMOgIDA5OjMwLCBzb2l0IDExIGggMzAgZCfDqWNyaXR1cmVzIHBlcmR1ZXMuIEwnaW50ZXJydXB0aW9uIGNvbW1lbmNlIMOgIDA5OjMwIGV0IHNlIHRlcm1pbmUgw6AgMTI6NDAsIHF1YW5kIGxlIHNlcnZpY2UgZXN0IHbDqXJpZmnDqSBkZXB1aXMgbCdleHTDqXJpZXVyIDogUlRPIG1lc3Vyw6kgZGUgMyBoIDEwLiBMZSB0ZXN0IGxvY2FsIGRlIDEyOjAwIG5lIHByb3V2ZSBxdWUgbCdhcHBsaWNhdGlvbiA7IGxhIGNsw7R0dXJlIGFkbWluaXN0cmF0aXZlIGRlIDEzOjMwIG4nZXN0IHBhcyBsYSBmaW4gZGUgbCdpbnRlcnJ1cHRpb24uIExlcyBkZXV4IG1lc3VyZXMgc2UgY29tcGFyZW50IGF1eCBvYmplY3RpZnMgZml4w6lzIMOgIGwnYXZhbmNlLCBpY2kgMjQgaCBldCA0IGguPC9kZXNjPgogIDxkZWZzPgogICAgPG1hcmtlciBpZD0iYWkiIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjgiIG1hcmtlckhlaWdodD0iOCIgb3JpZW50PSJhdXRvIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiMxNzIwMzMiLz48L21hcmtlcj4KICA8L2RlZnM+CiAgPHN0eWxlPgogICAgLmh7Zm9udDo3MDAgMTdweCBBcmlhbCxzYW5zLXNlcmlmO2ZpbGw6IzE3MjAzM30KICAgIC50e2ZvbnQ6NTAwIDE0cHggQXJpYWwsc2Fucy1zZXJpZjtmaWxsOiMzYzRiNWN9CiAgICAudG17Zm9udDo3MDAgMTVweCBtb25vc3BhY2U7ZmlsbDojMTcyMDMzfQogICAgLmJpZ3tmb250OjcwMCAyMnB4IEFyaWFsLHNhbnMtc2VyaWZ9CiAgICAudGFndHtmb250OjcwMCAxNHB4IEFyaWFsLHNhbnMtc2VyaWY7ZmlsbDojZmZmfQogICAgLmd7Zm9udDo3MDAgMTRweCBBcmlhbCxzYW5zLXNlcmlmO2ZpbGw6IzFFODQ0OX0KICAgIC5iYWR7Zm9udDo3MDAgMTRweCBBcmlhbCxzYW5zLXNlcmlmO2ZpbGw6I0Q5NUM1OX0KICAgIC5hbWJ7Zm9udDo3MDAgMTRweCBBcmlhbCxzYW5zLXNlcmlmO2ZpbGw6I0IzNkIxMn0KICA8L3N0eWxlPgogIDxyZWN0IHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjY2MCIgZmlsbD0iI0Y3RjhGQSIvPgoKICA8IS0tIEJhbmRlYXV4IFJQTyAvIFJUTyAtLT4KICA8cmVjdCB4PSIxMTAiIHk9IjQwIiB3aWR0aD0iMzYwIiBoZWlnaHQ9IjkyIiByeD0iMTAiIGZpbGw9IiNGQkVDRUMiIHN0cm9rZT0iI0Q5NUM1OSIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTI4IiB5PSI3MiIgY2xhc3M9ImJpZyIgZmlsbD0iI0Q5NUM1OSI+UlBPIG1lc3Vyw6kgOiAxMSBoIDMwPC90ZXh0PgogIDx0ZXh0IHg9IjEyOCIgeT0iOTgiIGNsYXNzPSJ0Ij7DqWNyaXR1cmVzIHBlcmR1ZXMgOiByw6lzZXJ2YXRpb25zPC90ZXh0PgogIDx0ZXh0IHg9IjEyOCIgeT0iMTE4IiBjbGFzcz0idCI+ZHUgbHVuZGkgc29pciBldCBkdSBtYXJkaSBtYXRpbjwvdGV4dD4KICA8cmVjdCB4PSI0NzAiIHk9IjQwIiB3aWR0aD0iNDkwIiBoZWlnaHQ9IjkyIiByeD0iMTAiIGZpbGw9IiNGREYzRTYiIHN0cm9rZT0iI0U0OUEzOCIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iNDg4IiB5PSI3MiIgY2xhc3M9ImJpZyIgZmlsbD0iI0IzNkIxMiI+UlRPIG1lc3Vyw6kgOiAzIGggMTA8L3RleHQ+CiAgPHRleHQgeD0iNDg4IiB5PSI5OCIgY2xhc3M9InQiPnNlcnZpY2UgaW50ZXJyb21wdSBwb3VyIGxlcyBjbGllbnRzIDo8L3RleHQ+CiAgPHRleHQgeD0iNDg4IiB5PSIxMTgiIGNsYXNzPSJ0Ij5kZSBsYSBwYW5uZSBhdSBzZXJ2aWNlIHbDqXJpZmnDqSBkZSBsJ2V4dMOpcmlldXI8L3RleHQ+CiAgPHBhdGggZD0iTTExMCAxMzQgTDExMCAyMzIgTTQ3MCAxMzQgTDQ3MCAyMzIgTTk2MCAxMzQgTDk2MCAyMzIiIHN0cm9rZT0iIzE3MjAzMyIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1kYXNoYXJyYXk9IjUgNSIvPgoKICA8IS0tIEF4ZSAtLT4KICA8cGF0aCBkPSJNNjAgMzAwIEwxMTUwIDMwMCIgc3Ryb2tlPSIjMTcyMDMzIiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYWkpIi8+CiAgPHJlY3QgeD0iMzAxIiB5PSIyOTIiIHdpZHRoPSIzMCIgaGVpZ2h0PSIxNiIgZmlsbD0iI0Y3RjhGQSIvPgogIDxwYXRoIGQ9Ik0zMDAgMjg1IEwzMTQgMzE1IE0zMTggMjg1IEwzMzIgMzE1IiBzdHJva2U9IiMxNzIwMzMiIHN0cm9rZS13aWR0aD0iMi41Ii8+CiAgPHRleHQgeD0iMjUwIiB5PSIzMzUiIGNsYXNzPSJ0Ij5sYSBudWl0PC90ZXh0PgoKICA8IS0tIMOJdsOpbmVtZW50cyAtLT4KICA8Y2lyY2xlIGN4PSIxMTAiIGN5PSIzMDAiIHI9IjExIiBmaWxsPSIjMUU4NDQ5Ii8+CiAgPHRleHQgeD0iNzAiIHk9IjI1MiIgY2xhc3M9InRtIj5sdW4uIDIyOjAwPC90ZXh0PgogIDx0ZXh0IHg9IjcwIiB5PSIzNzIiIGNsYXNzPSJnIj5EZXJuacOocmUgc2F1dmVnYXJkZTwvdGV4dD4KICA8dGV4dCB4PSI3MCIgeT0iMzkyIiBjbGFzcz0iZyI+ZXhwbG9pdGFibGU8L3RleHQ+CiAgPHRleHQgeD0iNzAiIHk9IjQxMiIgY2xhc3M9InQiPihpbnTDqGdyZSwgcmVzdGF1cmFibGUpPC90ZXh0PgoKICA8Y2lyY2xlIGN4PSI0NzAiIGN5PSIzMDAiIHI9IjExIiBmaWxsPSIjRDk1QzU5Ii8+CiAgPHRleHQgeD0iNDIwIiB5PSIyNTIiIGNsYXNzPSJ0bSI+bWFyLiAwOTozMDwvdGV4dD4KICA8dGV4dCB4PSI0MjAiIHk9IjM3MiIgY2xhc3M9ImJhZCI+UGFubmUgOiBkaXNxdWUgcGVyZHU8L3RleHQ+CiAgPHRleHQgeD0iNDIwIiB5PSIzOTIiIGNsYXNzPSJ0Ij5maW4gZHUgUlBPLDwvdGV4dD4KICA8dGV4dCB4PSI0MjAiIHk9IjQxMiIgY2xhc3M9InQiPmTDqWJ1dCBkdSBSVE88L3RleHQ+CgogIDxjaXJjbGUgY3g9IjYxMCIgY3k9IjMwMCIgcj0iOCIgZmlsbD0iIzM1NjhENCIvPgogIDx0ZXh0IHg9IjU4NSIgeT0iMjgyIiBjbGFzcz0idG0iPjEwOjE1PC90ZXh0PgogIDx0ZXh0IHg9IjU3NSIgeT0iMzQwIiBjbGFzcz0idCI+ZMOpY2lzaW9uIDo8L3RleHQ+CiAgPHRleHQgeD0iNTc1IiB5PSIzNTgiIGNsYXNzPSJ0Ij5yZXN0YXVyZXI8L3RleHQ+CgogIDxjaXJjbGUgY3g9IjczMCIgY3k9IjMwMCIgcj0iOCIgZmlsbD0iIzM1NjhENCIvPgogIDx0ZXh0IHg9IjcwNSIgeT0iMjgyIiBjbGFzcz0idG0iPjExOjMwPC90ZXh0PgogIDx0ZXh0IHg9IjY5MCIgeT0iNDQwIiBjbGFzcz0idCI+YXJjaGl2ZSByZXN0YXVyw6llLDwvdGV4dD4KICA8dGV4dCB4PSI2OTAiIHk9IjQ1OCIgY2xhc3M9InQiPmVtcHJlaW50ZSB2w6lyaWZpw6llPC90ZXh0PgogIDxwYXRoIGQ9Ik03MzAgMzEwIEw3MzAgNDI0IiBzdHJva2U9IiMzNTY4RDQiIHN0cm9rZS13aWR0aD0iMS41Ii8+CgogIDxjaXJjbGUgY3g9Ijg1MCIgY3k9IjMwMCIgcj0iOCIgZmlsbD0iI0U0OUEzOCIvPgogIDx0ZXh0IHg9IjgyNSIgeT0iMjgyIiBjbGFzcz0idG0iPjEyOjAwPC90ZXh0PgogIDx0ZXh0IHg9IjgxNSIgeT0iMzQwIiBjbGFzcz0iYW1iIj50ZXN0IGxvY2FsIE9LPC90ZXh0PgogIDx0ZXh0IHg9IjgxNSIgeT0iMzU4IiBjbGFzcz0idCI+4omgIHNlcnZpY2UgcmVuZHU8L3RleHQ+CgogIDxjaXJjbGUgY3g9Ijk2MCIgY3k9IjMwMCIgcj0iMTEiIGZpbGw9IiMxRTg0NDkiLz4KICA8dGV4dCB4PSI5MzUiIHk9IjI1MiIgY2xhc3M9InRtIj4xMjo0MDwvdGV4dD4KICA8dGV4dCB4PSI5MzUiIHk9IjQ0MCIgY2xhc3M9ImciPlNlcnZpY2UgdsOpcmlmacOpPC90ZXh0PgogIDx0ZXh0IHg9IjkzNSIgeT0iNDU4IiBjbGFzcz0iZyI+ZGVwdWlzIGwnZXh0w6lyaWV1cjwvdGV4dD4KICA8dGV4dCB4PSI5MzUiIHk9IjQ3OCIgY2xhc3M9InQiPmZpbiBkdSBSVE88L3RleHQ+CiAgPHBhdGggZD0iTTk2MCAzMTIgTDk2MCA0MjQiIHN0cm9rZT0iIzFFODQ0OSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KCiAgPGNpcmNsZSBjeD0iMTA4MCIgY3k9IjMwMCIgcj0iOCIgZmlsbD0iIzhBOTZBOCIvPgogIDx0ZXh0IHg9IjEwNTUiIHk9IjI4MiIgY2xhc3M9InRtIj4xMzozMDwvdGV4dD4KICA8dGV4dCB4PSIxMDQwIiB5PSIzNDAiIGNsYXNzPSJ0Ij5jbMO0dHVyZTwvdGV4dD4KICA8dGV4dCB4PSIxMDQwIiB5PSIzNTgiIGNsYXNzPSJ0Ij5hZG1pbmlzdHJhdGl2ZTwvdGV4dD4KICA8dGV4dCB4PSIxMDQwIiB5PSIzNzYiIGNsYXNzPSJhbWIiPuKJoCBmaW4gZCdpbmNpZGVudDwvdGV4dD4KCiAgPCEtLSBTeW50aMOoc2UgLS0+CiAgPHJlY3QgeD0iNDAiIHk9IjUxMCIgd2lkdGg9IjExMjAiIGhlaWdodD0iMTI2IiByeD0iMTIiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzE3MjAzMyIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHJlY3QgeD0iNDAiIHk9IjUxMCIgd2lkdGg9IjExMjAiIGhlaWdodD0iMzQiIHJ4PSIxMiIgZmlsbD0iIzFFODQ0OSIvPjxyZWN0IHg9IjQwIiB5PSI1MzAiIHdpZHRoPSIxMTIwIiBoZWlnaHQ9IjE0IiBmaWxsPSIjMUU4NDQ5Ii8+CiAgPHRleHQgeD0iNTgiIHk9IjUzMyIgY2xhc3M9InRhZ3QiPkxFUyBCT05TIElOU1RBTlRTPC90ZXh0PgogIDx0ZXh0IHg9IjU4IiB5PSI1NzAiIGNsYXNzPSJoIj5SUE88L3RleHQ+CiAgPHRleHQgeD0iMTEwIiB5PSI1NzAiIGNsYXNzPSJ0Ij5kZSBsYSBkZXJuacOocmUgc2F1dmVnYXJkZSA8dHNwYW4gZm9udC13ZWlnaHQ9IjcwMCI+ZXhwbG9pdGFibGU8L3RzcGFuPiAocGFzIGxhIGRlcm5pw6hyZSBsYW5jw6llKSBqdXNxdSfDoCBsYSBwZXJ0ZSBkZXMgZG9ubsOpZXMuPC90ZXh0PgogIDx0ZXh0IHg9IjU4IiB5PSI1OTYiIGNsYXNzPSJoIj5SVE88L3RleHQ+CiAgPHRleHQgeD0iMTEwIiB5PSI1OTYiIGNsYXNzPSJ0Ij5kdSBkw6lidXQgZGUgbCdpbnRlcnJ1cHRpb24ganVzcXUnYXUgc2VydmljZSA8dHNwYW4gZm9udC13ZWlnaHQ9IjcwMCI+cmVuZHUgYXV4IHV0aWxpc2F0ZXVycyBldCB2w6lyaWZpw6k8L3RzcGFuPiAocGFzIGxlIHRlc3QgbG9jYWwsIHBhcyBsYSBjbMO0dHVyZSkuPC90ZXh0PgogIDx0ZXh0IHg9IjU4IiB5PSI2MjIiIGNsYXNzPSJ0Ij5QdWlzIGNvbXBhcmVyIGF1eCBvYmplY3RpZnMgZml4w6lzIMOgIGwnYXZhbmNlIDogaWNpIFJQTyAyNCBoIGV0IFJUTyA0IGgsIDx0c3BhbiBjbGFzcz0iZyI+dG91cyBkZXV4IHRlbnVzPC90c3Bhbj4uPC90ZXh0Pgo8L3N2Zz4K" alt="Frise d’un incident : RPO de la dernière sauvegarde exploitable à la panne, RTO de la panne au service vérifié de l’extérieur." />
<figcaption aria-hidden="true">Frise d’un incident : RPO de la dernière
sauvegarde exploitable à la panne, RTO de la panne au service vérifié de
l’extérieur.</figcaption>
</figure>
</section>
<section id="vérifier-lintégrité-dune-archive" class="slide terminal">
<h2>Vérifier l’intégrité d’une archive</h2>
<pre class="text"><code># au moment de la sauvegarde, sur le serveur
$ sha256sum site-2026-10-05.tar.gz &gt;&gt; manifeste.sha256&#10;
# après téléchargement, avant de restaurer
$ sha256sum -c manifeste.sha256
site-2026-10-05.tar.gz: OK
site-2026-10-06.tar.gz: FAILED</code></pre>
<p>Un seul bit différent change toute l’empreinte. On compare
<strong>avant</strong> de restaurer : restaurer une archive abîmée fait
perdre du temps, donc du RTO.</p>
</section>
<section id="exercice-1-serveur-perdu" class="slide activity">
<h2>Exercice 1 — Serveur perdu</h2>
<p><strong>45 min · seul · sur papier · fiche P12</strong></p>
<p><strong>À produire :</strong> l’archive choisie, le RPO et le RTO
calculés et comparés aux objectifs, le tableau de reprise avec une
preuve par étape.</p>
<ol type="1">
<li>Questions 1 à 4. Ceux qui ont commencé chez eux comparent d’abord
avec un voisin.</li>
<li>Chaque durée s’appuie sur deux heures <strong>du document
C</strong>, nommées.</li>
<li>Une étape sans preuve (« c’est fait ») ne compte pas.</li>
</ol>
</section>
<section id="restitution-serveur-perdu" class="slide question">
<h2>Restitution — Serveur perdu</h2>
<ul>
<li>Quelle archive, et quelle ligne du document B le prouve ?</li>
<li>RPO : à partir de quelle heure ? RTO : jusqu’à quelle heure, et
pourquoi pas 16:05 ?</li>
<li>Tableau de reprise : l’ordre, et la preuve de chaque étape.</li>
</ul>
</section>
<section id="et-si-la-panne-était-une-attaque" class="slide">
<h2>Et si la panne était une attaque ?</h2>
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
<section id="exercice-2-auditer-une-politique-de-sauvegarde" class="slide activity">
<h2>Exercice 2 — Auditer une politique de sauvegarde</h2>
<p><strong>40 min · seul · sur papier · fiche P14</strong></p>
<p><strong>À produire :</strong> les trois besoins comparés à la
politique, le comptage 3-2-1, le tableau des cinq faiblesses (risque,
mesure, priorité).</p>
<ol type="1">
<li>Questions 1 et 2 : besoins contre politique, règle 3-2-1.</li>
<li>Question 3 : le mercredi du rançongiciel, copie par copie.</li>
<li>Question 4, puis la note à la directrice si le temps le permet.</li>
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
<li>Une sauvegarde ne vaut que par une restauration réussie ;
l’empreinte se compare avant de restaurer.</li>
<li>RPO : de la dernière sauvegarde <strong>exploitable</strong> à la
perte. RTO : jusqu’au service <strong>vérifié</strong> côté
utilisateur.</li>
<li>Un objectif se fixe à l’avance avec le métier ; la mesure se compare
à lui.</li>
<li>Un rançongiciel chiffre tout ce que le compte volé peut écrire,
sauvegardes comprises.</li>
<li>3-2-1-1-0 : une copie hors ligne ou immuable, et zéro erreur au
dernier test de restauration.</li>
</ol>
</section>
