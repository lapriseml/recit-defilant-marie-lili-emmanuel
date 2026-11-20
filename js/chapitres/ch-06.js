/* Chapitre 6 : Emmanuel */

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
    gsap.set("#fin", { autoAlpha: 0 });
    gsap.set("#fin h2", { autoAlpha: 0, scale: 1.5 });
    gsap.set("#fin p:first-of-type", { autoAlpha: 0 });
    gsap.set("#fin p:last-of-type", { autoAlpha: 0 });

    gsap.timeline({
      scrollTrigger: {
        trigger: "#fin",
        start: "top top",
        end: "+1500%",
        pin: true,
        scrub: 1,
      },
    })
    .to("#fin", { autoAlpha: 1, duration: 30 })
    .to("#fin h2", { autoAlpha: 1, scale: 1, duration: 30 })
    .to("#fin h2", { autoAlpha: 0, scale: 0.5, duration: 30 })
    .to("#fin p:first-of-type", { autoAlpha: 1, y: "7vh", duration: 30 })
    .to({}, { duration: 200 })
    .to("#fin", { autoAlpha: 0, duration: 50 });
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.timeline({
      scrollTrigger: {
        trigger: "#fin",
        start: "top top",
        end: "+500%",
        pin: true,
        scrub: 1,
      },
    })
    .set("#fin h2", { autoAlpha: 0 })
    .set("#fin p", { y: "5vh" });
  });
}