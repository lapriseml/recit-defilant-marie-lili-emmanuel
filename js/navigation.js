/* Navigation : Emmanuel */

// Crée l'application Vue qui gère le menu et la navigation entre les chapitres
export function createNavigation(chapters) {
    Vue.createApp({
        data() {
            return {
                chapters: chapters,
                activeIndex: 0,
                progress: 0,
                menuOpen: false,
            };
        },

    methods: {
        // Ferme le menu puis déplace la page jusqu'au chapitre dont l'identifiant est reçu
        goTo(id) {
            this.menuOpen = false;
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            document.getElementById(id).scrollIntoView({
                behavior: reduced ? "auto" : "smooth",
            });
        },

        // Met à jour la progression et le chapitre actif selon la position du défilement
        updateScroll() {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            this.progress = max > 0 ? window.scrollY / max : 0;
            const middle = window.innerHeight / 2;
            this.chapters.forEach((chapter, index) => {
                const section = document.getElementById(chapter.id);
                if (section.getBoundingClientRect().top <= middle) {
                    this.activeIndex = index;
                }
            });
        },
    },

        // Écoute le défilement dès que l'application Vue est montée
        mounted() {
            window.addEventListener("scroll", this.updateScroll, {
                passive: true,
            });
            this.updateScroll();
        },
    }).mount("#navigation");
}