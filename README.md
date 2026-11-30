# Gestion des idÃ©es

Application web de collecte, d'Ã©valuation et de suivi des propositions d'amÃ©lioration. Application web progressive (PWA) : installable sur mobile, utilisable hors ligne, avec icÃ´ne dÃ©diÃ©e.

## Utilisation

Ouvrir `index.html` dans un navigateur, ou utiliser l'adresse GitHub Pages du dÃ©pÃ´t. Aucun serveur ni dÃ©pendance n'est nÃ©cessaire.

## Installation sur mobile

- Android (Chrome) : ouvrir le site, puis menu Â« Ajouter Ã  l'Ã©cran d'accueil Â» ou bandeau d'installation. L'application s'ouvre en plein Ã©cran, avec l'icÃ´ne ampoule.
- iOS (Safari) : bouton Partager, puis Â« Sur l'Ã©cran d'accueil Â».
- Hors ligne : un service worker met en cache les ressources de l'application aprÃ¨s la premiÃ¨re visite.

## FonctionnalitÃ©s

- Soumission d'une idÃ©e : titre, description, catÃ©gorie, auteur.
- Vote pour prioriser les idÃ©es.
- Statuts : Nouvelle, Ã l'Ã©tude, AcceptÃ©e, RefusÃ©e.
- Compteurs par statut, recherche plein texte et filtre par statut.
- Sauvegarde automatique dans le navigateur (localStorage), par appareil.
- IcÃ´nes PWA (SVG dans le dÃ©pÃ´t, PNG gÃ©nÃ©rÃ©s au dÃ©ploiement par `tools/generate-icons.js`).

## Structure

- `index.html` : structure de la page.
- `css/style.css` : mise en page et styles.
- `js/app.js` : logique de l'application.
- `sw.js` : service worker (fonctionnement hors ligne).
- `manifest.webmanifest` : manifeste PWA (installation mobile).
- `icons/icon.svg` : icÃ´ne vectorielle de l'application.
- `tools/generate-icons.js` : gÃ©nÃ©ration des icÃ´nes PNG lors du dÃ©ploiement.
- `.github/workflows/pages.yml` : dÃ©ploiement automatique sur GitHub Pages.

## DÃ©veloppement

Les icÃ´nes PNG sont gÃ©nÃ©rÃ©es par le workflow de dÃ©ploiement (`node tools/generate-icons.js`) ; elles n'ont pas besoin d'Ãªtre prÃ©sentes dans le dÃ©pÃ´t. Pour changer l'icÃ´ne, modifier `icons/icon.svg` et `tools/generate-icons.js` ensemble.
