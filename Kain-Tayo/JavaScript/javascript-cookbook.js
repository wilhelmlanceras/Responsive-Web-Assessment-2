const hamburger = document.getElementById('hamburger');
const navbar = document.getElementById('navbar');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navbar.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navbar.contains(e.target)) {
        hamburger.classList.remove('active');
        navbar.classList.remove('active');
    }
});

// Activate navbar links on scroll
const navLinks = document.querySelectorAll("#navbar ul li a");

function activateNavLinksOnScroll() {
    const scrollPos = window.scrollY + 80;

    let currentSectionId = '#intro';

    navLinks.forEach(link => {
        if (!link.hash) return;
        const section = document.querySelector(link.hash);
        if (!section) return;

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            currentSectionId = link.hash;
        }
    });

    navLinks.forEach(link => {
        if (link.hash === currentSectionId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

window.addEventListener("scroll", activateNavLinksOnScroll);
activateNavLinksOnScroll();

// Smooth scroll behavior
navLinks.forEach(link => {
    link.addEventListener("click", e => {
        hamburger.classList.remove('active');
        navbar.classList.remove('active');
        
        if (!link.hash) return;
        e.preventDefault();
        const target = document.querySelector(link.hash);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 60,
                behavior: "smooth",
            });
        }
    });
});

// Fade-in elements on scroll
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});