document.addEventListener("DOMContentLoaded", function() {
    
    // 1. STICKY NAVBAR & BACK TO TOP
    const ssNavbar = document.getElementById("ssNavbar");
    const ssNavbarPlaceholder = document.getElementById("ssNavbarPlaceholder");
    const ssBackTop = document.getElementById("ssBackTop");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 120) {
            ssNavbar?.classList.add("ss-sticky-active");
            ssNavbarPlaceholder?.classList.add("active");
            if(ssBackTop) ssBackTop.style.opacity = "1";
        } else {
            ssNavbar?.classList.remove("ss-sticky-active");
            ssNavbarPlaceholder?.classList.remove("active");
            if(ssBackTop) ssBackTop.style.opacity = "0";
        }
    });

    // 2. MOBILE MENU & DROPDOWN
    const ssMenuBtn = document.getElementById("ssMenuBtn");
    const ssMenu = document.getElementById("ssMenu");

    ssMenuBtn?.addEventListener("click", function () {
        ssMenu.classList.toggle("active");
        ssMenuBtn.classList.toggle("active");
    });

    // 3. HERO SLIDER LOGIC
    const ssSlides = document.querySelectorAll(".ss-slide");
    const ssDots = document.querySelectorAll(".ss-slider-dots button");
    let ssCurrentSlide = 0;

    function ssShowSlide(index) {
        if(!ssSlides.length) return;
        ssSlides.forEach((s, i) => s.classList.toggle("active", i === index));
        ssDots.forEach((d, i) => d.classList.toggle("active", i === index));
        ssCurrentSlide = index;
    }

    document.getElementById("ssNextBtn")?.addEventListener("click", () => ssShowSlide((ssCurrentSlide + 1) % ssSlides.length));
    document.getElementById("ssPrevBtn")?.addEventListener("click", () => ssShowSlide((ssCurrentSlide - 1 + ssSlides.length) % ssSlides.length));
    
    setInterval(() => ssShowSlide((ssCurrentSlide + 1) % ssSlides.length), 5000);

    // 4. LATEST NEWS SLIDER (PIXEL PERFECT FIX)
    const ssNewsTrack = document.getElementById("ssNewsTrack");
    const ssNewsNext = document.getElementById("ssNewsNext");
    const ssNewsPrev = document.getElementById("ssNewsPrev");
    let newsPos = 0;

    function moveNews() {
        if(!ssNewsTrack) return;
        const card = ssNewsTrack.querySelector(".ss-news-card");
        const cardWidth = card.offsetWidth;
        ssNewsTrack.style.transform = `translateX(-${newsPos * cardWidth}px)`;
    }

    ssNewsNext?.addEventListener("click", () => {
        const total = document.querySelectorAll(".ss-news-card").length;
        const visible = window.innerWidth < 768 ? 1 : 2;
        if(newsPos < total - visible) newsPos++; else newsPos = 0;
        moveNews();
    });

    ssNewsPrev?.addEventListener("click", () => {
        if(newsPos > 0) newsPos--; else newsPos = 0;
        moveNews();
    });

    window.addEventListener("resize", moveNews);

    // 5. AOS INIT (SAFE)
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 1000, once: true });
    }
});

// Footer Scroll Top Button Logic
const scrollTopBtn = document.getElementById("ssScrollTop");

window.addEventListener("scroll", () => {
    if (window.pageYOffset > 400) {
        scrollTopBtn.style.display = "flex";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Simple Form Submission Animation
const contactForm = document.getElementById('ssContactForm');
if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = this.querySelector('.ss-submit-btn');
        const originalContent = btn.innerHTML;
        
        btn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
        btn.style.pointerEvents = 'none';

        // Simulate API call
        setTimeout(() => {
            btn.innerHTML = '<span>Sent Successfully!</span> <i class="fa-solid fa-circle-check"></i>';
            btn.style.background = '#2ecc71';
            contactForm.reset();
            
            setTimeout(() => {
                btn.innerHTML = originalContent;
                btn.style.background = '';
                btn.style.pointerEvents = 'all';
            }, 3000);
        }, 2000);
    });
}

/* =====================================================
TOPPER & BIRTHDAY UNIQUE SLIDERS
===================================================== */

document.addEventListener("DOMContentLoaded", function(){

    if(typeof Swiper !== "undefined"){

        /* Board Toppers Slider */
        const toperSliderUnique = new Swiper("#toperSliderID", {
            effect: "fade",
            fadeEffect: {
                crossFade: true
            },
            loop: true,
            speed: 800,
            autoplay: {
                delay: 3200,
                disableOnInteraction: false
            },
            navigation: {
                nextEl: "#toper-section .toper-next-btn",
                prevEl: "#toper-section .toper-prev-btn"
            }
        });

        /* Birthday Slider */
        const bdaySliderUnique = new Swiper("#bdaySliderID", {
            effect: "fade",
            fadeEffect: {
                crossFade: true
            },
            loop: true,
            speed: 800,
            autoplay: {
                delay: 3800,
                disableOnInteraction: false
            },
            navigation: {
                nextEl: "#toper-section .bday-next-btn",
                prevEl: "#toper-section .bday-prev-btn"
            }
        });

    }

});

/* =====================================================
UNIQUE REVIEW TESTIMONIAL SLIDER
No conflict JS
===================================================== */

document.addEventListener("DOMContentLoaded", function(){

    if(typeof Swiper !== "undefined"){

        const ssReviewUniqueSlider = new Swiper("#ssReviewUniqueSlider", {
            effect: "fade",
            fadeEffect: {
                crossFade: true
            },
            loop: true,
            speed: 850,
            autoplay: {
                delay: 4200,
                disableOnInteraction: false
            },
            navigation: {
                nextEl: "#ss-review-unique-section .ss-review-unique-next",
                prevEl: "#ss-review-unique-section .ss-review-unique-prev"
            },
            pagination: {
                el: "#ss-review-unique-section .ss-review-unique-pagination",
                clickable: true
            }
        });

    }

});


/* =====================================================
UNIQUE EVENTS FILTER JS
No conflict JS
===================================================== */

document.addEventListener("DOMContentLoaded", function(){

    const ssEventsSection = document.getElementById("ss-events-unique-section");

    if(ssEventsSection){

        const ssEventButtons = ssEventsSection.querySelectorAll(".ss-events-unique-filter button");
        const ssEventCards = ssEventsSection.querySelectorAll(".ss-events-unique-card");

        ssEventButtons.forEach(function(button){

            button.addEventListener("click", function(){

                const filterValue = this.getAttribute("data-filter");

                ssEventButtons.forEach(function(btn){
                    btn.classList.remove("active");
                });

                this.classList.add("active");

                ssEventCards.forEach(function(card){

                    const cardCategory = card.getAttribute("data-category");

                    if(filterValue === "all" || filterValue === cardCategory){
                        card.classList.remove("hide");

                        card.style.animation = "none";
                        card.offsetHeight;
                        card.style.animation = "ssEventsCardShow 0.45s ease forwards";
                    }else{
                        card.classList.add("hide");
                    }

                });

            });

        });

    }

});