# Règles du dépôt — WarLike Ebook

## Ce dépôt

Les histoires originales de HardieBay, lisibles dans le navigateur : romans, sagas, fiches de personnages, outils de lecture (lecture à voix haute, progression, sauvegarde chiffrée) et une bibliothèque personnelle où le lecteur importe ses propres EPUB et PDF. Site statique ; tout reste dans le navigateur.

## Avant de proposer un changement

```sh
npm test
```

## Interdit ici

- Modifier le texte d'une histoire, un nom, une chronologie ou une fiche de personnage sans demande de l'auteur. Une correction technique ne réécrit pas une œuvre ; une faute se signale, elle ne se corrige pas d'office.
- Résumer, réécrire ou « améliorer » un passage ; générer une suite. Les textes sont ceux de leur auteur.
- Envoyer à un serveur les livres que le lecteur importe, sa progression ou ses sauvegardes : ils restent sur son appareil (WL-LOCAL-001). La politique interdit toute connexion vers un autre site.
- Effacer ou réécrire la progression, la bibliothèque personnelle ou les sauvegardes enregistrées (WL-DATA-001) ; affaiblir le chiffrement des sauvegardes.
- Accepter un fichier importé sur la foi de son extension : son contenu est vérifié (WL-WEB-003).
- Charger une bibliothèque, une police ou une image depuis un autre site : JSZip et epub.js sont servis depuis `vendor/` (WL-WEB-004).
- Ajouter un portrait ou une illustration sans en avoir les droits (WL-REPO-004).

## Autorisations

- Travail sur branche dédiée ; cinq pull requests ouvertes au plus (WL-PR-005).
- Ouvrir une PR, fusionner, modifier `main`, déployer ou toucher à Cloudflare : autorisation explicite du propriétaire (WL-PR-006).

## Règles communes

Ce dépôt suit la bible de production WarLike (dépôt `WarLike-Bible-`). Quand les capacités changent, le README et la version changent dans la même PR (WL-WORK-004).
