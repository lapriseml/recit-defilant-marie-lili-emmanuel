/* Chapitre 5 : Marie-Lili */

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

  gsap.set("#reunion h2", { autoAlpha: 0 });
  gsap.set("#reunion p:first-of-type", { autoAlpha: 0 });
  gsap.set("#reunion p:last-of-type", { autoAlpha: 0 });
  gsap.set(".din10", { autoAlpha: 0 });
  gsap.set(".din11", { autoAlpha: 0 });
  gsap.set(".grogu6", { autoAlpha: 0 });
  gsap.set(".boba1", { autoAlpha: 0 });
  gsap.set(".stormtroopers3", { autoAlpha: 0 });

  gsap.timeline({
    scrollTrigger: {
      trigger: "#reunion",
      start: "top top",
      end: "+1500%",
      pin: true,
      scrub: 1,
    },
  })
    .to("#reunion h2", { autoAlpha: 1, y: "5vh", duration: 30 })
    .to("#reunion h2", { autoAlpha: 0, duration: 30 })
    .to("#reunion p:first-of-type", { autoAlpha: 1, y: "10vh", duration: 30 })
    .to(".din10", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".grogu6", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".boba1", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".stormtroopers3", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".stormtroopers3", { rotation: 360, x: "50vw", y: "-20vh", duration: 30 })
    .to("#reunion p:first-of-type", { autoAlpha: 0, duration: 30 })
    .to("#reunion p:last-of-type", { autoAlpha: 1, y: "10vh", duration: 30 } )
    .to(".din10", { autoAlpha: 0, duration: 5 })
    .to(".din11", { autoAlpha: 1, duration: 5 }, "<" )
    .to(".grogu6", { x: "-27vw", y: "-5vh", duration: 30 })
    .to(".din11", { x: "20vw", duration: 30 }, "<" )
    .to({}, { duration: 50 });
}