
/* =========================================
   PANTO FURNITURE - GSAP ANIMATION SYSTEM
========================================= */

// Register GSAP Plugin
gsap.registerPlugin(ScrollTrigger);


// =========================================
// 1. NAVBAR ANIMATION
// =========================================

const navTimeline = gsap.timeline({
    defaults: {
        ease: "power3.out"
    }
});

navTimeline
    .from("#Navbar", {
        y: -80,
        opacity: 0,
        duration: 1
    })
    .from(".navbar-brand", {
        x: -40,
        opacity: 0,
        duration: 0.7
    }, "-=0.5")
    .from(".navbar-nav .nav-item", {
        y: -25,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15
    }, "-=0.4")
    .from("#icon", {
        scale: 0,
        rotation: -45,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.7)"
    }, "-=0.3");


// =========================================
// 2. HERO ANIMATION
// =========================================

const heroTimeline = gsap.timeline({
    defaults: {
        ease: "power3.out"
    }
});

heroTimeline
    .from(".hero h1", {
        y: 80,
        opacity: 0,
        duration: 1.2
    })
    .from(".hero p", {
        y: 40,
        opacity: 0,
        duration: 0.9
    }, "-=0.6")
    .from(".hero .search", {
        y: 35,
        opacity: 0,
        scale: 0.95,
        duration: 0.8
    }, "-=0.4");


// =========================================
// 3. WHY CHOOSE US ANIMATION
// =========================================

gsap.from(".why-us h2", {
    x: -70,
    opacity: 0,
    duration: 1,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".why-us",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }
});

gsap.from(".why-us .col-lg-3:not(:first-child)", {
    y: 65,
    opacity: 0,
    duration: 0.9,
    stagger: 0.2,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".why-us",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }
});


// =========================================
// 4. BEST SELLING HEADING & TABS
// =========================================

gsap.from(".best-selling h2", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".best-selling",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }
});

gsap.from(".best-selling .tabs .nav-item", {
    y: 30,
    opacity: 0,
    duration: 0.7,
    stagger: 0.15,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".best-selling .tabs",
        start: "top 90%",
        toggleActions: "play none none reverse"
    }
});


// =========================================
// 5. PRODUCT CARD ANIMATION
// =========================================

function animateProducts(container) {

    if (!container) return;

    const cards = container.querySelectorAll(".product-card");

    if (!cards.length) return;

    gsap.fromTo(
        cards,

        {
            y: 60,
            opacity: 0,
            scale: 0.95
        },

        {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform"
        }
    );
}


// Product Scroll Animation
ScrollTrigger.create({

    trigger: ".best-selling",

    start: "top 85%",

    onEnter: () => {
        const activeTab = document.querySelector(
            ".best-selling .tab-pane.active"
        );

        animateProducts(activeTab);
    },

    onEnterBack: () => {
        const activeTab = document.querySelector(
            ".best-selling .tab-pane.active"
        );

        animateProducts(activeTab);
    }

});


// Product Bootstrap Tab Change Animation
document.querySelectorAll(
    '.best-selling [data-bs-toggle="pill"]'
).forEach(tab => {

    tab.addEventListener("shown.bs.tab", function (event) {

        const target = document.querySelector(
            event.target.getAttribute("href")
        );

        animateProducts(target);

    });

});


// =========================================
// 6. EXPERIENCE SECTION ANIMATION
// =========================================

gsap.from(".experience-img", {

    x: -100,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".experience",
        start: "top 80%",
        toggleActions: "play none none reverse"
    }

});

gsap.from(".experience .col-lg-5", {

    x: 100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".experience",
        start: "top 80%",
        toggleActions: "play none none reverse"
    }

});


// =========================================
// 7. MATERIALS SECTION ANIMATION
// =========================================

gsap.from(".materials .col-lg-5", {

    x: -80,
    opacity: 0,
    duration: 1,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".materials",
        start: "top 80%",
        toggleActions: "play none none reverse"
    }

});

gsap.from(".materials-gallery img", {

    y: 70,
    opacity: 0,
    scale: 0.95,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".materials-gallery",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }

});


// =========================================
// 8. TESTIMONIALS ANIMATION
// =========================================

gsap.from(".testimonials .label, .testimonials h2", {

    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".testimonials",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }

});

gsap.from(".testimonials .review-card", {

    y: 80,
    opacity: 0,
    scale: 0.95,
    duration: 0.9,
    stagger: 0.2,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".testimonials .row",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }

});


// =========================================
// 9. FOOTER ANIMATION
// =========================================

gsap.from(".footer .row > div", {

    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".footer",
        start: "top 90%",
        toggleActions: "play none none reverse"
    }

});

gsap.from(".footer-bottom", {

    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",

    scrollTrigger: {
        trigger: ".footer-bottom",
        start: "top 95%",
        toggleActions: "play none none reverse"
    }

});


// =========================================
// 10. REFRESH SCROLLTRIGGER
// =========================================

window.addEventListener("load", () => {

    ScrollTrigger.refresh();

    console.log("Panto GSAP Animation Loaded!");
    console.log("GSAP Version:", gsap.version);
    console.log("Total ScrollTriggers:", ScrollTrigger.getAll().length);

});
