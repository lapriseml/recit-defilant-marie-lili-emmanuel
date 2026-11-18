import * as ch00 from "./chapitres/intro.js";
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import * as ch07 from "./chapitres/outro.js";
import { createProgressBar } from "./progression.js";
import { createNavigation } from "./navigation.js";
 
const sections = document.querySelectorAll(".chapitre");
 
// Une liste { id, titre } faite à partir des sections du HTML
const chapters = Array.from(sections).map((section) => ({
  id: section.id,
  titre: section.querySelector("h2, h1").textContent,
}));
 
createProgressBar(chapters);
createNavigation(chapters);
 
gsap.registerPlugin(ScrollTrigger);
 
// Dans le même ordre que les sections du HTML
const chapterModules = [ch00, ch01, ch02, ch03, ch04, ch05, ch06, ch07];
 
sections.forEach((section, index) => {
  chapterModules[index].animate(section);
});