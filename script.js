const introOverlay = document.getElementById('intro-overlay');
const skipBtn = document.getElementById('skip-intro');
const heroContainer = document.querySelector('.hero-container');
const cursorGlow = document.getElementById('cursorGlow');

let introFinished = false;

// Lock scroll sa satart
document.body.classList.add('intro-active');

function finishIntro() {
    if (introFinished) return;
    introFinished = true;

    introOverlay.classList.add('hide');
    document.body.classList.remove('intro-active');

    // I-reveal ang Hero section pagka-slide up ng intro
    setTimeout(() => {
        heroContainer.classList.add('reveal');
    }, 150);
}

// Kusa mag-e-exit ang intro after 2.6 seconds
const introTimer = setTimeout(finishIntro, 2600);

// Manual skip kapag pinindut 
skipBtn.addEventListener('click', () => {
    clearTimeout(introTimer);
    finishIntro();
});

// Interactive background glow na sumusunod sa mouse (Desktop/Laptop)
window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
});

const siteHeader = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-link');
const revealSections = document.querySelectorAll('.reveal-on-scroll');

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Isara ang mobile menu kapag may pinindot na link
navItems.forEach((link) => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

// Header depth on scroll
window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 24);
});

// Scroll reveal gamit ang IntersectionObserver
const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                sectionObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

revealSections.forEach((section) => sectionObserver.observe(section));