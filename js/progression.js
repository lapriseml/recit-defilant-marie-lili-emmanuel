/* Progression : Marie-Lili */

export function createProgressBar(chapters) {
    Vue.createApp({
        data() {
            return {
                chapters: chapters,
                activeIndex: 0,
                progress: 0,
                dragging: false,
            };
        },

    methods: {
        // Déplace la page jusqu'au chapitre dont l'identifiant est reçu
        goTo(id) {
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

        // Active le drag au pointeur et mémorise la position du curseur
        startDrag(event) {
            this.dragging = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            this.updateScrollFromPointer(event);
        },

        // Prolonge le drag tant que le vaisseau est tenu
        drag(event) {
            if (this.dragging) {
                this.updateScrollFromPointer(event);
            }
        },

        // Désactive le drag quand le curseur est relâché
        stopDrag() {
            this.dragging = false;
        },

        // Convertit la position horizontale du pointeur en position de défilement
        updateScrollFromPointer(event) {
            const percentage = Math.max(
                0,
                Math.min(1, event.clientX / window.innerWidth)
            );

            const maxScroll =
                document.documentElement.scrollHeight - window.innerHeight;
            window.scrollTo(0, percentage * maxScroll);
            },
    },

        // Écoute le défilement dès que l'application Vue est montée
        mounted() {
            window.addEventListener("scroll", this.updateScroll, {
                passive: true,
            });
            this.updateScroll();
        },
    }).mount("#progression");
}