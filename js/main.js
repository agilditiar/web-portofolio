document.addEventListener('DOMContentLoaded', () => {
    // --- THEME TOGGLE LOGIC ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const applySavedTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            body.classList.add('light-mode');
        } else {
            body.classList.remove('light-mode');
        }
    };
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
    });

    applySavedTheme();

    // --- CUSTOM CURSOR LOGIC ---
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");
    gsap.set([cursorDot, cursorOutline], { xPercent: -50, yPercent: -50, opacity: 0 });

    window.addEventListener("mousemove", e => {
        gsap.to([cursorDot, cursorOutline], { opacity: 1, duration: 0.3 });
        gsap.to(cursorDot, { duration: 0.2, x: e.clientX, y: e.clientY });
        gsap.to(cursorOutline, { duration: 0.6, x: e.clientX, y: e.clientY, ease: "power2.out" });
    });

    const interactiveElements = document.querySelectorAll('a, button');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => body.classList.remove('cursor-hover'));
    });

    document.addEventListener('mouseleave', () => {
        gsap.to([cursorDot, cursorOutline], { opacity: 0, duration: 0.3 });
    });

    // --- MAIN PAGE ANIMATION LOGIC ---
    function runPageAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".hero-title", {
            duration: 1.2, y: 100, opacity: 0, ease: "power4.out", delay: 0.2
        });
        gsap.from(".hero-subtitle span", {
            duration: 1, y: 50, opacity: 0, ease: "power3.out", stagger: 0.05, delay: 0.5
        });

        const sections = document.querySelectorAll('.section-reveal');
        sections.forEach(section => {
            gsap.from(section.children, {
                y: 50, opacity: 0, duration: 1, stagger: 0.2, ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none none"
                }
            });
        });
    }

    // --- PRELOADER LOGIC ---
    const preloader = document.querySelector('.preloader');
    window.onload = () => {
        const preloaderTimeline = gsap.timeline();
        preloaderTimeline
            .to(".preloader-text", {
                duration: 1, opacity: 0, y: -50, ease: "power2.inOut", delay: 1
            })
            .to(preloader, {
                duration: 1.2, y: "-100%", ease: "power4.inOut", onComplete: runPageAnimations
            });
    };
});