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

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set("#meeting", { autoAlpha: 0 });
    gsap.set("#meeting h2", { autoAlpha: 0, scale: 1.5 });
    gsap.set(".din1", { autoAlpha: 0 });
    gsap.set(".din1 img", { xPercent: -25 });
    gsap.set(".grogu1 img", { xPercent: -50 });
    gsap.set(".heart11", { autoAlpha: 0, scale: 0 });
    gsap.set(".heart12", { autoAlpha: 0, scale: 0 });
    gsap.set(".heart13", { autoAlpha: 0, scale: 0 });
    gsap.set(".ship1", { autoAlpha: 0, y: "-100vh" });
    gsap.set(".ship1 img", { xPercent: -50 });
    const text1 = SplitText.create("#meeting p:first-of-type", { type: "lines", mask: "lines" });
    const text2 = SplitText.create("#meeting p:last-of-type", { type: "lines", mask: "lines" });

    gsap.timeline({
      scrollTrigger: {
        trigger: "#meeting",
        start: "top top",
        end: "+1500%",
        pin: true,
        scrub: 1,
      },
    })
    .to("#meeting", { autoAlpha: 1, duration: 30 })
    .to("#meeting h2", { autoAlpha: 1, scale: 1, duration: 30 })
    .to("#meeting h2", { autoAlpha: 0, scale: 0.5, duration: 30 })
    .to(".ship1", { autoAlpha: 1, scale: 4, y: "5vh", duration: 30 })
    .set(".ship1 img", { xPercent: 0 })
    .from(text1.lines, { yPercent: 100, stagger: 5, duration: 30 })
    .to(".din1", { autoAlpha: 1, duration: 30 }, "<")
    .to(".din1", { x: "118vw", duration: 30 })
    .to("#meeting", { x: () => -document.querySelector("#meeting").offsetWidth / 2, duration: 30 }, "<")
    .set(".din1 img", { xPercent: -50 })
    .from(text2.lines, { yPercent: 100, stagger: 5, duration: 30 })
    .set(".din1 img", { xPercent: -75 })
    .set(".grogu1 img", { xPercent: 0 })
    .to(".heart13", { autoAlpha: 1, scale: 1, y: "-7vh", x: "1.5vw", duration: 30 })
    .to(".heart12", { autoAlpha: 1, scale: 1, y: "-4vh", x: "-1.5vw", duration: 30 }, "<5" )
    .to(".heart11", { autoAlpha: 1, scale: 1, y: "-10vh", x: "1vw", duration: 30 }, "<5" )
    .to(".heart13", { autoAlpha: 0, scale: 0, duration: 30 },"-=10" )
    .to(".heart12", { autoAlpha: 0, scale: 0, duration: 30 },"-=10" )
    .to(".heart11", { autoAlpha: 0, scale: 0, duration: 30 },"-=15" )
    .to({}, { duration: 50 })
    .to("#meeting", { autoAlpha: 0, duration: 200 });
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.timeline({
      scrollTrigger: {
        trigger: "#meeting",
        start: "top top",
        end: "+500%",
        pin: true,
        scrub: 1,
      },
    })
    .set("#meeting h2", { autoAlpha: 0 })
    .set("#meeting p:first-of-type", { y: "5vh" })
    .set("#meeting p:last-of-type", { x: "-100vw", y: "18vh" })
    .set(".ship1", { autoAlpha: 0 })
    .set(".din1", { x: "18vw" })
    .set(".din1 img", { xPercent: -75 })
    .set(".grogu1", { x: "-100vw" })
    .set(".heart11", { x: "-98vw" })
    .set(".heart12", { autoAlpha: 0 })
    .set(".heart13", { autoAlpha: 0 });
  });
}