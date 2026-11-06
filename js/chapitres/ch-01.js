/* Chapitre 1 : Marie-Lili */

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return ``;
}
 
// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")

  gsap.set("#rencontre h2", { autoAlpha: 0, x: "-50vw" });
  gsap.set("#rencontre p:first-of-type", { autoAlpha: 0, y: "0vw", x: "40vw" });
  gsap.set("#rencontre p:last-of-type", { autoAlpha: 0, y: "-20vw", x:  "140vw" });

  gsap.set(".din1", { autoAlpha: 0, scale: 0.5, x: "10vw", y: "-30vw" });
  gsap.set(".din2", { autoAlpha: 0, y: "-100vw", x: "20vw" });
  gsap.set(".din3", { autoAlpha: 0, y: "0vw", x: "90vw" });
  gsap.set(".grogu1", { y: "-2vw", x: "90vw" });


  gsap.timeline({
    scrollTrigger: {
      trigger: "#rencontre",
      start: "top top",
      end: "+1500%",
      pin: true,
      scrub: 1,
    },
  })
    .to("#rencontre h2", { autoAlpha: 1, y: "10vw", duration: 30 })
    .to("#rencontre h2", { autoAlpha: 0, duration: 30 })
    .to("#rencontre p:first-of-type", { autoAlpha: 1, y: "10vw", duration: 30 }, "+=0.5" )
    .to(".din1", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".din1", { y: "-100vw", duration: 30 })
    .to(".din2", { autoAlpha: 1, y: "0vw", duration: 30 })
    .to("#rencontre", { x: () => -document.querySelector("#rencontre").offsetWidth/2, duration: 30 })
    .to(".din2", { x: "110vw", duration: 30, }, "<" )
    .to("#rencontre p:last-of-type", { autoAlpha: 1, y: "-10vw", duration: 30 }, "+=0.5" )
    .to(".din2", { autoAlpha: 0, duration: 5 }, "<" )
    .to(".din3", { autoAlpha: 1, duration: 5 }, "<" )
    .to({}, { duration: 50 });
}