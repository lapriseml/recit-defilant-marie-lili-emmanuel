/* Outro : Marie-Lili */
 
export function animate(section, chapter) {

  particlesJS.load("stars-outro", "data/stars-config.json");

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set("#outro", { autoAlpha: 0 });
    const credits = document.querySelector("#outro p");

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
    .fromTo(credits,
    {
      y: window.innerHeight + credits.offsetHeight
    },
    {
      y: -(window.innerHeight + credits.offsetHeight)*2,
      z: -500,
      duration: 500,
      ease: "none"
    })
    .to(credits, { autoAlpha: 0, duration: 200 }, "-=200" )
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
    .set("#outro", { perspective: "none" })
    .set(".crawl", { top: "50%", xPercent: -50, yPercent: -50, rotateX: 0 })
    .set("#outro p", { fontSize: "clamp(12px, 4vw, 50px)" });
  });
}
