/* Chapitre 4 : Emmanuel */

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
    gsap.set("#sos", { autoAlpha: 0 });
    gsap.set("#sos h2", { autoAlpha: 0, scale: 1.5 });
    gsap.set(".din4", { autoAlpha: 0 });
    gsap.set(".boba4", { autoAlpha: 0 });
    const text1 = SplitText.create("#sos p:first-of-type", { type: "lines", mask: "lines" });
    const text2 = SplitText.create("#sos p:last-of-type", { type: "lines", mask: "lines" });
  
    gsap.timeline({
      scrollTrigger: {
        trigger: "#sos",
        start: "top top",
        end: "+1500%",
        pin: true,
        scrub: 1,
      },
    })
    .to("#sos", { autoAlpha: 1, duration: 30 })
    .to("#sos h2", { autoAlpha: 1, scale: 1, duration: 30 })
    .to("#sos h2", { autoAlpha: 0, scale: 0.5, duration: 30 })
    .from(text1.lines, { yPercent: 100, stagger: 5, duration: 30 })
    .to(".din4", { autoAlpha: 1, duration: 30 })
    .to(".boba4", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".din4", { x: "70vw", duration: 30 })
    .set(".boba4", { scaleX: -1 })
    .set(".din4 img", { xPercent: -25 })
    .to({}, { duration: 50 })
    .set(".din4 img", { xPercent: -50})
    .set(".boba4 img", { xPercent: -25 })
    .to({}, { duration: 50 })
    .set(".boba4 img", { xPercent: -50 })
    .to("#sos p:first-of-type", { autoAlpha: 0, duration: 30 })
    .from(text2.lines, { yPercent: 100, stagger: 5, duration: 30 })
    .to({}, { duration: 50 })
    .set(".din4 img", { xPercent: -75 })
    .set(".boba4 img", { xPercent: -75 })
    .set(".boba4", { scaleX: 1 })
    .to({}, { duration: 20 })
    .to(".din4, .boba4", { y: "-100vh", x: "100vw", duration: 50 })
    .to({}, { duration: 50 })
    .to("#sos", { autoAlpha: 0, duration: 200 });
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.timeline({
      scrollTrigger: {
        trigger: "#sos",
        start: "top top",
        end: "+500%",
        pin: true,
        scrub: 1,
      },
    })
    .set("#sos h2", { autoAlpha: 0 })
    .set("#sos p:first-of-type", { y: "5vh" })
    .set("#sos p:last-of-type", { y: "20vh" })
    .set(".din4", { x: "70vw" })
    .set(".din4 img", { xPercent: -25 })
    .set(".boba4", { scaleX: -1 })
    .set(".boba4 img", { xPercent: -50 });
  });
}