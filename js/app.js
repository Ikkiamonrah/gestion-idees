/* Gestion des idées — application autonome (localStorage)
   v1.0.16 : bouton « Rafraîchir l'application » dans les Réglages, il vide le
   cache technique du service worker, le désinstalle, puis recharge la
   dernière version publiée sans toucher aux idées ni aux réglages.
   v1.0.15 : manifeste aligné sur le thème de l'application (theme_color et
   background_color passés du bleu #2563eb du gabarif initial au fond sombre
   #0b0d14), le bleu teintait la bande système en bas de l'écran sur Android.
   v1.0.14 : onglet IA enrichi (challenger l'idée, indicateurs de suivi KPI
   applicables à la description, résumé pour la direction) ; modale de
   modification élargie (640 px), intitulés visibles, titre et description sur
   toute la largeur pour un titre aisément éditable.
   v1.0.13 : zone de description du formulaire d'ajout accrue de 25 % (92 → 115 px).
   v1.0.12 : correctif de la répartition par catégorie, le remplissage des barres
   porte le dégradé par défaut de Collection Vinyle (teinte 262) ; sans couleur
   de fond, les barres de ce graphe restaient transparentes et paraissaient vides.
   v1.0.11 : éditeur de texte enrichi pour les descriptions (gras, italique,
   souligné, listes à puces et numérotées, HTML assaini à l'affichage comme à
   l'enregistrement) et modification des idées archivées (bouton Modifier dans
   l'archive, statut Soldée éditable, changement de statut = désarchivage).
   v1.0.10 : uniformisation typographique, les contrôles de formulaire (boutons,
   champs, listes déroulantes) héritent de la police de l'application au lieu de
   la police native du navigateur ; le champ de recherche s'aligne sur le
   standard 12,5 px de la barre d'outils Collection Vinyle.
   v1.0.9 : correctif des barres de statistiques (piste et remplissage en div,
   les span ignoraient largeur et hauteur), suivi des actions en cours vs archivées.
   v1.0.8 : transposition intégrale de la feuille de style Collection Vinyle (jetons
   renommés à l'identique, valeurs caractère pour caractère, 347 déclarations vérifiées).
   v1.0.7 : correctif de navigation, le menu passe fille directe de body
   (le backdrop-filter de l'en-tête figeait le positionnement du menu).
   v1.0.6 : navigation identique à Collection Vinyle (barre basse en portrait,
   barre latérale à gauche sur PC et en paysage), suppression du système de
   vote, correctif du bouton d'import, calage typographique complet.
   v1.0.5 : menu latéral en paysage, statistiques aérées (barres Collection
   Vinyle), statut « Soldée » automatique à l'archivage, catégories libres,
   correcteur orthographique, carte « Toutes » dans les compteurs.
   v1.0.4 : trame graphique standardisée Collection Vinyle (accent violet,
   dégradés, en-tête verre dépoli) ; éditeur complet, priorités, tri/filtres,
   thèmes, statistiques, archive, assistant IA (Mistral AI / Google Gemini),
   réglages, test de clé. */

var VERSION = "1.0.16";
var CLE_DONNEES = "gestion-idees-v2";
var CLE_ANCIENNE = "gestion-idees-v1";
var CLE_REGLAGES = "gestion-idees-reglages";

var STATUTS = [
  { id: "nouvelle", label: "Nouvelle", classe: "statut-nouvelle" },
  { id: "etude", label: "À l'étude", classe: "statut-etude" },
  { id: "acceptee", label: "Acceptée", classe: "statut-acceptee" },
  { id: "refusee", label: "Refusée", classe: "statut-refusee" },
  { id: "soldee", label: "Soldée", classe: "statut-soldee" }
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

var IDEES_DEMO = [
  { id: "d1", titre: "Regroupement des lancements de séries similaires", description: "Réduire les temps de changement de format en regroupant les séries proches sur la même semaine.", categorie: "Production", statut: "etude", priorite: "haute", auteur: "A. Loison", date: "2026-11-18", dateMaj: "", archivee: false, dateArchive: "" },
  { id: "d2", titre: "Checklist visuelle au poste de contrôle", description: "Ajouter une affiche A3 avec les critères d'acceptation photo à chaque poste de contrôle qualité.", categorie: "Qualité", statut: "acceptee", priorite: "normale", auteur: "Équipe VI", date: "2026-11-05", dateMaj: "", archivee: false, dateArchive: "" },
  { id: "d3", titre: "Marquage au sol des zones de flux", description: "Délimiter clairement les allées piétons et les zones de stockage temporaire.", categorie: "Sécurité", statut: "nouvelle", priorite: "basse", auteur: "Coordinateur secteur", date: "2026-11-25", dateMaj: "", archivee: false, dateArchive: "" }
];

var idees = [];
var reglages = { theme: "systeme", iaProvider: "mistral", iaCle: "" };
var vue = "idees";
var filtreStatut = "tous";
var tri = "recent";
var recherche = "";
var idEnEdition = null;

/* ---------- Stockage ---------- */

function chargerDonnees() {
  try {
    var brut = localStorage.getItem(CLE_DONNEES);
    if (brut) { idees = JSON.parse(brut); return; }
    var ancien = localStorage.getItem(CLE_ANCIENNE);
    if (ancien) {
      var liste = JSON.parse(ancien);
      idees = liste.map(function (i) {
        return completer(i);
      });
      return;
    }
  } catch (e) { /* stockage indisponible */ }
  idees = IDEES_DEMO.slice();
}

function completer(i) {
  return {
    id: i.id,
    titre: i.titre,
    description: i.description || "",
    categorie: i.categorie || "",
    statut: i.statut || "nouvelle",
    priorite: i.priorite || "normale",
    auteur: i.auteur || "Anonyme",
    date: i.date || new Date().toISOString().slice(0, 10),
    dateMaj: i.dateMaj || "",
    archivee: !!i.archivee,
    dateArchive: i.dateArchive || ""
  };
}

function sauvegarder() {
  try { localStorage.setItem(CLE_DONNEES, JSON.stringify(idees)); } catch (e) {}
}

function chargerReglages() {
  try {
    var brut = localStorage.getItem(CLE_REGLAGES);
    if (brut) reglages = Object.assign(reglages, JSON.parse(brut));
  } catch (e) {}
}

function sauvegarderReglages() {
  try { localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglages)); } catch (e) {}
}

/* ---------- Utilitaires ---------- */

function $(id) { return document.getElementById(id); }

function echapper(t) {
  var d = document.createElement("div");
  d.textContent = t == null ? "" : t;
  return d.innerHTML;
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
  if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEMPLATE" || tag === "IFRAME" ||
      tag === "OBJECT" || tag === "EMBED" || tag === "SVG" || tag === "IMG" || tag === "A") return "";
  /* Div et autres conteneurs de bloc : déballés, un saut de ligne marque la séparation */
  return contenu() + "<br>";
}

function assainirHTML(html) {
  var zone = document.createElement("div");
  zone.innerHTML = html;
  return assainirNoeud(zone, false).replace(/(?:<br>)+$/i, "").replace(/^(?:<br>)+/i, "");
}

function contientBaliseMiseEnForme(t) {
  return /<(b|strong|i|em|u|ul|ol|li|br|p)[\s/>]/i.test(t);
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

function brancherEditeur(zoneId, barreId) {
  var zone = $(zoneId);
  $(barreId).addEventListener("mousedown", function (e) {
    var b = e.target.closest("button[data-format]");
    if (!b) return;
    e.preventDefault();
    zone.focus();
    document.execCommand(b.getAttribute("data-format"), false, null);
  });
  zone.addEventListener("input", function () {
    /* Zone vidée : retirer le <br> résiduel pour restaurer le texte indicatif */
    if (!zone.textContent.trim() && zone.innerHTML.replace(/<br\s*\/?>/gi, "").trim() === "") zone.innerHTML = "";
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

function aujourdhui() { return new Date().toISOString().slice(0, 10); }

function nouvelId() {
  return (crypto.randomUUID) ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2);
}

/* ---------- Thème ---------- */

var ecouteurSysteme = null;

function appliquerTheme() {
  var sombre = false;
  if (reglages.theme === "sombre") sombre = true;
  else if (reglages.theme === "systeme") {
    sombre = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  if (sombre) document.documentElement.setAttribute("data-theme", "sombre");
  else document.documentElement.removeAttribute("data-theme");
  var mt = document.querySelector ? document.querySelector('meta[name="theme-color"]') : null;
  if (mt) mt.setAttribute("content", sombre ? "#0b0d14" : "#f2f3f8");
  if (ecouteurSysteme) ecouteurSysteme.removeEventListener("change", surChangementSysteme);
  ecouteurSysteme = null;
  if (reglages.theme === "systeme" && window.matchMedia) {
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
  for (var j = 0; j < boutons.length; j++) {
    boutons[j].classList.toggle("actif", boutons[j].getAttribute("data-vue") === nouvelle);
  }
  if (nouvelle === "statistiques") rendreStatistiques();
  if (nouvelle === "archive") rendreArchive();
  if (nouvelle === "ia") remplirSelectIA();
  if (nouvelle === "reglages") remplirReglages();
  window.scrollTo(0, 0);
}

/* ---------- Vue Idées ---------- */

function rendreStatsMini() {
  var html = "";
  var actives = 0;
  for (var t = 0; t < idees.length; t++) if (!idees[t].archivee) actives++;
  html += '<div class="stat' + (filtreStatut === "tous" ? " actif" : "") + '" data-statut="tous"><div class="nombre">' + actives + '</div><div class="libelle">Toutes</div></div>';
  for (var i = 0; i < STATUTS.length; i++) {
    var s = STATUTS[i];
    if (s.id === "soldee") continue;
    var n = 0;
    for (var j = 0; j < idees.length; j++) if (!idees[j].archivee && idees[j].statut === s.id) n++;
    html += '<div class="stat' + (filtreStatut === s.id ? " actif" : "") + '" data-statut="' + s.id + '"><div class="nombre">' + n + '</div><div class="libelle">' + s.label + '</div></div>';
  }
  $("stats-mini").innerHTML = html;
  var cartes = $("stats-mini").querySelectorAll(".stat");
  for (var k = 0; k < cartes.length; k++) {
    cartes[k].addEventListener("click", function () {
      filtreStatut = this.getAttribute("data-statut");
      rendre();
    });
  }
}

function rendreFiltres() {
  var actives = idees.filter(function (i) { return !i.archivee; });
  var visibles = STATUTS.filter(function (s) { return s.id !== "soldee"; });
  var boutons = [{ id: "tous", label: "Toutes (" + actives.length + ")" }].concat(visibles.map(function (s) { return { id: s.id, label: s.label }; }));
  $("filtres").innerHTML = boutons.map(function (b) {
    return '<button data-filtre="' + b.id + '" class="' + (filtreStatut === b.id ? "actif" : "") + '">' + b.label + '</button>';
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

function trierIdees(liste) {
  var ordre = liste.slice();
  if (tri === "ancien") ordre.sort(function (a, b) { return (a.date || "").localeCompare(b.date || ""); });
  else if (tri === "priorite") ordre.sort(function (a, b) { return rangPriorite(a.priorite) - rangPriorite(b.priorite); });
  else if (tri === "titre") ordre.sort(function (a, b) { return a.titre.localeCompare(b.titre); });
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
      (!q || (i.titre + " " + texteBrut(i.description) + " " + i.auteur).toLowerCase().indexOf(q) >= 0);
  });
  visibles = trierIdees(visibles);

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
      '<button class="btn-discret" data-action="editer">Modifier</button>';
  } else {
    boutons =
      '<button class="btn-discret" data-action="editer">Modifier</button>' +
      '<button class="btn-discret" data-action="restaurer">Restaurer</button>' +
      '<button class="btn-discret" data-action="purger">Supprimer définitivement</button>';
  }
  return (
    '<div class="carte idee" data-id="' + i.id + '">' +
      '<div class="idee-corps">' +
        '<div class="idee-titre">' +
          '<h3>' + echapper(i.titre) + '</h3>' +
          '<span class="badge ' + pr.classe + '">' + pr.label + '</span>' +
          (i.categorie ? '<span class="badge">' + echapper(i.categorie) + '</span>' : '') +
          '<span class="badge statut ' + st.classe + '">' + st.label + '</span>' +
        '</div>' +
        (i.description ? '<div class="description">' + descriptionHTML(i.description) + '</div>' : '') +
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
  $("liste-categories").innerHTML = cats.map(function (c) { return '<option value="' + echapper(c) + '"></option>'; }).join("");
  var sel = $("filtre-categorie");
  var courant = sel.value;
  sel.innerHTML = '<option value="toutes">Toutes catégories</option>' +
    cats.map(function (c) { return '<option value="' + echapper(c) + '">' + echapper(c) + '</option>'; }).join("");
  sel.value = "toutes";
  for (var i = 0; i < cats.length; i++) {
    if (cats[i] === courant) { sel.value = courant; break; }
  }
}

function rendre() {
  rendreStatsMini();
  remplirCategories();
  rendreFiltres();
  rendreListe();
}

/* ---------- Actions sur les idées ---------- */

function ajouterIdee() {
  var titre = $("titre").value.trim();
  if (!titre) return;
  idees.unshift(completer({
    id: nouvelId(),
    titre: titre,
    description: lireEditeur($("description")),
    categorie: $("categorie").value.trim(),
    auteur: $("auteur").value.trim() || "Anonyme",
    statut: "nouvelle",
    priorite: $("priorite").value,
    date: aujourdhui()
  }));
  sauvegarder();
  $("titre").value = "";
  $("auteur").value = "";
  $("description").innerHTML = "";
  $("priorite").value = "normale";
  rendre();
}

function archiver(id) {
  var i = trouver(id);
  if (!i) return;
  i.archivee = true;
  i.statut = "soldee";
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
  if (i.statut === "soldee") i.statut = "etude";
  sauvegarder();
  rendre();
  rendreArchive();
}

function purger(id) {
  if (!window.confirm("Supprimer définitivement cette idée ?")) return;
  idees = idees.filter(function (x) { return x.id !== id; });
  sauvegarder();
  rendre();
  rendreArchive();
}

function remplirStatutsEdition(i) {
  /* Idée archivée : le statut « Soldée » reste sélectionnable ; la modifier
     en choisissant un autre statut la désarchive. */
  var liste = STATUTS.filter(function (s) { return i.archivee || s.id !== "soldee"; });
  $("edit-statut").innerHTML = liste.map(function (s) {
    return '<option value="' + s.id + '"' + (s.id === i.statut ? ' selected' : '') + '>' + s.label + '</option>';
  }).join("");
}

function ouvrirEdition(id) {
  var i = trouver(id);
  if (!i) return;
  idEnEdition = id;
  $("edit-titre").value = i.titre;
  $("edit-auteur").value = i.auteur;
  $("edit-categorie").value = i.categorie;
  $("edit-priorite").value = i.priorite;
  remplirStatutsEdition(i);
  $("edit-description").innerHTML = descriptionHTML(i.description);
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
  i.priorite = $("edit-priorite").value;
  i.statut = $("edit-statut").value;
  i.description = lireEditeur($("edit-description"));
  if (i.archivee && i.statut !== "soldee") {
    /* Statut modifié depuis l'archive : l'idée redevient active. */
    i.archivee = false;
    i.dateArchive = "";
  }
  i.dateMaj = aujourdhui();
  sauvegarder();
  fermerEdition();
  rendre();
  if (vue === "archive") rendreArchive();
}

/* ---------- Vue Statistiques ---------- */

function degradeTeinte(h) {
  /* Dégradé des barres, calé sur l'application Collection Vinyle. */
  return "linear-gradient(90deg, hsl(" + h + " 82% 64%), hsl(" + (h + 22) + " 78% 56%))";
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
  var carte = function (n, l) { return '<div class="carte stat" style="cursor:default"><div class="nombre">' + n + '</div><div class="libelle">' + l + '</div></div>'; };
  $("stat-cartes").innerHTML =
    carte(total, "Total") +
    carte(actives.length, "Actives") +
    carte(archivees, "Archivées");

  /* Suivi des actions : en cours vs archivées, avec parts en pourcentage. */
  var pctEnCours = total > 0 ? Math.round(actives.length / total * 100) : 0;
  var pctArchivees = total > 0 ? Math.round(archivees / total * 100) : 0;
  var maxSuivi = Math.max(actives.length, archivees);
  $("graph-suivi").innerHTML =
    ligneGraph("En cours (" + pctEnCours + " %)", actives.length, maxSuivi, degradeTeinte(262)) +
    ligneGraph("Archivées (" + pctArchivees + " %)", archivees, maxSuivi, "#94a3b8");

  var teintesStatut = { nouvelle: degradeTeinte(262), etude: degradeTeinte(25), acceptee: degradeTeinte(152), refusee: degradeTeinte(0) };
  var parStatut = STATUTS.filter(function (s) { return s.id !== "soldee"; }).map(function (s) {
    return { n: s.label, v: actives.filter(function (i) { return i.statut === s.id; }).length, c: teintesStatut[s.id] };
  });
  var maxS = Math.max.apply(null, parStatut.map(function (x) { return x.v; }));
  $("graph-statut").innerHTML = parStatut.map(function (x) { return ligneGraph(x.n, x.v, maxS, x.c); }).join("");

  var teintesPrio = { urgente: degradeTeinte(0), haute: degradeTeinte(25), normale: degradeTeinte(262), basse: "#94a3b8" };
  var parPrio = PRIORITES.map(function (p) {
    return { n: p.label, v: actives.filter(function (i) { return i.priorite === p.id; }).length, c: teintesPrio[p.id] };
  });
  var maxP = Math.max.apply(null, parPrio.map(function (x) { return x.v; }));
  $("graph-priorite").innerHTML = parPrio.map(function (x) { return ligneGraph(x.n, x.v, maxP, x.c); }).join("");

  var vuesCat = {};
  var listeCats = [];
  for (var c = 0; c < actives.length; c++) {
    var cat = (actives[c].categorie || "").trim();
    if (cat && !vuesCat[cat.toLowerCase()]) { vuesCat[cat.toLowerCase()] = cat; listeCats.push(cat); }
  }
  listeCats.sort(function (a, b) { return a.localeCompare(b, "fr"); });
  if (!listeCats.length) {
    $("graph-categorie").innerHTML = '<p class="vide">Aucune catégorie renseignée.</p>';
  } else {
    var parCat = listeCats.map(function (c) {
      return { n: c, v: actives.filter(function (i) { return (i.categorie || "").trim().toLowerCase() === c.toLowerCase(); }).length };
    });
    var maxC = Math.max.apply(null, parCat.map(function (x) { return x.v; }));
    $("graph-categorie").innerHTML = parCat.map(function (x) { return ligneGraph(x.n, x.v, maxC); }).join("");
  }
}

/* ---------- Vue Archive ---------- */

function rendreArchive() {
  var archivees = idees.filter(function (i) { return i.archivee; });
  $("archive-vide").classList.toggle("cachee", archivees.length > 0);
  $("liste-archive").innerHTML = archivees.map(function (i) { return carteIdee(i, true); }).join("");
}

/* ---------- Assistant IA ---------- */

function remplirSelectIA() {
  var actives = idees.filter(function (i) { return !i.archivee; });
  $("ia-idee").innerHTML = actives.length
    ? actives.map(function (i) { return '<option value="' + i.id + '">' + echapper(i.titre) + '</option>'; }).join("")
    : '<option value="">Aucune idée active</option>';
}

function promptIA(idee, action) {
  if (action === "reformuler") {
    return "Tu es assistant qualité dans une usine. Réécris clairement et professionnellement l'idée suivante. " +
      "Réponds STRICTEMENT au format :\nTITRE: <titre reformulé court>\nDESCRIPTION: <2 à 3 phrases>\n" +
      "Idée : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "plan") {
    return "Propose un plan d'action en 4 à 6 étapes numérotées, concises, pour mettre en oeuvre l'idée suivante " +
      "(contexte industriel : production, qualité, sécurité). Réponds uniquement les étapes.\n" +
      "Idée : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "categoriser") {
    var cats = categoriesUtilisees();
    var consigne = cats.length
      ? "Parmi les catégories déjà utilisées : " + cats.join(", ") + ", réponds uniquement la catégorie la plus adaptée à cette idée, sans autre texte."
      : "Propose une catégorie pertinente pour cette idée, en un ou deux mots maximum, sans autre texte.";
    return consigne + "\n" +
      "Idée : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "challenger") {
    return "Tu es un expert industriel exigeant. Examine cette idée de manière critique et constructive : " +
      "liste 3 à 5 points faibles ou risques concrets (titre POINTS FAIBLES), puis 2 à 3 questions à trancher avant d'aller plus loin (titre QUESTIONS). " +
      "Ne propose pas de solution, reste factuel et concis.\n" +
      "Idée : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "kpis") {
    return "Propose 3 à 4 indicateurs de mesure (KPI) simples et concrets pour suivre l'efficacité de cette idée " +
      "après sa mise en oeuvre (contexte industriel). Pour chaque indicateur : nom, unité de mesure, fréquence de relevé. " +
      "Réponds uniquement la liste, un indicateur par ligne.\n" +
      "Idée : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  if (action === "resume") {
    return "Rédige un résumé de 4 à 5 lignes destiné à la direction : contexte, apport attendu, effort estimé. " +
      "Ton factuel et professionnel, sans listes à puces et sans introduction.\n" +
      "Idée : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
  }
  return "Analyse cette idée d'amélioration continue en trois listes courtes : Bénéfices, Risques, Complexité (estimation faible/moyenne/élevée). Réponds de façon concise.\n" +
    "Idée : " + idee.titre + "\nDescription : " + (texteBrut(idee.description) || "(vide)");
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
  var id = $("ia-idee").value;
  var idee = trouver(id);
  if (!idee) { $("ia-statut").textContent = "Aucune idée sélectionnée."; $("ia-statut").classList.remove("cachee"); return; }
  if (!reglages.iaCle) {
    $("ia-statut").textContent = "Aucune clé API configurée : renseignez-la dans Réglages.";
    $("ia-statut").classList.remove("cachee");
    return;
  }
  var action = $("ia-action").value;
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
    if (action === "reformuler" || action === "plan" || action === "categoriser" || action === "kpis") $("ia-appliquer").classList.remove("cachee");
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
  }
  idee.dateMaj = aujourdhui();
  sauvegarder();
  rendre();
  remplirSelectIA();
  $("ia-statut").textContent = "Idée mise à jour.";
  $("ia-statut").classList.remove("cachee");
}

/* ---------- Vue Réglages ---------- */

function remplirReglages() {
  var boutons = $("choix-theme").querySelectorAll("button");
  for (var i = 0; i < boutons.length; i++) {
    boutons[i].classList.toggle("actif", boutons[i].getAttribute("data-theme-pref") === reglages.theme);
  }
  $("ia-provider").value = reglages.iaProvider;
  $("ia-cle").value = reglages.iaCle;
  $("apropos").textContent = "Gestion des idées · version " + VERSION + " · application web progressive autonome.";
}

function enregistrerReglagesIA() {
  reglages.iaProvider = $("ia-provider").value;
  reglages.iaCle = $("ia-cle").value.trim();
  sauvegarderReglages();
  $("ia-statut").textContent = "Réglages IA enregistrés.";
  $("ia-statut").classList.remove("cachee");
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

function exporterDonnees() {
  var charge = new Blob([JSON.stringify({ version: VERSION, idees: idees }, null, 2)], { type: "application/json" });
  var lien = document.createElement("a");
  lien.href = URL.createObjectURL(charge);
  lien.download = "gestion-idees-export.json";
  lien.click();
  URL.revokeObjectURL(lien.href);
}

function importerDonnees(fichier) {
  var lecteur = new FileReader();
  lecteur.onload = function () {
    try {
      var data = JSON.parse(lecteur.result);
      var liste = data.idees || data;
      if (!Array.isArray(liste)) throw new Error("format");
      if (!window.confirm("Remplacer les " + idees.length + " idées actuelles par " + liste.length + " idées importées ?")) return;
      idees = liste.map(completer);
      sauvegarder();
      rendre();
      remplirSelectIA();
      alert("Import réussi : " + idees.length + " idées.");
    } catch (e) {
      alert("Fichier invalide.");
    }
  };
  lecteur.readAsText(fichier);
}

function reinitialiser() {
  if (!window.confirm("Effacer toutes les données de ce navigateur ?")) return;
  idees = IDEES_DEMO.slice();
  sauvegarder();
  rendre();
  remplirSelectIA();
}

function rafraichirApplication() {
  /* Bouton des Réglages : vide le cache technique du service worker, le
     désinstalle, puis recharge la page pour télécharger la dernière version
     publiée. Les idées et les réglages (localStorage) ne sont pas touchés. */
  var etape = function () { window.location.reload(); };
  if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
    navigator.serviceWorker.getRegistrations().then(function (inscrits) {
      return Promise.all(inscrits.map(function (r) { return r.unregister(); }));
    }).then(function () {
      if (window.caches && window.caches.keys) {
        return window.caches.keys().then(function (cles) {
          return Promise.all(cles.map(function (c) { return window.caches.delete(c); }));
        });
      }
    }).then(etape).catch(etape);
  } else {
    etape();
  }
}

/* ---------- Événements ---------- */

function brancherEvenements() {
  $("nav").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-vue]");
    if (b) changerVue(b.getAttribute("data-vue"));
  });

  $("btn-ajouter").addEventListener("click", ajouterIdee);
  $("titre").addEventListener("keydown", function (e) { if (e.key === "Enter") ajouterIdee(); });
  $("recherche").addEventListener("input", function (e) { recherche = e.target.value; rendreListe(); });
  $("tri").addEventListener("change", function (e) { tri = e.target.value; rendreListe(); });
  $("filtre-categorie").addEventListener("change", rendreListe);
  $("filtre-priorite").addEventListener("change", rendreListe);

  $("liste").addEventListener("click", function (e) {
    var carte = e.target.closest(".idee");
    if (!carte) return;
    var id = carte.getAttribute("data-id");
    if (e.target.closest('[data-action="editer"]')) {
      ouvrirEdition(id);
    } else if (e.target.closest('[data-action="archiver"]')) {
      archiver(id);
    }
  });

  $("liste").addEventListener("change", function (e) {
    if (e.target.matches('[data-action="statut"]')) {
      var i = trouver(e.target.closest(".idee").getAttribute("data-id"));
      if (!i) return;
      if (e.target.value === "soldee") { archiver(i.id); return; }
      i.statut = e.target.value;
      sauvegarder();
      rendre();
    }
  });

  $("liste-archive").addEventListener("click", function (e) {
    var carte = e.target.closest(".idee");
    if (!carte) return;
    var id = carte.getAttribute("data-id");
    if (e.target.closest('[data-action="editer"]')) ouvrirEdition(id);
    else if (e.target.closest('[data-action="restaurer"]')) restaurer(id);
    else if (e.target.closest('[data-action="purger"]')) purger(id);
  });

  brancherEditeur("description", "barre-format");
  brancherEditeur("edit-description", "barre-format-edit");

  $("edit-annuler").addEventListener("click", fermerEdition);
  $("edit-enregistrer").addEventListener("click", enregistrerEdition);
  $("modale-edit").addEventListener("click", function (e) { if (e.target === this) fermerEdition(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fermerEdition(); });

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
  $("btn-raz").addEventListener("click", reinitialiser);
  $("btn-rafraichir").addEventListener("click", rafraichirApplication);
}

/* ---------- Démarrage ---------- */

chargerReglages();
appliquerTheme();
chargerDonnees();
brancherEvenements();
$("pied").textContent = "Gestion des idées · version " + VERSION;
rendre();
