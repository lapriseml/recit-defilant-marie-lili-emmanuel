/* Navigation : Emmanuel */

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
        goTo(id) {
            this.menuOpen = false;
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
    },

        mounted() {
            window.addEventListener("scroll", this.updateScroll, {
                passive: true,
            });
            this.updateScroll();
        },
    }).mount("#navigation");
}