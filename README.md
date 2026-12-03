# Gestion des tâches

Application web progressive (PWA) de gestion des tâches : saisie, numérotation lisible, statuts, planche Kanban, archive, statistiques, assistant IA et sauvegardes. Sans serveur ni dépendance : toutes les données vivent dans le navigateur.

L'application était jusqu'à la version 1.0.64 une gestion des idées ; la version 1.1.0 la transforme en gestion des tâches. Les données existantes sont conservées : clés du stockage local inchangées, import des sauvegardes anciennes accepté (clé idees comme clé taches), ancien statut Soldée reconnu à l'import CSV (renommé Terminée).

La version 1.1.1 corrige et optimise sans rien changer au vocabulaire ni aux données : les dates de création, modification et archivage suivent l'heure locale de l'appareil (une tâche créée entre minuit et une heure du matin recevait auparavant la date de la veille), et les statistiques, compteurs et récapitulatifs sont calculés en un seul passage sur les tâches.

La version 1.2.0 ajoute la synthèse IA sur le Kanban : l'action « Rédiger la synthèse affichée sur le Kanban » de l'assistant produit une synthèse opérationnelle d'une ou deux phrases, enregistrée sur la tâche et affichée sous le titre de sa fiche Kanban (deux lignes maximum), pour lire la tâche d'un coup d'œil.

La version 1.0.65 reprend la numérotation de la version en 1.0.x (suite de 1.0.64) : la carte À propos des Réglages affiche la liste numérotée des évolutions de la série 1.0.x (numéro d'ordre, version et contenu), et ce README ouvre une section dédiée ci-dessous, en remplacement de l'index 1.2.x. Aucune donnée, aucun identifiant et aucune clé de stockage ne changent.

La version 1.0.68 remet en place les trois fonctions parues brièvement puis écrasées dans le dépôt par la mise à jour de l'icône du bouton IA : les sous-tâches cochables (chaque tâche se découpe en étapes, saisies à la création et à la modification, une par ligne, une ligne commençant par [x] étant une étape faite ; les étapes s'affichent et se cochent sur les fiches de la liste et de l'archive, la fiche du Kanban porte la progression, l'assistant IA les prend en compte dans le plan d'action et la synthèse, et la copie d'une duplication repart avec des étapes à faire) ; l'échéance facultative par tâche (champ date à la saisie et à la modification, badge sur les fiches et le Kanban, rouge quand elle est dépassée) avec des filtres rapides dans la liste des tâches (statut, catégorie, priorité, échéance) et sur le Kanban (priorité, échéance) ; et les rappels d'échéance par notification locale (carte dédiée des Réglages : une notification paraît à l'ouverture, la veille et le jour même de l'échéance d'une tâche active, une seule fois par échéance). Les exports CSV et Excel gagnent les colonnes Sous-tâches et Échéance, reconnues aussi à l'import CSV. L'icône de tête de robot du bouton IA est conservée. Aucune donnée, aucun identifiant et aucune clé de stockage ne changent.

La version 1.0.67 remplace l'icône du bouton IA (étoile Feather) par une tête de robot, proposition n°2 choisie par l'utilisateur : les trois applications partagent désormais cette icône IA. Aucun identifiant, aucune donnée ni aucun comportement ne changent.

La version 1.0.66 remplace l'icône du bouton IA (étincelle à quatre branches) par l'étoile à cinq branches Feather, polygone canonique déjà utilisé par Planning Famille et Collection Vinyles : les trois applications partagent désormais la même icône IA. Aucun identifiant, aucune donnée ni aucun comportement ne changent.

Les versions 1.0.69 à 1.0.77 alignent l'interface sur les deux autres applications de la même famille (Planning Famille et Collection Vinyles) : bandeau supérieur, bouton de réglages et fenêtre de réglages modale de mêmes proportions, thème clair, sombre ou système, notifications et confirmations internes, conventions de nommage communes, focus clavier visible, animations réduites selon la préférence du système, fermeture des fenêtres par la touche Échap et bandeau de mise à jour. Aucune donnée, aucun identifiant et aucune clé de stockage ne changent.

## Index des mises à jour 1.0.x

1. 1.0.77 : accessibilité des fenêtres (annonces des notifications, rôles de dialogue, focus placé sur le bouton Confirmer puis restitué à la fermeture), fermeture par la touche Échap (confirmation, réglages, édition), animations réduites lorsque le système le demande, bandeau « Une nouvelle version est disponible » avec bouton Recharger ; aucune donnée, aucun identifiant, aucune clé de stockage ne changent.
2. 1.0.76 : notifications internes (toasts) à la place des alert() natives et fenêtre de confirmation interne à la place des confirm() natifs, conventions de nommage alignées (.act, .empty), thème clair, sombre ou système avec reprise des préférences existantes, bouton compact pour les réglages ; aucune donnée, aucun identifiant, aucune clé de stockage ne changent.
3. 1.0.75 : barre de filtres alignée sur les barres de vues des deux autres applications (rayon, espacements, police) et transitions au survol des boutons et de la navigation ; aucune donnée ne change.
4. 1.0.74 : seuil du mode paysage compact relevé à 550 pixels (aligné sur les autres applications) et contour de focus clavier visible au tabulateur ; aucune donnée ne change.
5. 1.0.73 : bouton de réglages de l'en-tête aligné sur le standard des deux autres applications ; aucune donnée, aucun identifiant ne changent.
6. 1.0.72 : texte du bloc « Effacer toutes les données » uniformisé entre les trois applications (libellé du bouton, position et formulation de l'avertissement) ; aucune donnée ne change.
7. 1.0.71 : suppression de l'index des mises à jour affiché dans l'application (la carte À propos garde une ligne simple ; ce README reste la référence) et allègement de l'en-tête de js/app.js ; libellé « Effacer toutes les données » du bouton de réinitialisation, commun aux trois applications ; aucune donnée, aucune clé de stockage ne changent.
8. 1.0.70 : fenêtre de réglages modale (au lieu d'une vue plein écran), même organisation que Collection Vinyles ; tous les identifiants internes sont conservés ; aucune donnée ne change.
9. 1.0.69 : hauteur du bandeau supérieur alignée sur les deux autres applications (bouton de réglages élargi) ; aucune donnée ne change.
10. 1.0.68 : remise en place des sous-tâches cochables par tâche (saisie à la création et à la modification, une par ligne avec [x] devant une étape faite, affichées et cochables sur les fiches, progression sur le Kanban, l'assistant IA les prend en compte), de l'échéance facultative par tâche (badge sur les fiches et le Kanban, rouge quand elle est dépassée) avec filtres rapides dans la liste et sur le Kanban, et des rappels d'échéance par notification locale activables depuis les Réglages (fonctions écrasées par la mise à jour de l'icône du bouton IA, l'icône de tête de robot est conservée) ; exports CSV et Excel enrichis (colonnes Sous-tâches et Échéance, reconnues aussi à l'import CSV) ; aucune donnée, aucun identifiant, aucune clé de stockage ne changent.
11. 1.0.67 : icône du bouton IA remplacée par une tête de robot (proposition n°2 choisie par l'utilisateur), commune aux trois applications ; aucun identifiant, aucune donnée ni aucun comportement ne changent.
12. 1.0.66 : icône du bouton IA remplacée par l'étoile à cinq branches Feather (polygone canonique, commune à Planning Famille et Collection Vinyles) ; aucun identifiant, aucune donnée ni aucun comportement ne changent.
13. 1.0.65 : reprise de la numérotation de la version en 1.0.x (suite de 1.0.64) : index des mises à jour 1.0.x dans la carte À propos des Réglages (liste numérotée) et section dédiée de ce README, en remplacement de l'index 1.2.x ; les évolutions 1.1.x et 1.2.x restent dans l'historique ; aucune donnée, aucun identifiant, aucune clé de stockage ne changent.

## Utilisation

Ouvrir index.html dans un navigateur, ou utiliser l'adresse GitHub Pages du dépôt. Aucun serveur ni dépendance n'est nécessaire.

## Installation sur mobile

- Android (Chrome) : ouvrir le site, puis menu « Ajouter à l'écran d'accueil » ou bandeau d'installation. L'application s'ouvre en plein écran, avec l'icône ampoule.
- iOS (Safari) : bouton Partager, puis « Sur l'écran d'accueil ». Le nom affiché sous l'icône (« Tâches ») peut demander une réinstallation pour remplacer l'ancien intitulé « Idées ».
- Hors ligne : un service worker met en cache les ressources de l'application après la première visite.

## Fonctionnalités

- Saisie d'une tâche : titre, description enrichie (gras, italique, souligné, listes, cases à cocher proposées automatiquement à chaque saut de ligne dès que la ligne précédente en commence une, case vide de fin de ligne reportée en tête de la ligne suivante, case vide seule retirée à la fermeture de la liste), sous-tâches cochables (une par ligne, une ligne commençant par [x] est une étape faite), catégorie libre, projet, auteur, priorité (basse, normale, haute, urgente), échéance facultative (date), pièces jointes (photos compactées et fichiers, cinq maximum).
- Numérotation lisible et stable de chaque tâche (format AAAA-NNN, exemple 2026-001), attribuée une seule fois à la création ou lors de la migration des données existantes, affichée sur les fiches et dans la fenêtre de modification, incluse dans la recherche.
- Statuts : Nouvelle, En cours, Stand-by, En retard ; Terminée et Annulée sont des statuts d'archive : l'archivage passe la tâche en Terminée (une tâche est terminée puis archivée), la mise en Annulée depuis une fiche l'envoie également à l'archive.
- Vue Kanban : colonnes par statut dans l'ordre Nouvelle, En cours, Stand-by, En retard, fiches compactes avec compteur par colonne, synthèse IA de la tâche affichée sous le titre (deux lignes maximum, rédigée par l'assistant IA et enregistrée sur la tâche), progression des sous-tâches et badge d'échéance sur chaque fiche, filtres rapides (priorité, échéance), chaque colonne aux couleurs de son statut (Nouvelle violette, En cours orange, Stand-by bleue, En retard rouge), déplacement d'une fiche par appui long et glissement (statut mis à jour et enregistré), ouverture de la modification par appui simple ; en paysage, planche défilable à l'horizontale, en portrait (smartphone, tablette), colonnes empilées sur toute la largeur pour une lecture verticale d'un seul défilement.
- Liste des tâches : fiches cliquables, changement de statut direct, sous-tâches affichées et cochables sur les fiches, suppression définitive d'une tâche avec confirmation, tri (récence, ancienneté, priorité, titre) et filtres (statut, catégorie, priorité, échéance : dépassée, aujourd'hui, sous 7 jours, sans échéance, recherche plein texte y compris par numéro et par échéance).
- Duplication d'une tâche, depuis la liste ou l'archive : la copie redevient active et nouvelle, datée du jour avec un numéro frais ; description, catégorie, projet, priorité, auteur, pièces jointes et échéance sont conservés ; les sous-tâches sont copiées avec leurs étapes rendues à faire.
- Rappels d'échéance : carte dédiée des Réglages ; une fois les notifications autorisées, une notification locale paraît à l'ouverture de l'application (et au retour sur l'onglet) la veille et le jour même de l'échéance d'une tâche active, une seule fois par échéance (registre des rappels envoyés conservé sur l'appareil).
- Archive des tâches terminées ou annulées, réduite en hauteur : le descriptif d'une tâche archivée est masqué derrière un bouton « Découvrir le descriptif », un nouvel appui le referme ; restauration, suppression définitive, et filtres propres (recherche, tri, catégorie, priorité).
- Statistiques : compteurs (total, actives, archivées), suivi des actions, répartitions par statut, priorité et catégorie (toutes tâches confondues), top 5 des projets, tendance mensuelle des tâches créées et terminées sur les six derniers mois, avec légende par pastilles reprenant les couleurs exactes des barres.
- Assistant IA (Mistral AI ou Google Gemini) : reformulation, plan d'action, catégorisation, analyse, challenge, indicateurs (KPI), coûts et gains, risques et parades, déploiement, résumé pour la direction, synthèse enregistrée sur la tâche et affichée sur le Kanban (le plan d'action et la synthèse prennent en compte les sous-tâches déjà posées), et récapitulatif hebdomadaire de l'ensemble du portefeuille de tâches (les échéances y figurent).
- Réglages, de haut en bas : thème clair, sombre ou système ; fournisseur et clé IA ; rappels d'échéance (activation des notifications locales) ; export et import JSON (compatibles avec les sauvegardes anciennes), export CSV (séparateur point-virgule, libellés lisibles), export Excel (classeur xlsx généré sans bibliothèque), import CSV (les tâches du fichier sont ajoutées aux existantes après confirmation ; colonnes reconnues sans casse ni accent : Titre, Description, Sous-tâches, Catégorie, Projet, Priorité, Auteur, Statut, Date, Échéance ; un statut Terminée ou Annulée, comme l'ancien libellé Soldée, envoie la tâche à l'archive) ; synchronisation GitHub (envoi et récupération des tâches dans un dépôt dédié, jeton « fine-grained » Contents : Read and write, récupération automatique à l'ouverture, sauvegarde automatique toutes les 5 minutes, nom de fichier par défaut taches.json, configuration existante conservée telle quelle) ; réinitialisation de l'application (effacement définitif de toutes les données de l'appareil). La sauvegarde locale a été retirée : l'export JSON de la carte Export et import en tient lieu.
- Sauvegarde des données dans le navigateur (localStorage), par appareil ; l'application fonctionne intégralement hors ligne.
- Affichage adapté smartphone, tablette et PC, modes portrait et paysage.
- Barre d'outils harmonisée : champ de recherche élargi (part double des listes déroulantes, police plus grande) et hauteur unique de 40 pixels pour le champ de recherche, les listes déroulantes et les boutons de filtre, alignés entre eux (le bouton Ajouter garde son style propre) ; valable pour la liste des tâches et l'archive.
- Pied de page : horodatage de la dernière sauvegarde (« Sauvegarde effectuée le jj/mm/aa à HHhMM », heure locale, mis à jour à chaque enregistrement réussi) affiché au-dessus du numéro de version (incrémenté à chaque évolution).

## Assistant IA

La clé API est saisie dans Réglages et reste stockée uniquement dans le navigateur de l'utilisateur. Aucune donnée n'est envoyée ailleurs qu'au fournisseur choisi (Mistral AI ou Google Gemini) lors d'une requête explicite. Le récapitulatif hebdomadaire mobilise l'ensemble des tâches actives. La synthèse Kanban est enregistrée sur la tâche et reste disponible hors ligne une fois rédigée.

## Structure

- index.html : structure de la page.
- css/style.css : mise en page, styles et thèmes.
- js/app.js : logique de l'application.
- sw.js : service worker (fonctionnement hors ligne).
- manifest.webmanifest : manifeste PWA (installation mobile).
- icons/ : icône vectorielle et icônes PNG (64, 180, 192, 512 et 512 masquable).
- .github/workflows/pages.yml : déploiement automatique sur GitHub Pages.

## Développement

Le numéro de version figure dans la constante VERSION de js/app.js, affichée en pied de page, et dans le nom du cache du service worker (sw.js) : les deux numéros avancent ensemble à chaque évolution publiée. Chaque évolution est marquée dans js/app.js par un commentaire inline /* v1.0.x : … */ au niveau du code concerné (l'historique en tête de fichier et l'index affiché dans la carte À propos ont été retirés à la version 1.0.71 ; ce README reste la référence) ; celles de la série 1.0.x sont indexées dans la section « Index des mises à jour 1.0.x » de ce README. Le service worker met l'application à jour en arrière-plan : un bandeau « Une nouvelle version est disponible » propose de recharger l'application (version 1.0.77). Les clés du stockage local (gestion-idees-v2, gestion-idees-reglages, gestion-idees-github) conservent leur nom historique pour préserver les données enregistrées ; les identifiants internes du code (idees, carteIdee, etc.) sont conservés dans le même but.
