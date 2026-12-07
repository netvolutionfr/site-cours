<section id="serveur-perdu-restaurer-et-mesurer" class="slide title">
<h2>Serveur perdu : restaurer et mesurer</h2>
<h3 id="sauvegarde-intégrité-rpo-et-rto">Sauvegarde, intégrité, RPO et
RTO</h3>
</section>
<section id="objectifs" class="slide concept">
<h2>Objectifs</h2>
<ul>
<li><strong>Choisir</strong> une sauvegarde exploitable en comparant les
empreintes.</li>
<li><strong>Mesurer</strong> un RPO et un RTO à partir des bons
instants, et les comparer aux objectifs.</li>
<li><strong>Ordonner</strong> une procédure de reprise en prouvant la
fin de chaque étape.</li>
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
<section id="exercice-serveur-perdu" class="slide activity">
<h2>Exercice — Serveur perdu</h2>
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
<li>Une procédure de reprise se prouve étape par étape : une commande ou
un constat pour chacune.</li>
</ol>
</section>
