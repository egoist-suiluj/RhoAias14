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