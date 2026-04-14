// Initialize Icons
lucide.createIcons();

// Initialize Scroll Animations
AOS.init({
    duration: 1000,
    once: true
});

// Initialize 3D Tilt Effect
VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.3,
});

// Initialize Testimonial Slider
const swiper = new Swiper(".review-slider", {
    loop: true,
    autoplay: { delay: 3000 },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        640: { slidesPerView: 1 },
        1024: { slidesPerView: 1 }
    }
});

// Subtle Parallax on Mouse Move
document.addEventListener("mousemove", (e) => {
    const x = (window.innerWidth - e.pageX * 2) / 100;
    const y = (window.innerHeight - e.pageY * 2) / 100;
    document.querySelector(".bg-container").style.transform = `translateX(${x}px) translateY(${y}px)`;
});
