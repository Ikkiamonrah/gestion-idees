/* Gestion des idées — application autonome (localStorage)
   v1.0.4 : trame graphique standardisée Collection Vinyle (accent violet,
   dégradés, en-tête verre dépoli) ; éditeur complet, priorités, tri/filtres,
   thèmes, statistiques, archive, assistant IA (Mistral AI / Google Gemini),
   réglages, test de clé. */

var VERSION = "1.0.4";
var CLE_DONNEES = "gestion-idees-v2";
var CLE_ANCIENNE = "gestion-idees-v1";
var CLE_REGLAGES = "gestion-idees-reglages";

var STATUTS = [
  { id: "nouvelle", label: "Nouvelle", classe: "statut-nouvelle" },
  { id: "etude", label: "À l'étude", classe: "statut-etude" },
  { id: "acceptee", label: "Acceptée", classe: "statut-acceptee" },
  { id: "refusee", label: "Refusée", classe: "statut-refusee" }
];

var PRIORITES = [
  { id: "urgente", label: "Urgente", classe: "prio-urgente" },
  { id: "haute", label: "Haute", classe: "prio-haute" },
  { id: "normale", label: "Normale", classe: "prio-normale" },
  { id: "basse", label: "Basse", classe: "prio-basse" }
];

var CATEGORIES = ["Production", "Qualité", "Sécurité", "Organisation", "Autre"];

var IDEES_DEMO = [
  { id: "d1", titre: "Regroupement des lancements de séries similaires", description: "Réduire les temps de changement de format en regroupant les séries proches sur la même semaine.", categorie: "Production", statut: "etude", priorite: "haute", votes: 4, auteur: "A. Loison", date: "2026-11-18", dateMaj: "", archivee: false, dateArchive: "" },
  { id: "d2", titre: "Checklist visuelle au poste de contrôle", description: "Ajouter une affiche A3 avec les critères d'acceptation photo à chaque poste de contrôle qualité.", categorie: "Qualité", statut: "acceptee", priorite: "normale", votes: 7, auteur: "Équipe VI", date: "2026-11-05", dateMaj: "", archivee: false, dateArchive: "" },
  { id: "d3", titre: "Marquage au sol des zones de flux", description: "Délimiter clairement les allées piétons et les zones de stockage temporaire.", categorie: "Sécurité", statut: "nouvelle", priorite: "basse", votes: 2, auteur: "Coordinateur secteur", date: "2026-11-25", dateMaj: "", archivee: false, dateArchive: "" }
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
    categorie: i.categorie || "Autre",
    statut: i.statut || "nouvelle",
    priorite: i.priorite || "normale",
    votes: i.votes || 0,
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
  for (var i = 0; i < STATUTS.length; i++) {
    var s = STATUTS[i];
    var n = 0;
    for (var j = 0; j < idees.length; j++) if (!idees[j].archivee && idees[j].statut === s.id) n++;
    html += '<div class="stat" data-statut="' + s.id + '"><div class="nombre">' + n + '</div><div class="libelle">' + s.label + '</div></div>';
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
  var boutons = [{ id: "tous", label: "Toutes (" + actives.length + ")" }].concat(STATUTS.map(function (s) { return { id: s.id, label: s.label }; }));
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
  else if (tri === "votes") ordre.sort(function (a, b) { return b.votes - a.votes; });
  else if (tri === "priorite") ordre.sort(function (a, b) { return rangPriorite(a.priorite) - rangPriorite(b.priorite) || b.votes - a.votes; });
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
      (!q || (i.titre + " " + i.description + " " + i.auteur).toLowerCase().indexOf(q) >= 0);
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
      '<button class="btn-discret" data-action="restaurer">Restaurer</button>' +
      '<button class="btn-discret" data-action="purger">Supprimer définitivement</button>';
  }
  return (
    '<div class="carte idee" data-id="' + i.id + '">' +
      (archive ? "" :
      '<button class="vote" data-action="voter" title="Voter pour cette idée">' +
        '<span class="fleche">&#9650;</span><span class="nombre">' + i.votes + '</span>' +
      '</button>') +
      '<div class="idee-corps">' +
        '<div class="idee-titre">' +
          '<h3>' + echapper(i.titre) + '</h3>' +
          '<span class="badge ' + pr.classe + '">' + pr.label + '</span>' +
          '<span class="badge">' + echapper(i.categorie) + '</span>' +
          '<span class="badge statut ' + st.classe + '">' + st.label + '</span>' +
        '</div>' +
        (i.description ? '<p class="description">' + echapper(i.description) + '</p>' : '') +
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

function rendre() {
  rendreStatsMini();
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
    description: $("description").value.trim(),
    categorie: $("categorie").value,
    auteur: $("auteur").value.trim() || "Anonyme",
    statut: "nouvelle",
    priorite: $("priorite").value,
    votes: 0,
    date: aujourdhui()
  }));
  sauvegarder();
  $("titre").value = "";
  $("auteur").value = "";
  $("description").value = "";
  $("priorite").value = "normale";
  rendre();
}

function archiver(id) {
  var i = trouver(id);
  if (!i) return;
  i.archivee = true;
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

function ouvrirEdition(id) {
  var i = trouver(id);
  if (!i) return;
  idEnEdition = id;
  $("edit-titre").value = i.titre;
  $("edit-auteur").value = i.auteur;
  $("edit-categorie").value = i.categorie;
  $("edit-priorite").value = i.priorite;
  $("edit-statut").value = i.statut;
  $("edit-description").value = i.description;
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
  i.categorie = $("edit-categorie").value;
  i.priorite = $("edit-priorite").value;
  i.statut = $("edit-statut").value;
  i.description = $("edit-description").value.trim();
  i.dateMaj = aujourdhui();
  sauvegarder();
  fermerEdition();
  rendre();
  if (vue === "archive") rendreArchive();
}

/* ---------- Vue Statistiques ---------- */

function ligneGraph(etiquette, valeur, max, couleur) {
  var pct = max > 0 ? Math.round(valeur / max * 100) : 0;
  return '<div class="ligne-graph">' +
    '<span class="etiquette">' + echapper(etiquette) + '</span>' +
    '<span class="barre-piste"><span class="barre-valeur" style="width:' + pct + '%;' + (couleur ? 'background:' + couleur + ';' : '') + '"></span></span>' +
    '<span class="valeur">' + valeur + '</span>' +
    '</div>';
}

function rendreStatistiques() {
  var total = idees.length;
  var actives = idees.filter(function (i) { return !i.archivee; });
  var archivees = total - actives.length;
  var votes = 0;
  for (var v = 0; v < idees.length; v++) votes += idees[v].votes;
  var carte = function (n, l) { return '<div class="carte stat" style="cursor:default"><div class="nombre">' + n + '</div><div class="libelle">' + l + '</div></div>'; };
  $("stat-cartes").innerHTML =
    carte(total, "Total") +
    carte(actives.length, "Actives") +
    carte(archivees, "Archivées") +
    carte(votes, "Votes cumulés") +
    carte(actives.length ? (votes / actives.length).toFixed(1) : "0", "Votes / idée (actives)");

  var parStatut = STATUTS.map(function (s) {
    return { n: s.label, v: actives.filter(function (i) { return i.statut === s.id; }).length };
  });
  var maxS = Math.max.apply(null, parStatut.map(function (x) { return x.v; }));
  $("graph-statut").innerHTML = parStatut.map(function (x) { return ligneGraph(x.n, x.v, maxS); }).join("");

  var parPrio = PRIORITES.map(function (p) {
    return { n: p.label, v: actives.filter(function (i) { return i.priorite === p.id; }).length };
  });
  var maxP = Math.max.apply(null, parPrio.map(function (x) { return x.v; }));
  var couleurs = { Urgente: "#dc2626", Haute: "#ea580c", Normale: "#8b5cf6", Basse: "#94a3b8" };
  $("graph-priorite").innerHTML = parPrio.map(function (x) { return ligneGraph(x.n, x.v, maxP, couleurs[x.n]); }).join("");

  var parCat = CATEGORIES.map(function (c) {
    return { n: c, v: actives.filter(function (i) { return i.categorie === c; }).length };
  });
  var maxC = Math.max.apply(null, parCat.map(function (x) { return x.v; }));
  $("graph-categorie").innerHTML = parCat.map(function (x) { return ligneGraph(x.n, x.v, maxC); }).join("");

  var top = trierIdees(idees.slice()).sort(function (a, b) { return b.votes - a.votes; }).slice(0, 5);
  var maxT = top.length ? top[0].votes : 0;
  $("stat-top").innerHTML = top.length
    ? top.map(function (i) { return ligneGraph(i.titre + " (" + statutInfo(i.statut).label + ")", i.votes, maxT); }).join("")
    : '<p class="vide">Aucune idée enregistrée.</p>';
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
      "Idée : " + idee.titre + "\nDescription : " + (idee.description || "(vide)");
  }
  if (action === "plan") {
    return "Propose un plan d'action en 4 à 6 étapes numérotées, concises, pour mettre en oeuvre l'idée suivante " +
      "(contexte industriel : production, qualité, sécurité). Réponds uniquement les étapes.\n" +
      "Idée : " + idee.titre + "\nDescription : " + (idee.description || "(vide)");
  }
  if (action === "categoriser") {
    return "Parmi les catégories suivantes : " + CATEGORIES.join(", ") + ", " +
      "réponds uniquement la catégorie la plus adaptée à cette idée, sans autre texte.\n" +
      "Idée : " + idee.titre + "\nDescription : " + (idee.description || "(vide)");
  }
  return "Analyse cette idée d'amélioration continue en trois listes courtes : Bénéfices, Risques, Complexité (estimation faible/moyenne/élevée). Réponds de façon concise.\n" +
    "Idée : " + idee.titre + "\nDescription : " + (idee.description || "(vide)");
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
    if (action !== "analyser") $("ia-appliquer").classList.remove("cachee");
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
  } else if (action === "categoriser") {
    var trouve = null;
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (texte.toLowerCase().indexOf(CATEGORIES[i].toLowerCase()) >= 0) { trouve = CATEGORIES[i]; break; }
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
    if (e.target.closest('[data-action="voter"]')) {
      var i = trouver(id);
      if (i) { i.votes += 1; sauvegarder(); rendreListe(); rendreStatsMini(); }
    } else if (e.target.closest('[data-action="editer"]')) {
      ouvrirEdition(id);
    } else if (e.target.closest('[data-action="archiver"]')) {
      archiver(id);
    }
  });

  $("liste").addEventListener("change", function (e) {
    if (e.target.matches('[data-action="statut"]')) {
      var i = trouver(e.target.closest(".idee").getAttribute("data-id"));
      if (i) { i.statut = e.target.value; sauvegarder(); rendre(); }
    }
  });

  $("liste-archive").addEventListener("click", function (e) {
    var carte = e.target.closest(".idee");
    if (!carte) return;
    var id = carte.getAttribute("data-id");
    if (e.target.closest('[data-action="restaurer"]')) restaurer(id);
    else if (e.target.closest('[data-action="purger"]')) purger(id);
  });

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
}

/* ---------- Démarrage ---------- */

chargerReglages();
appliquerTheme();
chargerDonnees();
brancherEvenements();
$("pied").textContent = "Gestion des idées · version " + VERSION;
rendre();
