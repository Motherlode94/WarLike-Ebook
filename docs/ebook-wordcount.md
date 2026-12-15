# Comptage lexical unique (EBOOK.WORDCOUNT.01)

Outil : `node tools/wordcount/report.mjs` (options `--source`, `--out`, `--check`). Il lit le manuscrit de *L’Abandon des Immortels* sans exécuter le reste de la page et écrit `assets/ebook/chayah-wordcount.json`. Le rapport ne contient que des nombres et des titres déjà publiés : aucun extrait de texte, donc aucun spoiler.

## Règle de comptage (version 1)

- Un mot est une suite de caractères non blancs contenant au moins une lettre ou un chiffre Unicode (accents, ligatures, lettres non latines comprises).
- Élisions et apostrophes (`l’ombre`, `d’aujourd’hui`) : un mot, comme dans un traitement de texte. Mots composés avec trait d’union (`peut-être`, `qu’as-tu`) : un mot.
- Tirets de dialogue isolés, puces, `* * *` et signes seuls : zéro mot.
- Balises HTML, `<script>`, `<style>`, commentaires retirés ; entités (`&nbsp;`, `&amp;`, `&#233;`) décodées.
- Les titres ne s’ajoutent jamais au volume d’un épisode (colonne `titleWords` à part).
- Cadence de lecture : 230 mots par minute (`WORDS_PER_MINUTE`).

## Ce que le rapport sépare

- Prologue, épisodes, arcs de dix épisodes (objectif 60 000 mots chacun), branches alternatives (champ `branch`, jamais ajoutées au total unique).
- Doublons : paragraphes d’au moins 12 mots présents plusieurs fois. Ils sont **signalés**, pas retirés ; à examiner avant inclusion dans le total.
- État **automatique** d’après le seul volume : `synopsis` (< 200 mots), `brouillon` (< 700), `développé` (≥ 700). Ce n’est pas un jugement éditorial : « révisé » et « certifié » ne sont jamais déduits (voir EBOOK.PROGRESS.01). Un synopsis n’est pas compté comme épisode terminé.

## Résultats sur la branche de récupération (14 décembre 2026)

| | Mots |
| --- | ---: |
| Prologue | 156 |
| Épisodes 001–065 | 33 246 |
| Total | 33 402 |

Soit 5,54 % de l’objectif de 600 000 mots (hors prologue) ; 3,12 % du prologue cible (5 000 mots) ; aucun doublon détecté. Sur `main` sans le commit `729fb837` : 29 801 mots d’épisodes (4,97 %). Ces chiffres reproduisent exactement ceux de l’audit (29 801 et 33 246).

État automatique (volume seul) : 30 épisodes au volume de synopsis, 18 de brouillon, 17 développés. Volume par arc : arc 1 (001–010) 1 613 mots ; arc 2 (011–020) 1 062 ; arc 3 (021–030) 1 865 ; arc 4 (031–040) 3 842 ; arc 5 (041–050) 9 043 ; arc 6 (051–060) 9 528 ; arc 7 (061–065, 5 épisodes sur 10) 6 293. Les 30 premiers épisodes sont donc très courts au regard de la cible (60 000 mots par arc) : seule une relecture éditoriale peut dire s’ils sont terminés.

## Tests

`tests/wordcount.test.mjs` : apostrophes, traits d’union, tirets de dialogue, balises et entités, états automatiques, doublons, prologue/arcs/branches séparés, rapport publié à jour et sans extrait, extraction du tableau `chapters`.
