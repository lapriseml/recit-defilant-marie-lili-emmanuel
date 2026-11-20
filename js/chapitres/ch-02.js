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

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set("#monstre", { autoAlpha: 0 });
    gsap.set("#monstre h2", { autoAlpha: 0, scale: 1.5 });
    gsap.set("#monstre p:first-of-type", { autoAlpha: 0 });
    gsap.set("#monstre p:last-of-type", { autoAlpha: 0 });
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
    .to("#monstre h2", { autoAlpha: 1, scale: 1, duration: 30 })
    .to("#monstre h2", { autoAlpha: 0, scale: 0.5, duration: 30 })
    .to("#monstre p:first-of-type", { autoAlpha: 1, y: "7vh", duration: 30 })
    .to(".din2", { autoAlpha: 1, duration: 30 })
    .to(".grogu2", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".monstre2", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".monstre2", { x: "-110vw", duration: 30 })
    .to("#monstre p:first-of-type", { autoAlpha: 0, duration: 30 })
    .to("#monstre p:last-of-type", { autoAlpha: 1, y: "7vh", duration: 30 })
    .set(".din2 img", { xPercent: -33.333 })
    .set(".grogu2 img", { xPercent: -50})
    .set(".monstre2 img", { xPercent: -33.333 })
    .to({}, { duration: 50 })
    .to(".monstre2", { rotation: 360, duration: 100 })
    .set(".din2 img", { xPercent: -66.666 })
    .set(".din2", { scaleX: -1 })
    .set(".monstre2 img", { xPercent: -66.666 })
    .to({}, { duration: 50 })
    .to("#monstre", { autoAlpha: 0, duration: 200 });
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.timeline({
      scrollTrigger: {
        trigger: "#monstre",
        start: "top top",
        end: "+500%",
        pin: true,
        scrub: 1,
      },
    })
    .set("#monstre h2", { autoAlpha: 0 })
    .set("#monstre p:first-of-type", { y: "5vh" })
    .set("#monstre p:last-of-type", { y: "18vh" })
    .set(".din2", { scaleX: -1 })
    .set(".din2 img", { xPercent: -66.666 })
    .set(".grogu2 img", { xPercent: -50 })
    .set(".monstre2", { x: "-100vw", y: "5vh" })
    .set(".monstre2 img", { xPercent: -66.666 });
  });
}
 