import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";

<<<<<<< HEAD
const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06];
=======
const section = document.querySelector("#rencontre");
>>>>>>> 3ea9aa81518e3b45aba4b65c3934311def2b2eff

if (section) {
  ch01.animate(section);
}
<<<<<<< HEAD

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

const section1 = document.querySelector("#rencontre");

if (section1) {
  ch01.animate(section1);
}
=======
>>>>>>> 3ea9aa81518e3b45aba4b65c3934311def2b2eff
