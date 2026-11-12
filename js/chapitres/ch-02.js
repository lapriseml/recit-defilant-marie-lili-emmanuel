/* Chapitre 2 : Emmanuel */
 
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
 
  gsap.set("#monstre", { autoAlpha: 0 });
  gsap.set("#monstre h2", { autoAlpha: 0 });
  gsap.set("#monstre p:first-of-type", { autoAlpha: 0, y: "0vw", x: "0vw" });
  gsap.set("#monstre p:last-of-type", { autoAlpha: 0, y: "0vw", x:  "0vw" });
 
  gsap.set(".din2", { autoAlpha: 0 });
  gsap.set(".grogu2", { autoAlpha: 0 });
  gsap.set(".monstre2", { autoAlpha: 0 });
 
  gsap.timeline({
    scrollTrigger: {
      trigger: "#monstre",
      start: "top top",
      end: "+1500%",
      pin: true,
      scrub: 1,
    },
  })
    .to("#monstre", { autoAlpha: 1, duration: 30 })
    .to("#monstre h2", { autoAlpha: 1, y: "10vw", duration: 30 })
    .to("#monstre h2", { autoAlpha: 0, duration: 30 })
    .to("#monstre p:first-of-type", { autoAlpha: 1, y: "10vw", duration: 30 }, "+=0.5" )
    .to(".din2", { autoAlpha: 1, duration: 30 })
    .to(".grogu2", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".monstre2", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".monstre2", { x: "-100vw", duration: 30 })
    .to("#monstre p:first-of-type", { autoAlpha: 0, duration: 30 })
    .to("#monstre p:last-of-type", { autoAlpha: 1, y: "-10vw", duration: 30 })
    .set(".din2 img", { xPercent: -33.333 })
    .set(".grogu2 img", { xPercent: -50})
    .set(".monstre2 img", { xPercent: -33.333 })
    .to(".monstre2", { rotation: 360, duration: 100 })
    .set(".din2 img", { xPercent: -66.666 })
    .set(".din2", { scaleX: -1 })
    .set(".monstre2 img", { xPercent: -66.666 })
    .to({}, { duration: 50 })
    .to("#monstre", { autoAlpha: 0, duration: 200 });
}
 