/* API Dataviz : Marie-Lili */

export function observeOnce(element, callback, margin = "500px") {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      callback(entry.target);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: margin });
  observer.observe(element);
}

const API = "https://api.open-meteo.com/v1/forecast?latitude=45.5017&longitude=-73.5673&current=temperature_2m,rain,snowfall,weather_code&timezone=America/Toronto";

async function showWeather(section) {
  let weather;
  const sunWeather = section.querySelectorAll(".weather-sun");
  const snowWeather = section.querySelectorAll(".weather-snow");
  const rainWeather = section.querySelectorAll(".weather-rain");

  try {
    const response = await fetch(API);
    const data = await response.json();
    console.log(data);
    const { rain, snowfall, weather_code } = data.current;
    weather = "sun"; // pour tester

    /*if (snowfall > 0 || (weather_code >= 71 && weather_code <= 86)) {
      weather = "snow";
    } else if (rain > 0 || (weather_code >= 51 && weather_code <= 82)) {
      weather = "rain";
    } else {
      weather = "sun";
    }*/
  } catch (error) {
    console.error(error);
    weather = "sun";
  }

  if (weather === "snow") {
    snowWeather.forEach((element) => element.hidden = false);
    sunWeather.forEach((element) => element.hidden = true);
    rainWeather.forEach((element) => element.hidden = true);
    section.querySelector("#sun").hidden = true;
    section.querySelector("#moon").hidden = true;
    section.style.backgroundImage = "url('./assets/images/ch-06/fin-snow.webp')";
    particlesJS.load("snow", "data/snow-config.json");
  }

  if (weather === "rain") {
    rainWeather.forEach((element) => element.hidden = false);
    sunWeather.forEach((element) => element.hidden = true);
    snowWeather.forEach((element) => element.hidden = true);
    section.querySelector("#sun").hidden = true;
    section.querySelector("#aurora").hidden = true;
    section.classList.add("raining");
    particlesJS.load("rain", "data/rain-config.json");
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lightning = section.querySelector("#lightning");
      if (lightning) {
        gsap.timeline({ repeat: -1, repeatDelay: gsap.utils.random(3, 7) })
          .set(lightning, { opacity: 0 })
          .to(lightning, { opacity: 1, duration: 0.03 })
          .to(lightning, { opacity: 0.05, duration: 0.08 })
          .to(lightning, { opacity: 0.85, duration: 0.04 })
          .to(lightning, { opacity: 0, duration: 0.14 });
      }
      const moon = section.querySelector("#moon");
      if (moon) {
        gsap.timeline({ repeat: -1, repeatDelay: 0 })
          .to(moon, { scale: 1.3, duration: 2 })
          .to(moon, { scale: 1, duration: 2 })
          .to(moon, { scale: 1.3, duration: 2 })
          .to(moon, { scale: 1, duration: 2 });
      }
    });
  }

  if (weather === "sun") {
    sunWeather.forEach((element) => element.hidden = false);
    rainWeather.forEach((element) => element.hidden = true);
    snowWeather.forEach((element) => element.hidden = true);
    section.querySelector("#aurora").hidden = true;    section.querySelector("#moon").hidden = true;
    particlesJS.load("dust", "data/dust-config.json");
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const sun = section.querySelector("#sun");
      if (sun) {
        sun.hidden = false;
        gsap.timeline({ repeat: -1, repeatDelay: 0 })
          .to(sun, { scale: 1.3, duration: 2 })
          .to(sun, { scale: 1, duration: 2 })
          .to(sun, { scale: 1.3, duration: 2 })
          .to(sun, { scale: 1, duration: 2 });
      }
    });
  }
}


/* Chapitre 6 : Emmanuel */

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return ``;
}

const section = document.querySelector("#end");
const circle = section.querySelector("#circle");

function positionCircle() {
  const frog = section.querySelector(".frog6:not([hidden])");
  const sectionRect = section.getBoundingClientRect();
  const frogRect = frog.getBoundingClientRect();
  const x = frogRect.left - sectionRect.left + frogRect.width / 2;
  const y = frogRect.top - sectionRect.top + frogRect.height / 2;
  circle.style.setProperty("--circle-x", `${x}px`);
  circle.style.setProperty("--circle-y", `${y}px`);
  requestAnimationFrame(positionCircle);
}
positionCircle();
window.addEventListener("resize", positionCircle);
 
// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")

  observeOnce(section, (el) => showWeather(el));

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set("#end", { autoAlpha: 0 });
    gsap.set("#end h2", { autoAlpha: 0, scale: 1.5 });
    gsap.set("#circle", { "--circle-radius": "200vmax" });
    const text = SplitText.create("#end p", { type: "lines", mask: "lines" });

    gsap.timeline({
      scrollTrigger: {
        trigger: "#end",
        start: "top top",
        end: "+1500%",
        pin: true,
        scrub: 1,
      },
    })
    .to("#end", { autoAlpha: 1, duration: 30 })
    .to("#end h2", { autoAlpha: 1, scale: 1, duration: 30 })
    .to("#end h2", { autoAlpha: 0, scale: 0.5, duration: 30 })
    .from(text.lines, { yPercent: 100, stagger: 5, duration: 30 })
    .to({}, { duration: 200 })
    .to("#circle", { "--circle-radius": "0px", duration: 500 })
    .to("#end", { autoAlpha: 0, duration: 50 });
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.timeline({
      scrollTrigger: {
        trigger: "#end",
        start: "top top",
        end: "+500%",
        pin: true,
        scrub: 1,
      },
    })
    .set("#end h2", { autoAlpha: 0 })
    .set("#end p", { y: "5vh" })
    .set("#circle", { autoAlpha: 0 })
  });
}