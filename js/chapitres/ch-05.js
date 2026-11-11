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

  gsap.set("#reunion h2", { autoAlpha: 0 });
  gsap.set("#reunion p:first-of-type", { autoAlpha: 0 });
  gsap.set("#reunion p:last-of-type", { autoAlpha: 0 });
  gsap.set(".din5", { autoAlpha: 0, backgroundPosition: "0% 0%" });
  gsap.set(".boba5", { autoAlpha: 0, backgroundPosition: "0% 0%" });
  gsap.set(".grogu5", { autoAlpha: 0, backgroundPosition: "0% 0%" });
  gsap.set(".stormtroopers51, .stormtroopers52, .stormtroopers53, .stormtroopers54", { autoAlpha: 0 });

  gsap.timeline({
    scrollTrigger: {
      trigger: "#reunion",
      start: "top top",
      end: "+1500%",
      pin: true,
      scrub: 1,
    },
  })
    .to("#reunion h2", { autoAlpha: 1, y: "5vh", duration: 30 })
    .to("#reunion h2", { autoAlpha: 0, duration: 30 })
    .set(".stormtroopers51, .stormtroopers52, .stormtroopers53, .stormtroopers54", { autoAlpha: 1 })
    .set(".grogu5", { autoAlpha: 1 })
    .set(".din5", { autoAlpha: 1 })
    .set(".boba5", { autoAlpha: 1 })
    .to(".din5", { x: "50vw", rotation: 20, duration: 30 })
    .to(".boba5", { x: "30vw", rotation: 20, duration: 30 })
    .set(".din5", { backgroundPosition: "25% 0%" })
    .set(".boba5", { backgroundPosition: "25% 0%" })
    .to({}, { duration: 5 })
    .set(".din5", { backgroundPosition: "0% 0%" })
    .set(".boba5", { backgroundPosition: "0% 0%" })
    .to({}, { duration: 5 })
    .set(".din5", { backgroundPosition: "25% 0%" })
    .set(".boba5", { backgroundPosition: "25% 0%" })
    .to({}, { duration: 5 })
    .to(".din5", { x: "70vw", rotation: 20, duration: 30 })
    .to(".boba5", { x: "50vw", rotation: 20, duration: 30 }, "+=1" )
    .set(".din5", { backgroundPosition: "0% 0%" })
    .set(".boba5", { backgroundPosition: "0% 0%" })
    .to(".din5", { y: "20vh", rotation: 0, duration: 30 })
    .to(".boba5", { y: "20vh", rotation: 0, duration: 30 }, "<" )
    .set(".din5", { backgroundPosition: "50% 0%" })
    .set(".boba5", { backgroundPosition: "50% 0%" })
    .to({}, { duration: 5 })
    .set(".din5", { backgroundPosition: "75% 0%" })
    .set(".boba5", { backgroundPosition: "75% 0%" })
    .to({}, { duration: 5 })
    .set(".din5", { backgroundPosition: "50% 0%" })
    .set(".boba5", { backgroundPosition: "50% 0%" })
    .to("#reunion p:first-of-type", { autoAlpha: 1, y: "10vh", duration: 30 })
    .to(".stormtroopers51", { rotation: 90, rotation: 30 })
    .to(".stormtroopers52", { rotation: 90, duration: 30 }, "<" )
    .to(".stormtroopers53", { rotation: 90, duration: 30 }, "<" )
    .to(".stormtroopers54", { rotation: 90, duration: 30 }, "<" )
    .set(".stormtroopers51, .stormtroopers52, .stormtroopers53, .stormtroopers54", { rotation: 0, backgroundPosition: "100% 0%" })
    .to("#reunion p:first-of-type", { autoAlpha: 0, duration: 30 })
    .set(".din5", { backgroundPosition: "100% 0%" })
    .set(".boba5", { backgroundPosition: "100% 0%" })
    .set(".grogu5", { backgroundPosition: "100% 0%" })
    .to("#reunion p:last-of-type", { autoAlpha: 1, y: "10vh", duration: 30 } )
    .to(".din5", { x: "85vw", duration: 30 })
    .to(".grogu5", { x: "-20vw", y: "-6vh", duration: 30 }, "<" )
    .to({}, { duration: 50 });
}