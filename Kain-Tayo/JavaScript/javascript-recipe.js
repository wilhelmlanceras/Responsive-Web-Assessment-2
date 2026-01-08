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

// Recipe database with all dishes
const recipeData = {
    adobo: {
        title: "Chicken Adobo",
        region: "Luzon",
        image: "../Images/adobo.jpg",
        ingredients: [
            "1 kg chicken, cut into pieces",
            "1/2 cup soy sauce",
            "1/2 cup vinegar",
            "6 cloves garlic, crushed",
            "3 bay leaves",
            "1 tsp whole peppercorns",
            "2 tbsp cooking oil",
            "1 cup water",
            "Salt to taste"
        ],
        steps: [
            "Marinate chicken in soy sauce, vinegar, and garlic for at least 30 minutes.",
            "Heat oil in a pan and sauté the marinated garlic until fragrant.",
            "Add the chicken pieces and cook until lightly browned.",
            "Pour in the marinade, water, bay leaves, and peppercorns.",
            "Bring to a boil, then reduce heat and simmer for 30-40 minutes.",
            "Season with salt if needed and serve hot with rice."
        ],
        history: "Adobo is considered the unofficial national dish of the Philippines. Its origins trace back to pre-colonial times when indigenous Filipinos preserved meat by cooking it in vinegar. When the Spanish arrived in the 16th century, they named this cooking method 'adobo' from the Spanish word 'adobar,' meaning marinade. Today, every Filipino family has their own version, making it a deeply personal and cultural dish that represents home and tradition."
    },
    sinigang: {
        title: "Sinigang na Baboy",
        region: "Luzon",
        image: "../Images/sinigang.jpg",
        ingredients: [
            "500g pork belly or ribs",
            "1 pack sinigang mix (tamarind)",
            "2 medium tomatoes, quartered",
            "1 onion, sliced",
            "2 cups water spinach (kangkong)",
            "1 radish, sliced",
            "2 green chili peppers",
            "6 cups water",
            "Fish sauce to taste"
        ],
        steps: [
            "Boil pork in water until tender, about 45 minutes.",
            "Add tomatoes and onions, simmer for 5 minutes.",
            "Add radish and cook until slightly soft.",
            "Add sinigang mix and stir well to dissolve.",
            "Add green chili peppers and water spinach.",
            "Season with fish sauce and simmer for 2 more minutes.",
            "Serve hot with steamed rice."
        ],
        history: "Sinigang is a beloved Filipino comfort food that showcases the Filipino preference for sour flavors. Traditionally made with tamarind, this soup reflects the abundance of tropical fruits and vegetables in the Philippines. The dish has been passed down through generations, with each region adding its own twist using local souring agents like calamansi, guava, or green mango. It's often served during rainy days or when someone is feeling under the weather."
    },
    lechon: {
        title: "Lechon",
        region: "Visayas",
        image: "../Images/lechon.jpg",
        ingredients: [
            "1 whole pig (10-15 kg)",
            "10 stalks lemongrass",
            "1 cup rock salt",
            "10 cloves garlic, crushed",
            "5 onions, quartered",
            "10 bay leaves",
            "2 tbsp whole peppercorns",
            "Banana leaves for stuffing"
        ],
        steps: [
            "Clean the pig thoroughly inside and out.",
            "Mix salt, garlic, peppercorns, and bay leaves for the rub.",
            "Rub the mixture all over the pig, inside and out.",
            "Stuff the cavity with lemongrass, onions, and banana leaves.",
            "Secure the pig on a bamboo spit.",
            "Roast over charcoal for 4-6 hours, turning continuously.",
            "Brush with oil for the last hour to achieve crispy skin.",
            "Let rest for 15 minutes before carving."
        ],
        history: "Lechon is the star of every Filipino celebration, from weddings to town fiestas. Cebu is particularly famous for its lechon, where the pig is stuffed with lemongrass, garlic, and local spices. The tradition of roasting whole pigs came from Spanish colonial influence, but Filipinos have perfected it with their own techniques and flavors. The crispy golden skin and tender meat make it a symbol of abundance and festivity in Filipino culture."
    },
    "kare-kare": {
        title: "Kare-Kare",
        region: "Luzon",
        image: "../Images/kare-kare.jpg",
        ingredients: [
            "1 kg oxtail, cut into pieces",
            "500g beef tripe",
            "1 cup peanut butter",
            "1/4 cup ground toasted rice",
            "1 eggplant, sliced",
            "1 bundle string beans",
            "1 banana heart, sliced",
            "Bagoong (shrimp paste) for serving",
            "6 cups water"
        ],
        steps: [
            "Boil oxtail and tripe in water until tender, about 2 hours.",
            "Remove meat and set aside, reserve the broth.",
            "In a separate pot, dilute peanut butter in the broth.",
            "Add ground toasted rice and stir until thick.",
            "Add the meat back in and simmer for 20 minutes.",
            "Add vegetables and cook until tender.",
            "Serve with bagoong on the side."
        ],
        history: "Kare-Kare has uncertain origins, with some claiming it came from Pampanga while others trace it to Indian influence through the spice trade. The dish's distinctive peanut sauce and accompaniment of bagoong (fermented shrimp paste) make it uniquely Filipino. Traditionally served during special occasions, kare-kare represents the Filipino ability to transform simple ingredients into something luxurious through slow cooking and careful preparation."
    },
    bulalo: {
        title: "Bulalo",
        region: "Luzon",
        image: "../Images/bulalo.jpg",
        ingredients: [
            "1 kg beef shanks with bone marrow",
            "2 corn on the cob, cut into pieces",
            "1 small cabbage, quartered",
            "2 bundles bok choy",
            "1 onion, quartered",
            "5 whole peppercorns",
            "Fish sauce to taste",
            "8 cups water"
        ],
        steps: [
            "Boil beef shanks in water for 2-3 hours until very tender.",
            "Add onions and peppercorns during the last hour.",
            "Add corn and cook for 10 minutes.",
            "Add cabbage and bok choy, cook for 5 minutes.",
            "Season with fish sauce to taste.",
            "Serve hot in bowls with bone marrow."
        ],
        history: "Bulalo originated in the Southern Luzon region, particularly in Batangas and Tagaytay, where the cool mountain climate makes hot soup especially comforting. The dish showcases the Filipino practice of using every part of the animal, with the bone marrow being the prized component. Slow-cooking releases the marrow's rich flavor into the clear broth, creating a simple yet deeply satisfying meal that's perfect for cold weather."
    },
    pancit: {
        title: "Pancit Canton",
        region: "Visayas",
        image: "../Images/pancit.jpg",
        ingredients: [
            "500g canton noodles",
            "300g pork, sliced thinly",
            "200g shrimp, peeled",
            "2 cups cabbage, chopped",
            "1 carrot, julienned",
            "1/2 cup green beans",
            "3 cloves garlic, minced",
            "1/4 cup soy sauce",
            "2 cups chicken broth",
            "Cooking oil"
        ],
        steps: [
            "Soak canton noodles in water for 10 minutes, drain.",
            "Heat oil and sauté garlic until fragrant.",
            "Add pork and cook until lightly browned.",
            "Add shrimp and cook until pink.",
            "Add vegetables and stir-fry for 3 minutes.",
            "Add noodles, soy sauce, and broth. Toss well.",
            "Cook until liquid is absorbed and noodles are soft.",
            "Serve with calamansi on the side."
        ],
        history: "Pancit was introduced to the Philippines by Chinese traders centuries ago. The word 'pancit' comes from the Hokkien phrase 'pian i sit,' meaning 'something conveniently cooked.' It has since been adopted and adapted throughout the archipelago with regional variations. Pancit is traditionally served at birthdays and celebrations as the long noodles symbolize long life and good health in Filipino-Chinese culture."
    },
    lumpia: {
        title: "Lumpia Shanghai",
        region: "Mindanao",
        image: "../Images/lumpia.jpg",
        ingredients: [
            "500g ground pork",
            "1/2 cup carrots, finely chopped",
            "1/2 cup onions, minced",
            "3 cloves garlic, minced",
            "1 egg",
            "2 tbsp soy sauce",
            "25 pcs lumpia wrappers",
            "Oil for deep frying",
            "Salt and pepper to taste"
        ],
        steps: [
            "Mix ground pork, carrots, onions, garlic, egg, and soy sauce.",
            "Season with salt and pepper.",
            "Place 1-2 tablespoons of filling on each wrapper.",
            "Roll tightly and seal edges with water.",
            "Heat oil in a deep pan.",
            "Fry lumpia until golden brown and crispy.",
            "Drain on paper towels and serve with sweet chili sauce."
        ],
        history: "Lumpia is the Filipino version of spring rolls, influenced by Chinese immigrants who settled in the Philippines. 'Lumpia Shanghai' specifically refers to the meat-filled fried version, named after Shanghai, China. Over time, Filipinos have created countless variations including fresh lumpia (with vegetables), and it has become a staple at every Filipino gathering, from casual merienda to formal celebrations."
    },
    inasal: {
        title: "Chicken Inasal",
        region: "Visayas",
        image: "../Images/inasal.jpg",
        ingredients: [
            "1 whole chicken, cut into pieces",
            "1/2 cup calamansi juice",
            "1/4 cup vinegar",
            "6 cloves garlic, crushed",
            "2 stalks lemongrass, chopped",
            "2 tbsp annatto oil",
            "2 tbsp brown sugar",
            "Salt and pepper to taste"
        ],
        steps: [
            "Combine calamansi juice, vinegar, garlic, lemongrass, and sugar.",
            "Marinate chicken for at least 4 hours or overnight.",
            "Prepare charcoal grill and heat until medium-hot.",
            "Brush chicken with annatto oil.",
            "Grill chicken, turning and basting frequently.",
            "Cook for 30-40 minutes until fully cooked.",
            "Serve with rice and chicken oil dipping sauce."
        ],
        history: "Chicken Inasal originated in Bacolod City, Negros Occidental, and has become one of the most popular grilled chicken dishes in the Philippines. The word 'inasal' means 'grilled' in Hiligaynon. What makes it special is the marinade of calamansi, lemongrass, and annatto, which gives it a distinctive tangy-sweet flavor and bright orange color. Street vendors and restaurants across the Visayas region have their own secret recipes passed down through families."
    },
    binignit: {
        title: "Binignit",
        region: "Visayas",
        image: "../Images/binignit.jpg",
        ingredients: [
            "1 cup purple yam, cubed",
            "1 cup sweet potato, cubed",
            "1 cup taro root, cubed",
            "1 cup saba bananas, sliced",
            "1/2 cup tapioca pearls",
            "1/2 cup jackfruit strips",
            "3 cups coconut milk",
            "1 cup water",
            "3/4 cup brown sugar"
        ],
        steps: [
            "Boil water and cook tapioca pearls until translucent.",
            "Add purple yam, sweet potato, and taro, cook until soft.",
            "Add coconut milk and bring to a gentle simmer.",
            "Add saba bananas and jackfruit.",
            "Stir in brown sugar and cook for 10 minutes.",
            "Simmer until thick and creamy.",
            "Serve warm or cold."
        ],
        history: "Binignit, also known as Ginataang Halo-Halo, is a traditional Visayan dessert soup typically prepared during Holy Week. The dish showcases the abundance of root crops and tropical fruits in the Visayas region. Its name comes from the Cebuano word 'binignit,' meaning 'something boiled in coconut milk.' The sweet, creamy combination of ingredients makes it a comforting treat that represents the resourcefulness and creativity of Filipino cooking."
    },
    "tiyula-itum": {
        title: "Tiyula Itum",
        region: "Mindanao",
        image: "../Images/tiyula-itum.jpg",
        ingredients: [
            "1 kg beef, cubed",
            "3 cups burnt coconut (meat)",
            "5 cups water",
            "5 cloves garlic, minced",
            "1 onion, sliced",
            "2 inches ginger, sliced",
            "3 pcs chili peppers",
            "Turmeric powder",
            "Salt to taste",
            "Spring onions for garnish"
        ],
        steps: [
            "Burn fresh coconut meat until completely black.",
            "Grind burnt coconut into powder or paste.",
            "Boil beef in water until tender.",
            "Add burnt coconut, creating the black color.",
            "Add garlic, onions, ginger, and turmeric.",
            "Season with salt and add chili peppers.",
            "Simmer for 30 minutes until flavors meld.",
            "Garnish with spring onions and serve hot."
        ],
        history: "Tiyula Itum is a unique dish from the Tausug people of Sulu in Mindanao. The name means 'black soup' in Tausug, referring to its distinctive dark color from burnt coconut. This dish showcases the Islamic culinary traditions in the southern Philippines, where beef is preferred over pork. The complex preparation and bold flavors make it a special dish served during celebrations and important gatherings in Tausug communities."
    },
    pianggang: {
        title: "Pianggang Manok",
        region: "Mindanao",
        image: "../Images/pianggang.jpg",
        ingredients: [
            "1 whole chicken, cut into pieces",
            "2 cups grated coconut, toasted",
            "5 cloves garlic, minced",
            "1 onion, chopped",
            "2 inches ginger, minced",
            "2 pcs chili peppers",
            "1 tbsp turmeric powder",
            "1/4 cup calamansi juice",
            "Salt to taste",
            "Banana leaves"
        ],
        steps: [
            "Toast grated coconut until dark brown, then grind.",
            "Mix ground coconut with turmeric, garlic, ginger, and calamansi.",
            "Coat chicken pieces with the coconut mixture.",
            "Wrap each piece in banana leaves.",
            "Grill over charcoal for 30-40 minutes.",
            "Turn occasionally until cooked through.",
            "Unwrap and serve with steamed rice."
        ],
        history: "Pianggang Manok is a traditional Tausug dish from Mindanao, particularly popular in the provinces of Sulu and Tawi-Tawi. The name 'pianggang' refers to the grilling method used. What makes this dish unique is the burnt coconut coating, which gives it a distinctive smoky flavor and dark appearance. The use of turmeric and wrapped grilling in banana leaves shows the strong Southeast Asian influences in Mindanao's Islamic culinary traditions."
    },
    sinuglaw: {
        title: "Sinuglaw",
        region: "Mindanao",
        image: "../Images/sinuglaw.jpg",
        ingredients: [
            "500g fresh tuna, cubed",
            "300g pork belly, grilled and sliced",
            "1/2 cup vinegar",
            "1/4 cup calamansi juice",
            "3 cloves garlic, minced",
            "1 onion, chopped",
            "2 inches ginger, julienned",
            "2 chili peppers, sliced",
            "Salt and pepper to taste"
        ],
        steps: [
            "Grill pork belly until crispy, then slice into bite-sized pieces.",
            "Mix fresh tuna cubes with vinegar and calamansi juice.",
            "Add garlic, onions, ginger, and chili peppers.",
            "Season with salt and pepper.",
            "Add grilled pork belly to the tuna mixture.",
            "Mix well and let marinate for 10 minutes.",
            "Serve immediately as an appetizer."
        ],
        history: "Sinuglaw is a fusion dish that combines 'sinugba' (grilled) and 'kinilaw' (ceviche), representing the creativity of Mindanaoan cuisine. This dish perfectly showcases the bounty of both land and sea in Mindanao, combining the smoky flavor of grilled pork with the freshness of raw tuna marinated in citrus. It's a popular appetizer in the Visayas and Mindanao regions, often enjoyed with cold drinks during gatherings."
    }
};

// Get dish ID from URL
const urlParams = new URLSearchParams(window.location.search);
const dishId = urlParams.get('dish');

// Load recipe data
if (dishId && recipeData[dishId]) {
    const dish = recipeData[dishId];

    // Populate recipe details
    document.getElementById('dishTitle').textContent = dish.title;
    document.getElementById('dishRegion').textContent = dish.region;
    document.getElementById('dishImage').src = dish.image;
    document.getElementById('dishImage').alt = dish.title;

    // Populate ingredients
    const ingredientsList = document.getElementById('ingredientsList');
    dish.ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        li.textContent = ingredient;
        ingredientsList.appendChild(li);
    });

    // Populate steps
    const stepsList = document.getElementById('stepsList');
    dish.steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        stepsList.appendChild(li);
    });

    // Populate history
    document.getElementById('dishHistory').textContent = dish.history;

    // Update page title
    document.title = `${dish.title} | Kain Tayo`;
} else {
    // If no valid dish, redirect to regions page
    window.location.href = 'regions.html';
}

// Favorites functionality
const favoriteBtn = document.getElementById('favoriteBtn');
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Check if current dish is already favorited
if (favorites.includes(dishId)) {
    favoriteBtn.classList.add('favorited');
    favoriteBtn.innerHTML = '<i class="bi bi-star-fill"></i> Remove from Favorites';
}

// Toggle favorite
favoriteBtn.addEventListener('click', () => {
    if (favorites.includes(dishId)) {
        // Remove from favorites
        favorites = favorites.filter(id => id !== dishId);
        favoriteBtn.classList.remove('favorited');
        favoriteBtn.innerHTML = '<i class="bi bi-star"></i> Add to Favorites';
    } else {
        // Add to favorites
        favorites.push(dishId);
        favoriteBtn.classList.add('favorited');
        favoriteBtn.innerHTML = '<i class="bi bi-star-fill"></i> Remove from Favorites';
    }

    // Save to localStorage
    localStorage.setItem('favorites', JSON.stringify(favorites));
});

// Fade-in animation
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});