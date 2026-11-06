export function animate(section) {
  const title = section.querySelector("h2");
 
  gsap.to(title, {
    x: 300,
    duration: 2,
    repeat: 1,
    yoyo: true,
    ease: "elastic.in"
  });
}