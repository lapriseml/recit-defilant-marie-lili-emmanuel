/* Chapitre 5 : Marie-Lili */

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
    gsap.set("#reunion", { autoAlpha: 0 });
    gsap.set("#reunion h2", { autoAlpha: 0, scale: 1.5 });
    gsap.set(".din5", { autoAlpha: 0 });
    gsap.set(".boba5", { autoAlpha: 0 });
    gsap.set(".grogu5", { autoAlpha: 0 });
    gsap.set(".stormtrooper51, .stormtrooper52, .stormtrooper53, .stormtrooper54", { autoAlpha: 0 });
    gsap.set(".stormtrooper51 img, .stormtrooper52 img, .stormtrooper53 img, .stormtrooper54 img", { xPercent: -33.333 });
    gsap.set(".heart51, .heart52, .heart53", { autoAlpha: 0, scale: 0 });
    const text1 = SplitText.create("#reunion p:first-of-type", { type: "lines", mask: "lines" });
    const text2 = SplitText.create("#reunion p:last-of-type", { type: "lines", mask: "lines" });

    gsap.timeline({
      scrollTrigger: {
        trigger: "#reunion",
        start: "top top",
        end: "+1500%",
        pin: true,
        scrub: 1,
      },
    })
    .to("#reunion", { autoAlpha: 1, duration: 30 })
    .to("#reunion h2", { autoAlpha: 1, scale: 1, duration: 30 })
    .to("#reunion h2", { autoAlpha: 0, scale: 0.5, duration: 30 })
    .to(".stormtrooper51, .stormtrooper52, .stormtrooper53, .stormtrooper54", { autoAlpha: 1, duration: 30 })
    .to(".grogu5", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".din5", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".boba5", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".din5", { x: "70vw", rotation: 20, duration: 30 })
    .to(".boba5", { x: "55vw", rotation: 20, duration: 30 }, "<5" )
    .set(".din5 img", { xPercent: -20 })
    .set(".boba5 img", { xPercent: -20 })
    .to({}, { duration: 50 })
    .set(".din5 img", { xPercent: 0 })
    .set(".boba5 img", { xPercent: 0 })
    .set(".stormtrooper51 img, .stormtrooper52 img, .stormtrooper53 img, .stormtrooper54 img", { xPercent: -66.666 })
    .to({}, { duration: 50 })
    .set(".din5 img", { xPercent: -20 })
    .set(".boba5 img", { xPercent: -20 })
    .set(".stormtrooper51 img, .stormtrooper52 img, .stormtrooper53 img, .stormtrooper54 img", { xPercent: -33.333 })
    .to({}, { duration: 50 })
    .to(".din5", { rotation: 20, duration: 30 })
    .to(".boba5", { rotation: 20, duration: 30 }, "+=1" )
    .set(".din5 img", { xPercent: 0 })
    .set(".boba5 img", { xPercent: 0 })
    .set(".stormtrooper51 img, .stormtrooper52 img, .stormtrooper53 img, .stormtrooper54 img", { xPercent: -66.666 })
    .to(".din5", { y: "20vh", rotation: 0, duration: 30 })
    .to(".boba5", { y: "20vh", rotation: 0, duration: 30 }, "<" )
    .set(".din5 img", { xPercent: -40 })
    .set(".boba5 img", { xPercent: -40 })
    .to({}, { duration: 50 })
    .set(".din5 img", { xPercent: -60 })
    .set(".boba5 img", { xPercent: -60 })
    .set(".stormtrooper51 img, .stormtrooper52 img, .stormtrooper53 img, .stormtrooper54 img", { xPercent: -33.333 })
    .to({}, { duration: 50 })
    .from(text1.lines, { yPercent: 100, stagger: 5, duration: 30 })
    .to(".stormtrooper51, .stormtrooper52, .stormtrooper53, .stormtrooper54", { rotation: 90, duration: 30 })
    .set(".din5 img", { xPercent: -40 })
    .set(".boba5 img", { xPercent: -40 })
    .set(".stormtrooper51 img, .stormtrooper52 img, .stormtrooper53 img, .stormtrooper54 img", { xPercent: 0 })
    .set(".stormtrooper51, .stormtrooper52, .stormtrooper53, .stormtrooper54", { rotation: 0 })
    .to("#reunion p:first-of-type", { autoAlpha: 0, duration: 30 })
    .set(".din5 img", { xPercent: -80 })
    .set(".boba5 img", { xPercent: -80 })
    .set(".grogu5 img", {xPercent: -50 })
    .from(text2.lines, { yPercent: 100, stagger: 5, duration: 30 })
    .to(".din5", { x: "85vw", duration: 30 })
    .to(".grogu5", { x: "-18vw", y: "-6vh", duration: 30 }, "<" )
    .to(".heart53", { autoAlpha: 1, scale: 1, y: "-7vh", x: "1.5vw", duration: 30 })
    .to(".heart52", { autoAlpha: 1, scale: 1, y: "-4vh", x: "-1.5vw", duration: 30 }, "<5" )
    .to(".heart51", { autoAlpha: 1, scale: 1, y: "-10vh", x: "1vw", duration: 30 }, "<5" )
    .to(".heart53", { autoAlpha: 0, scale: 0, duration: 30 },"-=10" )
    .to(".heart52", { autoAlpha: 0, scale: 0, duration: 30 },"-=10" )
    .to(".heart51", { autoAlpha: 0, scale: 0, duration: 30 },"-=15" )
    .to({}, { duration: 50 })
    .to("#reunion", { autoAlpha: 0, duration: 200 });
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.timeline({
      scrollTrigger: {
        trigger: "#reunion",
        start: "top top",
        end: "+500%",
        pin: true,
        scrub: 1,
      },
    })
    .set("#reunion h2", { autoAlpha: 0 })
    .set("#reunion p:first-of-type", { y: "5vh" })
    .set("#reunion p:last-of-type", { y: "18vh" })
    .set(".din5", { x: "80vw", y: "20vh" })
    .set(".din5 img", { xPercent: -80 })
    .set(".grogu5", { x: "-15vw", y: "-6vh" })
    .set(".grogu5 img", {xPercent: -50 })
    .set(".boba5", { autoAlpha: 0 })
    .set(".heart51", { y: "2vh" })
    .set(".heart52", { autoAlpha: 0 })
    .set(".heart53", { autoAlpha: 0 })
    .set(".stormtrooper51 img, .stormtrooper52 img, .stormtrooper53 img, .stormtrooper54 img", { xPercent: 0 });
  });
}