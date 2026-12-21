# Gestion des tâches

Application web progressive (PWA) de gestion des tâches : saisie, numérotation lisible, statuts, planche Kanban, archive, statistiques, assistant IA et sauvegardes. Sans serveur ni dépendance : toutes les données restent sur votre appareil.

**Accès à l'application : [ikkiamonrah.github.io/gestion-idees](https://ikkiamonrah.github.io/gestion-idees/)**

## Fonctionnalités

- Saisie d'une tâche : titre, description mise en forme, sous-tâches cochables, catégorie, projet, auteur, priorité, échéance facultative, début facultatif (date de départ du Gantt, à défaut la date de saisie), récurrence facultative (chaque semaine, toutes les deux semaines, chaque mois), pièces jointes (photos compactées et fichiers, cinq maximum) ; dates et récurrence libellées, champs de largeur standardisée hors le titre
- Numérotation lisible et stable de chaque tâche (format AAAA-NNN, exemple 2026-001), attribuée une seule fois, incluse dans la recherche
- Statuts : Nouvelle, En cours, Stand-by, En retard ; Terminée et Annulée archivent la tâche
- Vue Aujourd'hui : les tâches en retard, à échéance ou à démarrer le jour même et celles en cours sont réunies en groupes disjoints ordonnés par priorité, avec les actions de fiche disponibles en place ; un point d'entrée quotidien pour agir sans chercher
- Vue Kanban : colonnes par statut, fiches compactes, synthèse IA sous le titre, progression des sous-tâches, badge d'échéance, filtres rapides, déplacement d'une fiche par appui long et glissement
- Vue Gantt : titre et dates de chaque tâche active affichés en clair au-dessus d'une barre pleine largeur, tracée de leur début (à défaut la date de saisie) à leur échéance, couleur franche du statut, piste graduée en semaines, trait à la date du jour, tâches sans échéance marquées d'un point, un appui sur une ligne ouvre sa modification
- Vue Calendrier : les échéances du mois en grille lundi-dimanche, chaque journée porte une pastille du nombre de tâches (zéro inclus, rouge pour un jour passé non soldé), jour actuel et journée choisie surlignés ; un appui ouvre les tâches du jour avec leurs actions et la création directe à cette date
- Liste des tâches : changement de statut direct, sous-tâches cochables sur les fiches, tri et filtres (statut, catégorie, priorité, échéance, recherche plein texte)
- Duplication d'une tâche depuis la liste ou l'archive : copie active et nouvelle, datée du jour, sous-tâches rendues à faire
- Rappels d'échéance par notification locale : à l'ouverture, la veille et le jour même de l'échéance, une seule fois par échéance (Réglages)
- Archive des tâches terminées ou annulées : descriptif et sous-tâches masqués d'emblée, révélés ensemble par le bouton « Découvrir le descriptif », restauration, suppression définitive, filtres propres
- Statistiques : KPI responsive aligné sur Notion dans Tâches et Statistiques, total des tâches, actives et archivées, suivi des actions, répartitions par statut, priorité et catégorie, top 5 des projets, tendance mensuelle sur six mois
- Assistant IA (Mistral AI ou Google Gemini) : reformulation, plan d'action, catégorisation, analyse, indicateurs, risques, synthèse enregistrée sur la tâche et affichée sur le Kanban, récapitulatif hebdomadaire
- Réglages : thème, fournisseur et clé IA, rappels, export et import JSON, export CSV et Excel, import CSV, synchronisation GitHub, réinitialisation
- Interface : barre supérieure avec recherche globale des tâches et sélecteur rapide de thème, KPI responsive aligné sur Notion, rail latéral aligné sur Notion et Planning Famille à partir de 761 px et cartes modernisées
- Application installable, fonctionne hors connexion, interface adaptative smartphone, tablette et ordinateur, notifications et confirmations internes, carte de mise à jour avec bouton Recharger, fermeture des fenêtres par la touche Échap

## Historique des mises à jour

Seules les deux dernières mises à jour sont conservées ici pour simplifier la lecture.

- 1.1.7 : bloc KPI responsive et largeurs de page alignés sur Notion dans Tâches et Statistiques
- 1.1.6 : barre latérale alignée sur Notion et Planning Famille en mode paysage sur PC : rail de 76 px à partir de 761 px, boutons de 48 px, icônes de 20 px et libellés masqués

## Installation

1. Ouvrez l'adresse de l'application dans votre navigateur.
2. Ajoutez-la à votre écran d'accueil : elle s'installe comme une application et fonctionne hors connexion.

## Sauvegarde des données

- Les données sont enregistrées dans le stockage local du navigateur, par appareil ; l'application fonctionne intégralement hors ligne.
- Export JSON (compatible avec les sauvegardes anciennes), export CSV, export Excel et import CSV depuis les Réglages.
- Synchronisation GitHub : envoi et récupération manuels, récupération automatique à l'ouverture, sauvegarde automatique toutes les 5 minutes, jeton stocké uniquement sur l'appareil.
- Pensez à exporter régulièrement une sauvegarde JSON depuis les Réglages.

## Structure du dépôt

- `index.html` : structure de la page
- `css/style.css` : mise en page, styles et thèmes
- `js/app.js` : logique de l'application
- `sw.js` : service worker assurant le cache et le fonctionnement hors connexion
- `manifest.webmanifest` : manifeste PWA (installation mobile)
- `icon.svg`, `icon-192.png`, `icon-512.png` : icônes de l'application
- `scripts/icones.js` et `.github/workflows/icones.yml` : génération et publication automatiques des icônes PNG
- `tools/` : scripts utilitaires du dépôt
- `.github/workflows/` : déploiement automatique sur GitHub Pages

## Confidentialité

- Vos données (tâches, réglages) sont enregistrées dans le stockage local de votre navigateur et ne quittent jamais votre appareil.
- Aucune donnée n'est envoyée à un serveur tiers, sauf aux services que vous configurez : API Mistral AI ou Gemini (assistant), et GitHub (synchronisation des sauvegardes).

## Avertissement

Les réponses de l'assistant IA (reformulations, plans d'action, synthèses) sont générées automatiquement : relisez-les et validez-les avant de les suivre. Les rappels d'échéance ne s'affichent que si l'application est ouverte.
