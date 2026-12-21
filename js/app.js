/* Gestion des tâches — application autonome (localStorage) */

/* v1.0.73 : bouton Réglages de l'en-tête aligné sur le standard .btn.sec de Collection Vinyle (fond, bordure, padding, engrenage 15 px). */
/* v1.0.74 : seuil paysage smartphone aligné sur Collection Vinyle (550 px) + règle :focus-visible clavier commune. */
/* v1.0.75 : boutons de filtres alignés sur .viewbar de Collection Vinyle + transition .15 s des contrôles (souris). */
/* v1.0.76 : toast intégré, fenêtre de confirmation interne, conventions .act/.empty,
   préférences de thème dark/light/system (avec migration), bouton compact .sm. */
/* v1.0.77 : accessibilité des fenêtres (aria, focus), fermeture par Échap,
   bandeau de mise à jour, réduction des animations. */
/* v1.0.78 : migration de l'ancien stockage, la numérotation ne court-circuite
   plus l'archivage des annulées (alignement sur la correction v1.1.0). */
/* v1.0.79 : carte de mise à jour enrichie (versions d’origine et cible, notes de version, choix Plus tard). */
/* v1.0.80 : carte de mise à jour : terminologie « Mise à jour effectuée », saut de version et nouveautés mis en avant. */
/* v1.0.81 : harmonisation interne, la liste de préchargement du service worker s'appelle ASSETS comme dans les deux autres applications. */
/* v1.0.82 : raccourcis d'application (manifeste, ?vue= ouvre la vue demandée) et indicateur « hors ligne » dans le pied de page. */
/* v1.0.83 : sauvegarde GitHub automatique harmonisée avec les deux autres applications : option « Sauvegarde auto (5 min) » dans les Réglages (active par défaut), envoi uniquement si les tâches ont changé. */
/* v1.0.84 : harmonisation visuelle des Réglages avec les deux autres applications : titre, libellés, sélecteur de thème, cases à cocher, statuts et listes au standard commun. */
/* v1.0.85 : carte de mise à jour : boutons « Plus tard » et « Recharger » au standard visuel des deux autres applications (compacts, alignés à droite). */
/* v1.0.86 : section GitHub des réglages au standard commun : placeholder du jeton, icônes des boutons Envoyer/Récupérer et texte d'aide harmonisés. */
/* v1.0.87 : boutons Envoyer et Récupérer de la section GitHub en pleine largeur, identiques aux deux autres applications. */
/* v1.0.88 : service worker unifié et manifeste au standard commun des trois applications (icônes PNG maskables). */
/* v1.0.89 : les sous-tâches sont masquées sur les fiches de l'archive. */
/* v1.0.90 : dans l'archive, les sous-tâches s'affichent avec le descriptif. */
/* v1.0.91 : retour en arrière sur la réduction de l'archive : les sous-tâches
   des fiches archivées sont de nouveau affichées d'emblée, comme sur les
   fiches actives ; le bouton « Découvrir le descriptif » redevient lié au
   seul descriptif et n'agit plus sur les sous-tâches. */
/* v1.0.92 : vue Statistiques, les compteurs du total, des tâches actives
   et des tâches archivées sont compactés en une seule tuile d'une ligne,
   aux libellés explicites et accordés (« 12 tâches au total : 8 actives,
   4 archivées »). */
/* v1.0.93 : vue Statistiques, l'écart vertical entre la tuile des
   compteurs et la zone « Suivi des actions » est ramené aux 16 px
   communs aux autres tuiles (sa marge propre doublait celle du
   conteneur). */
/* v1.0.94 : dans l'archive, les sous-tâches d'une fiche sont de nouveau
   masquées d'emblée ; le bouton « Découvrir le descriptif » révèle
   ensemble le descriptif et les sous-tâches, et apparaît dès que l'une
   des deux zones existe. */
/* v1.0.95 : correction du masquage des sous-tâches archivées : la
   cascade donnait .sous-taches (display:flex) gagnante sur .cachee à
   spécificité égale, la règle .sous-taches.cachee du CSS rétablit
   l'effet du bouton « Découvrir le descriptif ». */
/* v1.0.96 : tâches récurrentes — récurrence choisie à la saisie et à
   l'édition (aucune, chaque semaine, toutes les deux semaines, chaque
   mois) ; une tâche récurrente passée en Terminée crée automatiquement
   l'occurrence suivante, échéance recalculée depuis l'échéance terminée
   (ou la date du jour) et sous-tâches rendues à faire ; badge ↻ sur les
   fiches de la liste et du Kanban ; une tâche annulée ou supprimée
   n'engendre aucune occurrence. */
/* v1.0.97 : diagramme de Gantt — champ facultatif « début » à la saisie
   et à l'édition (à défaut, la barre part de la date de saisie) ; vue
   Gantt entre Kanban et Archive : chaque tâche active est une barre de
   son début à son échéance, posée sur une piste graduée en semaines,
   colorée par son statut, trait vertical à la date du jour ; un appui
   sur une ligne ouvre la modification ; les tâches sans échéance sont
   marquées d'un point ; l'occurrence suivante d'une récurrence repart
   sans début (elle n'a pas encore commencé). */
/* v1.0.98 : Gantt lisible — chaque ligne porte un en-tête (numéro, titre,
   dates en clair) au-dessus d'une piste pleine largeur : le titre garde
   la place qu'il faut, les dates se lisent en texte (« 24/11 → 15/12 »,
   « dès le 05/12 ») et les barres prennent les couleurs franches des
   statuts au lieu des teintes pâles des badges. */
/* v1.0.99 : robustesse — des données locales illisibles (JSON invalide ou
   non-tableau) ne plantent plus l'application : le cliché est mis à l'abri
   dans une clé de récupération et les démonstrations prennent le relais ;
   les entrées hors format sont écartées, les tâches sans identifiant en
   reçoivent un ; l'échappement des contextes d'attribut couvre les
   guillemets (un titre en contenant ne brise plus l'infobulle du Gantt ni
   les listes de projets et de catégories) ; une date au bon format mais
   inexistante (2026-13-40, 2026-02-31) est refusée comme une date hors
   format. */
/* v1.0.100 : formulaire d'ajout, chaque date porte son libellé visible
   (échéance, début du Gantt, récurrence, au standard de la fenêtre de
   modification) et tous les champs hors le titre partagent la même
   largeur dans la grille. */
/* v1.0.101 : vue Aujourd'hui, point d'entrée d'action : les tâches en
   retard, à échéance le jour même, à démarrer le jour même et en cours
   sont réunies en groupes disjoints, ordonnées par priorité, avec les
   actions de fiche disponibles en place. */
/* v1.1.0 : passage à la série 1.1 : chaque nouvelle mise à jour incrémente
   désormais le deuxième chiffre de la version. */
/* v1.1.1 : vue Calendrier des échéances : grille mensuelle lundi-dimanche,
   pastille de comptage par journée (zéro inclus, rouge pour un jour passé
   non soldé), journée choisie ouverte en détail avec ses tâches, actions
   de fiche en place et création directe à cette date. */
/* v1.1.2 : standardisation du thème par défaut avec la famille : sombre
   au premier lancement (réglage par défaut « dark », racine CSS sombre,
   flash clair supprimé), le choix Clair reste disponible aux réglages et
   Système suit la préférence de l'appareil ; les réglages déjà
   enregistrés sont conservés tels quels. */
/* v1.1.3 : icônes au gabarit de la famille : ampoule blanche sur fond
   radial sombre plein cadre (standard Collection Vinyles), dossier
   icons/ retiré, icônes vectorielle et PNG régénérées à la racine du
   dépôt par GitHub Actions. */
/* v1.1.4 : icônes : la trame couleur de la famille s'applique au
   symbole : le globe de l'ampoule prend le dégradé d'accent violet
   (#a78bfa → #6d5ae0, standard Collection Vinyles), cône et culot
   blancs conservés ; les icônes PNG sont régénérées par le workflow. */
/* v1.1.6 : rail latéral aligné sur Notion et Planning Famille en mode paysage sur PC. */
/* v1.1.7 : bloc KPI responsive aligné sur Notion dans Tâches et Statistiques. */
/* v1.1.8 : pleine largeur de toutes les vues alignée sur Notion. */
/* v1.1.9 : tuiles alignées sur les couleurs finales de Notion. */
var VERSION = "1.1.9";
var CLE_DONNEES = "gestion-idees-v2";
var CLE_ANCIENNE = "gestion-idees-v1";
var CLE_REGLAGES = "gestion-idees-reglages";
/* v1.0.64 : clé de l'ancienne sauvegarde locale ; la fonction est retirée,
   l'éventuel cliché restant est purgé au démarrage. */
var CLE_SAUVEGARDE = "gestion-idees-sauvegarde";
var CLE_GITHUB = "gestion-idees-github";
/* v1.0.99 : cliché de récupération des données illisibles ou altérées :
   le contenu d'origine y est copié avant tout repli, il n'est jamais
   écrasé par l'application. */
var CLE_RECUPERATION = "gestion-idees-recuperation";

/* v1.1.0 : le statut « Soldée » est renommé « Terminée » : une tâche est
   terminée puis archivée ; l'identifiant soldee et la classe CSS sont
   conservés, les données enregistrées restent lisibles sans migration. */
var STATUTS = [
  { id: "nouvelle", label: "Nouvelle", classe: "statut-nouvelle" },
  { id: "etude", label: "En cours", classe: "statut-etude" },
  { id: "standby", label: "Stand-by", classe: "statut-standby" },
  { id: "retard", label: "En retard", classe: "statut-retard" },
  { id: "acceptee", label: "Annulée", classe: "statut-acceptee" },
  { id: "soldee", label: "Terminée", classe: "statut-soldee" }
];

/* v1.0.96 : récurrences d'une tâche ; la valeur vide signifie « sans
   récurrence », « court » est le libellé du badge de fiche. */
var RECURRENCES = [
  { id: "", label: "Sans récurrence", court: "" },
  { id: "hebdo", label: "Chaque semaine", court: "semaine" },
  { id: "2sem", label: "Toutes les deux semaines", court: "2 semaines" },
  { id: "mensuel", label: "Chaque mois", court: "mois" }
];

var PRIORITES = [
  { id: "urgente", label: "Urgente", classe: "prio-urgente" },
  { id: "haute", label: "Haute", classe: "prio-haute" },
  { id: "normale", label: "Normale", classe: "prio-normale" },
  { id: "basse", label: "Basse", classe: "prio-basse" }
];

/* Catégories : aucune liste préétablie, elles sont définies librement
   par l'utilisateur et déduites des idées enregistrées. */
function categoriesUtilisees() {
  var vues = {};
  var liste = [];
  for (var i = 0; i < idees.length; i++) {
    var c = (idees[i].categorie || "").trim();
    if (c && !vues[c.toLowerCase()]) { vues[c.toLowerCase()] = c; liste.push(c); }
  }
  liste.sort(function (a, b) { return a.localeCompare(b, "fr"); });
  return liste;
}

function projetsUtilises() {
  var vues = {};
  var liste = [];
  for (var i = 0; i < idees.length; i++) {
    var p = (idees[i].projet || "").trim();
    if (p && !vues[p.toLowerCase()]) { vues[p.toLowerCase()] = p; liste.push(p); }
  }
  liste.sort(function (a, b) { return a.localeCompare(b, "fr"); });
  return liste;
}

function remplirProjets() {
  var projets = projetsUtilises();
  $("liste-projets").innerHTML = projets.map(function (p) { return '<option value="' + echapperAttr(p) + '"></option>'; }).join("");
}

var IDEES_DEMO = [
  { id: "d1", titre: "Regroupement des lancements de séries similaires", description: "Réduire les temps de changement de format en regroupant les séries proches sur la même semaine.", categorie: "Production", statut: "etude", priorite: "haute", auteur: "A. Loison", date: "2026-11-18", dateMaj: "", archivee: false, dateArchive: "" },
  { id: "d2", titre: "Checklist visuelle au poste de contrôle", description: "Ajouter une affiche A3 avec les critères d'acceptation photo à chaque poste de contrôle qualité.", categorie: "Qualité", statut: "etude", priorite: "normale", auteur: "Équipe VI", date: "2026-11-05", dateMaj: "", archivee: false, dateArchive: "" },
  { id: "d3", titre: "Marquage au sol des zones de flux", description: "Délimiter clairement les allées piétons et les zones de stockage temporaire.", categorie: "Sécurité", statut: "nouvelle", priorite: "basse", auteur: "Coordinateur secteur", date: "2026-11-25", dateMaj: "", archivee: false, dateArchive: "" }
];

var idees = [];
var reglages = { theme: "dark", iaProvider: "mistral", iaCle: "", derniereSauvegardeIdees: "" };
var vue = "idees";
var filtreStatut = "tous";
var tri = "recent";
var recherche = "";
/* v1.0.38 : filtres propres à l'archive (recherche, tri, catégorie,
   priorité), indépendants de ceux de la liste des idées actives. */
var archiveRecherche = "";
var archiveTri = "recent";
var idEnEdition = null;
/* v1.0.66 : filtre d'échéance de la liste des tâches actives, et filtres
   propres à la planche du Kanban (priorité et échéance), la répartition
   par statut demeurant les colonnes de la planche. */
var filtreEcheance = "toutes";
var kanbanFiltrePriorite = "toutes";
var kanbanFiltreEcheance = "toutes";

/* ---------- Stockage ---------- */

/* v1.0.99 : repli contrôlé — le cliché illisible ou non-tableau est mis à
   l'abri dans CLE_RECUPERATION, l'utilisateur en est averti par un toast
   et les démonstrations prennent le relais plutôt qu'un plantage. */
function replierSurDemos(brut) {
  try {
    localStorage.setItem(CLE_RECUPERATION, brut);
  } catch (e) { /* récupération impossible : on ne bloque pas le démarrage */ }
  idees = IDEES_DEMO.slice();
  numeroterIdees();
  /* Toast au chargement : l'élément existe dès l'HTML d'origine, la
     fonction se contente de l'afficher, elle ne crée rien. */
  montrerToast("Données locales illisibles : elles ont été mises à l'abri, les tâches de démonstration sont affichées.");
}

function chargerDonnees() {
  try {
    var brut = localStorage.getItem(CLE_DONNEES);
    if (brut) {
      /* v1.0.99 : un JSON valide mais non-tableau (objet, nombre, chaîne)
         ou un tableau fourre-tout ne détruit plus la session : le cliché
         part en récupération et les démonstrations prennent le relais. */
      var donnees = null;
      try {
        donnees = JSON.parse(brut);
      } catch (e) {
        replierSurDemos(brut);
        return;
      }
      if (!Array.isArray(donnees)) {
        replierSurDemos(brut);
        return;
      }
      /* v1.0.99 : les entrées qui ne sont pas des objets (nombres, textes,
         null) sont écartées du tableau ; le cliché d'origine part en
         récupération pour ne rien perdre. */
      var objetComptes = 0;
      var nbBrut = donnees.length;
      donnees = donnees.filter(function (i) {
        if (i && typeof i === "object") { objetComptes++; return true; }
        return false;
      });
      if (objetComptes < nbBrut) {
        try {
          localStorage.setItem(CLE_RECUPERATION, brut);
        } catch (e) { /* récupération impossible : on continue */ }
      }
      /* v1.0.99 : une tâche sans identifiant en reçoit un (import ou
         écriture ancienne), l'attribution est persistée. */
      var complete = false;
      for (var j = 0; j < donnees.length; j++) {
        if (!donnees[j].id) { donnees[j].id = nouvelId(); complete = true; }
      }
      idees = donnees;
      if (complete) sauvegarder();
      /* v1.1.0 : les deux migrations s'appliquent dès ce chargement
         (l'ancien « || » court-circuitait l'archivage des annulées
         quand le statut « Refusée » venait d'être migré). */
      var migreRefusees = migrerStatuts();
      var migreAnnulees = archiverAnnulees();
      if (migreRefusees || migreAnnulees) sauvegarder();
      /* v1.0.47 : numérotation lisible, attribuée une seule fois. */
      if (numeroterIdees()) sauvegarder();
      return;
    }
    var ancien = localStorage.getItem(CLE_ANCIENNE);
    if (ancien) {
      /* v1.0.99 : même garde pour l'ancien stockage : un contenu
         non-tableau part en récupération au lieu de planter. */
      var ancienDonnees = null;
      try {
        ancienDonnees = JSON.parse(ancien);
      } catch (e) {
        replierSurDemos(ancien);
        return;
      }
      if (!Array.isArray(ancienDonnees)) {
        replierSurDemos(ancien);
        return;
      }
      idees = ancienDonnees.map(function (i) {
        return completer(i);
      });
      /* v1.0.78 : la numérotation ne court-circuite plus l'archivage
         des annulées lors de la migration de l'ancien stockage. */
      var migreNums = numeroterIdees();
      var migreArchs = archiverAnnulees();
      if (migreNums || migreArchs) sauvegarder();
      return;
    }
  } catch (e) { /* stockage indisponible */ }
  idees = IDEES_DEMO.slice();
  /* Tâches de démonstration numérotées à l'affichage ; la première
     sauvegarde de l'utilisateur les rendra durables. */
  numeroterIdees();
}

/* v1.0.47 : numéro lisible de chaque idée, de la forme AAAA-NNN.
   Le numéro est attribué une seule fois puis conservé tel quel :
   jamais renuméroté, jamais réutilisé après suppression. Les idées
   non numérotées (données antérieures, import) reçoivent le numéro
   suivant de leur année de création, dans l'ordre chronologique. */
function numeroterIdees() {
  var modifie = false;
  var maxParAnnee = {};
  var i, m;
  for (i = 0; i < idees.length; i++) {
    m = /^(\d{4})-(\d+)$/.exec(idees[i].numero || "");
    if (m) {
      var n = Number(m[2]);
      if (!maxParAnnee[m[1]] || n > maxParAnnee[m[1]]) maxParAnnee[m[1]] = n;
    }
  }
  var aNumeroter = [];
  for (i = 0; i < idees.length; i++) {
    if (!(idees[i].numero || "").trim()) aNumeroter.push(i);
  }
  aNumeroter.sort(function (a, b) {
    var da = idees[a].date || "";
    var db = idees[b].date || "";
    if (da !== db) return da < db ? -1 : 1;
    return a - b;
  });
  for (i = 0; i < aNumeroter.length; i++) {
    var idee = idees[aNumeroter[i]];
    var annee = (idee.date || aujourdhui()).slice(0, 4);
    var suivant = (maxParAnnee[annee] || 0) + 1;
    maxParAnnee[annee] = suivant;
    idee.numero = annee + "-" + ("00" + suivant).slice(-3);
    modifie = true;
  }
  return modifie;
}

/* Numéro disponible pour une nouvelle idée de l'année donnée. */
function prochainNumero(annee) {
  var max = 0;
  for (var i = 0; i < idees.length; i++) {
    var m = /^(\d{4})-(\d+)$/.exec(idees[i].numero || "");
    if (m && m[1] === annee && Number(m[2]) > max) max = Number(m[2]);
  }
  return annee + "-" + ("00" + (max + 1)).slice(-3);
}

/* v1.0.23 : le statut « Refusée » disparaît, les idées concernées
   deviennent « Annulée » au chargement. */
function migrerStatuts() {
  var modifie = false;
  for (var i = 0; i < idees.length; i++) {
    if (idees[i] && idees[i].statut === "refusee") {
      idees[i].statut = "acceptee";
      modifie = true;
    }
  }
  return modifie;
}

/* v1.0.53 : le statut Annulée vit désormais dans l'archive, comme Soldée.
   Une idée active portant ce statut (données créées avant cette version,
   ou issues d'une sauvegarde importée) y est basculée au chargement. */
function archiverAnnulees() {
  var modifie = false;
  for (var i = 0; i < idees.length; i++) {
    if (idees[i] && idees[i].statut === "acceptee" && !idees[i].archivee) {
      idees[i].archivee = true;
      if (!idees[i].dateArchive) idees[i].dateArchive = aujourdhui();
      modifie = true;
    }
  }
  return modifie;
}

function completer(i) {
  return {
    /* v1.0.99 : identifiant attribué si l'entrée n'en porte aucun
       (ancien stockage, sauvegarde importée incomplète). */
    id: i.id || nouvelId(),
    titre: i.titre,
    description: i.description || "",
    /* v1.2.0 : synthèse IA affichée sur la fiche du Kanban. */
    resumeIA: i.resumeIA || "",
    categorie: i.categorie || "",
    statut: i.statut === "refusee" ? "acceptee" : (i.statut || "nouvelle"),
    priorite: i.priorite || "normale",
    projet: i.projet || "",
    numero: i.numero || "",
    auteur: i.auteur || "Anonyme",
    date: i.date || new Date().toISOString().slice(0, 10),
    dateMaj: i.dateMaj || "",
    archivee: !!i.archivee,
    dateArchive: i.dateArchive || "",
    /* v1.0.66 : échéance facultative (AAAA-MM-JJ) et sous-tâches
       cochables de la tâche ; vides pour les données anciennes.
       v1.0.99 : la garde echeanceValide rejette aussi les dates au bon
       format mais inexistantes (2026-13-40, 2026-02-31). */
    echeance: echeanceValide(i.echeance || "") ? i.echeance : "",
    /* v1.0.97 : début facultatif du Gantt (AAAA-MM-JJ), vide pour les
       données anciennes : la barre part alors de la date de saisie.
       v1.0.99 : même garde d'existence que l'échéance. */
    debut: echeanceValide(i.debut || "") ? i.debut : "",
    /* v1.0.96 : récurrence (vide pour les données anciennes). */
    recurrence: (i.recurrence === "hebdo" || i.recurrence === "2sem" || i.recurrence === "mensuel") ? i.recurrence : "",
    sousTaches: (Array.isArray(i.sousTaches) ? i.sousTaches : []).map(function (s) {
      return { t: String((s && s.t) || "").trim(), f: !!(s && s.f) };
    }).filter(function (s) { return s.t; }),
    pieces: i.pieces || []
  };
}

function sauvegarder() {
  try {
    localStorage.setItem(CLE_DONNEES, JSON.stringify(idees));
    /* v1.0.60 : horodatage de la sauvegarde des idées, conservé dans
       les réglages et affiché en pied de page ; il n'est actualisé
       qu'en cas d'enregistrement réussi. */
    reglages.derniereSauvegardeIdees = new Date().toISOString();
    try { localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglages)); } catch (e2) {}
    majPiedSauvegarde();
  } catch (e) {
    /* Stockage local plein (souvent des pièces jointes trop lourdes) :
    les dernières modifications ne sont pas enregistrées. */
    montrerToast("Le stockage local est plein : les dernières modifications ne peuvent pas être enregistrées. Retirez des pièces jointes ou exportez une sauvegarde, puis réessayez.");
  }
}

function chargerReglages() {
  try {
    var brut = localStorage.getItem(CLE_REGLAGES);
    if (brut) {
      reglages = Object.assign(reglages, JSON.parse(brut));
      /* v1.0.76 : migration des préférences de thème sombre/clair/systeme vers dark/light/system. */
      if (reglages.theme === "sombre") reglages.theme = "dark";
      else if (reglages.theme === "clair") reglages.theme = "light";
      else if (reglages.theme === "systeme") reglages.theme = "system";
      /* v1.0.64 : champs de l'ancienne sauvegarde locale retirés des
         réglages persistés. */
      delete reglages.sauvegardeFrequence;
      delete reglages.derniereSauvegarde;
    }
  } catch (e) {}
}

function sauvegarderReglages() {
  try { localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglages)); } catch (e) {}
}

/* ---------- Utilitaires ---------- */

function $(id) { return document.getElementById(id); }

/* v1.0.76 : toast au standard Collection Vinyle (remplace les alert natifs). */
var minuteurToast = null;
function montrerToast(message) {
  var t = $("toast");
  t.textContent = message;
  t.style.display = "block";
  if (minuteurToast) clearTimeout(minuteurToast);
  minuteurToast = setTimeout(function () { t.style.display = "none"; minuteurToast = null; }, 2600);
}

/* v1.0.76 : fenêtre de confirmation interne (remplace les confirm natifs). */
var resolveConfirmation = null;
var focusAvantConfirmation = null;
function confirmer(message, danger) {
  return new Promise(function (retour) {
    resolveConfirmation = retour;
    $("confirmation-message").textContent = message;
    $("confirmation-ok").className = danger ? "btn-danger-plein" : "btn-primaire";
    $("modal-confirmation").classList.remove("cachee");
    focusAvantConfirmation = document.activeElement;
    $("confirmation-ok").focus();
  });
}
function fermerConfirmation(valeur) {
  $("modal-confirmation").classList.add("cachee");
  if (focusAvantConfirmation) { focusAvantConfirmation.focus(); focusAvantConfirmation = null; }
  if (resolveConfirmation) { var retour = resolveConfirmation; resolveConfirmation = null; retour(valeur); }
}
$("confirmation-annuler").onclick = function () { fermerConfirmation(false); };
$("confirmation-ok").onclick = function () { fermerConfirmation(true); };

function echapper(t) {
  var d = document.createElement("div");
  d.textContent = t == null ? "" : t;
  return d.innerHTML;
}

/* v1.0.99 : échappement des contextes d'attribut — echapper couvre les
   chevrons et l'esperluette mais pas les guillemets, que l'analyseur HTML
   d'un title= ou d'un value= referme prématurément ; chaque guillemet
   devient donc &quot; en plus de l'échappement usuel. */
function echapperAttr(t) {
  return echapper(t).replace(/"/g, "&quot;");
}

/* ---------- Éditeur de texte enrichi (descriptions) ----------
   Les descriptions peuvent être mises en forme (gras, italique, souligné,
   listes). Le HTML est assaini à l'enregistrement comme à l'affichage :
   seules les balises de mise en forme sont conservées, tout le reste est
   ignoré ou réduit à son texte, et le texte est systématiquement échappé. */

function assainirNoeud(noeud, dansListe) {
  var sortie = "";
  for (var n = noeud.firstChild; n; n = n.nextSibling) sortie += assainirFragment(n, dansListe);
  return sortie;
}

function assainirFragment(n, dansListe) {
  if (n.nodeType === 3) return echapper(n.nodeValue);
  if (n.nodeType !== 1) return "";
  var tag = n.tagName;
  var contenu = function () { return assainirNoeud(n, false); };
  if (tag === "BR") return "<br>";
  if (tag === "UL" || tag === "OL") return "<" + tag.toLowerCase() + ">" + assainirNoeud(n, true) + "</" + tag.toLowerCase() + ">";
  if (tag === "LI" && dansListe) return "<li>" + assainirNoeud(n, false) + "</li>";
  if (tag === "B" || tag === "STRONG") return "<b>" + contenu() + "</b>";
  if (tag === "I" || tag === "EM") return "<i>" + contenu() + "</i>";
  if (tag === "U") return "<u>" + contenu() + "</u>";
  /* v1.0.35 : cases à cocher de la description. Seules les deux formes
     attendues passent (case libre ou cochée), sans aucun attribut. Le
     contenu accidentellement saisi dans la case est préservé : il est
     rendu après la case (un texte tapé à l'intérieur de la case au
     moment de l'insertion ne doit pas disparaître à l'enregistrement).
     Tout autre span est déballé sans ajout de saut de ligne. */
  if (tag === "SPAN") {
    var cls = String(n.className || "");
    if (cls === "case" || cls === "case cochee") return '<span class="' + cls + '"></span>' + contenu();
    return contenu();
  }
  if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEMPLATE" || tag === "IFRAME" ||
      tag === "OBJECT" || tag === "EMBED" || tag === "SVG" || tag === "IMG" || tag === "A") return "";
  /* Div et autres conteneurs de bloc : déballés, un saut de ligne marque la séparation */
  return contenu() + "<br>";
}

/* v1.0.62 : une case vide en fin de description n'a pas de sens (aucun
   texte a cocher) : elle est retiree au meme titre que les sauts de
   ligne finaux, a l enregistrement comme a l affichage. */
function assainirHTML(html) {
  var zone = document.createElement("div");
  zone.innerHTML = html;
  return assainirNoeud(zone, false)
    .replace(/(?:(?:<br>)|<span class="case"><\/span>(?:&nbsp;|\s)*)+$/i, "")
    .replace(/^(?:<br>)+/i, "");
}

function contientBaliseMiseEnForme(t) {
  return /<(b|strong|i|em|u|ul|ol|li|br|p|span)[\s/>]/i.test(t);
}

/* Affichage et édition : HTML assaini si mise en forme, texte échappé sinon. */
function descriptionHTML(t) {
  if (!t) return "";
  if (contientBaliseMiseEnForme(t)) return assainirHTML(t);
  return echapper(t).replace(/\n/g, "<br>");
}

/* Texte brut (recherche, assistant IA) : balises retirées. */
function texteBrut(t) {
  if (!t) return "";
  if (!contientBaliseMiseEnForme(t)) return t;
  return t.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim();
}

/* Lecture d'une zone d'édition : HTML assaini, vide si aucune saisie. */
function lireEditeur(zone) {
  if (!zone.textContent.trim() && !zone.innerHTML.replace(/<br\s*\/?>/gi, "").trim()) return "";
  return assainirHTML(zone.innerHTML);
}

/* v1.0.62 : place le curseur à la fin de la zone d'édition ; après une
   réécriture du contenu, le point d'insertion est rétabli pour que la
   suite de la frappe se poursuive au bon endroit ; sans effet si l'API
   de sélection du navigateur n'est pas disponible. */
function placerCurseurFin(zone) {
  if (!document.createRange || !window.getSelection) return;
  var plage = document.createRange();
  plage.selectNodeContents(zone);
  plage.collapse(false);
  var selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(plage);
}

function brancherEditeur(zoneId, barreId) {
  var zone = $(zoneId);
  $(barreId).addEventListener("mousedown", function (e) {
    var b = e.target.closest("button[data-format]");
    if (!b) return;
    e.preventDefault();
    zone.focus();
    var format = b.getAttribute("data-format");
    if (format === "case") {
      /* v1.0.35 : insertion d'une case à cocher à l'emplacement du
         curseur (insertHTML : navigateurs Chromium et Safari). */
      document.execCommand("insertHTML", false, '<span class="case"></span>&nbsp;');
    } else {
      document.execCommand(format, false, null);
    }
  });
  zone.addEventListener("click", function (e) {
    /* Case à cocher : un clic sur la case la coche ou la décoche. Du
       texte saisi par accident dans la case est replacé juste après. */
    var c = e.target && e.target.closest ? e.target.closest("span.case") : null;
    if (c) {
      e.preventDefault();
      c.classList.toggle("cochee");
      while (c.firstChild) c.parentNode.insertBefore(c.firstChild, c.nextSibling);
    }
  });
  zone.addEventListener("input", function () {
    /* Zone vidée : retirer le <br> résiduel pour restaurer le texte indicatif */
    if (!zone.textContent.trim() && zone.innerHTML.replace(/<br\s*\/?>/gi, "").trim() === "") zone.innerHTML = "";
  });
  /* v1.0.62 : intégration automatique des cases à cocher : dès qu'une
     ligne commence par une case, le saut de ligne en propose une
     nouvelle en tête de la ligne suivante ; une case vide glissée en
     fin de ligne rejoint la tête de la ligne suivante ; un saut de
     ligne sur une case vide seule referme la liste (la case disparaît). */
  zone.addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    zone.focus();
    var html = zone.innerHTML;
    var segments = html.split(/<br\s*\/?>/i);
    var courante = segments[segments.length - 1] || "";
    var finCase = /<span class="case"><\/span>(?:&nbsp;|\s)*$/i.exec(courante);
    var sansFinCase = finCase ? courante.slice(0, finCase.index) : courante;
    var apresEspaces = sansFinCase.replace(/^(?:&nbsp;|\s)+/, "");
    var teteCase = /^<span class="case(?:\s+cochee)?"><\/span>/i.exec(apresEspaces);
    if (finCase && apresEspaces === "") {
      /* Case vide seule sur la ligne : sortie de la liste, la case disparaît. */
      zone.innerHTML = html.slice(0, html.length - finCase[0].length);
      placerCurseurFin(zone);
      document.execCommand("insertHTML", false, "<br>");
      return;
    }
    if (finCase || (teteCase && apresEspaces.slice(teteCase[0].length).replace(/(?:&nbsp;|\s)+$/, "") !== "")) {
      /* La ligne porte une case : la ligne suivante en reçoit une. */
      if (finCase) {
        zone.innerHTML = html.slice(0, html.length - finCase[0].length);
        placerCurseurFin(zone);
      }
      document.execCommand("insertHTML", false, "<br>");
      document.execCommand("insertHTML", false, '<span class="case"></span>&nbsp;');
      return;
    }
    document.execCommand("insertHTML", false, "<br>");
  });
}

function statutInfo(id) {
  for (var i = 0; i < STATUTS.length; i++) if (STATUTS[i].id === id) return STATUTS[i];
  return STATUTS[0];
}

function prioriteInfo(id) {
  for (var i = 0; i < PRIORITES.length; i++) if (PRIORITES[i].id === id) return PRIORITES[i];
  return PRIORITES[2];
}

function rangPriorite(id) {
  return PRIORITES.findIndex(function (p) { return p.id === id; });
}

function trouver(id) {
  for (var i = 0; i < idees.length; i++) if (idees[i].id === id) return idees[i];
  return null;
}

/* v1.1.1 : date du jour en heure locale de l'appareil (comme dateLocale) ;
   l'heure UTC attribuait la date de la veille à une tâche créée entre
   minuit et une heure du matin (deux heures en été), et le mauvais millésime
   à la numérotation d'une tâche créée au petit matin du 1er janvier. */
function aujourdhui() { return dateLocale(); }

/* Date locale AAAA-MM-JJ (fuseau de l'appareil) : l'heure UTC décalerait le
   nom de la sauvegarde sur le jour suivant en fin de soirée (après 23 h à
   l'heure d'hiver en France, après 22 h à l'heure d'été). */
function dateLocale() {
  var d = new Date();
  var deux = function (n) { return (n < 10 ? "0" : "") + n; };
  return d.getFullYear() + "-" + deux(d.getMonth() + 1) + "-" + deux(d.getDate());
}

/* v1.0.66 : date locale à n jours d'aujourd'hui (échéance de demain pour
   les rappels, borne de la semaine pour le filtre d'échéance). */
function dateRelative(decalJours) {
  var d = new Date();
  d.setDate(d.getDate() + decalJours);
  var deux = function (n) { return (n < 10 ? "0" : "") + n; };
  return d.getFullYear() + "-" + deux(d.getMonth() + 1) + "-" + deux(d.getDate());
}

/* ---------- v1.0.66 : sous-tâches et échéances ---------- */

/* Lecture d'une zone de saisie « une sous-tâche par ligne » : une ligne
   commençant par [x] (ou [X]) est une étape faite, les puces et
   numérotations accidentelles sont retirées, les lignes vides ignorées. */
function lireSousTaches(texte) {
  var sortie = [];
  var lignes = String(texte || "").split(/\r?\n/);
  for (var i = 0; i < lignes.length; i++) {
    var l = lignes[i].trim().replace(/^[-*•]\s+/, "").replace(/^\d+[.)]\s+/, "");
    if (!l) continue;
    var faite = false;
    var m = /^\[(x|X)\]\s*/.exec(l);
    if (m) { faite = true; l = l.slice(m[0].length); }
    l = l.trim();
    if (l) sortie.push({ t: l, f: faite });
  }
  return sortie;
}

/* Écriture inverse pour la fenêtre de modification : une étape faite est
   préfixée par [x], le retour à la ligne sépare les étapes. */
function ecrireSousTaches(liste) {
  return (liste || []).map(function (s) { return (s.f ? "[x] " : "") + s.t; }).join("\n");
}

/* Une échéance n'est retenue que si elle est une date AAAA-MM-JJ.
   v1.0.99 : contrôle d'existence par aller-retour — l'analyseur de
   V8 normalise « 2026-02-31T12:00 » en 3 mars, de sorte qu'un simple
   isNaN laisse passer des dates inexistantes ; la date lue doit donc
   revenir identique à la date écrite (2026-13-40 et 2026-02-31 sont
   refusées comme n'importe quel texte hors format). */
function echeanceValide(e) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e || "")) return false;
  var d = new Date(e + "T12:00");
  return !isNaN(d.getTime()) &&
    d.getFullYear() === parseInt(e.slice(0, 4), 10) &&
    d.getMonth() + 1 === parseInt(e.slice(5, 7), 10) &&
    d.getDate() === parseInt(e.slice(8, 10), 10);
}

/* Étiquette du badge d'échéance : « Échéance : 05/12 » ; dépassée si la
   date est antérieure à aujourd'hui et la tâche encore active. */
function badgeEcheance(i, archive) {
  if (!echeanceValide(i.echeance)) return "";
  var depassee = !archive && i.echeance < aujourdhui();
  return '<span class="badge echeance' + (depassee ? " depassee" : "") + '">Échéance : ' +
    i.echeance.slice(8, 10) + "/" + i.echeance.slice(5, 7) + "</span>";
}

/* v1.0.96 : badge de récurrence (↻) sur les fiches de la liste et du
   Kanban, avec le libellé complet en infobulle. */
function badgeRecurrence(i) {
  if (!i.recurrence) return "";
  var r = RECURRENCES.filter(function (x) { return x.id === i.recurrence; })[0];
  if (!r) return "";
  return '<span class="badge recurrence" title="Tâche récurrente : ' + r.label.toLowerCase() + '">↻ ' + r.court + '</span>';
}

/* Filtre d'échéance : toutes, dépassée (avant aujourd'hui), aujourd'hui,
   cette semaine (aujourd'hui à aujourd'hui + 6 jours), sans échéance. */
function tacheDansEcheance(i, filtre) {
  if (filtre === "toutes") return true;
  var e = i.echeance || "";
  if (filtre === "aucune") return !echeanceValide(e);
  if (!echeanceValide(e)) return false;
  var auj = aujourdhui();
  if (filtre === "jour") return e === auj;
  if (filtre === "depassee") return e < auj;
  if (filtre === "semaine") return e >= auj && e <= dateRelative(6);
  return true;
}

/* Progression des sous-tâches : nombre d'étapes faites et total. */
function progressionSousTaches(i) {
  var liste = i.sousTaches || [];
  var faites = 0;
  for (var n = 0; n < liste.length; n++) if (liste[n].f) faites++;
  return { faites: faites, total: liste.length };
}

/* Sous-tâches affichées sur une fiche : une ligne par étape, la case
   cochable porte le rang de l'étape (data-soustache), une étape faite est
   barrée. Les cases de description sont indépendantes : leur rang est
   porté par leur position, celles des sous-tâches par l'attribut.
   v1.0.94 : sur les fiches de l'archive, la zone est masquée d'emblée
   derrière le bouton « Découvrir le descriptif ». */
function sousTachesCarte(i, masquee) {
  var liste = i.sousTaches || [];
  if (!liste.length) return "";
  var html = '<div class="sous-taches' + (masquee ? " cachee" : "") + '">';
  for (var n = 0; n < liste.length; n++) {
    html += '<div class="sous-tache' + (liste[n].f ? " faite" : "") + '">' +
      '<span class="case' + (liste[n].f ? " cochee" : "") + '" data-soustache="' + n + '"></span>' +
      '<span class="sous-tache-texte">' + echapper(liste[n].t) + "</span></div>";
  }
  return html + "</div>";
}

/* Coche ou décoche la n-ième sous-tâche d'une tâche depuis sa fiche,
   sans ouvrir la fenêtre de modification. */
function basculerSousTache(id, index) {
  var i = trouver(id);
  if (!i || !i.sousTaches || !i.sousTaches[index]) return;
  i.sousTaches[index].f = !i.sousTaches[index].f;
  i.dateMaj = aujourdhui();
  sauvegarder();
  rendre();
  if (vue === "archive") rendreArchive();
}

function nouvelId() {
  return (crypto.randomUUID) ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2);
}

/* ---------- Pièces jointes (photos et fichiers) ---------- */

var MAX_PIECES = 5;
/* Taille maximale d'une pièce (caractères de l'URL de données, soit environ
   500 Ko de contenu binaire) : le stockage local du navigateur plafonne à
   quelques mégaoctets pour l'ensemble des idées. */
var MAX_TAILLE_PIECE = 700000;

var piecesNouvelles = [];
var piecesEnEdition = [];

function estImage(piece) {
  return !!piece.type && piece.type.indexOf("image/") === 0;
}

/* Photo réduite (1200 px de côté maximum, JPEG) pour que le stockage local
   reste dans des tailles raisonnables. */
function reduireImage(donnees, rappel) {
  var img = new Image();
  img.onload = function () {
    var cote = Math.max(img.width || 0, img.height || 0);
    if (!cote || (cote <= 1200 && donnees.length <= 300000)) { rappel(donnees); return; }
    var k = Math.min(1, 1200 / cote);
    var toile = document.createElement("canvas");
    toile.width = Math.max(1, Math.round((img.width || 1200) * k));
    toile.height = Math.max(1, Math.round((img.height || 900) * k));
    var ctx = toile.getContext("2d");
    if (!ctx || !ctx.drawImage) { rappel(donnees); return; }
    ctx.drawImage(img, 0, 0, toile.width, toile.height);
    var sortie = toile.toDataURL("image/jpeg", 0.82);
    rappel(sortie && sortie.indexOf("data:image") === 0 ? sortie : donnees);
  };
  img.onerror = function () { rappel(donnees); };
  img.src = donnees;
}

/* Lit les fichiers choisis, réduit les photos puis ajoute chaque pièce
   à la liste, avec un message en cas de limite atteinte. */
function ajouterFichiers(liste, fichiers, idListe, idMessage) {
  var index = 0;
  var message = function (texte) { $(idMessage).textContent = texte; };
  var traiter = function () {
    if (index >= fichiers.length) return;
    var fichier = fichiers[index++];
    if (liste.length >= MAX_PIECES) {
      message("Maximum de " + MAX_PIECES + " pièces jointes par tâche.");
      return;
    }
    var lecteur = new FileReader();
    lecteur.onload = function () {
      var donnees = String(lecteur.result || "");
      if (donnees.indexOf("data:") !== 0) { message("Ce type de fichier n'est pas lisible."); traiter(); return; }
      var garder = function (donneesFinales) {
        if (donneesFinales.length > MAX_TAILLE_PIECE) {
          /* Le rendu remet un message standard : l'erreur est réaffichée
             ensuite, sinon elle serait aussitôt effacée. */
          rendreZonePieces(idListe, liste, idMessage);
          message("« " + fichier.name + " » est trop volumineux (environ 500 Ko maximum par pièce, photos comprises).");
        } else {
          liste.push({ nom: fichier.name || "fichier", type: fichier.type || "", donnees: donneesFinales });
          rendreZonePieces(idListe, liste, idMessage);
        }
        traiter();
      };
      if (fichier.type && fichier.type.indexOf("image/") === 0) reduireImage(donnees, garder);
      else garder(donnees);
    };
    lecteur.readAsDataURL(fichier);
  };
  traiter();
}

function rendreZonePieces(idListe, liste, idMessage) {
  var html = "";
  for (var i = 0; i < liste.length; i++) {
    var p = liste[i];
    var retirer = '<button type="button" class="piece-retirer" data-index="' + i + '" title="Retirer la pièce">✕</button>';
    if (estImage(p)) {
      html += '<div class="piece-apercu"><img src="' + p.donnees + '" alt="' + echapperAttr(p.nom) + '">' + retirer + '</div>';
    } else {
      html += '<div class="piece-fichier"><span>' + echapper(p.nom) + '</span>' + retirer + '</div>';
    }
  }
  $(idListe).innerHTML = html;
  if (idMessage) $(idMessage).textContent = liste.length >= MAX_PIECES ? "Maximum de " + MAX_PIECES + " pièces jointes par tâche." : "";
}

function brancherZonePieces(idListe, liste, idMessage) {
  $(idListe).addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("button.piece-retirer") : null;
    if (!b) return;
    liste.splice(Number(b.getAttribute("data-index")), 1);
    rendreZonePieces(idListe, liste, idMessage);
  });
}

/* Aperçu des pièces sur une fiche : photos en miniatures, autres fichiers
   en liens téléchargeables. */
function piecesCarte(i) {
  var liste = i.pieces || [];
  if (!liste.length) return "";
  var html = '<div class="pieces-carte">';
  for (var p = 0; p < liste.length; p++) {
    if (estImage(liste[p])) {
      html += '<a href="' + liste[p].donnees + '" target="_blank" rel="noopener"><img src="' + liste[p].donnees + '" alt="' + echapperAttr(liste[p].nom) + '"></a>';
    } else {
      html += '<a class="piece-lien" href="' + liste[p].donnees + '" target="_blank" rel="noopener" download="' + echapperAttr(liste[p].nom) + '">' + echapper(liste[p].nom) + '</a>';
    }
  }
  return html + '</div>';
}

/* ---------- Thème ---------- */

var ecouteurSysteme = null;

function appliquerTheme() {
  var sombre = false;
  if (reglages.theme === "dark") sombre = true;
  else if (reglages.theme === "system") {
    sombre = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  if (sombre) document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.setAttribute("data-theme", "light");
  var mt = document.querySelector ? document.querySelector('meta[name="theme-color"]') : null;
  if (mt) mt.setAttribute("content", sombre ? "#0b0d14" : "#f2f3f8");
  var rapid = $("btn-theme-rapid");
  if (rapid) {
    var label = sombre ? "Activer le thème clair" : "Activer le thème sombre";
    rapid.title = label;
    rapid.setAttribute("aria-label", label);
  }
  if (ecouteurSysteme) ecouteurSysteme.removeEventListener("change", surChangementSysteme);
  ecouteurSysteme = null;
  if (reglages.theme === "system") {
    ecouteurSysteme = window.matchMedia("(prefers-color-scheme: dark)");
    ecouteurSysteme.addEventListener("change", surChangementSysteme);
  }
}

function surChangementSysteme() { appliquerTheme(); }

/* ---------- Navigation ---------- */

function changerVue(nouvelle) {
  vue = nouvelle;
  var sections = document.querySelectorAll(".vue");
  for (var i = 0; i < sections.length; i++) sections[i].classList.add("cachee");
  $("vue-" + nouvelle).classList.remove("cachee");
  var boutons = $("nav").querySelectorAll("button");
  /* v1.0.39 : le formulaire d'ajout vit dans le menu Idées ; l'onglet
     Idées reste donc actif pendant la saisie. */
  var cible = nouvelle === "ajouter" ? "idees" : nouvelle;
  for (var j = 0; j < boutons.length; j++) {
    boutons[j].classList.toggle("act", boutons[j].getAttribute("data-vue") === cible);
  }
  if (nouvelle === "statistiques") rendreStatistiques();
  if (nouvelle === "kanban") rendreKanban();
  /* v1.0.97 : le Gantt se dessine à l'entrée dans la vue. */
  if (nouvelle === "gantt") rendreGantt();
  /* v1.0.101 : la vue Aujourd'hui se dessine à l'entrée dans la vue. */
  if (nouvelle === "aujourd'hui") rendreAujourdhui();
  /* v1.1.1 : le Calendrier se dessine à l'entrée dans la vue. */
  if (nouvelle === "calendrier") rendreCalendrier();
  if (nouvelle === "archive") rendreArchive();
  if (nouvelle === "ia") remplirSelectIA();
  window.scrollTo(0, 0);
}

/* ---------- Vue Tâches ---------- */


/* KPI commun : les quatre icônes et les quatre teintes reprennent Notion. */
var KPI_COLORS = ["#8b5cf6", "#fb7185", "#fbbf24", "#34d399"];
var KPI_ICONS = [
  '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  '<path d="M12 22c4 0 7-2.8 7-6.5 0-3-2-5.5-4.5-7.5.2 2-1 3.5-2.5 4.5.5-3.5-1.5-6.5-4-8 .5 4-3 6.5-3 11C5 19.2 8 22 12 22Z"/>',
  '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>'
];
function kpiGrid(cards) {
  return cards.map(function (c, i) {
    var n = i % 4;
    return '<div class="kpi-modern" data-kpi="' + n + '" style="--kpi-color:' + KPI_COLORS[n] + '">' +
      '<div class="kpi-top-modern"><span class="kpi-icon-modern"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + KPI_ICONS[n] + '</svg></span></div>' +
      '<b>' + c[0] + '</b><span class="kpi-label-modern">' + c[1] + '</span></div>';
  }).join("");
}

function rendreStatsMini() {
  var actives = idees.filter(function (i) { return !i.archivee; });
  var auj = aujourdhui();
  var retards = actives.filter(function (i) {
    return i.statut === "retard" || (echeanceValide(i.echeance) && i.echeance < auj);
  });
  var priorities = actives.filter(function (i) { return i.priorite === "urgente" || i.priorite === "haute"; });
  var soldees = idees.filter(function (i) { return i.archivee && i.statut === "soldee"; }).length;
  var taux = actives.length + soldees > 0 ? Math.round(soldees / (actives.length + soldees) * 100) : 0;
  $("stats-mini").innerHTML = kpiGrid([
    [actives.length, "Actions ouvertes"],
    [retards.length, "En retard"],
    [priorities.length, "Priorités"],
    [taux + " %", "Taux de réalisation"]
  ]);
  var cartes = $("stats-mini").querySelectorAll(".kpi-modern");
  if (cartes[0]) cartes[0].addEventListener("click", function () { filtreStatut = "tous"; rendre(); });
  if (cartes[1]) cartes[1].addEventListener("click", function () { filtreStatut = "retard"; rendre(); });
}

function rendreFiltres() {
  var actives = idees.filter(function (i) { return !i.archivee; });
  var visibles = STATUTS.filter(function (s) { return s.id !== "soldee" && s.id !== "acceptee"; });
  var boutons = [{ id: "tous", label: "Toutes (" + actives.length + ")" }].concat(visibles.map(function (s) { return { id: s.id, label: s.label }; }));
  $("filtres").innerHTML = boutons.map(function (b) {
    return '<button data-filtre="' + b.id + '" class="' + (filtreStatut === b.id ? "act" : "") + '">' + b.label + '</button>';
  }).join("");
  var el = $("filtres").querySelectorAll("button");
  for (var i = 0; i < el.length; i++) {
    el[i].addEventListener("click", function () {
      filtreStatut = this.getAttribute("data-filtre");
      rendreListe();
      rendreFiltres();
    });
  }
}

function trierIdees(liste, critere) {
  var ordre = liste.slice();
  if (critere === "ancien") ordre.sort(function (a, b) { return (a.date || "").localeCompare(b.date || ""); });
  else if (critere === "priorite") ordre.sort(function (a, b) { return rangPriorite(a.priorite) - rangPriorite(b.priorite); });
  else if (critere === "titre") ordre.sort(function (a, b) { return a.titre.localeCompare(b.titre); });
  else ordre.sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
  return ordre;
}

function rendreListe() {
  var q = recherche.toLowerCase();
  var cat = $("filtre-categorie") ? $("filtre-categorie").value : "toutes";
  var prio = $("filtre-priorite") ? $("filtre-priorite").value : "toutes";
  var visibles = idees.filter(function (i) {
    return !i.archivee &&
      (filtreStatut === "tous" || i.statut === filtreStatut) &&
      (cat === "toutes" || i.categorie === cat) &&
      (prio === "toutes" || i.priorite === prio) &&
      /* v1.0.66 : filtre rapide d'échéance de la barre d'outils. */
      tacheDansEcheance(i, filtreEcheance) &&
      (!q || (i.numero + " " + i.titre + " " + texteBrut(i.description) + " " + i.auteur + " " + (i.projet || "") + " " + (i.categorie || "") + " " + (i.echeance || "")).toLowerCase().indexOf(q) >= 0);
  });
  visibles = trierIdees(visibles, tri);

  $("vide").classList.toggle("cachee", visibles.length > 0);
  $("liste").innerHTML = visibles.map(function (i) { return carteIdee(i, false); }).join("");
}

function carteIdee(i, archive) {
  var st = statutInfo(i.statut);
  var pr = prioriteInfo(i.priorite);
  var boutons = "";
  if (!archive) {
    boutons =
      '<button class="btn-discret" data-action="archiver">Archiver</button>' +
      '<button class="btn-discret" data-action="dupliquer">Dupliquer</button>' +
      '<button class="btn-discret" data-action="editer">Modifier</button>' +
      /* v1.0.59 : suppression définitive depuis la liste active,
         avec la confirmation de purger(). */
      '<button class="btn-discret" data-action="purger">Supprimer définitivement</button>';
  } else {
    boutons =
      '<button class="btn-discret" data-action="editer">Modifier</button>' +
      '<button class="btn-discret" data-action="dupliquer">Dupliquer</button>' +
      '<button class="btn-discret" data-action="restaurer">Restaurer</button>' +
      '<button class="btn-discret" data-action="purger">Supprimer définitivement</button>';
  }
  return (
    '<div class="carte idee" data-id="' + i.id + '">' +
      '<div class="idee-corps">' +
        '<div class="idee-titre">' +
          '<h3>' + echapper(i.titre) + '</h3>' +
          (i.numero ? '<span class="badge numero">' + echapper(i.numero) + '</span>' : '') +
          '<span class="badge ' + pr.classe + '">' + pr.label + '</span>' +
          (i.projet ? '<span class="badge projet">' + echapper(i.projet) + '</span>' : '') +
          (i.categorie ? '<span class="badge">' + echapper(i.categorie) + '</span>' : '') +
          /* v1.0.66 : badge d'échéance, rouge quand elle est dépassée. */
          badgeEcheance(i, archive) +
          /* v1.0.96 : badge de récurrence. */
          badgeRecurrence(i) +
          '<span class="badge statut ' + st.classe + '">' + st.label + '</span>' +
        '</div>' +
        /* v1.0.66 : étapes cochables de la tâche, sous la description.
           v1.0.94 : sur une fiche archivée, le bouton « Découvrir le
           descriptif » apparaît dès que la fiche porte un descriptif ou
           des sous-tâches, et il révèle l'un et l'autre ; les deux zones
           sont masquées d'emblée. */
        (archive && (i.description || (i.sousTaches && i.sousTaches.length)) ? '<button type="button" class="btn-discret btn-descriptif" data-action="descriptif">Découvrir le descriptif</button>' : '') +
        (i.description ? (archive ? '<div class="description cachee">' + descriptionHTML(i.description) + '</div>' : '<div class="description">' + descriptionHTML(i.description) + '</div>') : '') +
        sousTachesCarte(i, archive) +
        piecesCarte(i) +
        '<div class="meta">' +
          '<span>' + echapper(i.auteur) + ' · ' + i.date + (i.dateMaj ? ' · modifiée le ' + i.dateMaj : '') + (archive && i.dateArchive ? ' · archivée le ' + i.dateArchive : '') + '</span>' +
          (archive ? "" :
          '<select class="mini" data-action="statut">' +
            STATUTS.map(function (s) { return '<option value="' + s.id + '"' + (s.id === i.statut ? ' selected' : '') + '>' + s.label + '</option>'; }).join("") +
          '</select>') +
          boutons +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

function remplirCategories() {
  var cats = categoriesUtilisees();
  $("liste-categories").innerHTML = cats.map(function (c) { return '<option value="' + echapperAttr(c) + '"></option>'; }).join("");
  remplirSelectCategories("filtre-categorie", cats);
  remplirSelectCategories("archive-filtre-categorie", cats);
}

/* v1.0.38 : options du filtre par catégorie, partagées par la liste des
   idées actives et l'archive ; la sélection courante est conservée. */
function remplirSelectCategories(idSelect, cats) {
  var sel = $(idSelect);
  if (!sel) return;
  var courant = sel.value;
  sel.innerHTML = '<option value="toutes">Toutes catégories</option>' +
    cats.map(function (c) { return '<option value="' + echapperAttr(c) + '">' + echapper(c) + '</option>'; }).join("");
  sel.value = "toutes";
  for (var i = 0; i < cats.length; i++) {
    if (cats[i] === courant) { sel.value = courant; break; }
  }
}

function rendre() {
  rendreStatsMini();
  remplirCategories();
  remplirProjets();
  rendreFiltres();
  rendreListe();
  rendreKanban();
  /* v1.0.101 : la vue Aujourd'hui se rafraîchit avec le reste des vues
     actives : tout changement (statut, archivage, édition, sous-tâche
     cochée) rafraîchit aussi la vue ouverte. */
  if (vue === "aujourd'hui") rendreAujourdhui();
  /* v1.1.1 : le Calendrier se rafraîchit avec le reste des vues actives ;
     le mois et la journée choisis persistent pendant la session. */
  if (vue === "calendrier") rendreCalendrier();
}

/* ---------- Vue Kanban (v1.0.48) ---------- */

/* Vue simplifiée : les idées actives sont réparties en colonnes par
   statut. Un appui sur une fiche ouvre la fenêtre de modification ;
   un appui long (260 ms) suivi d'un glissement la déplace vers une
   autre colonne : le statut est mis à jour, daté et enregistré.
   Les idées soldées vivent dans l'Archive et n'ont pas de colonne. */

var kanbanGlisse = null;
var kanbanBlocageClic = false;

function statutsKanban() {
  /* v1.0.53 : la colonne En retard remplace Annulée sur la planche.
     Une idée en retard reste vivante et mérite sa place sur la planche ;
     une idée annulée a quitté le jeu, elle vit désormais dans l'archive. */
  var ORDRE_KANBAN = ["nouvelle", "etude", "standby", "retard"];
  return ORDRE_KANBAN.map(function (id) { return statutInfo(id); });
}

function carteKanban(i) {
  var pr = prioriteInfo(i.priorite);
  /* v1.0.66 : progression des sous-tâches affichée sur la fiche. */
  var progression = progressionSousTaches(i);
  return (
    '<div class="kanban-carte" data-id="' + i.id + '">' +
      '<div class="idee-titre">' +
        '<h3>' + echapper(i.titre) + '</h3>' +
        (i.numero ? '<span class="badge numero">' + echapper(i.numero) + '</span>' : '') +
      '</div>' +
      /* v1.2.0 : synthèse rédigée par l'assistant IA et enregistrée sur la
         tâche, affichée sous le titre pour lire la tâche d'un coup d'œil. */
      (i.resumeIA ? '<div class="kanban-resume">' + echapper(texteBrut(i.resumeIA)) + '</div>' : '') +
      '<div class="kanban-badges">' +
        '<span class="badge ' + pr.classe + '">' + pr.label + '</span>' +
        (i.projet ? '<span class="badge projet">' + echapper(i.projet) + '</span>' : '') +
        (i.categorie ? '<span class="badge">' + echapper(i.categorie) + '</span>' : '') +
        /* v1.0.66 : progression des sous-tâches et échéance (rouge si
           dépassée) sur la fiche du Kanban. */
        (progression.total ? '<span class="badge sous-taches-badge">' + progression.faites + "/" + progression.total + '</span>' : '') +
        badgeEcheance(i, false) +
        /* v1.0.96 : badge de récurrence sur la fiche du Kanban. */
        badgeRecurrence(i) +
      '</div>' +
      '<div class="kanban-meta">' + echapper(i.auteur) + ' · ' + i.date + '</div>' +
    '</div>'
  );
}

function rendreKanban() {
  var colonnes = statutsKanban();
  var html = "";
  for (var c = 0; c < colonnes.length; c++) {
    var s = colonnes[c];
    var contenu = idees.filter(function (i) {
      /* v1.0.66 : les filtres rapides du Kanban (priorité, échéance)
         s'appliquent à toutes les colonnes ; les compteurs suivent. */
      return !i.archivee && i.statut === s.id &&
        (kanbanFiltrePriorite === "toutes" || i.priorite === kanbanFiltrePriorite) &&
        tacheDansEcheance(i, kanbanFiltreEcheance);
    });
    contenu = trierIdees(contenu, "recent");
    html +=
      '<div class="kanban-colonne" data-statut="' + s.id + '">' +
        '<div class="kanban-entete"><span class="kanban-titre">' + s.label + '</span>' +
        '<span class="kanban-nombre">' + contenu.length + '</span></div>' +
        '<div class="kanban-cartes">' + contenu.map(carteKanban).join("") + '</div>' +
      '</div>';
  }
  $("kanban").innerHTML = html;
}

/* Colonne située sous le point (x, y) ; le fantôme porte
   pointer-events: none et ne masque donc jamais la colonne. */
function colonneKanban(x, y) {
  var sous = document.elementFromPoint(x, y);
  return (sous && sous.closest) ? sous.closest(".kanban-colonne") : null;
}

function deplacerKanban(id, statutCible) {
  var i = trouver(id);
  var cible = statutInfo(statutCible);
  /* v1.0.53 : Soldée et Annulée sont des statuts d'archive : aucune
     colonne ne les porte, un déplacement vers eux est refusé. */
  if (!i || i.archivee || cible.id === "soldee" || cible.id === "acceptee" || i.statut === cible.id) return;
  i.statut = cible.id;
  i.dateMaj = aujourdhui();
  sauvegarder();
  rendre();
}

function demarrerGlisseKanban(appui) {
  var carte = appui.carte;
  var rect = carte.getBoundingClientRect();
  kanbanGlisse = {
    id: appui.id,
    carte: carte,
    fantome: null,
    dx: appui.x - rect.left,
    dy: appui.y - rect.top,
    colonneMarquee: null
  };
  carte.classList.add("prise");
  var fantome = carte.cloneNode(true);
  fantome.classList.remove("prise");
  fantome.classList.add("fantome");
  fantome.style.width = rect.width + "px";
  document.body.appendChild(fantome);
  kanbanGlisse.fantome = fantome;
  animerFantomeKanban(appui.x, appui.y);
  /* Petit retour tactile au décollage de la fiche. */
  if (typeof navigator !== "undefined" && navigator.vibrate) {
    try { navigator.vibrate(12); } catch (e) {}
  }
}

function animerFantomeKanban(x, y) {
  if (!kanbanGlisse || !kanbanGlisse.fantome) return;
  kanbanGlisse.fantome.style.left = (x - kanbanGlisse.dx) + "px";
  kanbanGlisse.fantome.style.top = (y - kanbanGlisse.dy) + "px";
}

function marquerColonneKanban(colonne) {
  if (!kanbanGlisse) return;
  if (kanbanGlisse.colonneMarquee && kanbanGlisse.colonneMarquee !== colonne) {
    kanbanGlisse.colonneMarquee.classList.remove("cible");
  }
  kanbanGlisse.colonneMarquee = colonne || null;
  if (colonne) colonne.classList.add("cible");
}

function arreterGlisseKanban() {
  if (!kanbanGlisse) return;
  if (kanbanGlisse.carte) kanbanGlisse.carte.classList.remove("prise");
  if (kanbanGlisse.fantome && kanbanGlisse.fantome.parentNode) {
    kanbanGlisse.fantome.parentNode.removeChild(kanbanGlisse.fantome);
  }
  if (kanbanGlisse.colonneMarquee) kanbanGlisse.colonneMarquee.classList.remove("cible");
  kanbanGlisse = null;
}

function brancherKanban() {
  var zone = $("kanban");
  var appui = null;
  var minuterie = 0;

  zone.addEventListener("pointerdown", function (e) {
    if (kanbanGlisse) return;
    if (e.button !== undefined && e.button !== 0) return;
    var carte = e.target.closest ? e.target.closest(".kanban-carte") : null;
    if (!carte) return;
    appui = { carte: carte, id: carte.getAttribute("data-id"), x: e.clientX, y: e.clientY, bouge: false };
    /* Appui long : la fiche se détache et suit le doigt ; un déplacement
       avant l'échéance (défilement) annule le glissement. */
    minuterie = setTimeout(function () {
      if (appui && !appui.bouge) demarrerGlisseKanban(appui);
    }, 260);
  });

  zone.addEventListener("pointermove", function (e) {
    if (kanbanGlisse) {
      animerFantomeKanban(e.clientX, e.clientY);
      marquerColonneKanban(colonneKanban(e.clientX, e.clientY));
      e.preventDefault();
      return;
    }
    if (!appui) return;
    var dx = e.clientX - appui.x;
    var dy = e.clientY - appui.y;
    if (dx * dx + dy * dy > 100) {
      appui.bouge = true;
      clearTimeout(minuterie);
    }
  });

  document.addEventListener("pointerup", function (e) {
    clearTimeout(minuterie);
    if (!kanbanGlisse) { appui = null; return; }
    var colonne = colonneKanban(e.clientX, e.clientY);
    var id = kanbanGlisse.id;
    arreterGlisseKanban();
    appui = null;
    /* Le relâchement qui suit un glissement ne doit pas ouvrir la
       fenêtre de modification : le prochain clic est neutralisé. */
    kanbanBlocageClic = true;
    setTimeout(function () { kanbanBlocageClic = false; }, 400);
    if (colonne) deplacerKanban(id, colonne.getAttribute("data-statut"));
  });

  document.addEventListener("pointercancel", function () {
    clearTimeout(minuterie);
    arreterGlisseKanban();
    appui = null;
  });

  /* Pendant le glissement, le défilement de la planche est suspendu. */
  zone.addEventListener("touchmove", function (e) {
    if (kanbanGlisse) e.preventDefault();
  }, { passive: false });

  zone.addEventListener("click", function (e) {
    if (kanbanBlocageClic) { kanbanBlocageClic = false; return; }
    var carte = e.target.closest ? e.target.closest(".kanban-carte") : null;
    if (carte) ouvrirEdition(carte.getAttribute("data-id"));
  });
}

/* ---------- Actions sur les tâches ---------- */

function ajouterIdee() {
  var titre = $("titre").value.trim();
  if (!titre) return;
  idees.unshift(completer({
    id: nouvelId(),
    titre: titre,
    description: lireEditeur($("description")),
    categorie: $("categorie").value.trim(),
    projet: $("projet").value.trim(),
    numero: prochainNumero(aujourdhui().slice(0, 4)),
    auteur: $("auteur").value.trim() || "Anonyme",
    statut: "nouvelle",
    priorite: $("priorite").value,
    date: aujourdhui(),
    /* v1.0.66 : échéance facultative et sous-tâches de la saisie. */
    echeance: $("echeance").value,
    /* v1.0.97 : début facultatif du Gantt, lu à la saisie. */
    debut: echeanceValide($("debut").value) ? $("debut").value : "",
    sousTaches: lireSousTaches($("sous-taches").value),
    /* v1.0.96 : récurrence de la tâche. */
    recurrence: $("recurrence").value
  }));
  idees[0].pieces = piecesNouvelles.slice();
  sauvegarder();
  $("titre").value = "";
  $("auteur").value = "";
  $("categorie").value = "";
  $("projet").value = "";
  $("description").innerHTML = "";
  $("priorite").value = "normale";
  $("echeance").value = "";
  $("debut").value = "";
  $("recurrence").value = "";
  $("sous-taches").value = "";
  piecesNouvelles.length = 0;
  rendreZonePieces("liste-pieces", piecesNouvelles, "pieces-message");
  rendre();
  /* Ajout depuis l'onglet dédié : retour au listing pour voir l'idée créée. */
  if (vue === "ajouter") changerVue("idees");
}

/* v1.0.96 : occurrence suivante d'une tâche récurrente terminée. La
   nouvelle échéance part de l'échéance terminée si elle est valide, sinon
   de la date du jour, décalée de la période ; la copie redevient active
   et nouvelle avec un numéro frais, ses sous-tâches sont rendues à faire
   et la récurrence se propage ; pièces jointes et description sont
   conservées comme à la duplication. */
function creerOccurrenceSuivante(i) {
  var r = RECURRENCES.filter(function (x) { return x.id === i.recurrence; })[0];
  if (!r) return;
  var base = echeanceValide(i.echeance) ? i.echeance : aujourdhui();
  var d = new Date(base + "T12:00");
  if (i.recurrence === "hebdo") d.setDate(d.getDate() + 7);
  else if (i.recurrence === "2sem") d.setDate(d.getDate() + 14);
  else d.setMonth(d.getMonth() + 1);
  var deux = function (n) { return (n < 10 ? "0" : "") + n; };
  var prochaine = d.getFullYear() + "-" + deux(d.getMonth() + 1) + "-" + deux(d.getDate());
  idees.unshift(completer({
    id: nouvelId(),
    titre: i.titre,
    description: i.description,
    categorie: i.categorie,
    projet: i.projet || "",
    numero: prochainNumero(aujourdhui().slice(0, 4)),
    auteur: i.auteur,
    statut: "nouvelle",
    priorite: i.priorite,
    recurrence: i.recurrence,
    date: aujourdhui(),
    dateMaj: "",
    archivee: false,
    dateArchive: "",
    echeance: prochaine,
    /* v1.0.97 : l'occurrence suivante repart sans début : elle n'a pas
       encore commencé, sa barre partira de sa date de saisie. */
    debut: "",
    sousTaches: (i.sousTaches || []).map(function (s) { return { t: s.t, f: false }; }),
    pieces: (i.pieces || []).slice()
  }));
  montrerToast("Tâche récurrente (" + r.label.toLowerCase() + ") : occurrence suivante créée, échéance le " +
    prochaine.slice(8, 10) + "/" + prochaine.slice(5, 7) + ".");
}

function archiver(id) {
  var i = trouver(id);
  if (!i) return;
  /* v1.0.96 : seule la mise en Terminée engendre l'occurrence suivante ;
     la récurrence d'une tâche annulée ou supprimée s'arrête net. */
  if (i.recurrence) creerOccurrenceSuivante(i);
  i.archivee = true;
  i.statut = "soldee";
  i.dateArchive = aujourdhui();
  sauvegarder();
  rendre();
  if (vue === "archive") rendreArchive();
}

/* v1.0.53 : mise en Annulée — le statut Annulée vit dans l'archive :
   l'idée basculée en Annulée depuis la fiche y rejoint les idées
   soldées, avec la date du jour comme date d'archivage. */
function annuler(id) {
  var i = trouver(id);
  if (!i) return;
  i.archivee = true;
  i.statut = "acceptee";
  i.dateArchive = aujourdhui();
  sauvegarder();
  rendre();
  if (vue === "archive") rendreArchive();
}

function restaurer(id) {
  var i = trouver(id);
  if (!i) return;
  i.archivee = false;
  i.dateArchive = "";
  /* v1.0.53 : une idée annulée restaurée redevient En cours, comme
     une idée soldée : les deux statuts sont propres à l'archive. */
  if (i.statut === "soldee" || i.statut === "acceptee") i.statut = "etude";
  sauvegarder();
  rendre();
  rendreArchive();
}

/* v1.0.49 : duplication d'une idée, depuis la liste active ou l'archive.
   La copie redevient une idée active et nouvelle, datée du jour et dotée
   d'un numéro frais ; titre, description, catégorie, projet, priorité,
   auteur, pièces jointes et échéance sont conservés ; les sous-tâches
   sont copiées avec leurs étapes rendues à faire (v1.0.66). */
function dupliquerIdee(id) {
  var i = trouver(id);
  if (!i) return;
  var copie = completer({
    id: nouvelId(),
    titre: i.titre,
    description: i.description,
    categorie: i.categorie,
    projet: i.projet || "",
    numero: prochainNumero(aujourdhui().slice(0, 4)),
    auteur: i.auteur,
    statut: "nouvelle",
    priorite: i.priorite,
    date: aujourdhui(),
    dateMaj: "",
    archivee: false,
    dateArchive: "",
    /* v1.0.66 : l'échéance est conservée, les sous-tâches sont copiées
       avec leurs étapes rendues à faire (la copie repart de zéro).
       v1.0.97 : le début du Gantt est conservé lui aussi. */
    echeance: i.echeance || "",
    debut: i.debut || "",
    sousTaches: (i.sousTaches || []).map(function (s) { return { t: s.t, f: false }; }),
    pieces: (i.pieces || []).slice()
  });
  idees.unshift(copie);
  sauvegarder();
  rendre();
  remplirSelectIA();
}

async function purger(id) {
  if (!(await confirmer("Supprimer définitivement cette tâche ?", true))) return;
  idees = idees.filter(function (x) { return x.id !== id; });
  sauvegarder();
  rendre();
  rendreArchive();
}

function remplirStatutsEdition(i) {
  /* Idée archivée : les statuts « Soldée » et « Annulée » restent
     sélectionnables ; la modifier en choisissant un autre statut la
     désarchive. Idée active : les deux statuts d'archive sont proposés
     par les sélecteurs de fiches, pas par la fenêtre (v1.0.53). */
  var liste = STATUTS.filter(function (s) { return i.archivee || (s.id !== "soldee" && s.id !== "acceptee"); });
  $("edit-statut").innerHTML = liste.map(function (s) {
    return '<option value="' + s.id + '"' + (s.id === i.statut ? ' selected' : '') + '>' + s.label + '</option>';
  }).join("");
}

function ouvrirEdition(id) {
  var i = trouver(id);
  if (!i) return;
  idEnEdition = id;
  /* v1.0.47 : le numéro lisible figure dans le titre de la fenêtre. */
  $("titre-modale").textContent = i.numero ? "Modifier la tâche n° " + i.numero : "Modifier la tâche";
  $("edit-titre").value = i.titre;
  $("edit-auteur").value = i.auteur;
  $("edit-categorie").value = i.categorie;
  $("edit-projet").value = i.projet || "";
  $("edit-priorite").value = i.priorite;
  /* v1.0.96 : récurrence dans la fenêtre de modification. */
  $("edit-recurrence").value = i.recurrence || "";
  remplirStatutsEdition(i);
  /* v1.0.66 : échéance et sous-tâches dans la fenêtre de modification. */
  $("edit-echeance").value = echeanceValide(i.echeance) ? i.echeance : "";
  /* v1.0.97 : début du Gantt dans la fenêtre de modification. */
  $("edit-debut").value = echeanceValide(i.debut) ? i.debut : "";
  $("edit-sous-taches").value = ecrireSousTaches(i.sousTaches);
  $("edit-description").innerHTML = descriptionHTML(i.description);
  piecesEnEdition.length = 0;
  var source = i.pieces || [];
  for (var pj = 0; pj < source.length; pj++) piecesEnEdition.push(source[pj]);
  rendreZonePieces("edit-liste-pieces", piecesEnEdition, "edit-pieces-message");
  $("modale-edit").classList.remove("cachee");
  $("edit-titre").focus();
}

function fermerEdition() {
  idEnEdition = null;
  $("modale-edit").classList.add("cachee");
}

function enregistrerEdition() {
  var i = trouver(idEnEdition);
  if (!i) { fermerEdition(); return; }
  var titre = $("edit-titre").value.trim();
  if (!titre) { $("edit-titre").focus(); return; }
  i.titre = titre;
  i.auteur = $("edit-auteur").value.trim() || "Anonyme";
  i.categorie = $("edit-categorie").value.trim();
  i.projet = $("edit-projet").value.trim();
  i.priorite = $("edit-priorite").value;
  /* v1.0.96 : récurrence enregistrée avec la fiche. */
  i.recurrence = $("edit-recurrence").value;
  i.statut = $("edit-statut").value;
  i.description = lireEditeur($("edit-description"));
  /* v1.0.66 : échéance et sous-tâches enregistrées avec la fiche. */
  i.echeance = echeanceValide($("edit-echeance").value) ? $("edit-echeance").value : "";
  /* v1.0.97 : début du Gantt enregistré avec la fiche. */
  i.debut = echeanceValide($("edit-debut").value) ? $("edit-debut").value : "";
  i.sousTaches = lireSousTaches($("edit-sous-taches").value);
  i.pieces = piecesEnEdition.slice();
  if (i.archivee && i.statut !== "soldee" && i.statut !== "acceptee") {
    /* Statut modifié depuis l'archive : l'idée redevient active. Les
       statuts Soldée et Annulée la maintiennent dans l'archive (v1.0.53). */
    i.archivee = false;
    i.dateArchive = "";
  }
  i.dateMaj = aujourdhui();
  sauvegarder();
  fermerEdition();
  rendre();
  if (vue === "archive") rendreArchive();
  /* v1.0.97 : la modification peut venir du Gantt : la vue est rafraîchie. */
  if (vue === "gantt") rendreGantt();
}

/* ---------- Vue Gantt (v1.0.97) ---------- */

/* Début effectif d'une tâche pour le Gantt : le champ facultatif
   « début » s'il est renseigné, sinon la date de saisie. */
function debutEffectif(i) {
  if (echeanceValide(i.debut)) return i.debut;
  return echeanceValide(i.date) ? i.date : aujourdhui();
}

/* Écart en jours entiers entre deux dates ISO (b - a). */
function ecartJours(a, b) {
  return Math.round((new Date(b + "T12:00") - new Date(a + "T12:00")) / 86400000);
}

/* Date ISO d'un objet Date. */
function isoDe(d) {
  var deux = function (n) { return (n < 10 ? "0" : "") + n; };
  return d.getFullYear() + "-" + deux(d.getMonth() + 1) + "-" + deux(d.getDate());
}

/* v1.0.97 : rendu du diagramme de Gantt. Fenêtre : du début effectif le
   plus tôt à l'échéance (ou au début) le plus tardif, aujourd'hui
   compris, arrondie aux semaines entières (lundi à dimanche) ; chaque
   tâche active est une ligne, barre du début à l'échéance colorée par
   son statut, point si elle est sans échéance ; trait vertical à la
   date du jour. Un appui sur une ligne ouvre la modification.
   v1.0.98 : l'en-tête de la ligne (numéro, titre, dates en clair) est
   posé AU-DESSUS de la piste pleine largeur, pour que le titre ne soit
   plus écrasé et que les dates se lisent sans décoder la barre. */
function rendreGantt() {
  var cont = $("gantt");
  var actives = idees.filter(function (i) { return !i.archivee; });
  if (!actives.length) {
    cont.innerHTML = '<p class="aide">Aucune tâche active à afficher sur le Gantt.</p>';
    cont.style.removeProperty("--semaines");
    cont.style.removeProperty("--auj");
    return;
  }
  var auj = aujourdhui();
  var min = auj, max = auj;
  var lignes = [];
  for (var t = 0; t < actives.length; t++) {
    var d = debutEffectif(actives[t]);
    var e = echeanceValide(actives[t].echeance) ? actives[t].echeance : "";
    if (d < min) min = d;
    if (d > max) max = d;
    if (e > max) max = e;
    lignes.push({ i: actives[t], debut: d, fin: e });
  }
  /* Chronologique : du début le plus tôt au plus tard, puis par
     échéance, puis par numéro lisible. */
  lignes.sort(function (a, b) {
    if (a.debut !== b.debut) return a.debut < b.debut ? -1 : 1;
    if (a.fin !== b.fin) return a.fin < b.fin ? -1 : 1;
    return a.i.numero < b.i.numero ? -1 : 1;
  });
  /* Arrondi de la fenêtre aux semaines entières : lundi à dimanche. */
  var dl = new Date(min + "T12:00");
  dl.setDate(dl.getDate() - ((dl.getDay() + 6) % 7));
  var dh = new Date(max + "T12:00");
  dh.setDate(dh.getDate() + ((7 - dh.getDay()) % 7));
  var j0 = isoDe(dl), j1 = isoDe(dh);
  var jours = ecartJours(j0, j1) + 1;
  var semaines = jours / 7;
  var pct = function (iso) { return Math.round(ecartJours(j0, iso) / jours * 1000) / 10; };
  var jjmm = function (iso) { return iso.slice(8, 10) + "/" + iso.slice(5, 7); };
  var html = '<div class="gantt-semaines">';
  for (var s = 0; s < semaines; s++) {
    var lundi = new Date(dl.getTime() + s * 7 * 86400000);
    html += '<div class="gantt-semaine">' + lundi.getDate() + "/" + (lundi.getMonth() + 1 < 10 ? "0" : "") + (lundi.getMonth() + 1) + "</div>";
  }
  html += "</div>";
  for (var l = 0; l < lignes.length; l++) {
    var i = lignes[l].i;
    var st = statutInfo(i.statut);
    var gauche = Math.max(0, Math.min(100, pct(lignes[l].debut)));
    var fin = lignes[l].fin && lignes[l].fin >= lignes[l].debut ? lignes[l].fin : "";
    var barre;
    if (fin) {
      var largeur = Math.max(Math.round((ecartJours(j0, fin) + 1 - ecartJours(j0, lignes[l].debut)) / jours * 1000) / 10, 1);
      barre = '<div class="gantt-barre ' + st.classe + '" style="left:' + gauche + '%;width:' + largeur + '%"></div>';
    } else {
      barre = '<div class="gantt-barre gantt-point ' + st.classe + '" style="left:' + gauche + '%"></div>';
    }
    var dates = fin ? jjmm(lignes[l].debut) + " → " + jjmm(fin) : "dès le " + jjmm(lignes[l].debut);
    html +=
      '<div class="gantt-ligne" data-id="' + i.id + '" title="' +
        echapperAttr((i.numero ? i.numero + " · " : "") + i.titre) + (fin ? " · du " + jjmm(lignes[l].debut) + " au " + jjmm(fin) : " · sans échéance") + '">' +
        '<div class="gantt-entete">' +
          (i.numero ? '<span class="badge numero">' + echapper(i.numero) + "</span>" : "") +
          '<span class="gantt-texte">' + echapper(i.titre) + "</span>" +
          '<span class="gantt-dates">' + dates + "</span>" +
        "</div>" +
        '<div class="gantt-piste">' + barre + "</div>" +
      "</div>";
  }
  cont.innerHTML = html;
  cont.style.setProperty("--semaines", String(semaines));
  cont.style.setProperty("--auj", (Math.round((ecartJours(j0, auj) + 0.5) / jours * 1000) / 10) + "%");
}

/* ---------- Vue Aujourd'hui (v1.0.101) ---------- */

/* Point d'entrée d'action : plutôt que de chercher dans la liste ou le
   Kanban, la vue réunit au même endroit ce qui réclame une décision le
   jour même. Quatre groupes disjoints, chacun ordonné par priorité puis
   échéance : En retard (échéance dépassée), À échéance aujourd'hui, À
   démarrer aujourd'hui (début prévu le jour même), En cours (statut
   En cours sans urgence de date). Une tâche n'apparaît que dans le
   groupe le plus urgent ; une tâche En cours à échéance dépassée reste
   dans En retard, où elle est vue en premier. */

/* Date du jour en toutes lettres : « Lundi 7 décembre 2026 ». */
function dateLisible() {
  var d = new Date();
  var jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  var mois = ["janvier", "février", "mars", "avril", "mai", "juin",
    "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  return jours[d.getDay()] + " " + d.getDate() + " " + mois[d.getMonth()] + " " + d.getFullYear();
}

/* Ordre d'un groupe de la vue : priorité la plus forte en tête,
   puis l'échéance la plus proche ; sans échéance en fin de groupe. */
function aujTrier(liste) {
  return liste.slice().sort(function (a, b) {
    var pa = rangPriorite(a.priorite);
    var pb = rangPriorite(b.priorite);
    if (pa !== pb) return pa - pb;
    var ea = echeanceValide(a.echeance) ? a.echeance : "9999-99-99";
    var eb = echeanceValide(b.echeance) ? b.echeance : "9999-99-99";
    return ea < eb ? -1 : (ea > eb ? 1 : 0);
  });
}

/* Un groupe rendu avec son titre, son compteur et les fiches usuelles :
   les actions de fiche (statut, archiver, dupliquer, modifier,
   supprimer) sont disponibles en place, comme dans la liste. */
function groupeAujourdhui(titre, classe, liste) {
  if (!liste.length) return "";
  return (
    '<section class="auj-groupe ' + classe + '">' +
      '<h3 class="auj-titre">' + titre + ' <span class="auj-compte">' + liste.length + "</span></h3>" +
      liste.map(function (i) { return carteIdee(i, false); }).join("") +
    "</section>"
  );
}

function rendreAujourdhui() {
  var auj = aujourdhui();
  var actives = idees.filter(function (i) { return !i.archivee; });
  var enRetard = [], duJour = [], aDemarrer = [], enCours = [];
  for (var t = 0; t < actives.length; t++) {
    var i = actives[t];
    if (echeanceValide(i.echeance) && i.echeance < auj) enRetard.push(i);
    else if (echeanceValide(i.echeance) && i.echeance === auj) duJour.push(i);
    else if (echeanceValide(i.debut) && i.debut === auj) aDemarrer.push(i);
    else if (i.statut === "etude") enCours.push(i);
  }
  $("aujourd'hui-date").textContent = dateLisible();
  $("aujourd'hui-liste").innerHTML =
    groupeAujourdhui("En retard", "auj-retard", aujTrier(enRetard)) +
    groupeAujourdhui("À échéance aujourd'hui", "auj-jour", aujTrier(duJour)) +
    groupeAujourdhui("À démarrer aujourd'hui", "auj-demarrage", aujTrier(aDemarrer)) +
    groupeAujourdhui("En cours", "auj-cours", aujTrier(enCours));
  var vues = enRetard.length + duJour.length + aDemarrer.length + enCours.length;
  $("aujourd'hui-vide").classList.toggle("cachee", vues > 0);
}

/* ---------- Vue Calendrier (v1.1.1) ---------- */

/* Mois affiché et journée choisie persistent pendant la session : le
   rafraîchissement des vues ne les perd pas. */
var calAnnee = null, calMois = null, calJour = null;
var CAL_MOIS = ["janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
var CAL_JOURS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
var CAL_JOURS_COURTS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

function calDeux(n) { return (n < 10 ? "0" : "") + n; }
function calIso(a, m, j) { return a + "-" + calDeux(m + 1) + "-" + calDeux(j); }

/* Tâches actives à échéance ce jour-là, au tri de la vue Aujourd'hui. */
function tachesDuJour(iso) {
  var l = idees.filter(function (i) { return !i.archivee && echeanceValide(i.echeance) && i.echeance === iso; });
  return aujTrier(l);
}

/* Comptage des échéances actives, en un seul passage sur les tâches. */
function calComptage() {
  var compte = {};
  idees.forEach(function (i) {
    if (!i.archivee && echeanceValide(i.echeance)) compte[i.echeance] = (compte[i.echeance] || 0) + 1;
  });
  return compte;
}

function rendreCalendrier() {
  var auj = aujourdhui();
  if (calJour === null) calJour = auj;
  if (calAnnee === null) {
    calAnnee = parseInt(auj.slice(0, 4), 10);
    calMois = parseInt(auj.slice(5, 7), 10) - 1;
  }
  $("cal-mois").textContent = CAL_MOIS[calMois].charAt(0).toUpperCase() + CAL_MOIS[calMois].slice(1) + " " + calAnnee;
  $("cal-entetes").innerHTML = CAL_JOURS_COURTS.map(function (j) { return "<span>" + j + "</span>"; }).join("");
  var compte = calComptage();
  var decal = (new Date(calAnnee, calMois, 1).getDay() + 6) % 7;
  var html = "";
  for (var k = 0; k < 42; k++) {
    var d = new Date(calAnnee, calMois, 1 - decal + k);
    var iso = calIso(d.getFullYear(), d.getMonth(), d.getDate());
    var cls = "cal-jour";
    if (d.getMonth() !== calMois) cls += " hors-mois";
    if (iso === auj) cls += " jour-actuel";
    if (iso === calJour) cls += " choisi";
    /* v1.1.1 : jour passé portant encore des tâches actives : pastille rouge. */
    if (iso < auj && compte[iso]) cls += " passe";
    html += '<div class="' + cls + '" data-cal="' + iso + '"><span class="num">' + d.getDate() + '</span><span class="cnt">' + (compte[iso] || 0) + "</span></div>";
  }
  $("cal-grille").innerHTML = html;
  var cellules = $("cal-grille").querySelectorAll(".cal-jour");
  for (var c = 0; c < cellules.length; c++) {
    cellules[c].addEventListener("click", (function (isoCellule) {
      return function () { calJour = isoCellule; rendreCalendrier(); };
    })(cellules[c].getAttribute("data-cal")));
  }
  rendreJourCalendrier();
}

/* Détail de la journée choisie : ses tâches, les actions de fiche en
   place, et la création directe à cette date. */
function rendreJourCalendrier() {
  var l = tachesDuJour(calJour);
  var d = new Date(calJour + "T12:00");
  /* Le tableau est lundi-dimanche : l'index de getDay (dimanche = 0) est ramené à ce repère. */
  var titre = CAL_JOURS[(d.getDay() + 6) % 7] + " " + d.getDate() + " " + CAL_MOIS[d.getMonth()] + " " + d.getFullYear();
  var html = '<h3 class="cal-jour-titre">' + titre + "</h3>";
  html += l.map(function (i) { return carteIdee(i, false); }).join("");
  html += '<button class="btn-primaire cal-ajout" id="cal-ajout">+ Ajouter une tâche à cette date</button>';
  $("cal-liste").innerHTML = html;
  /* v1.1.1 : la journée choisie pré-remplit l'échéance du formulaire. */
  $("cal-ajout").addEventListener("click", function () {
    $("echeance").value = calJour;
    changerVue("ajouter");
  });
  $("cal-vide").textContent = "Aucune tâche à échéance ce jour-là.";
  $("cal-vide").classList.toggle("cachee", l.length > 0);
}

function calMoisPrec() {
  calMois--;
  if (calMois < 0) { calMois = 11; calAnnee--; }
  rendreCalendrier();
}

function calMoisSuiv() {
  calMois++;
  if (calMois > 11) { calMois = 0; calAnnee++; }
  rendreCalendrier();
}

/* Retour au mois courant : la journée du jour redevient la choisie. */
function calMoisCourant() {
  var auj = aujourdhui();
  calAnnee = parseInt(auj.slice(0, 4), 10);
  calMois = parseInt(auj.slice(5, 7), 10) - 1;
  calJour = auj;
  rendreCalendrier();
}

/* ---------- Vue Statistiques ---------- */

function degradeTeinte(h) {
  /* v1.1.1 : dégradé calculé une seule fois par teinte (le graphe des
     statuts et celui des priorités réutilisaient le même calcul à
     chaque affichage des statistiques). */
  if (!degradeTeinte.memoire) degradeTeinte.memoire = {};
  if (!degradeTeinte.memoire[h]) {
    degradeTeinte.memoire[h] = "linear-gradient(90deg, hsl(" + h + " 82% 64%), hsl(" + (h + 22) + " 78% 56%))";
  }
  return degradeTeinte.memoire[h];
}

function ligneGraph(etiquette, valeur, max, couleur) {
  var pct = max > 0 ? Math.round(valeur / max * 100) : 0;
  /* Piste et remplissage en div (comme Collection Vinyle) : en span, les
     propriétés largeur et hauteur sont ignorées et les barres restent vides. */
  return '<div class="ligne-graph">' +
    '<span class="etiquette">' + echapper(etiquette) + '</span>' +
    '<div class="barre-piste"><div class="barre-valeur" style="width:' + pct + '%;' + (couleur ? 'background:' + couleur + ';' : '') + '"></div></div>' +
    '<span class="valeur">' + valeur + '</span>' +
    '</div>';
}

function rendreStatistiques() {
  var total = idees.length;
  var actives = idees.filter(function (i) { return !i.archivee; });
  var archivees = total - actives.length;
  /* v1.1.7 : quatre indicateurs homogènes à ceux de la vue Tâches. */
  var soldeesStats = idees.filter(function (i) { return i.statut === "soldee"; }).length;
  var tauxStats = actives.length + soldeesStats > 0 ? Math.round(soldeesStats / (actives.length + soldeesStats) * 100) : 0;
  $("stat-cartes").innerHTML = kpiGrid([
    [total, "Tâches au total"],
    [actives.length, "Actions ouvertes"],
    [archivees, "Archivées"],
    [tauxStats + " %", "Taux de réalisation"]
  ]);

  /* Suivi des actions : en cours vs archivées, avec parts en pourcentage. */
  var pctEnCours = total > 0 ? Math.round(actives.length / total * 100) : 0;
  var pctArchivees = total > 0 ? Math.round(archivees / total * 100) : 0;
  var maxSuivi = Math.max(actives.length, archivees);
  $("graph-suivi").innerHTML =
    ligneGraph("En cours (" + pctEnCours + " %)", actives.length, maxSuivi, degradeTeinte(262)) +
    ligneGraph("Archivées (" + pctArchivees + " %)", archivees, maxSuivi, "#94a3b8");

  var teintesStatut = { nouvelle: degradeTeinte(262), etude: degradeTeinte(25), standby: degradeTeinte(210), retard: degradeTeinte(0) };
  /* v1.1.1 : comptage en un seul passage sur les tâches actives, la
     répartition par statut et celle par priorité partageaient chacune
     leur propre filtre par entité. */
  var compteStatuts = {};
  var comptePriorites = {};
  for (var p = 0; p < actives.length; p++) {
    compteStatuts[actives[p].statut] = (compteStatuts[actives[p].statut] || 0) + 1;
    comptePriorites[actives[p].priorite] = (comptePriorites[actives[p].priorite] || 0) + 1;
  }
  var parStatut = STATUTS.filter(function (s) { return s.id !== "soldee" && s.id !== "acceptee"; }).map(function (s) {
    return { n: s.label, v: compteStatuts[s.id] || 0, c: teintesStatut[s.id] };
  });
  var maxS = Math.max.apply(null, parStatut.map(function (x) { return x.v; }));
  $("graph-statut").innerHTML = parStatut.map(function (x) { return ligneGraph(x.n, x.v, maxS, x.c); }).join("");

  var teintesPrio = { urgente: degradeTeinte(0), haute: degradeTeinte(25), normale: degradeTeinte(262), basse: "#94a3b8" };
  var parPrio = PRIORITES.map(function (p) {
    return { n: p.label, v: comptePriorites[p.id] || 0, c: teintesPrio[p.id] };
  });
  var maxP = Math.max.apply(null, parPrio.map(function (x) { return x.v; }));
  $("graph-priorite").innerHTML = parPrio.map(function (x) { return ligneGraph(x.n, x.v, maxP, x.c); }).join("");

  /* v1.0.45 : répartition par catégorie sur toutes les idées (actives et
     archivées), comme le top 5 des projets ; une catégorie ne perd pas
     ses idées quand elles sont soldées. */
  var vuesCat = {};
  var listeCats = [];
  /* v1.1.1 : comptage en un seul passage (catégorie et top des projets
     partagés) : la répartition par catégorie relisait l'ensemble des
     tâches pour chaque catégorie retenue. */
  var compteCat = {};
  for (var c = 0; c < idees.length; c++) {
    var cat = (idees[c].categorie || "").trim();
    if (!cat) continue;
    var cleCat = cat.toLowerCase();
    if (!vuesCat[cleCat]) { vuesCat[cleCat] = cat; listeCats.push(cat); compteCat[cleCat] = 0; }
    compteCat[cleCat]++;
  }
  listeCats.sort(function (a, b) { return a.localeCompare(b, "fr"); });
  if (!listeCats.length) {
    $("graph-categorie").innerHTML = '<p class="empty">Aucune catégorie renseignée.</p>';
  } else {
    var parCat = listeCats.map(function (c) {
      return { n: c, v: compteCat[c.toLowerCase()] || 0 };
    });
    var maxC = Math.max.apply(null, parCat.map(function (x) { return x.v; }));
    $("graph-categorie").innerHTML = parCat.map(function (x) { return ligneGraph(x.n, x.v, maxC); }).join("");
  }

  /* Top 5 des projets : toutes idées confondues (actives et archivées),
     un projet ne perd pas sa place quand ses idées sont soldées.
     v1.0.50 : correction de la fusion — l'indice du premier projet étant 0,
     le test d'existence le tenait pour absent et ses idées se répartissaient
     sur deux lignes ; la présence de la clé fait désormais foi. */
  var vuesProjet = {};
  var compteProjet = [];
  for (var q = 0; q < idees.length; q++) {
    var pj = (idees[q].projet || "").trim();
    if (!pj) continue;
    var cleP = pj.toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(vuesProjet, cleP)) {
      vuesProjet[cleP] = compteProjet.length;
      compteProjet.push({ n: pj, v: 0 });
    }
    compteProjet[vuesProjet[cleP]].v++;
  }
  compteProjet.sort(function (a, b) { return b.v - a.v || a.n.localeCompare(b.n, "fr"); });
  if (!compteProjet.length) {
    $("graph-projets").innerHTML = '<p class="empty">Aucun projet renseigné.</p>';
  } else {
    /* v1.1.1 : la variable est renommée (maxTopProjet) : maxP était
       déclaré deux fois dans la même fonction. */
    var maxTopProjet = compteProjet[0].v;
    $("graph-projets").innerHTML = compteProjet.slice(0, 5).map(function (x) { return ligneGraph(x.n, x.v, maxTopProjet); }).join("");
  }

  /* v1.0.49 : tendance mensuelle des six derniers mois, toutes idées
     confondues : créations (barre violette) et terminées (barre grise),
     calculées sur la date de création et la date d'archivage. */
  var MOIS_COURTS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  var aujM = aujourdhui();
  var baseM = Number(aujM.slice(0, 4)) * 12 + Number(aujM.slice(5, 7)) - 1;
  var mois = [];
  for (var recul = 5; recul >= 0; recul--) {
    var numeroM = baseM - recul;
    mois.push({
      annee: Math.floor(numeroM / 12),
      m: numeroM % 12,
      cle: Math.floor(numeroM / 12) + "-" + ("0" + ((numeroM % 12) + 1)).slice(-2),
      creees: 0,
      soldes: 0
    });
  }
  for (var t = 0; t < idees.length; t++) {
    var cleCreee = (idees[t].date || "").slice(0, 7);
    var cleSoldee = (idees[t].dateArchive || "").slice(0, 7);
    for (var u = 0; u < mois.length; u++) {
      if (cleCreee === mois[u].cle) mois[u].creees++;
      if (cleSoldee === mois[u].cle) mois[u].soldes++;
    }
  }
  var maxMensuel = 0;
  for (var v = 0; v < mois.length; v++) {
    if (mois[v].creees > maxMensuel) maxMensuel = mois[v].creees;
    if (mois[v].soldes > maxMensuel) maxMensuel = mois[v].soldes;
  }
  $("graph-mensuelle").innerHTML = maxMensuel === 0
    ? '<p class="empty">Aucune tâche enregistrée.</p>'
    : mois.map(function (m) { return ligneMensuelle(MOIS_COURTS[m.m] + " " + m.annee, m.creees, m.soldes, maxMensuel); }).join("");
}

/* v1.0.49 : ligne du graphe mensuel : deux barres fines superposées dans
   une piste unique, créations en violet (dégradé par défaut) et terminées
   en gris, sur l'échelle commune des six mois affichés. */
function ligneMensuelle(etiquette, creees, soldes, max) {
  var pc = max > 0 ? Math.round(creees / max * 100) : 0;
  var ps = max > 0 ? Math.round(soldes / max * 100) : 0;
  return '<div class="ligne-graph ligne-mensuelle">' +
    '<span class="etiquette">' + echapper(etiquette) + '</span>' +
    '<div class="barre-piste">' +
      '<div class="barre-valeur" style="width:' + pc + '%"></div>' +
      '<div class="barre-valeur barre-soldee" style="width:' + ps + '%"></div>' +
    '</div>' +
    '<span class="valeur">' + creees + ' créées · ' + soldes + ' terminées</span>' +
    '</div>';
}

/* ---------- Vue Archive ---------- */

/* v1.1.0 : vue Archive réduite en hauteur : le descriptif d'une tâche
   archivée est masqué derrière le bouton « Découvrir le descriptif » ;
   un appui ouvre ou referme le descriptif sans quitter la liste.
   v1.0.94 : le même bouton révèle aussi les sous-tâches de la fiche
   (les deux zones basculent ensemble). */
function basculerDescriptifArchive(carte) {
  var zones = carte.querySelectorAll(".description, .sous-taches");
  var bouton = carte.querySelector('[data-action="descriptif"]');
  if (!zones.length || !bouton) return;
  var masquee = false;
  for (var z = 0; z < zones.length; z++) masquee = zones[z].classList.toggle("cachee");
  bouton.textContent = masquee ? "Découvrir le descriptif" : "Masquer le descriptif";
}

function rendreArchive() {
  /* v1.0.38 : filtres de l'archive, calqués sur la liste des idées
     actives (recherche, tri, catégorie, priorité), sans filtre par
     statut : les idées archivées sont des tâches terminées. */
  var q = archiveRecherche.toLowerCase();
  var cat = $("archive-filtre-categorie") ? $("archive-filtre-categorie").value : "toutes";
  var prio = $("archive-filtre-priorite") ? $("archive-filtre-priorite").value : "toutes";
  var totalArchivees = idees.filter(function (i) { return i.archivee; }).length;
  var archivees = idees.filter(function (i) {
    return i.archivee &&
      (cat === "toutes" || i.categorie === cat) &&
      (prio === "toutes" || i.priorite === prio) &&
      (!q || (i.numero + " " + i.titre + " " + texteBrut(i.description) + " " + i.auteur + " " + (i.projet || "") + " " + (i.categorie || "")).toLowerCase().indexOf(q) >= 0);
  });
  archivees = trierIdees(archivees, archiveTri);
  $("archive-vide").textContent = totalArchivees > 0 ? "Aucune tâche archivée ne correspond à ces critères." : "Aucune tâche archivée.";
  $("archive-vide").classList.toggle("cachee", archivees.length > 0);
  $("liste-archive").innerHTML = archivees.map(function (i) { return carteIdee(i, true); }).join("");
}

/* ---------- Assistant IA ---------- */

function remplirSelectIA() {
  var actives = idees.filter(function (i) { return !i.archivee; });
  $("ia-idee").innerHTML = actives.length
    ? actives.map(function (i) { return '<option value="' + i.id + '">' + echapper(i.titre) + '</option>'; }).join("")
    : '<option value="">Aucune tâche active</option>';
}

/* v1.0.66 : contexte des sous-tâches pour l'assistant IA, en une ligne
   lisible : chaque étape est numérotée, une étape faite est marquée. */
function texteSousTaches(idee) {
  var liste = idee.sousTaches || [];
  if (!liste.length) return "";
  return "Sous-tâches : " + liste.map(function (s, n) {
    return (n + 1) + ". " + (s.f ? "[faite] " : "") + s.t;
  }).join(" ; ");
}

function promptIA(idee, action) {
  if (action === "recap") return promptRecapHebdo();
  /* v1.0.66 : le plan d'action et la synthèse s'appuient sur les
     sous-tâches déjà posées sur la tâche, quand il y en a. */
  var contexteSt = texteSousTaches(idee);
  if (action === "reformuler") {
    return "Tu es assistant qualité dans une usine. Réécris clairement et professionnellement la tâche suivante. " +
      "Réponds STRICTEMENT au format :\nTITRE: <titre reformulé court>\nDESCRIPTION: <2 à 3 phrases>\n" +
      "Tâche : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "plan") {
    return "Propose un plan d'action en 4 à 6 étapes numérotées, concises, pour mettre en oeuvre la tâche suivante " +
      "(contexte industriel : production, qualité, sécurité). Réponds uniquement les étapes.\n" +
      "Tâche : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)") +
      (contexteSt ? "\n" + contexteSt : "");
  }
  if (action === "categoriser") {
    var cats = categoriesUtilisees();
    var consigne = cats.length
      ? "Parmi les catégories déjà utilisées : " + cats.join(", ") + ", réponds uniquement la catégorie la plus adaptée à cette tâche, sans autre texte."
      : "Propose une catégorie pertinente pour cette tâche, en un ou deux mots maximum, sans autre texte.";
    return consigne + "\n" +
      "Tâche : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "challenger") {
    return "Tu es un expert industriel exigeant. Examine cette tâche de manière critique et constructive : " +
      "liste 3 à 5 points faibles ou risques concrets (titre POINTS FAIBLES), puis 2 à 3 questions à trancher avant d'aller plus loin (titre QUESTIONS). " +
      "Ne propose pas de solution, reste factuel et concis.\n" +
      "Tâche : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "kpis") {
    return "Propose 3 à 4 indicateurs de mesure (KPI) simples et concrets pour suivre l'efficacité de cette tâche " +
      "après sa mise en oeuvre (contexte industriel). Pour chaque indicateur : nom, unité de mesure, fréquence de relevé. " +
      "Réponds uniquement la liste, un indicateur par ligne.\n" +
      "Tâche : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "couts") {
    return "Estime les coûts et les gains de cette tâche en contexte industriel. Structure la réponse en deux listes : " +
      "COUTS (investissement, main d'oeuvre, formation, maintenance) et GAINS (productivité, qualité, sécurité, délais), " +
      "avec pour chaque ligne une estimation qualitative (faible, moyenne, élevée) ou chiffrée si justifiable. " +
      "Termine par une ligne VERDICT indiquant si le gain probable justifie l'effort.\n" +
      "Tâche : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "risques") {
    return "Identifie les risques concrets de cette tâche en contexte industriel et les parades possibles. " +
      "Pour chaque risque : intitulé court, gravité estimée (faible, moyenne, élevée), parade en une phrase. " +
      "3 à 5 risques maximum, réponds uniquement la liste.\n" +
      "Tâche : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "deploiement") {
    return "Définis les étapes de déploiement de cette tâche sur un site industriel : préparation, pilote, généralisation, " +
      "ancrage dans le standard. Réponds uniquement par des étapes numérotées, une action précise par étape, " +
      "avec l'équipe concernée entre crochets quand c'est utile.\n" +
      "Tâche : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "resume") {
    return "Rédige un résumé de 4 à 5 lignes destiné à la direction : contexte, apport attendu, effort estimé. " +
      "Ton factuel et professionnel, sans listes à puces et sans introduction.\n" +
      "Tâche : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  /* v1.2.0 : synthèse très courte enregistrée sur la tâche et affichée
     sur sa fiche du Kanban, sous le titre. */
  if (action === "synthese") {
    return "Rédige la synthèse opérationnelle de la tâche suivante en une ou deux phrases courtes (30 mots maximum) : " +
      "objet, enjeu principal, résultat attendu. Réponds uniquement la synthèse, sans introduction, sans liste, " +
      "sans guillemets, sans titre, sur une seule ligne.\n" +
      "Tâche : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)") +
      (contexteSt ? "\n" + contexteSt : "");
  }
  return "Analyse cette tâche d'amélioration continue en trois listes courtes : Bénéfices, Risques, Complexité (estimation faible/moyenne/élevée). Réponds de façon concise.\n" +
    "Tâche : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
}

/* v1.0.49 : récapitulatif hebdomadaire du portefeuille d'idées. Le
   portefeuille entier est transmis (numéro, titre, statut, priorité,
   projet, dates) et l'assistant rend une synthèse en trois parties :
   vue d'ensemble, points d'attention, actions de la semaine. */
function promptRecapHebdo() {
  var actives = idees.filter(function (i) { return !i.archivee; });
  /* v1.1.1 : compteurs établis en un seul passage sur les tâches actives
     (chaque statut relisait la liste entière). */
  var compteRecap = {};
  for (var r = 0; r < actives.length; r++) compteRecap[actives[r].statut] = (compteRecap[actives[r].statut] || 0) + 1;
  var compteStatuts = [];
  for (var s = 0; s < STATUTS.length; s++) {
    if (STATUTS[s].id === "soldee" || STATUTS[s].id === "acceptee") continue;
    var n = compteRecap[STATUTS[s].id] || 0;
    if (n) compteStatuts.push(n + " " + STATUTS[s].label.toLowerCase());
  }
  var apercu = actives.length
    ? "Portefeuille : " + actives.length + " tâches actives" + (compteStatuts.length ? " (" + compteStatuts.join(", ") + ")" : "") + "."
    : "Portefeuille : aucune tâche active.";
  var lignes = actives.map(function (i) {
    return "- [" + (i.numero || "sans numéro") + "] " + i.titre +
      " | statut : " + statutInfo(i.statut).label +
      " | priorité : " + prioriteInfo(i.priorite).label +
      (i.projet ? " | projet : " + i.projet : "") +
      /* v1.0.66 : l'échéance figure dans le récapitulatif quand la
         tâche en porte une. */
      (echeanceValide(i.echeance) ? " | échéance le " + i.echeance : "") +
      " | créée le " + i.date +
      (i.dateMaj ? " | modifiée le " + i.dateMaj : "");
  }).join("\n");
  return "Tu es un assistant de pilotage industriel. Rédige le récapitulatif hebdomadaire du portefeuille de tâches d'amélioration, en trois parties titrées exactement :\n" +
    "VUE D'ENSEMBLE : 2 à 3 lignes factuelles sur l'état et l'évolution du portefeuille.\n" +
    "POINTS D'ATTENTION : tâches urgentes, en attente depuis longtemps ou bloquées, en citant leur numéro entre crochets et la raison en une ligne.\n" +
    "ACTIONS DE LA SEMAINE : 3 actions concrètes maximum pour faire avancer le portefeuille, une ligne chacune, avec le numéro de la tâche concernée entre crochets.\n" +
    "Ton factuel et professionnel, pas d'introduction ni de conclusion.\n" +
    apercu + "\n" +
    (lignes ? "Tâches actives :\n" + lignes : "Aucune tâche active dans le portefeuille.");
}

function appelerMistral(prompt, cle) {
  return fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + cle },
    body: JSON.stringify({
      model: "mistral-small-latest",
      messages: [{ role: "user", content: prompt }]
    })
  }).then(function (r) {
    if (!r.ok) throw new Error("Mistral AI : erreur " + r.status);
    return r.json();
  }).then(function (d) {
    return d.choices[0].message.content;
  });
}

function appelerGemini(prompt, cle) {
  var url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=" + encodeURIComponent(cle);
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
  }).then(function (r) {
    if (!r.ok) throw new Error("Gemini : erreur " + r.status);
    return r.json();
  }).then(function (d) {
    var parties = d.candidates[0].content.parts;
    return parties.map(function (p) { return p.text || ""; }).join("");
  });
}

function lancerIA() {
  var action = $("ia-action").value;
  var id = $("ia-idee").value;
  /* v1.0.49 : le récapitulatif hebdomadaire porte sur l'ensemble du
     portefeuille : aucune idée sélectionnée n'est nécessaire. */
  var idee = action === "recap" ? null : trouver(id);
  if (!idee && action !== "recap") { $("ia-statut").textContent = "Aucune tâche sélectionnée."; $("ia-statut").classList.remove("cachee"); return; }
  if (!reglages.iaCle) {
    $("ia-statut").textContent = "Aucune clé API configurée : renseignez-la dans Réglages.";
    $("ia-statut").classList.remove("cachee");
    return;
  }
  $("ia-statut").textContent = "Interrogation en cours…";
  $("ia-statut").classList.remove("cachee");
  $("ia-resultat").classList.add("cachee");
  $("ia-appliquer").classList.add("cachee");
  $("ia-lancer").disabled = true;

  var appel = reglages.iaProvider === "gemini" ? appelerGemini : appelerMistral;
  appel(promptIA(idee, action), reglages.iaCle).then(function (texte) {
    $("ia-lancer").disabled = false;
    $("ia-statut").classList.add("cachee");
    $("ia-resultat").textContent = texte.trim();
    $("ia-resultat").classList.remove("cachee");
    if (action === "reformuler" || action === "plan" || action === "categoriser" || action === "kpis" || action === "synthese") $("ia-appliquer").classList.remove("cachee");
  }).catch(function (e) {
    $("ia-lancer").disabled = false;
    $("ia-statut").textContent = "Échec : " + e.message + ". Vérifiez la clé API dans Réglages et la connexion réseau.";
    $("ia-statut").classList.remove("cachee");
  });
}

function appliquerIA() {
  var id = $("ia-idee").value;
  var idee = trouver(id);
  if (!idee) return;
  var action = $("ia-action").value;
  var texte = $("ia-resultat").textContent.trim();
  if (action === "reformuler") {
    var ligneT = /TITRE\s*:\s*(.+)/i.exec(texte);
    var ligneD = /DESCRIPTION\s*:\s*([\s\S]+)/i.exec(texte);
    if (ligneT) idee.titre = ligneT[1].trim();
    if (ligneD) idee.description = ligneD[1].trim();
  } else if (action === "plan") {
    idee.description = (idee.description ? idee.description + "\n\n" : "") + "Plan d'action :\n" + texte;
  } else if (action === "kpis") {
    idee.description = (idee.description ? idee.description + "\n\n" : "") + "Indicateurs de suivi :\n" + texte;
  } else if (action === "couts") {
    idee.description = (idee.description ? idee.description + "\n\n" : "") + "Coûts et gains estimés :\n" + texte;
  } else if (action === "risques") {
    idee.description = (idee.description ? idee.description + "\n\n" : "") + "Risques et parades :\n" + texte;
  } else if (action === "deploiement") {
    idee.description = (idee.description ? idee.description + "\n\n" : "") + "Étapes de déploiement :\n" + texte;
  } else if (action === "categoriser") {
    var cats = categoriesUtilisees();
    var trouve = null;
    for (var i = 0; i < cats.length; i++) {
      if (texte.toLowerCase().indexOf(cats[i].toLowerCase()) >= 0) { trouve = cats[i]; break; }
    }
    if (!trouve) {
      var proposition = texte.trim().replace(/^["']+|["']+$/g, "");
      if (proposition && proposition.length <= 40) {
        trouve = proposition.charAt(0).toUpperCase() + proposition.slice(1);
      }
    }
    if (trouve) idee.categorie = trouve;
  } else if (action === "synthese") {
    /* v1.2.0 : la synthèse est enregistrée dans un champ dédié de la
       tâche, affiché sur sa fiche du Kanban sous le titre ; les guillemets
       d'encadrement éventuels de la réponse sont retirés. */
    idee.resumeIA = texte.replace(/^["']+|["']+$/g, "").trim();
  }
  idee.dateMaj = aujourdhui();
  sauvegarder();
  rendre();
  remplirSelectIA();
  $("ia-statut").textContent = "Tâche mise à jour.";
  $("ia-statut").classList.remove("cachee");
}

/* ---------- Vue Réglages ---------- */

/* v1.0.70 : Réglages en fenêtre modale au standard Collection Vinyle. */
function ouvrirReglages() {
  remplirReglages();
  $("modal-reglages").classList.remove("cachee");
}
function fermerReglages() {
  $("modal-reglages").classList.add("cachee");
}

function remplirReglages() {
  var boutons = $("choix-theme").querySelectorAll("button");
  for (var i = 0; i < boutons.length; i++) {
    boutons[i].classList.toggle("act", boutons[i].getAttribute("data-theme-pref") === reglages.theme);
  }
  $("ia-provider").value = reglages.iaProvider;
  $("ia-cle").value = reglages.iaCle;
  /* v1.0.57 : carte Synchronisation GitHub, la configuration (y compris le
     jeton) vit dans une clé localStorage dédiée. */
  var cfgGh = lireConfigGh();
  $("gh-proprio").value = cfgGh.proprio || "";
  $("gh-depot").value = cfgGh.depot || "";
  $("gh-fichier").value = cfgGh.fichier || "taches.json";
  $("gh-jeton").value = cfgGh.jeton || "";
  $("gh-auto").checked = !!cfgGh.auto;
  $("gh-sauvegarde-auto").checked = cfgGh.sauvegardeAuto !== false;
  if (cfgGh.dernierEnvoi) statutGh("Dernier envoi GitHub : " + formaterDate(cfgGh.dernierEnvoi) + ".");
  $("apropos").textContent = "Gestion des tâches · version " + VERSION + " · application web progressive autonome.";
  /* v1.0.66 : carte Rappels d'échéance, statut des notifications. */
  majStatutRappels();
}

function enregistrerReglagesIA() {
  reglages.iaProvider = $("ia-provider").value;
  reglages.iaCle = $("ia-cle").value.trim();
  sauvegarderReglages();
  $("test-ia-statut").textContent = "Réglages IA enregistrés.";
  $("test-ia-statut").classList.remove("cachee");
}

function testerCleIA() {
  var provider = $("ia-provider").value;
  var cle = $("ia-cle").value.trim();
  var statut = $("test-ia-statut");
  statut.classList.remove("cachee");
  if (!cle) {
    statut.textContent = "Renseignez d'abord une clé API.";
    return;
  }
  $("btn-test-ia").disabled = true;
  statut.textContent = "Test en cours…";
  var appel = provider === "gemini" ? appelerGemini : appelerMistral;
  appel("Réponds uniquement par le mot OK.", cle).then(function (reponse) {
    $("btn-test-ia").disabled = false;
    statut.textContent = "Clé validée : " + (provider === "gemini" ? "Google Gemini" : "Mistral AI") + " a répondu (" + reponse.trim().slice(0, 40) + ").";
  }).catch(function (e) {
    $("btn-test-ia").disabled = false;
    statut.textContent = "Échec du test : " + e.message + ". Vérifiez la clé, le fournisseur sélectionné et la connexion réseau.";
  });
}

/* ---------- v1.0.55 : téléchargement commun et exports CSV / Excel ---------- */

/* Téléchargement commun aux exports (JSON, CSV, Excel). */
function telechargerFichier(contenu, nom, type) {
  var charge = new Blob([contenu], { type: type });
  var lien = document.createElement("a");
  lien.href = URL.createObjectURL(charge);
  lien.download = nom;
  lien.click();
  URL.revokeObjectURL(lien.href);
}

function exporterDonnees() {
  telechargerFichier(JSON.stringify({ version: VERSION, taches: idees }, null, 2), "gestion-taches-export.json", "application/json");
}

/* Colonnes communes des exports CSV et Excel : les libellés lisibles
   (priorités, statuts) facilitent la relecture dans un tableur. */
function entetesExport() {
  /* v1.0.66 : colonnes Sous-tâches et Échéance ajoutées après la
     description ; l'import CSV les reconnaît aussi. */
  return ["Numéro", "Titre", "Description", "Sous-tâches", "Catégorie", "Projet", "Priorité", "Statut", "Auteur", "Créée le", "Échéance", "Modifiée le", "Archivée", "Archivée le"];
}

function lignesExport() {
  var lignes = [];
  for (var i = 0; i < idees.length; i++) {
    var d = idees[i];
    lignes.push([
      d.numero || "",
      d.titre || "",
      texteBrut(d.description),
      /* v1.0.66 : sous-tâches en texte lisible (rang, marque [faite]) et
         échéance ; le format est relu par l'import CSV. */
      (d.sousTaches || []).map(function (s, n) {
        return (n + 1) + ". " + (s.f ? "[faite] " : "") + s.t;
      }).join(" ; "),
      d.categorie || "",
      d.projet || "",
      prioriteInfo(d.priorite).label,
      statutInfo(d.statut).label,
      d.auteur || "",
      d.date || "",
      d.echeance || "",
      d.dateMaj || "",
      d.archivee ? "oui" : "non",
      d.dateArchive || ""
    ]);
  }
  return lignes;
}

/* Export CSV : séparateur point-virgule (Excel français), guillemets
   doublés selon la norme, marque d'ordre UTF-8 pour les accents. */
function ligneCSV(valeur) {
  var t = String(valeur == null ? "" : valeur);
  if (/[";\r\n]/.test(t)) t = '"' + t.replace(/"/g, '""') + '"';
  return t;
}

function genererCSV() {
  var lignes = [entetesExport()];
  var corps = lignesExport();
  for (var i = 0; i < corps.length; i++) lignes.push(corps[i]);
  var sortie = [];
  for (var l = 0; l < lignes.length; l++) {
    var champs = [];
    for (var c = 0; c < lignes[l].length; c++) champs.push(ligneCSV(lignes[l][c]));
    sortie.push(champs.join(";"));
  }
  return "\uFEFF" + sortie.join("\r\n");
}

function exporterCSV() {
  telechargerFichier(genererCSV(), "gestion-taches-" + dateLocale() + ".csv", "text/csv;charset=utf-8");
}

/* Export Excel : classeur xlsx généré sans bibliothèque. L'archive ZIP
   est écrite à la main (méthode stockage, sans compression) avec les
   fichiers XML minimaux d'un classeur d'une feuille ; les cellules sont
   en texte (inlineStr), ce qu'Excel, Numbers et LibreOffice ouvrent
   directement. */

var TABLE_CRC = null;

function crc32(octets) {
  if (!TABLE_CRC) {
    TABLE_CRC = [];
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      TABLE_CRC.push(c >>> 0);
    }
  }
  var crc = 0xFFFFFFFF;
  for (var i = 0; i < octets.length; i++) crc = TABLE_CRC[(crc ^ octets[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function octetsUTF8(texte) {
  var out = [];
  var t = String(texte == null ? "" : texte);
  for (var i = 0; i < t.length; i++) {
    var c = t.charCodeAt(i);
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xC0 | (c >> 6), 0x80 | (c & 63));
    else out.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return out;
}

function creerZip(entrees) {
  var local = [];
  var central = [];
  var offset = 0;
  var heure = 12 << 11;
  var jour = ((2026 - 1980) << 9) | (12 << 5) | 1;
  var push16 = function (arr, v) { arr.push(v & 255, (v >> 8) & 255); };
  var push32 = function (arr, v) { arr.push(v & 255, (v >> 8) & 255, (v >> 16) & 255, (v >>> 24) & 255); };
  for (var e = 0; e < entrees.length; e++) {
    var nom = octetsUTF8(entrees[e].nom);
    var donnees = entrees[e].octets;
    var crc = crc32(donnees);
    local.push(0x50, 0x4B, 0x03, 0x04);
    push16(local, 20); push16(local, 0); push16(local, 0); push16(local, heure); push16(local, jour);
    push32(local, crc); push32(local, donnees.length); push32(local, donnees.length);
    push16(local, nom.length); push16(local, 0);
    local = local.concat(nom).concat(donnees);
    central.push(0x50, 0x4B, 0x01, 0x02);
    push16(central, 20); push16(central, 20); push16(central, 0); push16(central, 0);
    push16(central, heure); push16(central, jour);
    push32(central, crc); push32(central, donnees.length); push32(central, donnees.length);
    push16(central, nom.length); push16(central, 0); push16(central, 0);
    push16(central, 0); push16(central, 0); push32(central, 0); push32(central, offset);
    central = central.concat(nom);
    offset += 30 + nom.length + donnees.length;
  }
  var fin = [0x50, 0x4B, 0x05, 0x06];
  push16(fin, 0); push16(fin, 0); push16(fin, entrees.length); push16(fin, entrees.length);
  push32(fin, central.length); push32(fin, local.length); push16(fin, 0);
  return new Uint8Array(local.concat(central).concat(fin));
}

function echapperXML(t) {
  return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

function colonneXLSX(index) {
  var s = "";
  var n = index + 1;
  while (n > 0) {
    s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function genererXLSX() {
  var lignes = [entetesExport()].concat(lignesExport());
  var feuille = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>';
  for (var r = 0; r < lignes.length; r++) {
    feuille += '<row r="' + (r + 1) + '">';
    for (var c = 0; c < lignes[r].length; c++) {
      feuille += '<c r="' + colonneXLSX(c) + (r + 1) + '" t="inlineStr"><is><t xml:space="preserve">' + echapperXML(lignes[r][c]) + '</t></is></c>';
    }
    feuille += '</row>';
  }
  feuille += '</sheetData></worksheet>';
  return creerZip([
    { nom: "[Content_Types].xml", octets: octetsUTF8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>') },
    { nom: "_rels/.rels", octets: octetsUTF8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>') },
    { nom: "xl/workbook.xml", octets: octetsUTF8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Tâches" sheetId="1" r:id="rId1"/></sheets></workbook>') },
    { nom: "xl/_rels/workbook.xml.rels", octets: octetsUTF8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>') },
    { nom: "xl/worksheets/sheet1.xml", octets: octetsUTF8(feuille) }
  ]);
}

function exporterXLSX() {
  telechargerFichier(genererXLSX(), "gestion-taches-" + dateLocale() + ".xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
}

/* ---------- v1.0.55 : import CSV ---------- */

/* Analyse d'un contenu CSV : séparateur déduit de la première ligne
   (point-virgule ou virgule), guillemets doublés selon la norme,
   marque d'ordre UTF-8 retirée, lignes vides ignorées. */
function analyserCSV(contenu) {
  var texte = String(contenu == null ? "" : contenu);
  if (texte.charCodeAt(0) === 0xFEFF) texte = texte.slice(1);
  var finLigne = texte.indexOf("\n");
  var premiere = finLigne === -1 ? texte : texte.slice(0, finLigne);
  var sep = premiere.split(";").length >= premiere.split(",").length ? ";" : ",";
  var lignes = [];
  var champ = "";
  var ligne = [];
  var cite = false;
  for (var i = 0; i < texte.length; i++) {
    var c = texte.charAt(i);
    if (cite) {
      if (c === '"') {
        if (texte.charAt(i + 1) === '"') { champ += '"'; i++; }
        else cite = false;
      } else champ += c;
    } else if (c === '"') cite = true;
    else if (c === sep) { ligne.push(champ); champ = ""; }
    else if (c === "\n") {
      ligne.push(champ); champ = "";
      if (ligne.length > 1 || ligne[0] !== "") lignes.push(ligne);
      ligne = [];
    } else if (c !== "\r") champ += c;
  }
  if (champ !== "" || ligne.length) {
    ligne.push(champ);
    if (ligne.length > 1 || ligne[0] !== "") lignes.push(ligne);
  }
  return lignes;
}

/* v1.0.66 : lecture de la colonne Sous-tâches d'un CSV : chaque étape
   est séparée par un point-virgule ou un retour à la ligne, le rang
   (« 1. ») et la marque d'étape faite (« [faite] ») sont reconnus. */
function lireSousTachesCellule(cellule) {
  var sortie = [];
  var morceaux = String(cellule || "").split(/\s*[;\n]\s*/);
  for (var m = 0; m < morceaux.length; m++) {
    var t = morceaux[m].replace(/^\d+[.)]\s*/, "").trim();
    if (!t) continue;
    var faite = /^\[faite\]\s*/i.test(t);
    if (faite) t = t.replace(/^\[faite\]\s*/i, "");
    if (t) sortie.push({ t: t, f: faite });
  }
  return sortie;
}

/* Import CSV : les tâches du fichier sont AJOUTÉES aux existantes après
   confirmation (contrairement à l'import JSON qui remplace tout).
   Colonnes reconnues, sans casse ni accent : Titre (obligatoire pour
   qu'une ligne compte), Description, Catégorie, Projet, Priorité,
   Auteur, Statut, Date. Priorités et statuts sont acceptés par
   identifiant ou libellé ; un statut Terminée ou Annulée envoie la tâche
   à l'archive, conformément à la règle des statuts d'archive. */
async function importerCSVTexte(contenu) {
  var lignes = analyserCSV(contenu);
  if (lignes.length < 2) return 0;
  var sansAccent = function (t) {
    return String(t).trim().toLowerCase()
      .replace(/[éèêë]/g, "e").replace(/[àâä]/g, "a")
      .replace(/[îï]/g, "i").replace(/[ôö]/g, "o")
      .replace(/[ûùü]/g, "u").replace(/ç/g, "c");
  };
  var entetes = lignes[0].map(sansAccent);
  var position = {};
  var champs = [
    ["titre", "titre", "idee", "title"],
    ["description", "description"],
    /* v1.0.66 : les colonnes Sous-tâches et Échéance de l'export CSV
       sont reconnues à l'import, comme les autres. */
    ["soustaches", "soustaches", "sous-taches", "sous taches", "steps"],
    ["categorie", "categorie", "category"],
    ["projet", "projet", "project"],
    ["priorite", "priorite", "priority"],
    ["auteur", "auteur", "author"],
    ["statut", "statut", "status"],
    ["date", "date", "creee le", "cree le", "date de creation"],
    ["echeance", "echeance", "due", "echeance prevue"]
  ];
  for (var g = 0; g < champs.length; g++) {
    for (var v = 0; v < champs[g].length; v++) {
      var ix = entetes.indexOf(champs[g][v]);
      if (ix !== -1) { position[champs[g][0]] = ix; break; }
    }
  }
  if (position.titre === undefined) return 0;
  var nouvelles = [];
  for (var l = 1; l < lignes.length; l++) {
    var val = function (cle) {
      var p = position[cle];
      if (p === undefined || lignes[l][p] === undefined) return "";
      return String(lignes[l][p]).trim();
    };
    var titre = val("titre");
    if (!titre) continue;
    /* v1.1.1 : la priorité de la ligne est lue une seule fois (elle était
       relue plusieurs fois par candidat et par comparaison). */
    var libellePriorite = val("priorite");
    var prio = PRIORITES.filter(function (p) { return p.id === libellePriorite.toLowerCase() || p.label.toLowerCase() === libellePriorite.toLowerCase(); })[0];
    /* v1.1.0 : les anciens fichiers portent le libellé « Soldée », renommé
       « Terminée » : la comparaison passe aussi par l'identifiant sans
       accent, les deux libellés sont reconnus à l'import. */
    /* v1.1.1 : le statut de la ligne est lu une seule fois, comme la priorité. */
    var libelleStatut = val("statut");
    var statutTrouve = STATUTS.filter(function (s) { return s.id === libelleStatut.toLowerCase() || s.id === sansAccent(libelleStatut) || s.label.toLowerCase() === libelleStatut.toLowerCase(); })[0];
    var archivage = statutTrouve && (statutTrouve.id === "soldee" || statutTrouve.id === "acceptee");
    var dateVal = /^\d{4}-\d{2}-\d{2}$/.test(val("date")) ? val("date") : aujourdhui();
    nouvelles.push(completer({
      id: nouvelId(),
      titre: titre,
      description: val("description"),
      /* v1.0.66 : sous-tâches et échéance relues à l'import CSV. */
      sousTaches: lireSousTachesCellule(val("soustaches")),
      echeance: /^\d{4}-\d{2}-\d{2}$/.test(val("echeance")) ? val("echeance") : "",
      categorie: val("categorie"),
      projet: val("projet"),
      priorite: prio ? prio.id : "normale",
      statut: statutTrouve ? statutTrouve.id : "nouvelle",
      auteur: val("auteur") || "Anonyme",
      date: dateVal,
      archivee: !!archivage,
      dateArchive: archivage ? aujourdhui() : ""
    }));
  }
  if (!nouvelles.length) return 0;
  if (!(await confirmer("Ajouter " + nouvelles.length + " tâche" + (nouvelles.length > 1 ? "s" : "") + " importée" + (nouvelles.length > 1 ? "s" : "") + " aux tâches existantes ?"))) return 0;
  for (var n = 0; n < nouvelles.length; n++) idees.unshift(nouvelles[n]);
  /* Règle commune aux imports : un statut d'archive place la tâche dans
     l'archive ; le numéro est attribué ensuite, une fois pour toutes. */
  archiverAnnulees();
  numeroterIdees();
  sauvegarder();
  rendre();
  remplirSelectIA();
  return nouvelles.length;
}

function importerCSVFichier(fichier) {
  var lecteur = new FileReader();
  lecteur.onload = async function () {
    try {
      var n = await importerCSVTexte(lecteur.result);
      if (n > 0) montrerToast("Import CSV réussi : " + n + " tâche" + (n > 1 ? "s" : "") + " ajoutée" + (n > 1 ? "s" : "") + ".");
      else montrerToast("Aucune tâche importée : le fichier doit comporter une colonne Titre.");
    } catch (e) {
      montrerToast("Fichier CSV illisible.");
    }
  };
  lecteur.readAsText(fichier);
}


/* v1.0.57 : le second paramètre (sansConfirmer) sert à la récupération
   automatique depuis GitHub, qui remplace les idées locales sans demande
   de confirmation ; l'import manuel (fichier ou bouton Récupérer) demande
   toujours confirmation. */
async function importerContenuTexte(texte, sansConfirmer) {
  var data = JSON.parse(texte);
  /* v1.1.0 : la clé des exports est désormais taches ; les sauvegardes
     anciennes (clé idees) restent acceptées à l'import. */
  var liste = data.taches || data.idees || data;
  if (!Array.isArray(liste)) throw new Error("format");
  if (!sansConfirmer && !(await confirmer("Remplacer les " + idees.length + " tâches actuelles par " + liste.length + " tâches importées ?", true))) return false;
  /* v1.0.31 : un fichier créé avant le champ projet (v1.0.27) ne doit pas
     effacer le nom de projet d'une idée existante portant le même
     identifiant ; le projet connu est conservé si l'importé n'en a pas. */
  var precedents = {};
  idees.forEach(function (i) { precedents[i.id] = i; });
  idees = liste.map(function (i) {
    var c = completer(i);
    if (!c.projet && precedents[i.id] && precedents[i.id].projet) c.projet = precedents[i.id].projet;
    return c;
  });
  /* v1.0.47 : les idées importées sans numéro en reçoivent un, jamais
     réassigné ensuite. v1.0.53 : une idée importée encore active avec le
     statut Annulée rejoint l'archive, comme au chargement. */
  archiverAnnulees();
  numeroterIdees();
  sauvegarder();
  rendre();
  remplirSelectIA();
  return true;
}

function importerDonnees(fichier) {
  var lecteur = new FileReader();
  lecteur.onload = async function () {
    try {
      if (await importerContenuTexte(lecteur.result)) montrerToast("Import réussi : " + idees.length + " tâches.");
    } catch (e) {
      montrerToast("Fichier invalide.");
    }
  };
  lecteur.readAsText(fichier);
}

/* ---------- v1.0.57 : Synchronisation GitHub (envoi et récupération) ----------
   La carte « Synchronisation GitHub » des Réglages remplace l'ancienne carte
   Google Drive. Configuration et jeton « fine-grained » (Contents : Read and
   write) stockés sur cet appareil, API contents de GitHub : GET pour lire le
   SHA du fichier distant, PUT avec ce SHA pour le mettre à jour. Sauvegarde
   automatique toutes les 5 minutes, récupération automatique à l'ouverture
   si la case est cochée (SHA distant comparé au dernier envoyé). */

function lireConfigGh() {
  try {
    return JSON.parse(localStorage.getItem(CLE_GITHUB)) || {};
  } catch (e) { return {}; }
}

function ecrireConfigGh(c) {
  try { localStorage.setItem(CLE_GITHUB, JSON.stringify(c)); } catch (e) {}
}

function statutGh(message) {
  $("gh-statut").textContent = message;
  $("gh-statut").classList.remove("cachee");
}

function urlGh(c) {
  return "https://api.github.com/repos/" + encodeURIComponent(c.proprio) + "/" + encodeURIComponent(c.depot) +
    "/contents/" + String(c.fichier || "taches.json").split("/").map(encodeURIComponent).join("/");
}

/* Lit la carte des Réglages et enregistre la configuration ; le SHA du
   dernier envoi et son horodatage sont conservés d'une saisie à l'autre. */
function lireChampsGh() {
  var c = {
    proprio: $("gh-proprio").value.trim(),
    depot: $("gh-depot").value.trim(),
    fichier: $("gh-fichier").value.trim() || "taches.json",
    jeton: $("gh-jeton").value.trim(),
    auto: $("gh-auto").checked,
    sauvegardeAuto: $("gh-sauvegarde-auto").checked
  };
  var preced = lireConfigGh();
  if (preced.dernierSha) c.dernierSha = preced.dernierSha;
  if (preced.dernierEnvoi) c.dernierEnvoi = preced.dernierEnvoi;
  if (preced.dernierContenu) c.dernierContenu = preced.dernierContenu;
  ecrireConfigGh(c);
  return c;
}

function b64EncoderGh(t) { return btoa(unescape(encodeURIComponent(t))); }
function b64DecoderGh(t) { return decodeURIComponent(escape(atob(String(t).replace(/\s/g, "")))); }

function entetesGh(c) {
  return { "Authorization": "Bearer " + c.jeton, "Accept": "application/vnd.github+json" };
}

function lireDistantGh(c) {
  return fetch(urlGh(c) + "?ref=main", { headers: entetesGh(c) }).then(function (r) {
    if (!r.ok) {
      if (r.status === 404) return null;
      throw new Error("lecture du dépôt : " + r.status);
    }
    return r.json();
  });
}

function envoyerGh(auto) {
  var c = auto ? lireConfigGh() : lireChampsGh();
  if (!c.proprio || !c.depot || !c.jeton) {
    if (!auto) statutGh("Renseignez propriétaire, dépôt et jeton.");
    return;
  }
  /* v1.0.83 : la sauvegarde automatique respecte la case des Réglages
     (active par défaut pour conserver le comportement existant) et n'envoie
     que si les tâches ont changé depuis le dernier envoi (pas de commit
     toutes les 5 minutes sans modification). */
  if (auto && c.sauvegardeAuto === false) return;
  var contenu = b64EncoderGh(JSON.stringify({ version: VERSION, taches: idees }, null, 2));
  if (auto && c.dernierContenu === contenu) return;
  if (!auto) statutGh("Envoi en cours…");
  return lireDistantGh(c).then(function (fichier) {
    var corps = {
      message: "Gestion des tâches · " + new Date().toISOString() + " · version " + VERSION,
      branch: "main",
      content: contenu
    };
    if (fichier && fichier.sha) corps.sha = fichier.sha;
    return fetch(urlGh(c), {
      method: "PUT",
      headers: { "Authorization": "Bearer " + c.jeton, "Accept": "application/vnd.github+json", "Content-Type": "application/json" },
      body: JSON.stringify(corps)
    }).then(function (r) {
      if (!r.ok) throw new Error("envoi : " + r.status);
      return r.json();
    }).then(function (rep) {
      c.dernierSha = rep.content.sha;
      c.dernierEnvoi = new Date().toISOString();
      c.dernierContenu = contenu;
      ecrireConfigGh(c);
      statutGh(auto
        ? "Sauvegarde GitHub automatique effectuée (" + formaterDate(c.dernierEnvoi) + ")."
        : "Tâches envoyées vers GitHub (" + idees.length + ").");
    });
  }).catch(function (e) {
    if (auto) { if (window.console && console.warn) console.warn("Sync GitHub : " + e.message); }
    else statutGh("Échec : " + e.message + ".");
  });
}

function recupererGh(auto) {
  var c = auto ? lireConfigGh() : lireChampsGh();
  if (!c.proprio || !c.depot || !c.jeton || (auto && !c.auto)) {
    if (!auto) statutGh("Renseignez propriétaire, dépôt et jeton.");
    return;
  }
  if (!auto) statutGh("Récupération en cours…");
  return lireDistantGh(c).then(async function (fichier) {
    if (!fichier) throw new Error("fichier introuvable dans le dépôt");
    if (auto && fichier.sha === c.dernierSha) return;
    var data = JSON.parse(b64DecoderGh(fichier.content));
    if (!(await importerContenuTexte(JSON.stringify(data), auto))) {
      if (!auto) statutGh("Récupération annulée.");
      return;
    }
    c.dernierSha = fichier.sha;
    ecrireConfigGh(c);
    statutGh(auto
      ? "Tâches synchronisées depuis GitHub (" + idees.length + ")."
      : "Tâches récupérées depuis GitHub (" + idees.length + ").");
  }).catch(function (e) {
    if (auto) { if (window.console && console.warn) console.warn("Sync GitHub : " + e.message); }
    else statutGh("Échec : " + e.message + ".");
  });
}

/* v1.0.57 : sauvegarde GitHub automatique toutes les 5 minutes ; la boucle
   se réarme sans fin et reste silencieuse tant que la carte n'est pas
   configurée. v1.0.83 : envoi seulement si la case « Sauvegarde auto » n'est
   pas décochée et si les tâches ont changé depuis le dernier envoi. */
function planifierSauvegardeGh() {
  setTimeout(function () {
    envoyerGh(true);
    planifierSauvegardeGh();
  }, 5 * 60 * 1000);
}
/* ---------- v1.0.66 : rappels d'échéance (notifications locales) ----------
   Une carte dédiée des Réglages active les notifications. À l'ouverture de
   l'application (et au retour sur l'onglet), chaque tâche active dont
   l'échéance est demain ou aujourd'hui déclenche une notification locale,
   une seule fois par échéance : le registre des rappels envoyés est
   conservé dans les réglages de l'appareil. */

function rappelsDisponibles() {
  return typeof Notification !== "undefined" && !!Notification;
}

function majStatutRappels() {
  var zone = $("rappels-statut");
  if (!zone) return;
  if (!rappelsDisponibles()) zone.textContent = "Ce navigateur ne gère pas les notifications locales.";
  else if (Notification.permission === "granted") zone.textContent = "Rappels actifs : une notification paraît à l'ouverture pour chaque échéance du jour et du lendemain.";
  else if (Notification.permission === "denied") zone.textContent = "Rappels refusés : autorisez les notifications dans les réglages du navigateur.";
  else zone.textContent = "Rappels non activés : appuyez sur le bouton pour autoriser les notifications.";
  zone.classList.remove("cachee");
}

function activerRappels() {
  if (!rappelsDisponibles()) { majStatutRappels(); return; }
  if (Notification.permission === "granted") { majStatutRappels(); verifierRappels(); return; }
  if (typeof Notification.requestPermission === "function") {
    Notification.requestPermission().then(function () { majStatutRappels(); verifierRappels(); });
  } else {
    majStatutRappels();
    verifierRappels();
  }
}

function verifierRappels() {
  if (!rappelsDisponibles() || Notification.permission !== "granted") return;
  var auj = aujourdhui();
  var demain = dateRelative(1);
  var envoyes = reglages.rappelsEnvoyes || {};
  var nbEnvoyes = 0;
  for (var t = 0; t < idees.length; t++) {
    var i = idees[t];
    if (i.archivee || !echeanceValide(i.echeance)) continue;
    var type = i.echeance === auj ? "jour" : (i.echeance === demain ? "veille" : "");
    if (!type) continue;
    var cle = i.id + "@" + i.echeance + "@" + type;
    if (envoyes[cle]) continue;
    envoyes[cle] = 1;
    nbEnvoyes++;
    try {
      new Notification("Gestion des tâches", {
        body: (type === "jour" ? "À échéance aujourd'hui : " : "Échéance demain : ") + i.titre,
        tag: cle
      });
    } catch (e) { /* notification refusée pour ce titre : le registre
       retient l'envoi, un rappel manqué n'est pas renvoyé. */ }
  }
  if (nbEnvoyes) {
    /* Le registre ne garde que les 60 clés les plus récentes. */
    var cles = Object.keys(envoyes);
    for (var k = 0; k < cles.length - 60; k++) delete envoyes[cles[k]];
    reglages.rappelsEnvoyes = envoyes;
    sauvegarderReglages();
  }
}

/* ---------- Dates lisibles et pied de page de sauvegarde ---------- */

function formaterDate(iso) {
  if (!iso) return "jamais";
  return String(iso).slice(0, 16).replace("T", " ");
}

/* v1.0.60 : horodatage lisible de la dernière sauvegarde des idées,
   « Sauvegarde effectuée le jj/mm/aa à HHhMM », en heure locale
   de l'appareil (l'heure UTC décalerait la date en fin de soirée). */
function formaterDatePied(iso) {
  var d = new Date(iso);
  var deux = function (n) { return (n < 10 ? "0" : "") + n; };
  return deux(d.getDate()) + "/" + deux(d.getMonth() + 1) + "/" + String(d.getFullYear()).slice(-2) +
    " à " + deux(d.getHours()) + "h" + deux(d.getMinutes());
}

/* v1.0.60 : ligne de pied de page au-dessus de la version ; vide tant
   qu'aucune sauvegarde n'a eu lieu sur cet appareil. */
function majPiedSauvegarde() {
  var el = $("pied-sauvegarde");
  if (el) el.textContent = reglages.derniereSauvegardeIdees ? "Sauvegarde effectuée le " + formaterDatePied(reglages.derniereSauvegardeIdees) : "";
}

async function reinitialiser() {
  if (!(await confirmer("Effacer toutes les données de ce navigateur ?", true))) return;
  idees = IDEES_DEMO.slice();
  numeroterIdees();
  sauvegarder();
  rendre();
  remplirSelectIA();
}

/* ---------- Événements ---------- */

function basculerCaseDescription(id, index) {
  /* v1.0.36 : coche ou décoche, depuis la fiche, la n-ième case de la
     description. La chaîne enregistrée ne portant que les deux formes
     canoniques issues de l'assainisseur, la case visée est remplacée
     par son homologue cochée ou libre. */
  var i = trouver(id);
  if (!i || !i.description) return;
  var recherche = /<span class="case( cochee)?"><\/span>/g;
  var occurrences = 0, position = -1, taille = 0;
  var m;
  while ((m = recherche.exec(i.description)) !== null) {
    if (occurrences === index) { position = m.index; taille = m[0].length; break; }
    occurrences++;
  }
  if (position === -1) return;
  var cochee = m[1] ? '<span class="case"></span>' : '<span class="case cochee"></span>';
  i.description = i.description.slice(0, position) + cochee + i.description.slice(position + taille);
  i.dateMaj = aujourdhui();
  sauvegarder();
  rendre();
}

/* v1.0.82 : indicateur « hors ligne » du pied de page, mis à jour sur les
   événements online/offline du navigateur. */
function majEtatConnexion() {
  var el = $("pied-connexion");
  if (el) el.style.display = navigator.onLine ? "none" : "inline";
}

function brancherEvenements() {
  $("nav").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-vue]");
    if (b) changerVue(b.getAttribute("data-vue"));
  });

  /* v1.0.70 : le bouton réglages de l'en-tête ouvre la fenêtre modale. */
  $("btn-reglages-haut").addEventListener("click", ouvrirReglages);
  $("btn-fermer-reglages").addEventListener("click", fermerReglages);
  $("modal-reglages").addEventListener("click", function (e) {
    if (e.target === $("modal-reglages")) fermerReglages();
  });

  $("btn-ajouter").addEventListener("click", ajouterIdee);
  /* v1.0.39 : l'ajout d'idée vit uniquement dans le menu Idées. */
  $("btn-nouvelle-idee").addEventListener("click", function () { changerVue("ajouter"); });
  $("btn-annuler-ajout").addEventListener("click", function () { changerVue("idees"); });
  /* v1.1.1 : navigation du Calendrier : mois précédent, mois suivant,
     retour au mois courant. */
  $("cal-prec").addEventListener("click", calMoisPrec);
  $("cal-suiv").addEventListener("click", calMoisSuiv);
  $("cal-maintenant").addEventListener("click", calMoisCourant);
  /* v1.0.42 : pièces jointes, formulaire et fenêtre d'édition. */
  $("champ-pieces").addEventListener("change", function (e) {
    ajouterFichiers(piecesNouvelles, e.target.files || [], "liste-pieces", "pieces-message");
    e.target.value = "";
  });
  $("edit-champ-pieces").addEventListener("change", function (e) {
    ajouterFichiers(piecesEnEdition, e.target.files || [], "edit-liste-pieces", "edit-pieces-message");
    e.target.value = "";
  });
  brancherZonePieces("liste-pieces", piecesNouvelles, "pieces-message");
  brancherZonePieces("edit-liste-pieces", piecesEnEdition, "edit-pieces-message");
  $("titre").addEventListener("keydown", function (e) { if (e.key === "Enter") ajouterIdee(); });
  $("recherche").addEventListener("input", function (e) {
    recherche = e.target.value;
    var global = $("global-search");
    if (global) global.value = recherche;
    rendreListe();
  });
  /* v1.1.5 : recherche globale synchronisée avec la vue Tâches. */
  $("global-search").addEventListener("input", function (e) {
    recherche = e.target.value;
    var local = $("recherche");
    if (local) local.value = recherche;
    if (vue !== "idees") changerVue("idees");
    rendreListe();
  });
  $("global-search").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      if (vue !== "idees") changerVue("idees");
      rendreListe();
    } else if (e.key === "Escape") {
      e.target.value = "";
      recherche = "";
      var local = $("recherche");
      if (local) local.value = "";
      rendreListe();
      e.target.blur();
    }
  });
  $("btn-theme-rapid").addEventListener("click", function () {
    var clair = document.documentElement.getAttribute("data-theme") === "light";
    reglages.theme = clair ? "dark" : "light";
    sauvegarderReglages();
    appliquerTheme();
  });
  $("tri").addEventListener("change", function (e) { tri = e.target.value; rendreListe(); });
  $("filtre-categorie").addEventListener("change", rendreListe);
  $("filtre-priorite").addEventListener("change", rendreListe);
  /* v1.0.66 : filtre d'échéance de la liste et filtres du Kanban. */
  $("filtre-echeance").addEventListener("change", function (e) { filtreEcheance = e.target.value; rendreListe(); });
  $("kanban-filtre-priorite").addEventListener("change", function (e) { kanbanFiltrePriorite = e.target.value; rendreKanban(); });
  $("kanban-filtre-echeance").addEventListener("change", function (e) { kanbanFiltreEcheance = e.target.value; rendreKanban(); });
  /* v1.0.97 : un appui sur une ligne du Gantt ouvre la modification. */
  $("gantt").addEventListener("click", function (e) {
    var ligne = e.target && e.target.closest ? e.target.closest(".gantt-ligne") : null;
    if (!ligne) return;
    ouvrirEdition(ligne.getAttribute("data-id"));
  });
  /* v1.0.38 : filtres de l'archive, indépendants de la liste active. */
  $("archive-recherche").addEventListener("input", function (e) { archiveRecherche = e.target.value; rendreArchive(); });
  $("archive-tri").addEventListener("change", function (e) { archiveTri = e.target.value; rendreArchive(); });
  $("archive-filtre-categorie").addEventListener("change", rendreArchive);
  $("archive-filtre-priorite").addEventListener("change", rendreArchive);

  /* v1.0.101 : les fiches actives partagent le même comportement dans la
     liste et dans la vue Aujourd'hui ; les deux délégués sont factorisés
     en fonctions nommées et branchés sur les deux conteneurs. */
  function surClicCarteActive(e) {
    /* v1.0.66 : un appui sur la case d'une sous-tâche la coche ou la
       décoche depuis la fiche, sans ouvrir la fenêtre de modification. */
    var stCliquee = e.target && e.target.closest ? e.target.closest("[data-soustache]") : null;
    if (stCliquee) {
      e.preventDefault();
      basculerSousTache(e.target.closest(".idee").getAttribute("data-id"), Number(stCliquee.getAttribute("data-soustache")));
      return;
    }
    /* v1.0.36 : un appui sur une case à cocher la bascule directement
       sur la fiche, sans ouvrir la fenêtre de modification. */
    var caseCliquee = e.target && e.target.closest ? e.target.closest("span.case") : null;
    if (caseCliquee) {
      e.preventDefault();
      var carteCase = e.target.closest(".idee");
      var casesCarte = carteCase.querySelectorAll("span.case");
      basculerCaseDescription(carteCase.getAttribute("data-id"), Array.prototype.indexOf.call(casesCarte, caseCliquee));
      return;
    }
    var carte = e.target.closest(".idee");
    if (!carte) return;
    var id = carte.getAttribute("data-id");
    if (e.target.closest('[data-action="editer"]')) {
      ouvrirEdition(id);
    } else if (e.target.closest('[data-action="archiver"]')) {
      archiver(id);
    } else if (e.target.closest('[data-action="dupliquer"]')) {
      dupliquerIdee(id);
    } else if (e.target.closest('[data-action="purger"]')) {
      /* v1.0.59 : suppression définitive d'une idée active. */
      purger(id);
    } else if (!e.target.closest("select") && !e.target.closest("button") && !e.target.closest(".sous-taches")) {
      /* Fiche cliquable : un appui ailleurs sur la carte ouvre la modification. */
      ouvrirEdition(id);
    }
  }

  function surChangementStatutActif(e) {
    if (e.target.matches('[data-action="statut"]')) {
      var i = trouver(e.target.closest(".idee").getAttribute("data-id"));
      if (!i) return;
      if (e.target.value === "soldee") { archiver(i.id); return; }
      if (e.target.value === "acceptee") { annuler(i.id); return; }
      i.statut = e.target.value;
      sauvegarder();
      rendre();
    }
  }

  $("liste").addEventListener("click", surClicCarteActive);
  $("liste").addEventListener("change", surChangementStatutActif);
  $("aujourd'hui-liste").addEventListener("click", surClicCarteActive);
  $("aujourd'hui-liste").addEventListener("change", surChangementStatutActif);
  /* v1.1.1 : actions de fiche du détail du jour du Calendrier. */
  $("cal-liste").addEventListener("click", surClicCarteActive);
  $("cal-liste").addEventListener("change", surChangementStatutActif);

  $("liste-archive").addEventListener("click", function (e) {
    /* v1.0.66 : cases des sous-tâches cochables depuis l'archive. */
    var stArchive = e.target && e.target.closest ? e.target.closest("[data-soustache]") : null;
    if (stArchive) {
      e.preventDefault();
      basculerSousTache(e.target.closest(".idee").getAttribute("data-id"), Number(stArchive.getAttribute("data-soustache")));
      return;
    }
    var caseArchivee = e.target && e.target.closest ? e.target.closest("span.case") : null;
    if (caseArchivee) {
      e.preventDefault();
      var carteCaseArchive = e.target.closest(".idee");
      var casesArchive = carteCaseArchive.querySelectorAll("span.case");
      basculerCaseDescription(carteCaseArchive.getAttribute("data-id"), Array.prototype.indexOf.call(casesArchive, caseArchivee));
      return;
    }
    var carte = e.target.closest(".idee");
    if (!carte) return;
    var id = carte.getAttribute("data-id");
    if (e.target.closest('[data-action="descriptif"]')) { basculerDescriptifArchive(carte); return; }
    if (e.target.closest('[data-action="editer"]')) ouvrirEdition(id);
    else if (e.target.closest('[data-action="dupliquer"]')) dupliquerIdee(id);
    else if (e.target.closest('[data-action="restaurer"]')) restaurer(id);
    else if (e.target.closest('[data-action="purger"]')) purger(id);
    else if (!e.target.closest("button") && !e.target.closest(".sous-taches")) ouvrirEdition(id);
  });

  /* v1.0.48 : planche Kanban (appui long puis glissement, appui simple
     ouvrant la modification). */
  brancherKanban();

  brancherEditeur("description", "barre-format");
  brancherEditeur("edit-description", "barre-format-edit");

  $("edit-annuler").addEventListener("click", fermerEdition);
  $("edit-enregistrer").addEventListener("click", enregistrerEdition);
  $("modale-edit").addEventListener("click", function (e) { if (e.target === this) fermerEdition(); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    /* v1.0.77 : priorité à la confirmation ouverte, puis aux réglages,
       puis au comportement d'origine (édition, formulaire d'ajout). */
    if (!$("modal-confirmation").classList.contains("cachee")) { fermerConfirmation(false); return; }
    if (!$("modal-reglages").classList.contains("cachee")) { fermerReglages(); return; }
    if (vue === "ajouter") { changerVue("idees"); return; }
    fermerEdition();
  });

  $("choix-theme").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-theme-pref]");
    if (!b) return;
    reglages.theme = b.getAttribute("data-theme-pref");
    sauvegarderReglages();
    appliquerTheme();
    remplirReglages();
  });

  $("ia-lancer").addEventListener("click", lancerIA);
  $("ia-appliquer").addEventListener("click", appliquerIA);
  $("btn-reglages-ia").addEventListener("click", enregistrerReglagesIA);
  $("btn-test-ia").addEventListener("click", testerCleIA);
  $("btn-export").addEventListener("click", exporterDonnees);
  $("btn-import").addEventListener("change", function () {
    if (this.files && this.files[0]) importerDonnees(this.files[0]);
    this.value = "";
  });
  $("btn-export-csv").addEventListener("click", exporterCSV);
  $("btn-export-xlsx").addEventListener("click", exporterXLSX);
  $("btn-import-csv").addEventListener("change", function () {
    if (this.files && this.files[0]) importerCSVFichier(this.files[0]);
    this.value = "";
  });
  $("btn-raz").addEventListener("click", reinitialiser);
  $("btn-gh-envoyer").addEventListener("click", function () { envoyerGh(false); });
  $("btn-gh-recuperer").addEventListener("click", function () { recupererGh(false); });
  $("gh-auto").addEventListener("change", lireChampsGh);
  $("gh-sauvegarde-auto").addEventListener("change", lireChampsGh);
  /* v1.0.66 : rappels d'échéance, activation depuis les Réglages et
     contrôle à chaque retour sur l'application. */
  $("btn-rappels").addEventListener("click", activerRappels);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) verifierRappels();
  });
  /* v1.0.82 : indicateur hors ligne du pied de page, toasts de transition
     et reprise de la synchronisation GitHub au retour du réseau. */
  majEtatConnexion();
  window.addEventListener("online", function () {
    majEtatConnexion();
    montrerToast("Connexion rétablie.");
    recupererGh(true);
  });
  window.addEventListener("offline", function () {
    majEtatConnexion();
    montrerToast("Connexion perdue. Les saisies restent enregistrées sur cet appareil.");
  });
}

/* ---------- Démarrage ---------- */

chargerReglages();
appliquerTheme();
chargerDonnees();
brancherEvenements();
/* v1.0.66 : rappels d'échéance du jour et de demain, si les
   notifications sont autorisées sur cet appareil. */
verifierRappels();
/* v1.0.64 : purge de l'éventuel cliché de l'ancienne sauvegarde locale,
   remplacée par l'export JSON de la carte Export et import. */
try { localStorage.removeItem(CLE_SAUVEGARDE); } catch (e) {}
recupererGh(true);
planifierSauvegardeGh();
$("pied-version").textContent = "Gestion des tâches · version " + VERSION;
majPiedSauvegarde();
rendre();
/* v1.0.82 : raccourcis d'application (manifeste) : ?vue= ouvre directement la vue demandée. */
(function () {
  var vueDemandee = new URLSearchParams(location.search).get("vue");
  if (["idees", "ajouter", "kanban", "gantt", "archive", "statistiques", "ia", "aujourd'hui", "calendrier"].indexOf(vueDemandee) !== -1) changerVue(vueDemandee);
})();
