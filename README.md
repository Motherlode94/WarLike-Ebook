# WarLike Ebook — HardieBay Books

Histoires originales de HardieBay, lisibles dans le navigateur.

## Édition du 19 novembre 2026

Les **neuf livres visés par cette édition possèdent chacun 50 chapitres courts**. Les trois sagas déjà organisées en 50 chapitres gardent leurs textes. Le catalogue représentait alors douze œuvres, sans compter deux fois leurs versions PDF.

| Livre | Lecteur | Chapitres et épisodes |
| --- | --- | --- |
| WarLike SEVEN — Les voix derrière la lumière, tome I | [Livre illustré](seven-livre.html) | Prologue + 50 chapitres, 10 épisodes |
| La Dernière Ligne | [Saison](saisons.html?livre=ligne) | 50, en 10 épisodes |
| Les Jours Interdits | [Saison](saisons.html?livre=jours) | 50, en 10 épisodes |
| Jusqu’à Toi | [Saison](saisons.html?livre=toi) | 50, en 10 épisodes |
| Le Dieu Oublié | [Saison](saisons.html?livre=dieu) | 50, en 10 épisodes |
| La Promesse des Ombres | [Saison](saisons.html?livre=ombres) | 50, en 10 épisodes |
| Les Heures Creuses | [Saison](saisons.html?livre=heures) | 50, en 10 épisodes |
| Les Archives du Silence | [Saison](saisons.html?livre=archives) | 50, en 10 épisodes |
| Les Fantômes de Néon | [Saison](saisons.html?livre=neon) | 50, en 10 épisodes |

Chaque épisode contient cinq chapitres. Les anciens chapitres et les 24 scènes complémentaires sont conservés. Les passages des manuscrits PDF et des lecteurs historiques sont désormais également disponibles dans la lecture intégrée, avec accès à leur mise en page d’origine.

**Jusqu’à Toi** conserve ses 31 chapitres initiaux : les chapitres 21 à 31, auparavant absents du sommaire des saisons, sont intégrés avant 19 nouveaux chapitres. Le PDF initial de 160 pages reste inchangé.

**SEVEN** conserve son prologue, ses huit chapitres initiaux, ses portraits et ses dialogues. L’ancien épilogue devient le chapitre 9. Les chapitres 10 à 50 développent l’après-concert, les origines de VOICE_08, l’enquête sur MIRROR, la création de l’album et un nouveau spectacle. Le tome se termine au chapitre 50. Édition du 28 novembre 2026 : les chapitres 10 à 50, auparavant des résumés d’environ 160 mots, sont développés en scènes de 430 à 550 mots (le tome passe d’environ 10 000 à 23 000 mots), sans changement de titres, d’événements ni de personnages. [EPUB enrichi](assets/books/warlike-seven-tome-1.epub).

Les autres suites poursuivent la reconstruction de Sarne, la vie d’Adèle et Samuel, le pacte des noms de Veldrath, les retrouvailles familiales et le camp de l’est, les appareils de Valcombe, une nouvelle enquête autour du fonds de Bellac et les identités louées de Nacre-9. **270 chapitres inédits** sont ajoutés, en plus de la réintégration de onze chapitres existants et du déplacement de l’ancien épilogue de SEVEN.

Ces textes restent des **chapitres courts**. Le nombre 50 ne signifie pas que chaque livre atteint plusieurs centaines de pages. Le PDF initial de *La Promesse des Ombres* demeure un extrait de 11 pages. Les PDF initiaux des autres œuvres ne contiennent pas les suites web.

## Couvertures et visages

Chaque œuvre du catalogue a sa couverture SVG (`assets/covers/`), y compris SEVEN, Brume, Valdorne et Arodan depuis le 28 novembre 2026. Les 14 couvertures partagent un gabarit commun (`tools/covers/harmonize.py`). Chaque livre affiche aussi les visages de ses personnages principaux au-dessus du texte : 48 nouveaux portraits illustrés originaux, en plus des portraits déjà existants. L’apparence est une proposition d’illustration, à valider : voir `docs/visual-continuity.md`.

## Réglages de lecture

`saisons.html` propose taille du texte (15 à 28 px), largeur de colonne et thème Clair / Sépia / Nuit, mémorisés localement (`warlike:reading-prefs:v1`, `reading-prefs.js`). Les autres lecteurs ne les ont pas encore. Dans le même lecteur : flèches ← / → pour changer de chapitre, Échap pour fermer (inactives dans un champ de saisie), barre de progression du chapitre et bouton « Reprendre au chapitre N » (`reader-nav.js`, aucune donnée nouvelle stockée).

## Lecture à voix haute

Disponible dans `seven-livre.html`, `saisons.html`, `reader.html` et `nouveaux-romans.html` :

- Lecture du texte affiché, voix disponibles sur l’appareil et vitesse de 0,75 à 1,5.
- Pause, reprise et arrêt. La reprise répète la courte phrase interrompue pour fonctionner également lorsque le navigateur ne sait pas suspendre correctement une voix.
- Arrêt lors d’un changement de chapitre, d’une fermeture du lecteur ou d’un départ de la page. Les anciens événements d’une voix annulée ne relancent pas le chapitre précédent.
- Découpage des longs textes pour éviter de soumettre tout un chapitre en une seule émission.
- Message explicite si la synthèse vocale est absente. Les voix dépendent du navigateur et du système; certaines nécessitent Internet. Aucun service vocal payant ni voix enregistrée n’est fourni. L’application ne téléverse pas le texte pour le faire lire.

Le lecteur HTML autonome de SEVEN inclut les mêmes commandes et ses illustrations. L’EPUB utilise la fonction vocale de l’application de lecture si celle-ci la propose; il ne contient pas de piste audio enregistrée.

## Autres collections et pages

Au 27 novembre 2026 : 13 œuvres, 650 chapitres numérotés, plus le prologue de SEVEN. Les trois PDF historiques ne constituent pas trois œuvres supplémentaires.

- [Quatre sagas](nouveaux-romans.html) : *Les Veilleurs de Brume*, *Les Héritiers de Valdorne* *Arodan — Le Sang des Libres* et *Les Jardins de l’Abîme*, 50 chapitres chacune. Les chapitres de Brume, Valdorne, Arodan, l’Abîme et *EXTINCTION 2091* sont désormais développés en scènes (édition du 28 novembre 2026).
- *Les Héritiers de Valdorne* (édition du 28 novembre 2026) : les chapitres 1 à 46, auparavant des résumés de 94 à 178 mots, sont développés en scènes de 385 à 520 mots, et le roman passe d’environ 6 900 à 21 500 mots. Les résumés au présent insérés dans le texte sont intégrés au récit. La clé du chapitre 3 se trouve désormais sous une armoire du vestiaire 17, sous les gradins, ce qui supprime la contradiction entre le résumé et le texte. Les chapitres 47 à 50 sont inchangés. *Jusqu’à Toi* : les chapitres 32 à 50 sont développés de la même manière (400 à 560 mots).
- *Arodan — Le Sang des Libres* (28 novembre 2026) : les chapitres 1 à 46 sont développés en scènes de 370 à 480 mots, et le roman passe d’environ 7 400 à 20 000 mots. Les chapitres 47 à 50 sont inchangés. Conformément à la bible narrative, Bren meurt au chapitre 40, Varis est capturé vivant au chapitre 42, et le sort de Cassien après sa blessure (chapitre 20) n’est pas tranché.
- *Les Veilleurs de Brume* (28 novembre 2026) : les chapitres 13 à 46, auparavant de 60 à 160 mots, sont développés en scènes de 360 à 470 mots. Les chapitres 1 à 12 et 47 à 50 sont inchangés.
- *Les Jardins de l’Abîme* (28 novembre 2026) : les 50 chapitres sont réécrits en scènes chronologiques de 320 à 420 mots (environ 8 800 → 18 200 mots). Les synopsis collés dans le texte, qui faisaient lire certaines scènes dans le désordre, sont intégrés au récit. Le décret est brûlé et la graine conservée ; le sort d’Orane n’est pas tranché ; Naelys choisit de vieillir.
- *La Dernière Ligne* (14 décembre 2026) : les chapitres 21 à 50 sont développés en scènes de 210 à 260 mots (environ 3 400 → 6 800 mots pour cette partie). Événements, titres et personnages inchangés. *Les Jours Interdits* : chapitres 21 à 50 développés en scènes de 170 à 220 mots (environ 3 400 → 5 800 mots pour cette partie). Les saisons Toi, Dieu, Ombres, Heures, Archives et Néon gardent leurs chapitres courts.
- [Ma lecture](ma-lecture.html) : progressions, reprises, filtres et carnet de lecture. SEVEN y est inclus.
- [Personnages](personnages.html), [personnages de Brume](personnages-brume.html) et [sept artistes](seven.html).
- [Mes livres importés](mes-livres.html) : EPUB/PDF personnels de 30 Mio maximum, conservés dans IndexedDB. Leur lecture nécessite encore des essais avec divers fichiers et appareils.

Les progressions, signets, annotations et préférences sont locaux à l’appareil. Les chapitres ouverts ne constituent pas une preuve de lecture terminée. Les progressions anciennes restent valides avec les nouveaux totaux; les saisons ne sont considérées intégralement consultées qu’à 50 chapitres.

Les sauvegardes JSON existantes restent compatibles. Elles incluent les nouvelles positions jusqu’au chapitre 50 et SEVEN, ainsi que les annotations. Une sauvegarde chiffrée utilise PBKDF2-HMAC-SHA-256 et AES-256-GCM, avec une phrase secrète non enregistrée. Les fichiers EPUB/PDF importés et leur contenu IndexedDB ne sont pas inclus dans cette sauvegarde. Aucune synchronisation cloud n’est activée; le contrat futur figure dans `docs/ebook-cloud-sync-contract.md`.

## Validation

```sh
node --test tests/*.test.mjs
node --check read-aloud.js
node --check reader-tools.js
node --check reading-dashboard.js
node --check reading-backup.js
```

Les tests couvrent les totaux, les épisodes sans lacunes, la présence du récit, les sauvegardes anciennes et nouvelles, la navigation de SEVEN et le cycle vocal (fin, pause, reprise, changement de voix et annulation). La qualité de la voix reste dépendante des voix installées et doit être écoutée sur l’appareil cible.

## Publication et propriété

Site : https://warlike-ebook.pages.dev/ ; alternative GitHub Pages si activée : https://motherlode94.github.io/WarLike-Ebook/.

© 2026 HardieBay Books. Textes, noms et univers : tous droits réservés à l’auteur. Les personnages de fiction et les portraits illustrés sont des créations de leur univers respectif.

Validation de cette édition : 29 tests réussis, scripts des quatre lecteurs vérifiés, EPUB contrôlé (XML, ressources, sommaire et ordre de lecture). Navigation vérifiée dans le navigateur, y compris le passage 31 → 32 de Jusqu’à Toi. Aucune voix n’étant installée dans le navigateur de test, la sortie sonore réelle reste à écouter sur un appareil disposant de voix.


## Les Jardins de l’Abîme — Tome I : Le prix de l’éternité

[Lire les 50 chapitres courts](nouveaux-romans.html?livre=abime). Roman original de dark fantasy, cinq arcs de dix chapitres, couverture SVG originale, navigation du lecteur commun, lecture vocale du navigateur et sauvegarde de progression. Chapitres développés en scènes (édition du 28 novembre 2026). Aucun EPUB/PDF ni portrait illustré spécifique dans ce lot.

## EXTINCTION 2091

[50 chapitres courts](nouveaux-romans.html?livre=extinction). Quatorze œuvres et 700 chapitres numérotés au catalogue après cet ajout. Récit original, six catégories fictives d’infectés. Chapitres développés en scènes chronologiques (édition du 28 novembre 2026, environ 17 000 mots). Pas encore de PDF/EPUB.

## Hors-série CHAYAH

[Une éternité à tes côtés](chayah-une-eternite-a-tes-cotes.html) — crossover dans un univers alternatif, chapitre indépendant de la saison principale de *L’Abandon des Immortels* (88 épisodes inchangés). Accessible depuis [l’univers CHAYAH](chayah-saga.html).

## Bible CHAYAH

`docs/chayah/bible-interne.md` : bible narrative **avec spoilers**, usage interne (sources par épisode, statuts établi / indiqué / non établi, contradictions à trancher). `assets/ebook/chayah-encyclopedie.json` : encyclopédie publique limitée au prologue et aux dix premiers épisodes. `docs/ebook-wordcount.md` : règle de comptage lexical et rapport de progression.

## Version et politique de sécurité

Version 0.1.0 (`package.json`). Le site est servi avec la politique de `_headers` : rien ne peut être chargé depuis un autre site ni lui être envoyé. JSZip et epub.js, auparavant chargés depuis un CDN, sont servis depuis `vendor/` (voir `THIRD_PARTY_NOTICES.md`) : la bibliothèque personnelle fonctionne sans connexion.

Limite : les pages des romans portent leur texte et leur code dans la page, donc la politique admet les scripts écrits dans le HTML (`'unsafe-inline'`). Elle ne bloque pas un script qui serait injecté dans une page ; elle l'empêche de charger du code extérieur ou d'envoyer des données ailleurs.
