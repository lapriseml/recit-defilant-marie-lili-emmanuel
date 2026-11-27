/* Chapitre 7 : Marie-Lili
 
export function animate(section, chapter) {

  particlesJS.load("stars-outro", "data/stars-config.json");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set("#outro", { autoAlpha: 0 });

    const text = SplitText.create(".text", {
      type: "lines",
      mask: "lines",
    });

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

    .from(text.lines, {
      yPercent: 100,
      stagger: 0.2,
      duration: 30,
    })
    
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
}*/
