import * as ch00 from "./chapitres/intro.js";
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";

const chapterModules = [ch00, ch01, ch02, ch03, ch04, ch05, ch06];

// Une section par chapitre : le texte (commun à tous),
// puis le média, créé par le module du chapitre
function createChapter(chapter, chapterModule) {
  // ... les paragraphes (voir « Du JSON aux chapitres », étape 3)
  return `
    <section class="chapitre" id="${chapter.id}">
      <h2>${chapter.titre}</h2>
      ${paragraphs}
      ${chapterModule.createMedia(chapter)}
    </section>
  `;
}

async function init() {
  // 1. Charger les chapitres (voir « Du JSON aux chapitres »)
  const chapters = await loadChapters();

  // 2. Le HTML de chaque chapitre, avec le module du même rang
  const recit = document.querySelector("#recit");
  recit.innerHTML = chapters
    .map((chapter, index) => createChapter(chapter, chapterModules[index]))
    .join("");

  // 3. Puis, chaque chapitre anime sa propre section
  chapters.forEach((chapter, index) => {
    const section = document.getElementById(chapter.id);
    chapterModules[index].animate(section, chapter);
  });
}

init();

gsap.registerPlugin(ScrollTrigger);



const section0 = document.querySelector("#intro");

if (section0) {
  ch00.animate(section0);
}

const section1 = document.querySelector("#rencontre");

if (section1) {
  ch01.animate(section1);
}

const section2 = document.querySelector("#monstre");
 
if (section2) {
  ch02.animate(section2);
}

const section3 = document.querySelector("#enlevement");

if (section3) {
  ch03.animate(section3);
}

const section4 = document.querySelector("#sos");

if (section4) {
  ch04.animate(section4);
}

const section5 = document.querySelector("#reunion");

if (section5) {
  ch05.animate(section5);
}

const section6 = document.querySelector("#fin");

if (section6) {
  ch06.animate(section6);
}