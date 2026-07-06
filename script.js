document.addEventListener("DOMContentLoaded", () => {
    
    // --- Sticky Navbar & Scroll Styling ---
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileToggle = document.getElementById("mobileToggle");
    const navLinksList = document.getElementById("navLinks");
    
    mobileToggle.addEventListener("click", () => {
        navLinksList.classList.toggle("show");
    });
    
    // Close mobile menu when a link is clicked
    const allNavLinks = document.querySelectorAll(".nav-link");
    allNavLinks.forEach(link => {
        link.addEventListener("click", function() {
            navLinksList.classList.remove("show");
            allNavLinks.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // --- Active Link Tracking (Intersection Observer) ---
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links .nav-link:not(.target-app):not(.admin-btn)");

    const observerOptions = {
        root: null,
        rootMargin: "-20% 0px -70% 0px", // triggers when section is prominent in viewport
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute("id");
                
                // Remove active from all normal links
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${currentId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // --- Hero Image Carousel ---
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    
    let currentIndex = 0;
    const totalSlides = slides.length;
    let slideInterval;

    function updateCarousel(newIndex) {
        // Remove active class from current
        slides[currentIndex].classList.remove("active");
        dots[currentIndex].classList.remove("active");
        
        // Update index
        currentIndex = newIndex;
        
        // Handle boundaries
        if (currentIndex < 0) currentIndex = totalSlides - 1;
        if (currentIndex >= totalSlides) currentIndex = 0;
        
        // Add active class to new
        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");
    }

    function nextSlide() { updateCarousel(currentIndex + 1); }
    function prevSlide() { updateCarousel(currentIndex - 1); }

    // Click events for arrows
    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetInterval();
    });
    
    prevBtn.addEventListener("click", () => {
        prevSlide();
        resetInterval();
    });

    // Click events for dots
    dots.forEach(dot => {
        dot.addEventListener("click", (e) => {
            const index = parseInt(e.target.getAttribute("data-index"));
            updateCarousel(index);
            resetInterval();
        });
    });

    // Autoplay Timer
    function startInterval() {
        slideInterval = setInterval(nextSlide, 5000); // Change photo every 5 secs
    }
    
    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    startInterval();

    // --- Load Event Poster from Backend ---
    async function loadMainPagePoster() {
        try {
            const res = await fetch("http://127.0.0.1:5000/config?_t=" + Date.now());
            if (!res.ok) return;
            const data = await res.json();
            const ev = data.event;
            
            // Remove existing poster to prevent duplicates during testing
            const oldPoster = document.getElementById("mainPageEventPoster");
            if (oldPoster) oldPoster.remove();
            
            if (ev && String(ev.active) === "true") {
                if (ev.expiresAt && new Date() > new Date(ev.expiresAt)) {
                    return; // Poster has expired
                }
                
                const posterDiv = document.createElement("div");
                posterDiv.id = "mainPageEventPoster";
                posterDiv.style.margin = "100px auto 2rem auto"; // Offset for the sticky nav
                posterDiv.style.textAlign = "center";
                posterDiv.style.maxWidth = "800px";
                posterDiv.style.padding = "20px";
                posterDiv.style.background = "white";
                posterDiv.style.borderRadius = "12px";
                posterDiv.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
                posterDiv.style.position = "relative";
                posterDiv.style.zIndex = "50";
                
                let html = `<h2 style="color: var(--primary); margin-bottom: 10px; font-family: 'Outfit', sans-serif;">${ev.title || 'Event Announcement'}</h2>`;
                if (ev.description) {
                    html += `<p style="margin-bottom: 15px; color: var(--text-light); font-size: 1.1rem;">${ev.description}</p>`;
                }
                if (ev.imageUrl) {
                    html += `<img src="${ev.imageUrl}" alt="Event Poster" style="max-width: 100%; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">`;
                }
                
                posterDiv.innerHTML = html;
                
                // Bulletproof placement: find hero, or navbar, or just put it at the top
                const hero = document.querySelector(".hero-section");
                const navbar = document.querySelector(".navbar");
                
                if (hero && hero.parentNode) {
                    hero.parentNode.insertBefore(posterDiv, hero.nextSibling);
                } else if (navbar && navbar.parentNode) {
                    navbar.parentNode.insertBefore(posterDiv, navbar.nextSibling);
                } else {
                    document.body.prepend(posterDiv);
                }
            }
        } catch (err) {
            console.log("Could not load event poster:", err);
        }
    }
    
    loadMainPagePoster();
});
