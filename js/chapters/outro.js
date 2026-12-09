/* Outro : Marie-Lili */
 
export function animate(section, chapter) {

  particlesJS.load("stars-outro", "data/stars-config.json");

  const mm = gsap.matchMedia();

  /* Animations */
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set("#outro", { autoAlpha: 0 })
    gsap.set("#outro p:nth-of-type(2), #outro p:nth-of-type(3), #outro p:nth-of-type(4), #outro p:nth-of-type(5), #outro p:last-of-type", { autoAlpha: 0 });

    gsap.timeline({
      scrollTrigger: {
        trigger: "#outro",
        start: "top top",
        end: "+1500%",
        pin: true,
        scrub: 1,
      },
    })
    .to("#outro", { autoAlpha: 1, duration: 30 })
    .to({}, { duration: 200 })
    .to("#outro p:first-of-type", { autoAlpha: 0, duration: 200 })
    .to("#outro p:nth-of-type(2)", { autoAlpha: 1, duration: 200 })
    .to("#outro p:nth-of-type(2)", { autoAlpha: 0, duration: 200 })
    .to("#outro p:nth-of-type(3)", { autoAlpha: 1, duration: 200 })
    .to("#outro p:nth-of-type(3)", { autoAlpha: 0, duration: 200 })
    .to("#outro p:nth-of-type(4)", { autoAlpha: 1, duration: 200 })
    .to("#outro p:nth-of-type(4)", { autoAlpha: 0, duration: 200 })
    .to("#outro p:nth-of-type(5)", { autoAlpha: 1, duration: 200 })
    .to("#outro p:nth-of-type(5)", { autoAlpha: 0, duration: 200 })
    .to("#outro p:last-of-type", { autoAlpha: 1, duration: 200 })
    .to("#outro p:last-of-type", { autoAlpha: 0, duration: 200 })
  });
    
  /* Pas d'animations */
  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.timeline({
      scrollTrigger: {
        trigger: "#outro",
        start: "top top",
        end: "+500%",
        pin: true,
        scrub: 1,
      },
    })
    .set("#outro p:first-of-type", { y: "-35vh" })
    .set("#outro p:nth-of-type(2)", { y: "-20vh" })
    .set("#outro p:nth-of-type(3)", { y: "-5vh" })
    .set("#outro p:nth-of-type(4)", { y: "10vh" })
    .set("#outro p:nth-of-type(5)", { y: "25vh" })
    .set("#outro p:last-of-type", { y: "40vh" });
  });
}
