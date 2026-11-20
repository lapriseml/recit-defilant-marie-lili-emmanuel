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
 
  particlesJS.load("stars-intro", "data/stars-config.json");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set("#intro p", { autoAlpha: 0 });
    gsap.set("#intro h1", { autoAlpha: 0, scale: 1.5 });
    gsap.set(".mandalore", { autoAlpha: 0 });
    gsap.set(".tatooine", { scale: 0 });
    gsap.set(".ship", { scale: 0 });
    gsap.set(".ship img", { xPercent: -50 });
  
    gsap.timeline({
      scrollTrigger: {
        trigger: "#intro",
        start: "top top",
        end: "+1500%",
        pin: true,
        scrub: 1,
      },
    })
    .to("#intro p", { autoAlpha: 1, duration: 200 })
    .to("#intro p", { autoAlpha: 0, duration: 200 })
    .to({}, { duration: 200 })
    .to("#intro h1", { autoAlpha: 1, duration: 200 })
    .to("#intro h1", { scale: 0, duration: 500 })
    .to({}, { duration: 200 })
    .to(".mandalore", { autoAlpha: 1, duration: 200 })
    .to(".ship", { scale: 1, y: "-20vh", duration: 200 })
    .to(".mandalore", { scale: 0, duration: 200 }, "<" )
    .to(".ship", { x: "20vw", duration: 200 },"-=5" )
    .to(".ship", { y: "5vh", scale: 0, duration: 200 },"-=5" )
    .to(".tatooine", { scale: 20, duration: 1000 },"<5" )
    .to("#intro", { autoAlpha: 0, duration: 200 }, "<");
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.timeline({
      scrollTrigger: {
        trigger: "#intro",
        start: "top top",
        end: "+500%",
        pin: true,
        scrub: 1,
      },
    })
    .set("#intro h1", { autoAlpha: 0 })
    .set("#intro p", { y: "-25vh" })
    .set(".ship img", { xPercent: -50 })
    .set(".mandalore", { scale: 0.6, x: "-20vw"})
    .set(".tatooine", { x: "20vw"})
    .set(".ship", { y: "-20vh" });
  });
}