# Cohérence visuelle — références et validation

Les repères de `personnages-reference.html` ne représentent pas les visages définitifs. Chaque identité est attachée à son univers pour éviter les confusions entre homonymes. Les illustrations définitives doivent être validées à partir des caractéristiques confirmées dans les manuscrits; celles absentes ne sont pas canoniques.

Pour chaque portrait final : conserver l’identifiant œuvre/personnage, la version, la source de référence et l’état de validation. Contrôler coiffure, visage, âge apparent, costume, époque, blessures et évolution à travers les scènes. Ne pas réutiliser une image d’un autre personnage sous un nouveau nom. Préserver les images existantes jusqu’à validation des remplacements.

Les quatre sagas disposent ici de monogrammes temporaires et d’un lien vers leur texte. Aucun nouveau portrait illustré de visage n’est prétendu livré.

## E25 — Extension de la galerie

16 identités supplémentaires (34 au total), dont les sept personnages d’EXTINCTION 2091. Les identités sont rattachées à leur œuvre. Quatre briefs de scènes ancrés aux chapitres, visibles selon le filtre de la galerie. Les monogrammes restent provisoires : cette livraison prépare la production d’images, elle ne remplace pas les portraits par de faux visuels définitifs.


## E46 — Couvertures et portraits illustrés (28 novembre 2026)

- **Couvertures :** `assets/covers/seven.svg`, `brume.svg`, `valdorne.svg` et `arodan.svg` complètent la collection. Chaque œuvre du catalogue dispose maintenant d’une couverture SVG, utilisée dans `index.html` et `nouveaux-romans.html`.
- **Portraits :** 48 portraits vectoriels originaux, nommés `assets/characters/<œuvre>-<personnage>.svg`. Ils couvrent Heures, Archives et Néon (qui utilisaient un visage générique), les sept personnages principaux de Valdorne, les neuf d’Arodan, les sept de l’Abîme, les sept d’EXTINCTION 2091 et les douze du Livre des personnages de Brume. Les portraits existants de Ligne, Jours, Toi, Dieu, Ombres et SEVEN sont conservés.
- **Affichage :** `character-portraits.js` affiche les personnages au-dessus du texte dans `saisons.html`, `reader.html` et `nouveaux-romans.html`. `personnages-reference.html` et `personnages-brume.html` utilisent ces portraits à la place des monogrammes et des silhouettes.
- **Statut :** les traits (teint, âge apparent, coiffure, tenue, accessoires) sont des propositions d’illustration cohérentes avec le rôle de chaque personnage. Ils ne sont pas canoniques tant qu’ils ne sont pas validés. Sont fixés par le texte : Mara a 14 ans (Brume), Tom 11 ans (Valdorne), Soren Vail est aveugle et Abel est un ancien instituteur âgé.
- **Source :** les portraits proviennent de `tools/portraits/` (`faces.py` et `cast.json`). Pour modifier un personnage, changer ses paramètres dans `cast.json` puis relancer `python3 tools/portraits/faces.py tools/portraits/cast.json assets/characters`.

## E47 — Harmonisation (28 novembre 2026)

- **Couvertures :** les 14 couvertures suivent le même gabarit. L’illustration d’origine est conservée ; en haut, « WARLIKE EBOOK » ; en bas, le titre en capitales (Georgia), le genre, un filet et « HARDIEBAY BOOKS », dans un cadre fin et sur un dégradé sombre qui garantit la lisibilité. Les originaux sont dans `tools/covers/src/`, les illustrations sans texte dans `tools/covers/art/`. Pour régénérer : `python3 tools/covers/harmonize.py`. Pour changer un titre, un genre ou une couleur d’accent, modifier `BOOKS` dans ce script.
- **Portraits :** les portraits générés passent au format 4:5 des portraits peints, sans texte incrusté (le nom est affiché par la page), avec un cadrage épaules-visage, un arrière-plan flou, un modelé du visage et un vignettage. Dans les lecteurs, toutes les vignettes sont affichées en 4:5, recadrées de la même façon.
- **Limite :** les portraits peints (Ligne, Jours, Toi, Dieu, Ombres, SEVEN) et les portraits vectoriels restent deux techniques différentes. Pour une harmonie complète, il faudra produire les 48 portraits vectoriels dans la technique peinte, ou l’inverse, à partir des fiches de `tools/portraits/cast.json`.
- **Accueil :** l’accueil affiche les vraies couvertures d’Ombres et de Toi au lieu de maquettes CSS.

## E48 — Correction des portraits générés

Problèmes relevés à la relecture des 48 portraits, puis corrigés :

- **Visages identiques :** chaque visage a désormais sa propre géométrie (largeur, longueur, mâchoire, yeux, nez, bouche, sourcils), tirée du nom du personnage.
- **Âges peu lisibles :** les enfants ont un visage plus rond, de grands yeux et un petit nez ; les personnes âgées ont des rides et des sourcils gris.
- **Tache claire sur le front :** supprimée. Le rose aux joues est atténué sur les peaux foncées et les visages âgés.
- **Coupes courtes en forme de bonnet :** les coupes courtes couvrent maintenant les tempes et ont des pattes.
- **Capuche de Kael lue comme de longs cheveux :** les capuches ont désormais un bord visible autour du visage.
- **Foulard de Sanaa pris pour un casque audio :** remplacé par un turban noué.
- **Marque sur la joue de Sami lue comme une cicatrice :** retirée.
- **Soren Vail :** il est aveugle, et ses yeux le montrent.
- **Cous trop longs :** raccourcis, épaules remontées.

## E49 — Rendu des portraits générés

Éclairage venant de la gauche, appliqué à tous les portraits :
- **Visage :** ombre sur la joue droite, reflet sur la pommette gauche, ombre portée des cheveux sur le front, cernes légers et ombre sous le menton.
- **Yeux :** iris cerclés, reflet, cils pour les personnages aux cheveux longs ou attachés.
- **Lèvres :** lèvre supérieure dessinée, reflet sur la lèvre inférieure.
- **Cheveux :** mèches et reflets.
- **Vêtements :** plis et ombres, limités à la surface du vêtement.
- **Grain :** un léger grain de peinture sur toute l’image.
