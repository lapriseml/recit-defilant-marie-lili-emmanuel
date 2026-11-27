/* Chapitre 7 : Marie-Lili */
 
export function animate(section, chapter) {

  particlesJS.load("stars-outro", "data/stars-config.json");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set("#outro", { autoAlpha: 0 });
    const text = SplitText.create("#outro p", { type: "lines", mask: "lines" });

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
    .from("#outro h1", { y:"100vh", duration: 200 })
    .from("#outro p", { y:"100vh", duration: 200 },"<" )
    .to("#outro h1", { autoAlpha: 0, duration: 30 },"-=10" )
    .to(text.lines, { autoAlpha: 0, stagger: 10, duration: 30 },"-=20" )
    .to({}, { duration: 50 })
    .to("#outro", { autoAlpha: 0, duration: 200 });
  });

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
    // .set ....
  });
}
