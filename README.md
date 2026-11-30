# Gestion des idées

Application web de collecte, d'évaluation et de suivi des propositions d'amélioration. Application web progressive (PWA) : installable sur mobile, utilisable hors ligne, avec icône dédiée, thème sombre/clair/système et assistant IA.

## Utilisation

Ouvrir index.html dans un navigateur, ou utiliser l'adresse GitHub Pages du dépôt. Aucun serveur ni dépendance n'est nécessaire.

## Installation sur mobile

- Android (Chrome) : ouvrir le site, puis menu « Ajouter à l'écran d'accueil » ou bandeau d'installation. L'application s'ouvre en plein écran, avec l'icône ampoule.
- iOS (Safari) : bouton Partager, puis « Sur l'écran d'accueil ».
- Hors ligne : un service worker met en cache les ressources de l'application après la première visite.

## Fonctionnalités

- Soumission d'une idée : titre, description, catégorie, auteur, priorité (basse, normale, haute, urgente).
- Vote pour prioriser les idées.
- Statuts : Nouvelle, À l'étude, Acceptée, Refusée.
- Tri (récence, votes, priorité, titre) et filtres (statut, catégorie, priorité, recherche plein texte).
- Édition complète d'une idée (tous les champs).
- Archive des idées soldées, avec restauration.
- Statistiques : compteurs, répartitions par statut, priorité et catégorie, idées les plus votées.
- Assistant IA (Mistral AI ou Google Gemini) : reformulation, plan d'action, catégorisation, analyse.
- Réglages : thème clair / sombre / système, fournisseur et clé IA, export et import JSON, réinitialisation.
- Affichage adapté smartphone, tablette et PC, modes portrait et paysage.
- Sauvegarde automatique dans le navigateur (localStorage), par appareil.
- Pied de page avec numéro de version (incrémenté à chaque évolution).

## Assistant IA

La clé API est saisie dans Réglages et reste stockée uniquement dans le navigateur de l'utilisateur. Aucune donnée n'est envoyée ailleurs qu'au fournisseur choisi (Mistral AI ou Google Gemini) lors d'une requête explicite.

## Structure

- index.html : structure de la page.
- css/style.css : mise en page, styles et thèmes.
- js/app.js : logique de l'application.
- sw.js : service worker (fonctionnement hors ligne).
- manifest.webmanifest : manifeste PWA (installation mobile).
- icons/icon.svg : icône vectorielle de l'application.
- tools/generate-icons.js : génération des icônes PNG lors du déploiement.
- .github/workflows/pages.yml : déploiement automatique sur GitHub Pages.

## Développement

Les icônes PNG sont générées par le workflow de déploiement (node tools/generate-icons.js) ; elles n'ont pas besoin d'être présentes dans le dépôt. Le numéro de version figure dans la constante VERSION de js/app.js et est affiché en pied de page ; il est incrémenté à chaque évolution publiée.
