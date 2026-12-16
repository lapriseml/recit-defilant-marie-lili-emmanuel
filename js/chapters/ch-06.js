/* API Dataviz : Marie-Lili */

export function observeOnce(element, callback, margin = "3000px") {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      callback(entry.target);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: margin });
  observer.observe(element);
}

// Prévisions météo actuelles pour Montréal
const API = "https://api.open-meteo.com/v1/forecast?latitude=45.5017&longitude=-73.5673&current=rain,snowfall,weather_code&timezone=America/Toronto";

let weatherAnimations;
// Évite de recharger plusieurs fois la configuration des particules pour une même météo
const loadedParticles = new Set();
const weatherParticleIds = new Set(["dust", "rain", "snow"]);
let activeParticleId;

function activateWeatherParticles(id) {
  activeParticleId = id;

  // Arrête le rendu des autres effets météo et relance celui qui correspond au temps choisi
  for (const instance of window.pJSDom ?? []) {
    const pJS = instance.pJS;
    const containerId = pJS.canvas.el.parentElement.id;

    if (!weatherParticleIds.has(containerId)) continue;

    cancelAnimationFrame(pJS.fn.drawAnimFrame);

    if (containerId === id) {
      pJS.fn.vendors.draw();
    }
  }
}

function loadParticlesOnce(id, configPath) {
  activateWeatherParticles(id);

  // La configuration est chargée une seule fois
  if (loadedParticles.has(id)) return;
  loadedParticles.add(id);

  particlesJS.load(id, configPath, () => {
    activateWeatherParticles(activeParticleId);
  });
}

function changeWeather(section, weather) {
  // Remplace les animations précédentes pour que l'affichage reflète la météo active
  if (weatherAnimations) weatherAnimations.revert();
  weatherAnimations = gsap.matchMedia();

  section.classList.remove("raining");
  section.style.backgroundImage = "";

  const sunWeather = section.querySelectorAll(".weather-sun");
  const snowWeather = section.querySelectorAll(".weather-snow");
  const rainWeather = section.querySelectorAll(".weather-rain");

  sunWeather.forEach(element => element.hidden = true);
  snowWeather.forEach(element => element.hidden = true);
  rainWeather.forEach(element => element.hidden = true);

  // Soleil 
  if (weather === "sun") {
    sunWeather.forEach(element => element.hidden = false);
    loadParticlesOnce("dust", "data/dust-config.json");
    weatherAnimations.add("(prefers-reduced-motion: no-preference)", () => {
      const sun = section.querySelector("#sun");
      if (sun) {
        gsap.timeline({ repeat: -1, repeatDelay: 0 })
          .to(sun, { scale: 1.3, duration: 2 })
          .to(sun, { scale: 1, duration: 2 });
      }
      const btnSun = section.querySelector("#btn-sun");
      if (btnSun) {
        gsap.timeline({ repeat: -1, repeatDelay: 0 })
          .to(btnSun, { scale: 1.3, duration: 1 })
          .to(btnSun, { scale: 1, duration: 1 });
      }
    });
  }

  // Pluie
  if (weather === "rain") {
    rainWeather.forEach(element => element.hidden = false);
    section.classList.add("raining");
    loadParticlesOnce("rain", "data/rain-config.json");
    // Réserve les éclairs et les pulsations aux préférences sans réduction de mouvement.
    weatherAnimations.add("(prefers-reduced-motion: no-preference)", () => {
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
          .to(moon, { scale: 1, duration: 2 });
      }
      const btnRain = section.querySelector("#btn-rain");
      if (btnRain) {
        gsap.timeline({ repeat: -1, repeatDelay: 0 })
          .to(btnRain, { scale: 1.3, duration: 1 })
          .to(btnRain, { scale: 1, duration: 1 });
      }
    });
  }

  // Neige
  if (weather === "snow") {
    snowWeather.forEach(element => element.hidden = false);
    section.style.backgroundImage = "url('./assets/images/ch-06/fin-snow.webp')";
    loadParticlesOnce("snow", "data/snow-config.json");
    // Le bouton neige pulse seulement lorsque les animations sont autorisées.
    weatherAnimations.add("(prefers-reduced-motion: no-preference)", () => {
      const btnSnow = section.querySelector("#btn-snow");
      if (btnSnow) {
        gsap.timeline({ repeat: -1, repeatDelay: 0 })
          .to(btnSnow, { scale: 1.3, duration: 1 })
          .to(btnSnow, { scale: 1, duration: 1 });
      }
    });
  }
}

async function showWeather(section) {
  let weather;
  try {
    // Récupère les précipitations et le code météo courant pour sélectionner le thème
    const response = await fetch(API);
    const data = await response.json();
    console.log("API data:", data); //pour tester
    console.log("Current conditions:", data.current); //pour tester
    const { rain, snowfall, weather_code } = data.current;

    if (snowfall > 0 || (weather_code >= 71 && weather_code <= 86)) {
      weather = "snow";
    } else if (rain > 0 || (weather_code >= 51 && weather_code <= 82)) {
      weather = "rain";
    } else {
      weather = "sun";
    }
  } catch (error) {
    console.error(error);
    // En cas d'erreur, par défaut la météo sera soleil
    weather = "sun";
  }
  changeWeather(section, weather);
}

function weatherButtons(section) {
  const buttons = section.querySelectorAll("[data-weather]");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const weather = button.dataset.weather;
      changeWeather(section, weather);
    });
  });
}



/* Chapitre 6 : Emmanuel */

export function animate(section, chapter) {

  const circle = section.querySelector("#circle");

  // Place le cercle au centre de la grenouille visible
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
  
  // Lance la requête météo à l'entrée du chapitre, une seule fois.
  observeOnce(section, (el) => showWeather(el));
  weatherButtons(section);

  const mm = gsap.matchMedia();

  /* Animations */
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
    .to("#end", { autoAlpha: 0, duration: 200 });
  });

  /* Pas d'animations */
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
    .set("#end p", { y: "3vh" })
    .set("#circle", { autoAlpha: 0 })
  });
}