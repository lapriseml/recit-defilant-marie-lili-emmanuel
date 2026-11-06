/* Chapitre 2 : Emmanuel */
 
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
 
  gsap.set("#monstre h2", { autoAlpha: 0 });
  gsap.set("#monstre p:first-of-type", { autoAlpha: 0, y: "0vw", x: "0vw" });
  gsap.set("#monstre p:last-of-type", { autoAlpha: 0, y: "0vw", x:  "0vw" });
 
  gsap.set(".din4", { autoAlpha: 0, x: "7vw" });
  gsap.set(".din5", { autoAlpha: 0, x: "-30vw" });
  gsap.set(".grogu2", { autoAlpha: 0, x: "-63vw" });
  gsap.set(".grogu3", { autoAlpha: 0, x: "10vw", y: "-75vw" });
  gsap.set(".monstre1", { autoAlpha: 0, x: "20vw", y: "-70vh" });
  gsap.set(".monstre2", { autoAlpha: 0, x: "50vw", y: "-100vh" });
 
  gsap.timeline({
    scrollTrigger: {
      trigger: "#monstre",
      start: "top top",
      end: "+1500%",
      pin: true,
      scrub: 1,
    },
  })
    .to("#monstre h2", { autoAlpha: 1, y: "10vw", duration: 30 })
    .to("#monstre h2", { autoAlpha: 0, duration: 30 })
    .to("#monstre p:first-of-type", { autoAlpha: 1, y: "10vw", duration: 30 }, "+=0.5" )
    .to(".din4", { autoAlpha: 1, duration: 30 })
    .to(".grogu2", { autoAlpha: 1, duration: 30 }, "<" )
    .to(".monstre1", { autoAlpha: 1, duration: 30 }, "<" )
    .to("#monstre p:first-of-type", { autoAlpha: 0, duration: 30 })
    .to("#monstre p:last-of-type", { autoAlpha: 1, y: "-10vw", duration: 30 })
    .to(".din4", { autoAlpha: 0, duration: 5 })
    .to(".grogu2", { autoAlpha: 0, duration: 5 }, "<" )
    .to(".din5", { autoAlpha: 1, duration: 5 })
    .to(".grogu3", { autoAlpha: 1, duration: 5 }, "<" )
    .to(".monstre1", { scale: 0, rotation: 1000, duration: 200 })
    .to(".monstre2", { autoAlpha: 1, duration: 30 } )
    .to({}, { duration: 50 });
}
 