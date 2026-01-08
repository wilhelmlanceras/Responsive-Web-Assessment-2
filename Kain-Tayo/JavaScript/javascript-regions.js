const hamburger = document.getElementById('hamburger');
const navbar = document.getElementById('navbar');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navbar.classList.toggle('active');
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('#navbar ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navbar.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navbar.contains(e.target)) {
        hamburger.classList.remove('active');
        navbar.classList.remove('active');
    }
});

// Filter functionality for regions
const filterButtons = document.querySelectorAll('.filter-btn');
const dishCards = document.querySelectorAll('.card-link');
const dishGrid = document.getElementById('dishGrid');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {

    filterButtons.forEach(btn => btn.classList.remove('active'));
    
    button.classList.add('active');
    
    // Get the selected region
    const selectedRegion = button.getAttribute('data-region');
    
    // Add/remove filtered class for card width adjustment
    if (selectedRegion === 'all') {
      dishGrid.classList.remove('filtered');
    } else {
      dishGrid.classList.add('filtered');
    }
    
    // Filter the dishes
    dishCards.forEach(card => {
      const cardRegion = card.getAttribute('data-region');
      
      if (selectedRegion === 'all') {
        card.classList.remove('hidden');
      } else {
        if (cardRegion === selectedRegion) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      }
    });
  });
});

// Fade-in animation on scroll
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries) {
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