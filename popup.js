"use strict";

const api = globalThis.browser ?? globalThis.chrome;
const titre = document.getElementById("titre");
const domaine = document.getElementById("domaine");
const message = document.getElementById("message");

function afficherIndisponibilite() {
  titre.textContent = "Titre indisponible";
  domaine.textContent = "Domaine indisponible";
  message.textContent =
    "Cette page est interne, protégée ou non accessible. " +
    "Ouvrez une page web HTTP ou HTTPS, puis cliquez " +
    "de nouveau sur Fiche source.";
}

async function afficherFiche() {
  try {
    const [onglet] = await api.tabs.query({
      active: true,
      currentWindow: true
    });
    if (!onglet || !onglet.url) {
      afficherIndisponibilite();
      return;
    }
    const url = new URL(onglet.url);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      afficherIndisponibilite();
      return;
    }
    titre.textContent =
      typeof onglet.title === "string" && onglet.title.trim() !== ""
        ? onglet.title
        : "Titre indisponible";
    domaine.textContent = url.hostname;
    message.textContent = "";
  } catch {
    afficherIndisponibilite();
  }
}

afficherFiche();
