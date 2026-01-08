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

// Recipe data (same as in recipe page)
const recipeData = {
  adobo: {
    title: "Chicken Adobo",
    region: "Luzon",
    image: "../Images/adobo.jpg",
    description: "A classic Filipino dish with soy sauce, vinegar, and garlic marinade."
  },
  sinigang: {
    title: "Sinigang na Baboy",
    region: "Luzon",
    image: "../Images/sinigang.jpg",
    description: "Sour tamarind soup with pork and fresh vegetables."
  },
  lechon: {
    title: "Lechon",
    region: "Visayas",
    image: "../Images/lechon.jpg",
    description: "Crispy roasted pig, a centerpiece at Filipino celebrations."
  },
  "kare-kare": {
    title: "Kare-Kare",
    region: "Luzon",
    image: "../Images/kare-kare.jpg",
    description: "Rich peanut stew with oxtail and vegetables, served with bagoong."
  },
  bulalo: {
    title: "Bulalo",
    region: "Luzon",
    image: "../Images/bulalo.jpg",
    description: "Hearty beef shank soup with corn and vegetables in a clear broth."
  },
  pancit: {
    title: "Pancit Canton",
    region: "Visayas",
    image: "../Images/pancit.jpg",
    description: "Stir-fried noodles with vegetables, meat, and savory sauce."
  },
  lumpia: {
    title: "Lumpia Shanghai",
    region: "Mindanao",
    image: "../Images/lumpia.jpg",
    description: "Crispy golden spring rolls filled with seasoned meat and vegetables."
  },
  inasal: {
    title: "Chicken Inasal",
    region: "Visayas",
    image: "../Images/inasal.jpg",
    description: "Grilled chicken marinated in citrus, vinegar, and annatto."
  },
  binignit: {
    title: "Binignit",
    region: "Visayas",
    image: "../Images/binignit.jpg",
    description: "Sweet coconut milk stew with root crops and tapioca pearls."
  },
  "tiyula-itum": {
    title: "Tiyula Itum",
    region: "Mindanao",
    image: "../Images/tiyula-itum.jpg",
    description: "Black beef soup with burnt coconut and aromatic spices."
  },
  pianggang: {
    title: "Pianggang Manok",
    region: "Mindanao",
    image: "../Images/pianggang.jpg",
    description: "Grilled chicken in charred coconut and spicy turmeric sauce."
  },
  sinuglaw: {
    title: "Sinuglaw",
    region: "Mindanao",
    image: "../Images/sinuglaw.jpg",
    description: "Fresh tuna ceviche mixed with grilled pork belly."
  }
};

// Get favorites from localStorage
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

const emptyState = document.getElementById('emptyState');
const favoritesGrid = document.getElementById('favoritesGrid');

// Display favorites or empty state
if (favorites.length === 0) {

  emptyState.classList.remove('hidden');
  favoritesGrid.style.display = 'none';
} else {
  
  emptyState.classList.add('hidden');
  favoritesGrid.style.display = 'flex';
  
  // Render each favorite dish
  favorites.forEach(dishId => {
    if (recipeData[dishId]) {
      const dish = recipeData[dishId];
      
      // Create dish card
      const cardLink = document.createElement('a');
      cardLink.href = `recipe.html?dish=${dishId}`;
      cardLink.className = 'card-link';
      
      // Create favorite star button
      const favStar = document.createElement('div');
      favStar.className = 'favorite-star';
      favStar.innerHTML = '<i class="bi bi-star-fill"></i>';
      favStar.setAttribute('data-dish-id', dishId);
      
      // Prevent link navigation when clicking star
      favStar.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        // Remove from favorites
        favorites = favorites.filter(id => id !== dishId);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        
        // Reload page to update display
        location.reload();
      });
      
      const card = document.createElement('div');
      card.className = 'card';
      
      const img = document.createElement('img');
      img.src = dish.image;
      img.alt = dish.title;
      img.onerror = function() {
        console.error('Failed to load image:', dish.image);
      };
      
      const title = document.createElement('h3');
      title.textContent = dish.title;
      
      const description = document.createElement('p');
      description.textContent = dish.description;
      
      const regionTag = document.createElement('span');
      regionTag.className = 'region-tag';
      regionTag.textContent = dish.region;
      
      // Append elements
      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(description);
      card.appendChild(regionTag);
      cardLink.appendChild(favStar);
      cardLink.appendChild(card);
      favoritesGrid.appendChild(cardLink);
    }
  });
}

// Fade-in animation
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});