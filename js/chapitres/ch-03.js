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
  gsap.set(".din3", { autoAlpha: 0, backgroundPosition: "0% 0%" });
  gsap.set(".grogu3", { autoAlpha: 0, backgroundPosition: "0% 0%" });
  gsap.set(".stormtroopers31", { autoAlpha: 0, y: "-100vh", backgroundPosition: "0% 0%" });
  gsap.set(".stormtroopers32", { autoAlpha: 0, y: "-100vh", backgroundPosition: "0% 0%" });
  gsap.set(".stormtroopers33", { autoAlpha: 0, y: "-100vh", backgroundPosition: "0% 0%" });
  gsap.set(".stormtroopers34", { autoAlpha: 0, y: "-100vh", backgroundPosition: "0% 0%" });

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
    .to(".din3", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".grogu3", { autoAlpha: 1, duration: 30 }, "<" )
    .to({}, { duration: 50 })
    .set(".stormtroopers31, .stormtroopers32, .stormtroopers33, .stormtroopers34", { autoAlpha: 1 })
    .to(".stormtroopers31, .stormtroopers32, .stormtroopers33, .stormtroopers34", { y: "0vh", duration: 30 })
    .set(".din3", { backgroundPosition: "33.333% 0%" })
    .set(".stormtroopers31, .stormtroopers32, .stormtroopers33, .stormtroopers34", { backgroundPosition: "100% 0%" })
    .to({}, { duration: 50 })
    .set(".grogu3", { backgroundPosition: "100% 0%" }, "-=5" )
    .to("#enlevement p:first-of-type", { autoAlpha: 0, duration: 30 })
    .set(".din3", { backgroundPosition: "66.666% 0%" })
    .to(".grogu3", { rotation: 360, x: "45vw", y: "-5vh", duration: 30 })
    .set(".stormtroopers31, .stormtroopers32, .stormtroopers33, .stormtroopers34", { backgroundPosition: "0% 0%" })
    .to("#enlevement p:last-of-type", { autoAlpha: 1, y: "10vh", duration: 30 } )
    .to(".grogu3", { y: "-100vh", duration: 30 })
    .to(".stormtroopers31, .stormtroopers32, .stormtroopers33, .stormtroopers34", { y: "-100vh", duration: 30 }, "<" )
    .set(".din3", { backgroundPosition: "100% 0%" }, "-=1" )
    .to({}, { duration: 50 });
}