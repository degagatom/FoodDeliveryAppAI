// Global variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let restaurants = [];
let currentRestaurant = null;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    loadRestaurants();
    updateCartCount();
    setupEventListeners();
    
    // Page-specific initialization
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'index':
            initializeHomePage();
            break;
        case 'restaurant':
            initializeRestaurantPage();
            break;
        case 'cart':
            initializeCartPage();
            break;
        case 'checkout':
            initializeCheckoutPage();
            break;
        case 'login':
        case 'signup':
            initializeAuthPage();
            break;
    }
}

// Get current page
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().split('.')[0];
    return page;
}

// Load restaurants data
async function loadRestaurants() {
    try {
        const response = await fetch('data/restaurants.json');
        restaurants = await response.json();
    } catch (error) {
        console.error('Error loading restaurants:', error);
        // Fallback data
        restaurants = getFallbackRestaurants();
    }
}

// Fallback restaurants data
function getFallbackRestaurants() {
    return [
        {
            id: 1,
            name: "Pizza Palace",
            cuisine: "Italian",
            rating: 4.5,
            deliveryTime: "25-35 min",
            deliveryFee: 2.99,
            image: "🍕",
            description: "Authentic Italian pizza made with fresh ingredients",
            menu: {
                "Pizza": [
                    { id: 1, name: "Margherita Pizza", description: "Fresh mozzarella, tomato sauce, basil", price: 12.99 },
                    { id: 2, name: "Pepperoni Pizza", description: "Pepperoni, mozzarella, tomato sauce", price: 14.99 },
                    { id: 3, name: "Quattro Stagioni", description: "Artichokes, mushrooms, ham, olives", price: 16.99 }
                ],
                "Appetizers": [
                    { id: 4, name: "Garlic Bread", description: "Fresh bread with garlic butter", price: 6.99 },
                    { id: 5, name: "Caesar Salad", description: "Romaine lettuce, parmesan, croutons", price: 8.99 }
                ]
            }
        },
        {
            id: 2,
            name: "Burger Barn",
            cuisine: "American",
            rating: 4.3,
            deliveryTime: "20-30 min",
            deliveryFee: 1.99,
            image: "🍔",
            description: "Juicy burgers and crispy fries",
            menu: {
                "Burgers": [
                    { id: 6, name: "Classic Burger", description: "Beef patty, lettuce, tomato, onion", price: 9.99 },
                    { id: 7, name: "Cheeseburger", description: "Beef patty, cheese, lettuce, tomato", price: 10.99 },
                    { id: 8, name: "Bacon Burger", description: "Beef patty, bacon, cheese, BBQ sauce", price: 12.99 }
                ],
                "Sides": [
                    { id: 9, name: "French Fries", description: "Crispy golden fries", price: 4.99 },
                    { id: 10, name: "Onion Rings", description: "Crispy battered onion rings", price: 5.99 }
                ]
            }
        },
        {
            id: 3,
            name: "Sushi Zen",
            cuisine: "Japanese",
            rating: 4.7,
            deliveryTime: "30-40 min",
            deliveryFee: 3.99,
            image: "🍣",
            description: "Fresh sushi and traditional Japanese dishes",
            menu: {
                "Sushi": [
                    { id: 11, name: "California Roll", description: "Crab, avocado, cucumber", price: 8.99 },
                    { id: 12, name: "Salmon Roll", description: "Fresh salmon, rice, seaweed", price: 9.99 },
                    { id: 13, name: "Dragon Roll", description: "Eel, avocado, cucumber", price: 11.99 }
                ],
                "Soups": [
                    { id: 14, name: "Miso Soup", description: "Traditional Japanese soup", price: 3.99 },
                    { id: 15, name: "Ramen", description: "Noodles in rich broth", price: 12.99 }
                ]
            }
        },
        {
            id: 4,
            name: "Taco Fiesta",
            cuisine: "Mexican",
            rating: 4.4,
            deliveryTime: "15-25 min",
            deliveryFee: 2.49,
            image: "🌮",
            description: "Authentic Mexican tacos and burritos",
            menu: {
                "Tacos": [
                    { id: 16, name: "Chicken Tacos", description: "Grilled chicken, lettuce, tomato", price: 7.99 },
                    { id: 17, name: "Beef Tacos", description: "Seasoned beef, cheese, salsa", price: 8.99 },
                    { id: 18, name: "Fish Tacos", description: "Grilled fish, cabbage, lime", price: 9.99 }
                ],
                "Burritos": [
                    { id: 19, name: "Bean Burrito", description: "Refried beans, rice, cheese", price: 6.99 },
                    { id: 20, name: "Chicken Burrito", description: "Grilled chicken, rice, beans", price: 8.99 }
                ]
            }
        },
        {
            id: 5,
            name: "Healthy Bites",
            cuisine: "Healthy",
            rating: 4.6,
            deliveryTime: "20-30 min",
            deliveryFee: 2.99,
            image: "🥗",
            description: "Fresh salads and healthy meals",
            menu: {
                "Salads": [
                    { id: 21, name: "Caesar Salad", description: "Romaine, parmesan, croutons", price: 9.99 },
                    { id: 22, name: "Greek Salad", description: "Tomatoes, olives, feta cheese", price: 10.99 },
                    { id: 23, name: "Quinoa Bowl", description: "Quinoa, vegetables, tahini", price: 11.99 }
                ],
                "Smoothies": [
                    { id: 24, name: "Green Smoothie", description: "Spinach, banana, apple", price: 6.99 },
                    { id: 25, name: "Berry Smoothie", description: "Mixed berries, yogurt", price: 7.99 }
                ]
            }
        },
        {
            id: 6,
            name: "Dessert Dreams",
            cuisine: "Desserts",
            rating: 4.8,
            deliveryTime: "15-25 min",
            deliveryFee: 1.99,
            image: "🍰",
            description: "Sweet treats and desserts",
            menu: {
                "Cakes": [
                    { id: 26, name: "Chocolate Cake", description: "Rich chocolate cake", price: 5.99 },
                    { id: 27, name: "Cheesecake", description: "New York style cheesecake", price: 6.99 },
                    { id: 28, name: "Tiramisu", description: "Italian coffee dessert", price: 7.99 }
                ],
                "Ice Cream": [
                    { id: 29, name: "Vanilla Ice Cream", description: "Classic vanilla", price: 3.99 },
                    { id: 30, name: "Chocolate Ice Cream", description: "Rich chocolate", price: 3.99 }
                ]
            }
        }
    ];
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }
    
    // Category filters
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(item => {
        item.addEventListener('click', () => handleCategoryFilter(item.dataset.category));
    });
    
    // Cart sidebar
    const closeCartBtn = document.getElementById('close-cart');
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', closeCartSidebar);
    }
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            window.location.href = 'checkout.php';
        });
    }
    
    // Proceed to checkout
    const proceedCheckoutBtn = document.getElementById('proceed-checkout');
    if (proceedCheckoutBtn) {
        proceedCheckoutBtn.addEventListener('click', () => {
            window.location.href = 'checkout.php';
        });
    }
    
    // Password toggle
    const passwordToggles = document.querySelectorAll('.password-toggle');
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', togglePasswordVisibility);
    });
}

// Initialize Home Page
function initializeHomePage() {
    displayRestaurants(restaurants);
}

// Initialize Restaurant Page
function initializeRestaurantPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const restaurantId = parseInt(urlParams.get('id'));
    
    if (restaurantId) {
        currentRestaurant = restaurants.find(r => r.id === restaurantId);
        if (currentRestaurant) {
            displayRestaurantDetails(currentRestaurant);
            displayMenuItems(currentRestaurant);
        } else {
            // Redirect to home if restaurant not found
            window.location.href = 'index.html';
        }
    } else {
        // Redirect to home if no ID provided
        window.location.href = 'index.html';
    }
}

// Initialize Cart Page
function initializeCartPage() {
    displayCartItems();
}

// Initialize Checkout Page
function initializeCheckoutPage() {
    loadCartForCheckout();
}

// Initialize Auth Page
function initializeAuthPage() {
    // Auth page specific initialization if needed
}

// Display restaurants
function displayRestaurants(restaurantsToShow) {
    const restaurantGrid = document.getElementById('restaurant-grid');
    if (!restaurantGrid) return;
    
    restaurantGrid.innerHTML = '';
    
    restaurantsToShow.forEach(restaurant => {
        const restaurantCard = createRestaurantCard(restaurant);
        restaurantGrid.appendChild(restaurantCard);
    });
}

// Create restaurant card
function createRestaurantCard(restaurant) {
    const card = document.createElement('div');
    card.className = 'restaurant-card';
    card.onclick = () => openRestaurant(restaurant.id);
    
    card.innerHTML = `
        <div class="restaurant-image">
            ${restaurant.image}
        </div>
        <div class="restaurant-info">
            <h3 class="restaurant-name">${restaurant.name}</h3>
            <p class="restaurant-cuisine">${restaurant.cuisine}</p>
            <div class="restaurant-rating">
                <div class="rating-stars">${'★'.repeat(Math.floor(restaurant.rating))}</div>
                <span class="rating-text">${restaurant.rating} (${Math.floor(Math.random() * 100) + 50} reviews)</span>
            </div>
            <div class="restaurant-delivery">
                <span>${restaurant.deliveryTime}</span>
                <span>$${restaurant.deliveryFee} delivery</span>
            </div>
        </div>
    `;
    
    return card;
}

// Open restaurant page
function openRestaurant(restaurantId) {
    window.location.href = `restaurant.html?id=${restaurantId}`;
}

// Display restaurant details
function displayRestaurantDetails(restaurant) {
    const restaurantInfo = document.getElementById('restaurant-info');
    if (!restaurantInfo) return;
    
    restaurantInfo.innerHTML = `
        <div class="restaurant-info-header">
            <div class="restaurant-logo">
                ${restaurant.image}
            </div>
            <div class="restaurant-details">
                <h2>${restaurant.name}</h2>
                <div class="restaurant-meta">
                    <span><i class="fas fa-star"></i> ${restaurant.rating}</span>
                    <span><i class="fas fa-clock"></i> ${restaurant.deliveryTime}</span>
                    <span><i class="fas fa-truck"></i> $${restaurant.deliveryFee} delivery</span>
                </div>
                <p class="restaurant-description">${restaurant.description}</p>
            </div>
        </div>
    `;
}

// Display menu items
function displayMenuItems(restaurant) {
    const categoryTabs = document.getElementById('category-tabs');
    const menuItemsGrid = document.getElementById('menu-items-grid');
    
    if (!categoryTabs || !menuItemsGrid) return;
    
    // Create category tabs
    categoryTabs.innerHTML = '';
    Object.keys(restaurant.menu).forEach(category => {
        const tab = document.createElement('button');
        tab.className = 'category-tab';
        tab.textContent = category;
        tab.onclick = () => showMenuCategory(category, restaurant);
        categoryTabs.appendChild(tab);
    });
    
    // Show first category by default
    const firstCategory = Object.keys(restaurant.menu)[0];
    if (firstCategory) {
        showMenuCategory(firstCategory, restaurant);
    }
}

// Show menu category
function showMenuCategory(category, restaurant) {
    const categoryTabs = document.querySelectorAll('.category-tab');
    const menuItemsGrid = document.getElementById('menu-items-grid');
    
    // Update active tab
    categoryTabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    // Display menu items
    menuItemsGrid.innerHTML = '';
    restaurant.menu[category].forEach(item => {
        const menuItem = createMenuItem(item, restaurant);
        menuItemsGrid.appendChild(menuItem);
    });
}

// Create menu item
function createMenuItem(item, restaurant) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    
    const cartItem = cart.find(cartItem => cartItem.id === item.id);
    const quantity = cartItem ? cartItem.quantity : 0;
    
    menuItem.innerHTML = `
        <div class="menu-item-image">
            ${restaurant.image}
        </div>
        <div class="menu-item-info">
            <h4 class="menu-item-name">${item.name}</h4>
            <p class="menu-item-description">${item.description}</p>
            <p class="menu-item-price">$${item.price.toFixed(2)}</p>
        </div>
        <div class="menu-item-actions">
            ${quantity > 0 ? `
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${quantity - 1})">-</button>
                    <span class="quantity-display">${quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${quantity + 1})">+</button>
                </div>
            ` : ''}
            <button class="add-to-cart-btn" onclick="addToCart(${item.id}, '${item.name}', ${item.price}, '${restaurant.image}')">
                ${quantity > 0 ? 'Update Cart' : 'Add to Cart'}
            </button>
        </div>
    `;
    
    return menuItem;
}

// Add to cart
function addToCart(itemId, itemName, price, image) {
    const existingItem = cart.find(item => item.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: itemId,
            name: itemName,
            price: price,
            image: image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    
    // Show cart sidebar
    showCartSidebar();
    
    // Update menu item display
    if (currentRestaurant) {
        displayMenuItems(currentRestaurant);
    }
}

// Update quantity
function updateQuantity(itemId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(itemId);
    } else {
        const item = cart.find(item => item.id === itemId);
        if (item) {
            item.quantity = newQuantity;
            saveCart();
            updateCartCount();
            
            // Update menu item display
            if (currentRestaurant) {
                displayMenuItems(currentRestaurant);
            }
        }
    }
}

// Remove from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartCount();
    
    // Update menu item display
    if (currentRestaurant) {
        displayMenuItems(currentRestaurant);
    }
    
    // Update cart page if on cart page
    if (getCurrentPage() === 'cart') {
        displayCartItems();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart count
function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(element => {
        element.textContent = cartCount;
    });
}

// Show cart sidebar
function showCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (cartSidebar) {
        cartSidebar.classList.add('open');
        displayCartSidebarItems();
    }
}

// Close cart sidebar
function closeCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (cartSidebar) {
        cartSidebar.classList.remove('open');
    }
}

// Display cart sidebar items
function displayCartSidebarItems() {
    const cartItems = document.getElementById('cart-items');
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666;">Your cart is empty</p>';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <div class="cart-item-image">
                ${item.image}
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                <button class="remove-item-btn" onclick="removeFromCart(${item.id})">×</button>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Update cart total
    const cartTotal = document.getElementById('cart-total');
    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
    }
}

// Display cart items (for cart page)
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items-container');
    const emptyCart = document.getElementById('empty-cart');
    const cartSummary = document.getElementById('cart-summary');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartSummary) cartSummary.textContent = '0 items in your cart';
        return;
    }
    
    cartItemsContainer.style.display = 'block';
    if (emptyCart) emptyCart.style.display = 'none';
    
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item-large';
        
        cartItem.innerHTML = `
            <div class="cart-item-image-large">
                ${item.image}
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-name-large">${item.name}</h4>
                <p class="cart-item-description">Delicious ${item.name.toLowerCase()}</p>
                <p class="cart-item-price-large">$${item.price.toFixed(2)} each</p>
            </div>
            <div class="cart-item-controls-large">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Update summary
    updateCartSummary();
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 2.99;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + deliveryFee + tax;
    
    const subtotalElement = document.getElementById('subtotal');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');
    const cartSummary = document.getElementById('cart-summary');
    
    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (taxElement) taxElement.textContent = `$${tax.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
    if (cartSummary) cartSummary.textContent = `${cart.reduce((sum, item) => sum + item.quantity, 0)} items in your cart`;
}

// Load cart for checkout
function loadCartForCheckout() {
    const orderItemsSummary = document.getElementById('order-items-summary');
    const orderSubtotal = document.getElementById('order-subtotal');
    const orderTax = document.getElementById('order-tax');
    const orderTotal = document.getElementById('order-total');
    const orderItemsInput = document.getElementById('order-items');
    const totalAmountInput = document.getElementById('total-amount');
    
    if (!orderItemsSummary) return;
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    orderItemsSummary.innerHTML = '';
    
    cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        orderItemsSummary.appendChild(orderItem);
    });
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 2.99;
    const tax = subtotal * 0.08;
    const total = subtotal + deliveryFee + tax;
    
    if (orderSubtotal) orderSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (orderTax) orderTax.textContent = `$${tax.toFixed(2)}`;
    if (orderTotal) orderTotal.textContent = `$${total.toFixed(2)}`;
    
    if (orderItemsInput) orderItemsInput.value = JSON.stringify(cart);
    if (totalAmountInput) totalAmountInput.value = total.toFixed(2);
}

// Handle search
function handleSearch() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.toLowerCase();
    
    if (searchTerm === '') {
        displayRestaurants(restaurants);
        return;
    }
    
    const filteredRestaurants = restaurants.filter(restaurant => 
        restaurant.name.toLowerCase().includes(searchTerm) ||
        restaurant.cuisine.toLowerCase().includes(searchTerm) ||
        restaurant.description.toLowerCase().includes(searchTerm)
    );
    
    displayRestaurants(filteredRestaurants);
}

// Handle category filter
function handleCategoryFilter(category) {
    const filteredRestaurants = restaurants.filter(restaurant => 
        restaurant.cuisine.toLowerCase() === category.toLowerCase()
    );
    
    displayRestaurants(filteredRestaurants);
    
    // Scroll to restaurants section
    const restaurantsSection = document.querySelector('.restaurants');
    if (restaurantsSection) {
        restaurantsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Toggle password visibility
function togglePasswordVisibility(event) {
    const button = event.target;
    const input = button.parentElement.querySelector('input');
    
    if (input.type === 'password') {
        input.type = 'text';
        button.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        input.type = 'password';
        button.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

// Close cart sidebar when clicking outside
document.addEventListener('click', function(event) {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartBtn = document.querySelector('.nav-link[href="cart.html"]');
    
    if (cartSidebar && cartSidebar.classList.contains('open')) {
        if (!cartSidebar.contains(event.target) && !cartBtn.contains(event.target)) {
            closeCartSidebar();
        }
    }
});

// Prevent cart sidebar from closing when clicking inside it
document.addEventListener('click', function(event) {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (cartSidebar && cartSidebar.contains(event.target)) {
        event.stopPropagation();
    }
});

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form validation helpers
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// Utility functions
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function formatTime(minutes) {
    return `${minutes} min`;
}

// Export functions for global access
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.showCartSidebar = showCartSidebar;
window.closeCartSidebar = closeCartSidebar;
window.toggleMobileMenu = toggleMobileMenu;
