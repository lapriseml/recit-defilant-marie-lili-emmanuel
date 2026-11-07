/* Chapitre 3 : Marie-Lili */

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

  gsap.set("#enlevement h2", { autoAlpha: 0 });
  gsap.set("#enlevement p:first-of-type", { autoAlpha: 0 });
  gsap.set("#enlevement p:last-of-type", { autoAlpha: 0 });
  gsap.set(".din6", { autoAlpha: 0 });
  gsap.set(".din7", { autoAlpha: 0 });
  gsap.set(".grogu4", { autoAlpha: 0 });
  gsap.set(".grogu5", { autoAlpha: 0 });
  gsap.set(".stormtroopers1", { autoAlpha: 0 });
  gsap.set(".stormtroopers2", { autoAlpha: 0 });

  gsap.timeline({
    scrollTrigger: {
      trigger: "#enlevement",
      start: "top top",
      end: "+1500%",
      pin: true,
      scrub: 1,
    },
  })
    .to("#enlevement h2", { autoAlpha: 1, y: "5vh", duration: 30 })
    .to("#enlevement h2", { autoAlpha: 0, duration: 30 })
    .to("#enlevement p:first-of-type", { autoAlpha: 1, y: "10vh", duration: 30 })
    .to(".din6", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".grogu4", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".stormtroopers1", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".grogu4", { autoAlpha: 0, duration: 5 })
    .to(".grogu5", { autoAlpha: 1, duration: 5 }, "<" )
    .to(".grogu5", { rotation: 360, x: "30vw", y: "-5vh", duration: 30 })
    .to("#enlevement p:first-of-type", { autoAlpha: 0, duration: 30 })
    .to(".stormtroopers1", { autoAlpha: 0, duration: 5 })
    .to(".stormtroopers2", { autoAlpha: 1, duration: 5 }, "<" )
    .to(".grogu5", { y: "-100vh", duration: 30 })
    .to(".stormtroopers2", { y: "-100vh", duration: 30 }, "<" )
    .to("#enlevement p:last-of-type", { autoAlpha: 1, y: "10vh", duration: 30 } )
    .to(".din6", { autoAlpha: 0, duration: 5 }, "<" )
    .to(".din7", { autoAlpha: 1, duration: 5 }, "<" )
    .to({}, { duration: 50 });
}