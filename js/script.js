/**
 * script.js
 * Frontend Interactions for New Neelanchala Hospital
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navigation Bar
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Scroll Animation Observer (Fade In effects)
    const fadeElements = document.querySelectorAll('.fade-in-up, .fade-in-right, .fade-in-left, .zoom-in');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // 3. Mock Form Submission
    const bookingForm = document.getElementById('booking-form');
    const successMessage = document.getElementById('success-message');
    const submitBtn = document.getElementById('submit-btn');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // UX state: Loading
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Processing...';
            submitBtn.disabled = true;

            // Simulate API Call
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success message
                successMessage.classList.add('active');
                
                // Reset form
                bookingForm.reset();

                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.classList.remove('active');
                }, 5000);
                
            }, 1500);
        });
    }

    // Trigger initial classes if already in viewport (e.g. hero section on load)
    setTimeout(() => {
        const heroText = document.querySelector('.hero-text');
        if (heroText) heroText.classList.add('visible');
    }, 100);

    // 4. Water Drop Ripple Effect
    document.addEventListener('click', function(e) {
        // Prevent ripple on right-click or other buttons
        if(e.button !== 0) return;

        const drop = document.createElement('div');
        drop.classList.add('water-drop');
        
        // Position specifically where the click happened relative to the viewport
        drop.style.left = e.clientX + 'px';
        drop.style.top = e.clientY + 'px';
        
        document.body.appendChild(drop);
        
        // Clean up the DOM element after animation ends
        setTimeout(() => {
            drop.remove();
        }, 850);
    });

    // 5. Swan Wake Effect (Ripple trail on mouse move) limited to the Hero Section
    let lastWakeTime = 0;
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
        heroSection.addEventListener('mousemove', function(e) {
            const now = Date.now();
            // Throttle to roughly 20 frames per second to prevent creating too many DOM elements
            if (now - lastWakeTime < 50) return;
            lastWakeTime = now;

            const wake = document.createElement('div');
            // Randomize slight offset so it feels more organic
            const offsetX = (Math.random() - 0.5) * 10;
            const offsetY = (Math.random() - 0.5) * 10;
            
            wake.classList.add('swan-wake');
            wake.style.left = (e.clientX + offsetX) + 'px';
            wake.style.top = (e.clientY + offsetY) + 'px';
            
            document.body.appendChild(wake);
            
            setTimeout(() => {
                wake.remove();
            }, 1000); // Remove after animation finishes
        });
    }

    // 6. About Us Image Shuffler (Lazy-load & Pre-load Optimized)
    const shufflingImage = document.getElementById('shuffling-image');
    if (shufflingImage) {
        // Array of hospital images (scalable to 100s of images without lagging the page)
        const images = [
            'images/reception.png',
            'images/doctor-patient.png',
            'images/room.png',
            'images/hospital-building.png'
        ];
        let currentImgIndex = 0;

        // Background preloader function
        function preloadImage(index) {
            if (index >= images.length) return;
            const img = new Image();
            img.src = images[index];
        }

        // Initially only preload the 2nd image so the first click is beautifully instant
        // The remaining images stay unloaded to save massive network bandwidth
        preloadImage(1);

        shufflingImage.addEventListener('click', () => {
            // Briefly fade out
            shufflingImage.style.opacity = '0.5';
            shufflingImage.style.transform = 'scale(0.98)';
            
            setTimeout(() => {
                // Instantly swap to the preloaded image
                currentImgIndex = (currentImgIndex + 1) % images.length;
                shufflingImage.src = images[currentImgIndex];
                
                // Kick off a silent background preload for the next upcoming image
                const nextIndex = (currentImgIndex + 1) % images.length;
                preloadImage(nextIndex);
                
                // Fade back in
                shufflingImage.style.opacity = '1';
                shufflingImage.style.transform = 'scale(1)';
            }, 200);
        });
    }

    // 7. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const menuBackdrop = document.getElementById('menu-backdrop');
    const navLinksList = document.querySelectorAll('.nav-links a, .nav-cta a');

    if (mobileMenuBtn && navMenu) {
        
        function closeMobileMenu() {
            navMenu.classList.remove('active');
            if (menuBackdrop) menuBackdrop.classList.remove('active');
            
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('ph-x');
            icon.classList.add('ph-list');
            document.body.style.overflow = '';
            mobileMenuBtn.style.color = '';
        }

        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            if (menuBackdrop) menuBackdrop.classList.toggle('active');
            
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('ph-list');
                icon.classList.add('ph-x');
                document.body.style.overflow = 'hidden'; // Lock background scrolling
                
                // If we are at the top, button is usually white against hero image.
                // It stays visible. No need to force white.
            } else {
                closeMobileMenu();
            }
        });

        // Close dropdown when background is clicked
        if (menuBackdrop) {
            menuBackdrop.addEventListener('click', closeMobileMenu);
        }

        // Close dropdown automatically on link click
        navLinksList.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }
});
