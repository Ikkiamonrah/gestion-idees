/* Gestion des idées — application autonome (localStorage) */

const STATUTS = [
  { id: "nouvelle", label: "Nouvelle", classe: "statut-nouvelle" },
  { id: "etude", label: "À l'étude", classe: "statut-etude" },
  { id: "acceptee", label: "Acceptée", classe: "statut-acceptee" },
  { id: "refusee", label: "Refusée", classe: "statut-refusee" }
];

const CATEGORIES = ["Production", "Qualité", "Sécurité", "Organisation", "Autre"];
const STORAGE_KEY = "gestion-idees-v1";

const IDEES_DEMO = [
  { id: "d1", titre: "Regroupement des lancements de séries similaires", description: "Réduire les temps de changement de format en regroupant les séries proches sur la même semaine.", categorie: "Production", statut: "etude", votes: 4, auteur: "A. Loison", date: "2026-11-18" },
  { id: "d2", titre: "Checklist visuelle au poste de contrôle", description: "Ajouter une affiche A3 avec les critères d'acceptation photo à chaque poste de contrôle qualité.", categorie: "Qualité", statut: "acceptee", votes: 7, auteur: "Équipe VI", date: "2026-11-05" },
  { id: "d3", titre: "Marquage au sol des zones de flux", description: "Délimiter clairement les allées piétons et les zones de stockage temporaire.", categorie: "Sécurité", statut: "nouvelle", votes: 2, auteur: "Coordinateur secteur", date: "2026-11-25" }
];

let idees = charger();
let filtreStatut = "tous";
let recherche = "";

function charger() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* stockage indisponible */ }
  return IDEES_DEMO;
}

function sauvegarder() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(idees)); } catch (e) {}
}

function statutInfo(id) {
  return STATUTS.find(s => s.id === id) || STATUTS[0];
}

/* Rendu */

function renderStats() {
  const conteneur = document.getElementById("stats");
  conteneur.innerHTML = STATUTS.map(s => {
    const n = idees.filter(i => i.statut === s.id).length;
    return '<div class="stat"><div class="nombre">' + n + '</div><div class="libelle">' + s.label + '</div></div>';
  }).join("");
}

function renderFiltres() {
  const conteneur = document.getElementById("filtres");
  const boutons = [{ id: "tous", label: "Toutes (" + idees.length + ")" }]
    .concat(STATUTS.map(s => ({ id: s.id, label: s.label })));
  conteneur.innerHTML = boutons.map(b =>
    '<button data-filtre="' + b.id + '" class="' + (filtreStatut === b.id ? "actif" : "") + '">' + b.label + '</button>'
  ).join("");
  conteneur.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => { filtreStatut = btn.dataset.filtre; render(); });
  });
}

function echapper(t) {
  const d = document.createElement("div");
  d.textContent = t == null ? "" : t;
  return d.innerHTML;
}

function renderListe() {
  const q = recherche.toLowerCase();
  const visibles = idees.filter(i =>
    (filtreStatut === "tous" || i.statut === filtreStatut) &&
    (!q || (i.titre + " " + i.description).toLowerCase().includes(q))
  );

  const liste = document.getElementById("liste");
  const vide = document.getElementById("vide");
  vide.classList.toggle("hidden", visibles.length > 0);

  liste.innerHTML = visibles.map(i => {
    const st = statutInfo(i.statut);
    return (
      '<div class="card idee" data-id="' + i.id + '">' +
        '<button class="vote" data-action="voter" title="Voter pour cette idée">' +
          '<span class="fleche">&#9650;</span><span class="nombre">' + i.votes + '</span>' +
        '</button>' +
        '<div class="idee-corps">' +
          '<div class="idee-titre">' +
            '<h3>' + echapper(i.titre) + '</h3>' +
            '<span class="badge">' + echapper(i.categorie) + '</span>' +
            '<span class="badge statut ' + st.classe + '">' + st.label + '</span>' +
          '</div>' +
          (i.description ? '<p class="description">' + echapper(i.description) + '</p>' : '') +
          '<div class="meta">' +
            '<span>' + echapper(i.auteur) + ' · ' + i.date + '</span>' +
            '<select class="statut-select" data-action="statut">' +
              STATUTS.map(s => '<option value="' + s.id + '"' + (s.id === i.statut ? ' selected' : '') + '>' + s.label + '</option>').join("") +
            '</select>' +
            '<button class="btn-discret" data-action="supprimer">Supprimer</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }).join("");
}

function render() {
  renderStats();
  renderFiltres();
  renderListe();
}

/* Actions */

function ajouterIdee() {
  const titre = document.getElementById("titre").value.trim();
  if (!titre) return;
  const categorie = document.getElementById("categorie").value;
  const auteur = document.getElementById("auteur").value.trim() || "Anonyme";
  const description = document.getElementById("description").value.trim();
  idees.unshift({
    id: (crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random()),
    titre, description, categorie, auteur,
    statut: "nouvelle", votes: 0,
    date: new Date().toISOString().slice(0, 10)
  });
  sauvegarder();
  document.getElementById("titre").value = "";
  document.getElementById("auteur").value = "";
  document.getElementById("description").value = "";
  render();
}

function trouver(id) { return idees.find(i => i.id === id); }

document.getElementById("liste").addEventListener("click", e => {
  const vote = e.target.closest('[data-action="voter"]');
  const suppr = e.target.closest('[data-action="supprimer"]');
  if (vote) {
    const idee = trouver(vote.closest(".idee").dataset.id);
    idee.votes += 1; sauvegarder(); render();
  } else if (suppr) {
    const id = suppr.closest(".idee").dataset.id;
    idees = idees.filter(i => i.id !== id); sauvegarder(); render();
  }
});

document.getElementById("liste").addEventListener("change", e => {
  if (e.target.matches('[data-action="statut"]')) {
    const idee = trouver(e.target.closest(".idee").dataset.id);
    idee.statut = e.target.value; sauvegarder(); render();
  }
});

document.getElementById("btn-ajouter").addEventListener("click", ajouterIdee);
document.getElementById("recherche").addEventListener("input", e => {
  recherche = e.target.value; renderListe();
});

render();
