# Gestion des idées

Application web progressive (PWA) de collecte, d'évaluation et de suivi des propositions d'amélioration : soumission, numérotation lisible, statuts, planche Kanban, archive, statistiques, assistant IA et sauvegardes. Sans serveur ni dépendance : toutes les données vivent dans le navigateur.

## Utilisation

Ouvrir index.html dans un navigateur, ou utiliser l'adresse GitHub Pages du dépôt. Aucun serveur ni dépendance n'est nécessaire.

## Installation sur mobile

- Android (Chrome) : ouvrir le site, puis menu « Ajouter à l'écran d'accueil » ou bandeau d'installation. L'application s'ouvre en plein écran, avec l'icône ampoule.
- iOS (Safari) : bouton Partager, puis « Sur l'écran d'accueil ».
- Hors ligne : un service worker met en cache les ressources de l'application après la première visite.

## Fonctionnalités

- Soumission d'une idée : titre, description enrichie (gras, italique, souligné, listes, cases à cocher proposées automatiquement à chaque saut de ligne dès que la ligne précédente en commence une, case vide de fin de ligne reportée en tête de la ligne suivante, case vide seule retirée à la fermeture de la liste), catégorie libre, projet, auteur, priorité (basse, normale, haute, urgente), pièces jointes (photos compactées et fichiers, cinq maximum).
- Numérotation lisible et stable de chaque idée (format AAAA-NNN, exemple 2026-001), attribuée une seule fois à la création ou lors de la migration des données existantes, affichée sur les fiches et dans la fenêtre de modification, incluse dans la recherche.
- Statuts : Nouvelle, En cours, Annulée, Stand-by ; l'archivage passe l'idée en Soldée.
- Vue Kanban : colonnes par statut dans l'ordre Nouvelle, En cours, Stand-by, En retard, fiches compactes avec compteur par colonne, chaque colonne aux couleurs de son statut (Nouvelle violette, En cours orange, Stand-by bleue, En retard rouge), déplacement d'une fiche par appui long et glissement (statut mis à jour et enregistré), ouverture de la modification par appui simple ; en paysage, planche défilable à l'horizontale, en portrait (smartphone, tablette), colonnes empilées sur toute la largeur pour une lecture verticale d'un seul défilement.
- Liste des idées : fiches cliquables, changement de statut direct, suppression définitive d'une idée avec confirmation, tri (récence, ancienneté, priorité, titre) et filtres (statut, catégorie, priorité, recherche plein texte y compris par numéro).
- Duplication d'une idée, depuis la liste ou l'archive : la copie redevient active et nouvelle, datée du jour avec un numéro frais ; description, catégorie, projet, priorité, auteur et pièces jointes sont conservés.
- Archive des idées soldées ou annulées : une idée basculée en Annulée depuis sa fiche rejoint l'archive (badge gris, comme Soldée) ; restauration, suppression définitive, et filtres propres (recherche, tri, catégorie, priorité).
- Statistiques : compteurs (total, actives, archivées), suivi des actions, répartitions par statut, priorité et catégorie (toutes idées confondues), top 5 des projets, tendance mensuelle des idées créées et soldées sur les six derniers mois, avec légende par pastilles reprenant les couleurs exactes des barres.
- Assistant IA (Mistral AI ou Google Gemini) : reformulation, plan d'action, catégorisation, analyse, challenge, indicateurs (KPI), coûts et gains, risques et parades, déploiement, résumé pour la direction, et récapitulatif hebdomadaire de l'ensemble du portefeuille d'idées.
- Réglages, de haut en bas : thème clair, sombre ou système ; fournisseur et clé IA ; export et import JSON (compatibles avec les sauvegardes anciennes), export CSV (séparateur point-virgule, libellés lisibles), export Excel (classeur xlsx généré sans bibliothèque), import CSV (les idées du fichier sont ajoutées aux existantes après confirmation ; colonnes reconnues sans casse ni accent : Titre, Description, Catégorie, Projet, Priorité, Auteur, Statut, Date ; un statut Soldée ou Annulée envoie l'idée à l'archive) ; synchronisation GitHub (envoi et récupération des idées dans un dépôt dédié, jeton « fine-grained » Contents : Read and write, récupération automatique à l'ouverture, sauvegarde automatique toutes les 5 minutes) ; réinitialisation de l'application (effacement définitif de toutes les données de l'appareil). La sauvegarde locale a été retirée : l'export JSON de la carte Export et import en tient lieu.
- Sauvegarde des données dans le navigateur (localStorage), par appareil ; l'application fonctionne intégralement hors ligne.
- Affichage adapté smartphone, tablette et PC, modes portrait et paysage.
- Barre d'outils harmonisée : champ de recherche élargi (part double des listes déroulantes, police plus grande) et hauteur unique de 40 pixels pour le champ de recherche, les listes déroulantes et les boutons de filtre, alignés entre eux (le bouton Ajouter garde son style propre) ; valable pour la liste des idées et l'archive.
- Pied de page : horodatage de la dernière sauvegarde (« Sauvegarde effectuée le jj/mm/aa à HHhMM », heure locale, mis à jour à chaque enregistrement réussi) affiché au-dessus du numéro de version (incrémenté à chaque évolution).

## Assistant IA

La clé API est saisie dans Réglages et reste stockée uniquement dans le navigateur de l'utilisateur. Aucune donnée n'est envoyée ailleurs qu'au fournisseur choisi (Mistral AI ou Google Gemini) lors d'une requête explicite. Le récapitulatif hebdomadaire mobilise l'ensemble des idées actives.

## Structure

- index.html : structure de la page.
- css/style.css : mise en page, styles et thèmes.
- js/app.js : logique de l'application.
- sw.js : service worker (fonctionnement hors ligne).
- manifest.webmanifest : manifeste PWA (installation mobile).
- icons/ : icône vectorielle et icônes PNG (64, 180, 192, 512 et 512 masquable).
- .github/workflows/pages.yml : déploiement automatique sur GitHub Pages.

## Développement

Le numéro de version figure dans la constante VERSION de js/app.js, affichée en pied de page, et dans le nom du cache du service worker (sw.js) : les deux numéros avancent ensemble à chaque évolution publiée. Le service worker met l'application à jour en arrière-plan : la nouvelle version s'applique à la réouverture suivante.
