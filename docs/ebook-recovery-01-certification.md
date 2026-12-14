# EBOOK.RECOVERY.01 — Certification de la récupération du commit 729fb837

Date : 14 décembre 2026. Branche : `feat/ebook-recover-729fb837` (issue de `origin/main` à `7330c6a`, un seul commit ajouté).

## Constat

- `729fb837` (« expand episodes 63–65 into developed narrative scenes ») est la pointe de `feat/ebook07b-thaleor-et-ennemi-zi`. La PR #74 de cette branche est fusionnée dans `main`, mais ce dernier commit y a été poussé après la fusion : il n'était donc pas dans `main`.
- Le commit ne touche qu'un fichier, `abandon-des-immortels.html`, dont les manuscrits tiennent dans une seule ligne (tableau JavaScript `chapters`).

## Vérifications effectuées

| Contrôle | Résultat |
| --- | --- |
| Cherry-pick de `729fb837` sur `origin/main` | sans conflit ; le fichier obtenu est **identique octet pour octet** à celui du commit d’origine |
| Nombre d’entrées du tableau `chapters` | 66 avant et après (prologue + épisodes 001 à 065) |
| Entrées modifiées par rapport à `main` | uniquement les épisodes **063, 064 et 065** |
| Prologue et épisodes 001 à 062 | **identiques** à `main` (titre et texte comparés un à un) |
| Titres des épisodes 063 à 065 | inchangés |
| Épisodes 063 à 065 : texte de `main` conservé | 117 phrases sur 117 (longueur ≥ 25 caractères) se retrouvent mot pour mot dans le texte développé ; aucun nom en capitales perdu |
| Volume des épisodes 063 à 065 | 454 → 1 911, 381 → 1 570, 473 → 1 359 mots |
| Tests | `node --test tests/*.test.mjs` : **34 réussis, 0 échec** |

## Limites

- La conservation du canon est vérifiée par comparaison textuelle (phrases conservées, noms en capitales). Elle ne remplace pas une relecture éditoriale des trois épisodes développés.
- Aucune PR n’a été ouverte. La branche est prête pour une intégration après autorisation explicite.

## Reproduire

```sh
git fetch origin 729fb837 feat/ebook07b-thaleor-et-ennemi-zi
git switch feat/ebook-recover-729fb837
git diff --stat origin/main
node --test tests/*.test.mjs
```
