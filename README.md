# Gestion des idées

Application web de collecte, d'évaluation et de suivi des propositions d'amélioration. Application web progressive (PWA) : installable sur mobile, utilisable hors ligne, avec icône dédiée.

## Utilisation

Ouvrir `index.html` dans un navigateur, ou utiliser l'adresse GitHub Pages du dépôt. Aucun serveur ni dépendance n'est nécessaire.

## Installation sur mobile

- Android (Chrome) : ouvrir le site, puis menu « Ajouter à l'écran d'accueil » ou bandeau d'installation. L'application s'ouvre en plein écran, avec l'icône ampoule.
- iOS (Safari) : bouton Partager, puis « Sur l'écran d'accueil ».
- Hors ligne : un service worker met en cache les ressources de l'application après la première visite.

## Fonctionnalités

- Soumission d'une idée : titre, description, catégorie, auteur.
- Vote pour prioriser les idées.
- Statuts : Nouvelle, À l'étude, Acceptée, Refusée.
- Compteurs par statut, recherche plein texte et filtre par statut.
- Sauvegarde automatique dans le navigateur (localStorage), par appareil.
- Icônes PWA (SVG dans le dépôt, PNG générés au déploiement par `tools/generate-icons.js`).

## Structure

- `index.html` : structure de la page.
- `css/style.css` : mise en page et styles.
- `js/app.js` : logique de l'application.
- `sw.js` : service worker (fonctionnement hors ligne).
- `manifest.webmanifest` : manifeste PWA (installation mobile).
- `icons/icon.svg` : icône vectorielle de l'application.
- `tools/generate-icons.js` : génération des icônes PNG lors du déploiement.
- `.github/workflows/pages.yml` : déploiement automatique sur GitHub Pages.

## Développement

Les icônes PNG sont générées par le workflow de déploiement (`node tools/generate-icons.js`) ; elles n'ont pas besoin d'être présentes dans le dépôt. Pour changer l'icône, modifier `icons/icon.svg` et `tools/generate-icons.js` ensemble.
