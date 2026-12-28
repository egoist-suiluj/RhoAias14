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

// Isara ang mobile menu kapag nag-click/tap sa labas ng header
document.addEventListener('click', (e) => {
    const isClickInsideHeader = siteHeader.contains(e.target);
    if (!isClickInsideHeader && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    }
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

// Project filters
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

function applyProjectFilter(category) {
    projectCards.forEach((card) => {
        const matches = category === 'all' || card.dataset.category === category;
        card.classList.toggle('is-hidden', !matches);
    });
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selected = button.dataset.filter;
        filterButtons.forEach((btn) => btn.classList.toggle('active', btn === button));
        applyProjectFilter(selected);
    });
});

// Project Modal
const projectModal = document.getElementById('projectModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalStack = document.getElementById('modalStack');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalLink = document.getElementById('modalLink');

function openProjectModal(card) {
    modalStack.textContent = card.dataset.stack || 'SPEC';
    modalTitle.textContent = card.dataset.title || 'Project';
    
    const rawSummary = (card.dataset.summary || '').replace(/\\n/g, '\n');
    const paragraphs = rawSummary.split(/\n\s*\n/).filter(Boolean);

    modalSummary.textContent = '';
    paragraphs.forEach((text) => {
        const p = document.createElement('p');
        p.className = 'modal-paragraph';
        p.textContent = text.trim();
        modalSummary.appendChild(p);
    });

    modalLink.href = card.dataset.link || '#projects';
    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    projectModal.hidden = true;
    document.body.style.overflow = '';
}

projectCards.forEach((card) => {
    const inspectBtn = card.querySelector('.project-inspect');
    inspectBtn.addEventListener('click', () => openProjectModal(card));
});

modalClose.addEventListener('click', closeProjectModal);
modalBackdrop.addEventListener('click', closeProjectModal);

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !projectModal.hidden) {
        closeProjectModal();
    }
});

// Copy Contact
const copyEmailBtn = document.getElementById('copyEmailBtn');
const contactEmail = document.getElementById('contactEmail');

function copyContactEmail() {
    const email = contactEmail.textContent.trim();
    if (!navigator.clipboard) return;

    navigator.clipboard.writeText(email).then(() => {
        copyEmailBtn.textContent = 'COPIED';
        copyEmailBtn.classList.add('copied');
        setTimeout(() => {
            copyEmailBtn.textContent = 'COPY';
            copyEmailBtn.classList.remove('copied');
        }, 1800);
    });
}

copyEmailBtn.addEventListener('click', copyContactEmail);

// Contact form preview
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

function handledDispatchSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const message = document.getElementById('senderMessage').value.trim();
    if (!name || !message) return;

    formFeedback.textContent = `Draft queued for ${name}. Connect Formspree, PHP, or mailto when deploying.`;
    contactForm.reset();
}

contactForm.addEventListener('submit', handledDispatchSubmit);

// Scroll spy
const trackedSections = document.querySelectorAll('main[id], section[id]');

const spyObserver = new IntersectionObserver (
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navItems.forEach((link) => {
                const isMatch = link.getAttribute('href') === `#${id}`;
                link.classList.toggle('active', isMatch);
            });
        });
    },
    { rootMargin: '-35% 0px -50% 0px' }
);

trackedSections.forEach((section) => spyObserver.observe(section));

// Footer Telemetry
const copyDomainBtn = document.getElementById('copyDomainBtn');
const pingNodeBtn = document.getElementById('pingNodeBtn');
const footerClock = document.getElementById('footerClock');
const footerPing = document.getElementById('footerPing');

function updateFooterClock() {
    if (!footerClock) return;
    const now = new Date();
    footerClock.textContent = `SYS_CLOCK // ${now.toLocaleTimeString([], { hour12: false})}`;
}

if (copyDomainBtn && navigator.clipboard) {
    copyDomainBtn.addEventListener('click', () => {
        navigator.clipboard.writeText('rhoaias.click').then(() => {
            copyDomainBtn.textContent = 'COPIED';
            copyDomainBtn.classList.add('copied');
            setTimeout(() => {
                copyDomainBtn.textContent = 'COPY_DOMAIN';
                copyDomainBtn.classList.remove('copied');
            }, 1600);
        })
        .catch((error) => {
            console.error('Copy failed', error);
        });
    });
}

if (pingNodeBtn && footerPing) {
    pingNodeBtn.addEventListener('click', () => {
        const start = performance.now();
        footerPing.textContent = 'STATUS // PROBING...';
        requestAnimationFrame(() => {
            const ms = Math.max(1, Math.round(performance.now() - start) + 11);
            footerPing.textContent = `STATUS // ${ms}ms OK`;
        });
    });
}

updateFooterClock();
setInterval(updateFooterClock, 1000);