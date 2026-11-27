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
        goTo(id) {
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            document.getElementById(id).scrollIntoView({
                behavior: reduced ? "auto" : "smooth",
            });
        },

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

        startDrag(event) {
            this.dragging = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            this.updateScrollFromPointer(event);
        },

        drag(event) {
            if (this.dragging) {
                this.updateScrollFromPointer(event);
            }
        },

        stopDrag() {
            this.dragging = false;
        },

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

        mounted() {
            window.addEventListener("scroll", this.updateScroll, {
                passive: true,
            });
            this.updateScroll();
        },
    }).mount("#progression");
}