/* Chapitre 7 : Marie-Lili */
 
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
 
  particlesJS.load("particles-outro", "data/particlesjs-config.json");
  

  const title = SplitText.create("#outro h1", { type: "chars" });
  const lines = SplitText.create("#outro p", { type: "lines" });
  const text = document.querySelector(".text");

  gsap.set("#outro", { autoAlpha: 0 });
  gsap.set(text, { y: "50vh" });


  gsap.timeline({
    scrollTrigger: {
      trigger: "#outro",
      start: "top top",
      end: "+1500%",
      pin: true,
      scrub: 1,
    },
  })
    .to("#outro", { autoAlpha: 1, duration: 300 })
    .to(text, { autoAlpha: 1, y: "-200vh", ease: "none",  duration: 200 })

    .from(title.chars, { y: 20, stagger: 0.04, duration: 0.7 })
    .from(lines.lines, { y: 20, stagger: 0.08, duration: 0.8 })


    
    .to({}, { duration: 200 })
    .to("#outro", { autoAlpha: 0, duration: 50 });
  
  


 }
