<section id="sauvegarde-terminée-vraiment" class="slide title">
<h2>Sauvegarde terminée… vraiment ?</h2>
<h3 id="auditer-un-script-de-sauvegarde-et-sa-copie-distante">Auditer un
script de sauvegarde et sa copie distante</h3>
</section>
<section id="objectifs" class="slide concept">
<h2>Objectifs</h2>
<ul>
<li><strong>Prouver</strong> par les traces quelles sauvegardes sont
exploitables, sans se fier au message « terminée ».</li>
<li><strong>Expliquer</strong> pourquoi une copie distante synchronisée
propage la perte ou le chiffrement.</li>
<li><strong>Corriger</strong> un script : arrêt sur erreur, relecture de
l’archive, chiffrement, copie non destructive.</li>
</ul>
<p><strong>Prérequis :</strong> <code>tar</code>, empreinte SHA-256,
règle 3-2-1, RPO (activité d’hier). Aucune VM : lecture et diagnostic
sur papier.</p>
</section>
<section id="hier-le-serveur-perdu" class="slide question">
<h2>Hier, le serveur perdu</h2>
<ul>
<li>Pourquoi l’archive du 19/11 était-elle inutilisable ?</li>
<li>À quelle heure le problème était-il visible, et dans quelle trace
?</li>
<li>Qui aurait dû s’en apercevoir… et comment, sans lire le journal
chaque matin ?</li>
</ul>
</section>
<section id="le-code-de-retour" class="slide terminal">
<h2>Le code de retour</h2>
<p>Toute commande se termine par un code : <code>0</code> si elle a
réussi, autre chose sinon. <code>$?</code> le donne.</p>
<pre class="text"><code>$ cp rapport.pdf /mnt/usb/
cp: impossible de créer &#39;/mnt/usb/rapport.pdf&#39;:
  Aucun fichier ou dossier de ce nom
$ echo $?
1
$ ls /etc/nginx &gt; /dev/null
$ echo $?
0</code></pre>
<p>C’est le code, pas le texte affiché, qu’un script peut tester.</p>
</section>
<section id="un-script-continue-après-une-erreur" class="slide code">
<h2>Un script continue après une erreur</h2>
<div class="sourceCode" id="cb2"><pre class="sourceCode bash"><code class="sourceCode bash"><span id="cb2-1"><a href="#cb2-1" aria-hidden="true" tabindex="-1"></a><span class="co">#!/bin/bash</span></span>
<span id="cb2-2"><a href="#cb2-2" aria-hidden="true" tabindex="-1"></a><span class="fu">cp</span> rapport.pdf /mnt/usb/</span>
<span id="cb2-3"><a href="#cb2-3" aria-hidden="true" tabindex="-1"></a><span class="bu">echo</span> <span class="st">&quot;copie réussie&quot;</span></span></code></pre></div>
<p>Si <code>/mnt/usb</code> n’est pas monté, <code>cp</code> échoue… et
le script affiche quand même « copie réussie » : Bash <strong>passe à la
ligne suivante</strong>.</p>
<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr>
<th>Pour l’arrêter</th>
<th>Effet</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>set -e</code></td>
<td>quitter au premier échec, à partir de cette ligne</td>
</tr>
<tr>
<td><code>set -o pipefail</code></td>
<td>un échec dans un enchaînement de commandes compte aussi</td>
</tr>
<tr>
<td><code>trap &#39;…&#39; ERR</code></td>
<td>agir au moment de l’échec : journal, alerte</td>
</tr>
</tbody>
</table>
</section>
<section id="planifier-avec-cron" class="slide concept">
<h2>Planifier avec cron</h2>
<p>Une ligne de <code>/etc/cron.d/</code> : cinq champs de date,
l’utilisateur, la commande. Exemple :
<code>15 3 * * 1-5 root /usr/local/sbin/export.sh</code></p>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Champ</th>
<th>Valeurs</th>
<th>Dans l’exemple</th>
</tr>
</thead>
<tbody>
<tr>
<td>minute</td>
<td>0–59</td>
<td>15</td>
</tr>
<tr>
<td>heure</td>
<td>0–23</td>
<td>3</td>
</tr>
<tr>
<td>jour du mois</td>
<td>1–31</td>
<td><code>*</code> : tous</td>
</tr>
<tr>
<td>mois</td>
<td>1–12</td>
<td><code>*</code> : tous</td>
</tr>
<tr>
<td>jour de la semaine</td>
<td>0–7 (0 et 7 = dimanche)</td>
<td>1-5 : du lundi au vendredi</td>
</tr>
</tbody>
</table>
<p>Les erreurs partent par courriel… dans une boîte locale que personne
ne lit.</p>
</section>
<section id="créer-une-archive-puis-la-relire" class="slide terminal">
<h2>Créer une archive, puis la relire</h2>
<pre class="text"><code>$ tar czf site.tar.gz /etc/nginx /srv/site
$ tar tzf site.tar.gz &gt; /dev/null &amp;&amp; echo lisible
lisible&#10;
$ tar tzf site-tronquee.tar.gz &gt; /dev/null
gzip: stdin: unexpected end of file
tar: Child returned status 1</code></pre>
<p><code>tar tzf</code> relit <strong>toute</strong> l’archive : elle
échoue si l’archive est incomplète. Une taille « normale » est un indice
; la relecture, puis la restauration, sont des preuves.</p>
</section>
<section id="rclone-copy-ou-rclone-sync" class="slide compare">
<h2><code>rclone copy</code> ou <code>rclone sync</code> ?</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>En local, ce matin…</th>
<th><code>rclone copy</code></th>
<th><code>rclone sync</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>une nouvelle archive</td>
<td>envoyée</td>
<td>envoyée</td>
</tr>
<tr>
<td>une archive remplacée par un fichier vide</td>
<td>le fichier vide remplace la copie distante</td>
<td>le fichier vide remplace la copie distante</td>
</tr>
<tr>
<td>une archive supprimée en local</td>
<td><strong>conservée</strong> à distance</td>
<td><strong>supprimée</strong> à distance</td>
</tr>
<tr>
<td>Historique distant</td>
<td>s’accumule (à purger à part)</td>
<td>jamais plus long que le local</td>
</tr>
</tbody>
</table>
<p>Même <code>copy</code> ne protège pas d’un fichier abîmé : seuls le
<strong>versionnement</strong> ou le <strong>verrouillage</strong> des
objets gardent l’ancienne version.</p>
</section>
<section id="les-outils-de-sauvegarde-sous-linux" class="slide compare">
<h2>Les outils de sauvegarde sous Linux</h2>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr>
<th>Outil</th>
<th>Rôle</th>
<th>Vérification intégrée</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>tar</code> + <code>rclone</code> + cron</td>
<td>script maison</td>
<td>aucune : à écrire soi-même</td>
</tr>
<tr>
<td>restic</td>
<td>chiffrée, dédupliquée, S3 ou SFTP</td>
<td><code>restic check</code></td>
</tr>
<tr>
<td>BorgBackup</td>
<td>chiffrée, dédupliquée, dépôt SSH</td>
<td><code>borg check</code></td>
</tr>
<tr>
<td>Proxmox Backup Server</td>
<td>VM et conteneurs, serveur dédié</td>
<td>vérification planifiée</td>
</tr>
<tr>
<td>Bareos (issu de Bacula)</td>
<td>entreprise, bandes, catalogue</td>
<td>travaux de vérification</td>
</tr>
</tbody>
</table>
<p>Un script maison doit faire lui-même ce que ces outils font par
défaut.</p>
</section>
<section id="le-script-à-auditer" class="slide code">
<h2>Le script à auditer</h2>
<div class="sourceCode" id="cb4"><pre class="sourceCode bash"><code class="sourceCode bash"><span id="cb4-1"><a href="#cb4-1" aria-hidden="true" tabindex="-1"></a><span class="co">#!/bin/bash</span></span>
<span id="cb4-2"><a href="#cb4-2" aria-hidden="true" tabindex="-1"></a><span class="va">DATE</span><span class="op">=</span><span class="va">$(</span><span class="fu">date</span> +%F<span class="va">)</span></span>
<span id="cb4-3"><a href="#cb4-3" aria-hidden="true" tabindex="-1"></a><span class="va">ARCHIVE</span><span class="op">=</span>/var/backups/service-<span class="va">$DATE</span>.tar.gz</span>
<span id="cb4-4"><a href="#cb4-4" aria-hidden="true" tabindex="-1"></a></span>
<span id="cb4-5"><a href="#cb4-5" aria-hidden="true" tabindex="-1"></a><span class="fu">tar</span> czf <span class="st">&quot;</span><span class="va">$ARCHIVE</span><span class="st">&quot;</span> /etc/nginx /etc/letsencrypt /srv/app/data</span>
<span id="cb4-6"><a href="#cb4-6" aria-hidden="true" tabindex="-1"></a><span class="fu">sha256sum</span> <span class="st">&quot;</span><span class="va">$ARCHIVE</span><span class="st">&quot;</span> <span class="op">&gt;</span> <span class="st">&quot;</span><span class="va">$ARCHIVE</span><span class="st">.sha256&quot;</span></span>
<span id="cb4-7"><a href="#cb4-7" aria-hidden="true" tabindex="-1"></a><span class="ex">rclone</span> sync /var/backups objets:sauvegardes-sisr0</span>
<span id="cb4-8"><a href="#cb4-8" aria-hidden="true" tabindex="-1"></a><span class="fu">find</span> /var/backups <span class="at">-name</span> <span class="st">&#39;service-*&#39;</span> <span class="at">-mtime</span> +7 <span class="at">-delete</span></span>
<span id="cb4-9"><a href="#cb4-9" aria-hidden="true" tabindex="-1"></a><span class="bu">echo</span> <span class="st">&quot;</span><span class="va">$(</span><span class="fu">date</span> <span class="st">&#39;+%F %T&#39;</span><span class="va">)</span><span class="st"> sauvegarde terminée&quot;</span> <span class="op">&gt;&gt;</span> /var/log/sauvegarde.log</span></code></pre></div>
<p>Le journal dit « sauvegarde terminée » chaque nuit. <strong>Que vaut
cette phrase ?</strong></p>
</section>
<section id="exercice-1-lire-et-diagnostiquer" class="slide activity">
<h2>Exercice 1 — Lire et diagnostiquer</h2>
<p><strong>45 min · seul · sur papier · fiche P13</strong></p>
<p><strong>À produire :</strong> les réponses aux questions 1 à 4,
chaque affirmation appuyée sur une ligne d’un document (A à E).</p>
<ol type="1">
<li>Lire le script et sa planification (questions 1 et 2).</li>
<li>Classer les archives : exploitables, inexploitables, douteuse
(question 3).</li>
<li>Dérouler la copie distante nuit par nuit (question 4). Les rapides
passent à la 6.</li>
</ol>
</section>
<section id="restitution-le-diagnostic" class="slide question">
<h2>Restitution — Le diagnostic</h2>
<ul>
<li>Quelles archives sont exploitables, et avec quelle preuve ?</li>
<li>Pourquoi le journal affiche-t-il « terminée » ? Pourquoi les
<code>.sha256</code> n’ont-ils rien vu ?</li>
<li>La nuit qui suit le rançongiciel : que reste-t-il de sain à distance
?</li>
</ul>
</section>
<section id="exercice-2-protéger-et-corriger" class="slide activity">
<h2>Exercice 2 — Protéger et corriger</h2>
<p><strong>30 min · seul · sur papier · fiche P13</strong></p>
<p><strong>À produire :</strong> les quatre trous complétés, le piège
expliqué, puis la note de 6 à 8 lignes à l’administratrice.</p>
<ol type="1">
<li>Question 5 : ce qui ne doit pas quitter le serveur en clair.</li>
<li>Question 6 : placer les lignes, justifier le piège, répondre aux
remarques.</li>
<li>Note : depuis quand, ce qu’on perdrait, la cause, ce matin dans
l’ordre, puis durablement.</li>
</ol>
</section>
<section id="restitution-le-script-corrigé" class="slide question">
<h2>Restitution — Le script corrigé</h2>
<ul>
<li>Trou par trou : quelle ligne, et quelle faiblesse elle supprime
?</li>
<li>Le piège : que permettrait-il à n’importe quel utilisateur du
serveur ?</li>
<li>Ce matin, dans quel ordre ? Pourquoi suspendre la tâche cron avant
de libérer de l’espace ?</li>
</ul>
</section>
<section id="à-retenir" class="slide summary">
<h2>À retenir</h2>
<ol type="1">
<li>Un message de réussite écrit sans condition ne prouve rien : seul le
code de retour compte.</li>
<li><code>set -euo pipefail</code> et <code>trap … ERR</code> : arrêter
le script et alerter au premier échec.</li>
<li>Une empreinte prouve qu’une copie est identique, pas que l’original
est valide : relire avec <code>tar tzf</code>.</li>
<li><code>sync</code> propage suppressions et fichiers abîmés :
versionnement ou verrouillage côté distant.</li>
<li>Une archive qui quitte le serveur se chiffre ; les journaux qui
remplissent le disque tuent la sauvegarde.</li>
</ol>
</section>
