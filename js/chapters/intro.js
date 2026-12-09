/* Intro : Marie-Lili */
 
export function animate(section, chapter) {
 
  particlesJS.load("stars-intro", "data/stars-config.json");

  const mm = gsap.matchMedia();

  /* Animations */
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set("#intro > p:first-of-type", { autoAlpha: 0 });
    gsap.set("#intro h1", { autoAlpha: 0, scale: 1.5 });
    gsap.set(".mandalore", { autoAlpha: 0 });
    gsap.set(".arvala-7", { scale: 0 });
    gsap.set(".ship", { scale: 0 });
    gsap.set(".ship img", { xPercent: -50 });
    const crawl = document.querySelector("#intro .crawl > p");
  
    gsap.timeline({
      scrollTrigger: {
        trigger: "#intro",
        start: "top top",
        end: "+1500%",
        pin: true,
        scrub: 1,
      },
    })
    .to("#intro > p:first-of-type", { autoAlpha: 1, duration: 200 })
    .to("#intro > p:first-of-type", { autoAlpha: 0, duration: 200 })
    .to({}, { duration: 200 })
    .to("#intro h1", { autoAlpha: 1, duration: 200 })
    .to("#intro h1", { scale: 0, duration: 500 })
    .fromTo(crawl,
    {
      y: window.innerHeight + crawl.offsetHeight
    },
    {
      y: -(window.innerHeight + crawl.offsetHeight)*2,
      duration: 1500,
      ease: "none"
    })
    .to(crawl, { autoAlpha: 0, duration: 200 }, "-=200" )
    .to({}, { duration: 200 })
    .to(".mandalore", { autoAlpha: 1, duration: 200 })
    .to(".ship", { scale: 1, y: "-20vh", duration: 200 })
    .to(".mandalore", { scale: 0, duration: 200 }, "<" )
    .to(".ship", { x: "40vw", duration: 200 }, "-=5" )
    .to(".ship", { y: "5vh", scale: 0, duration: 200 }, "-=5" )
    .to(".arvala-7", { scale: 10, duration: 300 }, "<5" )
    .to("#intro", { autoAlpha: 0, duration: 200 }, "<" );
  });

  /* Pas d'animations */
  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.timeline({
      scrollTrigger: {
        trigger: "#intro",
        start: "top top",
        end: "+500%",
        pin: true,
        scrub: 1,
      },
    })
    .set("#intro h1", { autoAlpha: 0 })
    .set("#intro > p:first-of-type", { y: "-25vh" })
    .set("#intro .crawl > p", { autoAlpha: 0 })
    .set(".ship img", { xPercent: -50 })
    .set(".mandalore", { x: "5vw" })
    .set(".arvala-7", { x: "20vw" })
    .set(".ship", { x: "25vw", y: "-20vh" });
  });
}