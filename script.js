
// ================================
// 1. TYPING ANIMATION
// ================================

const roles = [
    "Data Analyst",
    "Python Developer",
    "Data Science Enthusiast",
    "AI Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.querySelector(".home h2");

function typeEffect() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1200;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ================================
// 2. SMOOTH SCROLLING
// ================================

document.querySelectorAll('.nav-links a').forEach(link => {

    link.addEventListener('click', function(event) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});


// ================================
// 3. SCROLL REVEAL ANIMATION
// ================================

const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});


// ================================
// 4. NAVBAR SCROLL EFFECT
// ================================

window.addEventListener('scroll', function() {

    const navbar = document.querySelector('header');

    if (window.scrollY > 50) {
        navbar.style.boxShadow =
            '0 5px 25px rgba(0, 191, 255, 0.15)';
    } else {
        navbar.style.boxShadow = 'none';
    }

});


// ================================
// 5. CURRENT YEAR IN FOOTER
// ================================

const footer = document.querySelector('footer p');

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Avantika Sinha | All Rights Reserved`;
}

console.log("Avantika Portfolio Loaded Successfully!");
