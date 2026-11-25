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
    gsap.set("#monster", { autoAlpha: 0 });
    gsap.set("#monster h2", { autoAlpha: 0, scale: 1.5 });
    gsap.set(".din2", { autoAlpha: 0 });
    gsap.set(".grogu2", { autoAlpha: 0 });
    gsap.set(".monster2", { autoAlpha: 0 });
    const text1 = SplitText.create("#monster p:first-of-type", { type: "lines", mask: "lines" });
    const text2 = SplitText.create("#monster p:last-of-type", { type: "lines", mask: "lines" });
  
    gsap.timeline({
      scrollTrigger: {
        trigger: "#monster",
        start: "top top",
        end: "+1500%",
        pin: true,
        scrub: 1,
      },
    })
    .to("#monster", { autoAlpha: 1, duration: 30 })
    .to("#monster h2", { autoAlpha: 1, scale: 1, duration: 30 })
    .to("#monster h2", { autoAlpha: 0, scale: 0.5, duration: 30 })
    .from(text1.lines, { yPercent: 100, stagger: 5, duration: 30 })
    .to(".din2", { autoAlpha: 1, duration: 30 })
    .to(".grogu2", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".monster2", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".monster2", { x: "-110vw", duration: 30 })
    .to("#monster p:first-of-type", { autoAlpha: 0, duration: 30 })
    .from(text2.lines, { yPercent: 100, stagger: 5, duration: 30 })
    .set(".din2 img", { xPercent: -33.333 })
    .set(".grogu2 img", { xPercent: -50})
    .set(".monster2 img", { xPercent: -33.333 })
    .to({}, { duration: 50 })
    .to(".monster2", { rotation: 360, duration: 100 })
    .set(".din2 img", { xPercent: -66.666 })
    .set(".din2", { scaleX: -1 })
    .set(".monster2 img", { xPercent: -66.666 })
    .to({}, { duration: 50 })
    .to("#monster", { autoAlpha: 0, duration: 200 });
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.timeline({
      scrollTrigger: {
        trigger: "#monster",
        start: "top top",
        end: "+500%",
        pin: true,
        scrub: 1,
      },
    })
    .set("#monster h2", { autoAlpha: 0 })
    .set("#monster p:first-of-type", { y: "5vh" })
    .set("#monster p:last-of-type", { y: "18vh" })
    .set(".din2", { scaleX: -1 })
    .set(".din2 img", { xPercent: -66.666 })
    .set(".grogu2 img", { xPercent: -50 })
    .set(".monster2", { x: "-100vw", y: "5vh" })
    .set(".monster2 img", { xPercent: -66.666 });
  });
}
 