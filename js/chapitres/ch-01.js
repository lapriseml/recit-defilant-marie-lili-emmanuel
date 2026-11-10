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
  gsap.set("#rencontre p:first-of-type", { autoAlpha: 0 });
  gsap.set("#rencontre p:last-of-type", { autoAlpha: 0 });
  gsap.set(".din1", { autoAlpha: 0, scale: 0.3, backgroundPosition: "0% 0%" });
  gsap.set(".grogu1", { backgroundPosition: "0% 0%" });

  gsap.timeline({
    scrollTrigger: {
      trigger: "#rencontre",
      start: "top top",
      end: "+1500%",
      pin: true,
      scrub: 1,
    },
  })
    .to("#rencontre h2", { autoAlpha: 1, y: "5vh", duration: 30 })
    .to("#rencontre h2", { autoAlpha: 0, duration: 30 })
    .to("#rencontre p:first-of-type", { autoAlpha: 1, y: "10vh", duration: 30 })
    .to(".din1", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".din1", { y: "-100vh", duration: 30 })
    .to(".din1", { scale: 1, duration: 1 })
    .to(".din1", { y: "-10vh", duration: 30 }, "<" )
    .set(".din1", { backgroundPosition: "33.333% 0%" })
    .to(".din1", { x: "110vw", duration: 30 })
    .to("#rencontre", { x: () => -document.querySelector("#rencontre").offsetWidth/2, duration: 30 }, "<" )  
    .set(".din1", { backgroundPosition: "66.666% 0%" })
    .to("#rencontre p:last-of-type", { autoAlpha: 1, y: "10vh", duration: 30 }, "+=0.5" )
    .set(".din1", { backgroundPosition: "100% 0%" })
    .set(".grogu1", { backgroundPosition: "100% 0%" })
    .to({}, { duration: 50 });
}