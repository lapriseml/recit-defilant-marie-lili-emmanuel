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

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set("#enlevement", { autoAlpha: 0 });
    gsap.set("#enlevement h2", { autoAlpha: 0, scale: 1.5 });
    gsap.set("#enlevement p:first-of-type", { autoAlpha: 0 });
    gsap.set("#enlevement p:last-of-type", { autoAlpha: 0 });
    gsap.set(".din3", { autoAlpha: 0 });
    gsap.set(".grogu3", { autoAlpha: 0 });
    gsap.set(".stormtroopers31, .stormtroopers32, .stormtroopers33, .stormtroopers34", { autoAlpha: 0, y: "-100vh" });
    
    gsap.timeline({
      scrollTrigger: {
        trigger: "#enlevement",
        start: "top top",
        end: "+1500%",
        pin: true,
        scrub: 1,
      },
    })
    .to("#enlevement", { autoAlpha: 1, duration: 30 })
    .to("#enlevement h2", { autoAlpha: 1, scale: 1, duration: 30 })
    .to("#enlevement h2", { autoAlpha: 0, scale: 0.5, duration: 30 })
    .to("#enlevement p:first-of-type", { autoAlpha: 1, y: "7vh", duration: 30 })
    .to(".din3", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".grogu3", { autoAlpha: 1, duration: 30 }, "<" )
    .to({}, { duration: 50 })
    .to(".stormtroopers31, .stormtroopers32, .stormtroopers33, .stormtroopers34", { autoAlpha: 1 }, "<" )
    .to(".stormtroopers31, .stormtroopers32, .stormtroopers33, .stormtroopers34", { y: "0vh", duration: 30 })
    .set(".din3 img", { xPercent: -25 })
    .set(".stormtroopers31 img, .stormtroopers32 img, .stormtroopers33 img, .stormtroopers34 img", { xPercent: -33.333 })
    .to({}, { duration: 50 })
    .set(".grogu3 img", { xPercent: -50 }, "-=5" )
    .set(".stormtroopers31 img, .stormtroopers32 img, .stormtroopers33 img, .stormtroopers34 img", { xPercent: -66.666 })
    .to({}, { duration: 30 })
    .set(".stormtroopers31 img, .stormtroopers32 img, .stormtroopers33 img, .stormtroopers34 img", { xPercent: -33.333 })
    .to({}, { duration: 30 })
    .set(".stormtroopers31 img, .stormtroopers32 img, .stormtroopers33 img, .stormtroopers34 img", { xPercent: -66.666 })
    .to({}, { duration: 30 })
    .set(".stormtroopers31 img, .stormtroopers32 img, .stormtroopers33 img, .stormtroopers34 img", { xPercent: -33.333 })
    .to({}, { duration: 30 })
    .to("#enlevement p:first-of-type", { autoAlpha: 0, duration: 30 })
    .set(".din3 img", { xPercent: -50 })
    .to(".grogu3", { rotation: 360, x: "45vw", y: "-5vh", duration: 30 })
    .set(".stormtroopers31 img, .stormtroopers32 img, .stormtroopers33 img, .stormtroopers34 img", { xPercent: 0 })
    .to(".grogu3", { y: "-100vh", duration: 30 })
    .to(".stormtroopers31, .stormtroopers32, .stormtroopers33, .stormtroopers34", { y: "-100vh", duration: 30 }, "<" )
    .set(".din3 img", { xPercent: -75 }, "<2" )
    .to("#enlevement p:last-of-type", { autoAlpha: 1, y: "7vh", duration: 30 } )
    .to({}, { duration: 50 })
    .to("#enlevement", { autoAlpha: 0, duration: 200 });
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.timeline({
      scrollTrigger: {
        trigger: "#enlevement",
        start: "top top",
        end: "+500%",
        pin: true,
        scrub: 1,
      },
    })
    .set("#enlevement h2", { autoAlpha: 0 })
    .set("#enlevement p:first-of-type", { y: "5vh" })
    .set("#enlevement p:last-of-type", { y: "18vh" })
    .set(".din3 img", { xPercent: -75 })
    .set(".grogu3", { x: "40vw", y: "-30vh" })
    .set(".grogu3 img", { xPercent: -50 })
    .set(".stormtroopers31, .stormtroopers32, .stormtroopers33, .stormtroopers34", { y: "-25vh" })
  });
}