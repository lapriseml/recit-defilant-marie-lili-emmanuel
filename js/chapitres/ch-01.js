/* Chapitre 1 : Marie-Lili */

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `<section class="chapitre" id="rencontre">
      <h2>Une rencontre</h2>
      <p>Il était une fois, dans une galaxie lointaine, un courageux chasseur de primes nommé Din Djarin, qui reçut la mission de capturer un mystérieux petit être appelé Grogu. Mais lorsqu’il rencontra cette adorable petite créature aux grandes oreilles, son cœur se remplit de tendresse et il décida de la protéger plutôt que de la livrer.</p>
      <!-- Le média : au temps 2, createMedia() le retournera -->
      <div class="">
        <img class="" alt=""
            src="">
        <img class="" alt=""
            src="">
      </div>
    </section>`;
}
 
// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
  const title = section.querySelector("h2");
 
  gsap.to(title, {
    y: 300,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "elastic.out"
  });
}