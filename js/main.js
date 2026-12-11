import * as ch00 from "./chapters/intro.js";
import * as ch01 from "./chapters/ch-01.js";
import * as ch02 from "./chapters/ch-02.js";
import * as ch03 from "./chapters/ch-03.js";
import * as ch04 from "./chapters/ch-04.js";
import * as ch05 from "./chapters/ch-05.js";
import * as ch06 from "./chapters/ch-06.js";
import * as ch07 from "./chapters/outro.js";
import { createProgressBar } from "./progression.js";
import { createNavigation } from "./navigation.js";

const chapterModules = [ch00, ch01, ch02, ch03, ch04, ch05, ch06, ch07];

// Charge le contenu de toutes les sections depuis le fichier JSON
async function loadChapters() {
  const response = await fetch('data/data.json');
  const chapters = await response.json();
  return chapters;
}

// Transforme les données d'un chapitre en élément HTML
function createChapter(chapter) {
  // Création covers, titres, textes, images, boutons
  const covers = (chapter.content?.covers ?? [])
    .map((cover) => {
      const elements = (cover.elements ?? [])
        .map((element) => `<div class="${element.class}"></div>`)
        .join("");

      return `<div id="${cover.id}" class="${cover.class}">${elements}</div>`;
    })
    .join("");

  // Transforme les textes du chapitre en paragraphes HTML
  const texts = (chapter.text ?? [])
    .map((text) => {
      if (typeof text === "string") {
        return `<p>${text}</p>`;
      }

      return `
        <div class="${text.class}">
          <p>${text.content}</p>
        </div>
      `;
    })
    .join("");

  // Construit les textes d'ouverture propres à chaque chapitre
  const opening = (chapter.opening ?? [])
    .map((text) => `
      <div class="${text.class}">
        <p>${text.content}</p>
      </div>
    `)
    .join("");

  // Crée les images et leurs descriptions alternatives
  const images = (chapter.content?.images ?? [])
    .map((image) => `
      <div class="${image.class}">
        <img src="${image.src}" alt="${image.alt}">
      </div>
    `)
    .join("");

  // Crée les boutons permettant de choisir un type de météo
  const buttons = (chapter.content?.buttons ?? [])
    .map((button) => `
      <button id="${button.id}" data-weather="${button.weather}">
        <img src="${button.src}" alt="${button.alt}">
      </button>
    `)
    .join("");

  return `
    <section class="chapter" id="${chapter.id}">
      ${chapter.bigTitle ? `<h1>${chapter.bigTitle}</h1>` : ""}
      ${chapter.title ? `<h2>${chapter.title}</h2>` : ""}
      ${covers}
      ${texts}
      ${opening}
      ${images}
      ${buttons}
    </section>
  `;
}

// Initialisation au chargement de la page
async function init() {
  const allChapters = await loadChapters();

  // Insère tous les chapitres dans le conteneur principal
  const recit = document.querySelector('#recit');
  
  recit.innerHTML = allChapters
    .map(createChapter)
    .join("");

  // Récupère les sections pour préparer la navigation et les animations
  const sections = document.querySelectorAll(".chapter");
 
  // Associe chaque section à son identifiant et à son titre
  const chapters = Array.from(sections).map((section) => ({
    id: section.id,
    title: section.querySelector("h2, h1").textContent,
  }));

  // Progression et navigation
  createProgressBar(chapters);
  createNavigation(chapters);

  // Active les plugins GSAP et attend le chargement des polices
  gsap.registerPlugin(ScrollTrigger, SplitText);
  await document.fonts.ready;

  // Lance l'animation correspondant à chaque chapitre
  sections.forEach((section, index) => {
    chapterModules[index]?.animate(section);
  });

  // Musique
  const musique = document.querySelector("#backgroundMusic");

  document.addEventListener("click", () => {
      musique.play();
  }, { once: true });

  // Recalcule les positions des animations après construction de la page
  ScrollTrigger.refresh();
}

// Démarre l'initialisation dès que le script est chargé
init();