/* ============================================================
   BURGER ZING — Gourmet Fast Food | Complete JavaScript
   ============================================================ */

'use strict';

// ============================================================
// 1. PRELOADER
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Wait for the progress bar animation to finish, then hide preloader
        setTimeout(() => {
            preloader.classList.add('hidden');
            // Enable body scroll
            document.body.style.overflow = '';
            initApp();
        }, 2000);
    }
});

// ============================================================
// 2. APPLICATION INITIALIZER
// ============================================================
function initApp() {
    initMobileMenu();
    initScrollAnimations();
    initAnimatedCounter();
    initActiveNav();
    initMenuRendering();
    initReviewsRendering();
    initCartSystem();
    initNewsletterForm();
    initSmoothScroll();
}

// ============================================================
// 3. MOBILE MENU
// ============================================================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (!hamburger || !navLinks) return;

    // Toggle menu
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close when a link is clicked
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') &&
            !navLinks.contains(e.target) &&
            !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ============================================================
// 4. SCROLL ANIMATIONS (Intersection Observer)
// ============================================================
function initScrollAnimations() {
    // Fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observeElement(el, 'visible', 0.15));

    // Menu cards
    const menuCards = document.querySelectorAll('.menu-card');
    menuCards.forEach(card => observeElement(card, 'visible', 0.1));

    // Review cards
    const reviewCards = document.querySelectorAll('.review-card');
    reviewCards.forEach(card => observeElement(card, 'visible', 0.1));

    // Navbar shrink on scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }, { passive: true });
    }
}

/**
 * Observe an element and add a CSS class when it enters the viewport
 * @param {Element} el - The element to observe
 * @param {string} className - Class to add when visible
 * @param {number} threshold - Intersection threshold
 */
function observeElement(el, className, threshold = 0.1) {
    if (!el) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add(className);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: threshold,
        rootMargin: '0px 0px -50px 0px'
    });

    observer.observe(el);
}

// ============================================================
// 5. ANIMATED COUNTER (Intersection Observer)
// ============================================================
function initAnimatedCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                animateCounter(target);
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));
}

/**
 * Animate a number from 0 to its data-target value
 * @param {Element} element - The element displaying the number
 * @param {number} duration - Animation duration in ms
 */
function animateCounter(element, duration = 2000) {
    const target = parseInt(element.dataset.target, 10);
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (ease-out cubic)
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(eased * target);

        // Format large numbers with commas
        element.textContent = currentValue.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target.toLocaleString();
        }
    }

    requestAnimationFrame(update);
}

// ============================================================
// 6. ACTIVE NAV LINK ON SCROLL
// ============================================================
function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollY >= sectionTop && scrollY < sectionBottom) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
}

// ============================================================
// 7. MENU DATA
// ============================================================
const menuItems = [
    // ===== BURGERS =====
    {
        id: 1,
        name: 'Zing Tower Burger',
        description: 'Triple-stacked beef patties, melted cheddar, caramelized onions, smoky bacon, and our signature Zing sauce on a brioche bun.',
        price: 500,
        badge: 'Bestseller',
        emoji: '🍔',
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'Smoked BBQ Burger',
        description: 'Smoked beef patty with tangy BBQ sauce, crispy onion rings, cheddar, and ranch dressing. A flavor explosion!',
        price: 500,
        badge: 'Popular',
        emoji: '🥩',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'Mushroom Swiss Melt',
        description: 'Sautéed wild mushrooms, melted Swiss cheese, garlic aioli, arugula, and a juicy beef patty on a toasted sesame bun.',
        price: 500,
        badge: 'Premium',
        emoji: '🧀',
        image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 4,
        name: 'Avocado Bacon Ranch',
        description: 'Fresh sliced avocado, crispy bacon, ranch dressing, lettuce, tomato, and a flame-grilled angus patty.',
        price: 500,
        badge: 'New',
        emoji: '🥑',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 5,
        name: 'Veggie Zen Burger',
        description: 'Plant-based patty, roasted red peppers, avocado, spinach, hummus, and balsamic glaze on a whole wheat bun.',
        price: 500,
        badge: 'Veggie',
        emoji: '🥬',
        image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 6,
        name: 'Crispy Chicken Burger',
        description: 'Crispy fried chicken fillet, lettuce, tomato, mayo, and pickles in a soft sesame bun. Crunch in every bite!',
        price: 500,
        badge: 'Popular',
        emoji: '🍗',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=600&auto=format&fit=crop'
    },

    // ===== FRIES =====
    {
        id: 7,
        name: 'Fiery Lava Fries',
        description: 'Crispy golden fries drenched in spicy sriracha mayo, jalapeños, melted pepper jack, and bacon bits.',
        price: 500,
        badge: 'Spicy',
        emoji: '🌶️',
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 8,
        name: 'Cheese Loaded Fries',
        description: 'Golden fries smothered in warm cheddar cheese sauce, sour cream, spring onions, and crispy bacon crumbles.',
        price: 500,
        badge: 'Cheesy',
        emoji: '🧀',
        image: 'https://images.unsplash.com/photo-1598679253543-6c4fb5ae0fdc?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 9,
        name: 'Garlic Parmesan Fries',
        description: 'Crispy fries tossed in garlic butter, parmesan cheese, fresh parsley, and a hint of lemon zest.',
        price: 500,
        badge: 'New',
        emoji: '🧄',
        image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=600&auto=format&fit=crop'
    },

    // ===== COLD DRINKS =====
    {
        id: 10,
        name: 'Zing Signature Shake',
        description: 'Thick and creamy vanilla milkshake blended with caramel, crushed Oreos, and topped with whipped cream.',
        price: 500,
        badge: 'Bestseller',
        emoji: '🥤',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 11,
        name: 'Chocolate Explosion',
        description: 'Rich chocolate milkshake with fudge, chocolate chips, and a mountain of whipped cream and chocolate drizzle.',
        price: 500,
        badge: 'Popular',
        emoji: '🍫',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 12,
        name: 'Berry Blast Lemonade',
        description: 'Refreshing homemade lemonade with fresh strawberries, blueberries, and a hint of mint. Ice cold!',
        price: 500,
        badge: 'Refreshing',
        emoji: '🍓',
        image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 13,
        name: 'Iced Caramel Latte',
        description: 'Smooth espresso over ice with creamy milk and sweet caramel syrup. The perfect pick-me-up.',
        price: 500,
        badge: 'Premium',
        emoji: '☕',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600&auto=format&fit=crop'
    },

    // ===== PIZZA =====
    {
        id: 14,
        name: 'Pepperoni Supreme Pizza',
        description: 'Hand-tossed pizza loaded with pepperoni, mozzarella, marinara sauce, and Italian herbs. Classic perfection!',
        price: 500,
        badge: 'Bestseller',
        emoji: '🍕',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 15,
        name: 'BBQ Chicken Ranch Pizza',
        description: 'Grilled chicken, tangy BBQ sauce, red onions, bell peppers, and a drizzle of ranch on a crispy crust.',
        price: 500,
        badge: 'Popular',
        emoji: '🍗',
        image: 'https://images.unsplash.com/photo-1566843972142-a7fcb70decf5?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 16,
        name: 'Margherita Fresh',
        description: 'Traditional Neapolitan pizza with fresh mozzarella, vine-ripened tomatoes, basil, and extra virgin olive oil.',
        price: 500,
        badge: 'Veggie',
        emoji: '🌿',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 17,
        name: 'Spicy BBQ Broast Pizza',
        description: 'Crispy broast pieces on a BBQ sauce base with mozzarella, jalapeños, and red chili flakes. Extra crispy!',
        price: 500,
        badge: 'Spicy',
        emoji: '🔥',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop'
    },

    // ===== BROAST =====
    {
        id: 18,
        name: 'Classic Broast Bucket',
        description: '8 pieces of golden, crispy broast chicken — marinated in 12 secret spices and pressure-fried to perfection.',
        price: 500,
        badge: 'Bestseller',
        emoji: '🍗',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 19,
        name: 'Spicy Wings Bucket',
        description: '10 fiery hot chicken wings glazed in our signature sriracha-honey sauce. Served with ranch dip.',
        price: 500,
        badge: 'Hot',
        emoji: '🌶️',
        image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 20,
        name: 'Broast Zing Box',
        description: '4 pieces of broast chicken, crispy fries, coleslaw, garlic mayo, and a soft bun. The complete meal!',
        price: 500,
        badge: 'Combo',
        emoji: '📦',
        image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 21,
        name: 'Popcorn Chicken Bucket',
        description: 'Bite-sized crispy chicken popcorn tossed in buffalo seasoning. Perfect for sharing!',
        price: 500,
        badge: 'Popular',
        emoji: '🐔',
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600&auto=format&fit=crop'
    },

    // ===== ROLLS =====
    {
        id: 22,
        name: 'Chicken Shawarma Roll',
        description: 'Spiced chicken shawarma wrapped in warm pita with garlic sauce, pickles, and fresh vegetables.',
        price: 500,
        badge: 'Popular',
        emoji: '🌯',
        image: 'https://images.unsplash.com/photo-1651052594685-e0f1b9b1781b?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 23,
        name: 'Beef Seekh Kebab Roll',
        description: 'Minced beef seekh kebab with mint chutney, onions, and green chilies wrapped in a flaky paratha.',
        price: 500,
        badge: 'Premium',
        emoji: '🥙',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 24,
        name: 'Crispy Chicken Roll',
        description: 'Crispy fried chicken strips with lettuce, mayo, and spicy sauce rolled in a soft tortilla wrap.',
        price: 500,
        badge: 'Bestseller',
        emoji: '🌮',
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 25,
        name: 'Veggie Kathi Roll',
        description: 'Mixed vegetable stir-fry with paneer, wrapped in paratha with tangy tamarind chutney and fresh coriander.',
        price: 500,
        badge: 'Veggie',
        emoji: '🥬',
        image: 'https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 26,
        name: 'Spicy Dynamite Roll',
        description: 'Crispy chicken tossed in dynamite sauce with jalapeños, wrapped in a tortilla with cheese and lettuce.',
        price: 500,
        badge: 'Spicy',
        emoji: '🌯',
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=600&auto=format&fit=crop'
    }
];

// ============================================================
// 8. RENDER MENU
// ============================================================
function initMenuRendering() {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;

    menuGrid.innerHTML = menuItems.map(item => `
        <div class="menu-card">
            <div class="menu-card-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="menu-card-badge">${item.badge}</span>
                <span class="menu-card-emoji">${item.emoji}</span>
            </div>
            <div class="menu-card-body">
                <h3>${item.name}</h3>
                <p class="desc">${item.description}</p>
                <div class="menu-card-footer">
                    <span class="menu-card-price">₹${item.price}</span>
                    <button class="menu-card-btn" data-id="${item.id}">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');

    // Attach event listeners after rendering
    menuGrid.querySelectorAll('.menu-card-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id, 10);
            const item = menuItems.find(m => m.id === id);
            if (item) {
                addToCart(item, this);
            }
        });
    });
}

// ============================================================
// 9. REVIEWS DATA
// ============================================================
const reviews = [
    {
        id: 1,
        name: 'Sarah Johnson',
        title: 'Food Blogger',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop',
        text: '"The Zing Tower Burger is absolutely incredible! The layers of flavor are perfectly balanced. I\'ve never tasted anything quite like it. A solid 10/10!"',
        stars: 5
    },
    {
        id: 2,
        name: 'Marcus Chen',
        title: 'Regular Customer',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop',
        text: '"I\'ve been coming here since they opened. The consistency is amazing — every single time, the food is hot, fresh, and packed with flavor. Highly recommend the Smoked BBQ Ring!"',
        stars: 5
    },
    {
        id: 3,
        name: 'Emily Rodriguez',
        title: 'Food Critic',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=120&auto=format&fit=crop',
        text: '"Burger Zing redefines fast food. The Mushroom Swiss Melt is gourmet quality at an affordable price. The service is fast, and the atmosphere is vibrant. A must-visit!"',
        stars: 5
    }
];

// ============================================================
// 10. RENDER REVIEWS
// ============================================================
function initReviewsRendering() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;

    reviewsGrid.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-stars">${'★'.repeat(review.stars)}${'☆'.repeat(5 - review.stars)}</div>
            <p class="review-text">${review.text}</p>
            <div class="review-author">
                <img src="${review.avatar}" alt="${review.name}" class="review-avatar" loading="lazy">
                <div>
                    <div class="review-name">${review.name}</div>
                    <div class="review-title">${review.title}</div>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================================
// 11. CART SYSTEM
// ============================================================
let cart = [];
let cartOpen = false;

/**
 * Add an item to the cart
 * @param {Object} item - Menu item to add
 * @param {Element} btn - The "Add to Cart" button that was clicked
 */
function addToCart(item, btn) {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCartBadge();
    showToast(`${item.name} added to cart! 🎉`);

    // Button feedback
    if (btn) {
        const originalText = btn.textContent;
        btn.textContent = '✓ Added';
        btn.classList.add('added');
        setTimeout(() => {
            btn.textContent = originalText;
            btn.classList.remove('added');
        }, 1500);
    }
}

/**
 * Remove an item from the cart
 * @param {number} id - Item ID to remove
 */
function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartBadge();
    renderCartItems();
}

/**
 * Update item quantity
 * @param {number} id - Item ID
 * @param {number} delta - Change in quantity (+1 or -1)
 */
function updateQuantity(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        updateCartBadge();
        renderCartItems();
    }
}

/**
 * Get the total number of items in the cart
 * @returns {number}
 */
function getCartCount() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * Get the total price of all items in the cart
 * @returns {number}
 */
function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

/**
 * Update the cart badge in the navbar
 */
function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;

    const count = getCartCount();
    badge.textContent = count;

    // Pulse animation
    badge.classList.remove('pulse');
    void badge.offsetWidth; // Force reflow
    badge.classList.add('pulse');

    // Show/hide badge
    badge.style.display = count > 0 ? 'flex' : 'none';
}

// ============================================================
// 12. CART MODAL
// ============================================================
function initCartSystem() {
    const cartBtn = document.getElementById('cartBtn');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');

    if (!cartBtn || !cartOverlay || !cartClose) return;

    cartBtn.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) closeCart();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cartOpen) closeCart();
    });
}

function openCart() {
    const overlay = document.getElementById('cartOverlay');
    if (!overlay) return;

    cartOpen = true;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCartItems();
}

function closeCart() {
    const overlay = document.getElementById('cartOverlay');
    if (!overlay) return;

    cartOpen = false;
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

function renderCartItems() {
    const cartBody = document.getElementById('cartBody');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');

    if (!cartBody || !cartFooter || !cartTotal) return;

    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="cart-empty">
                <span class="cart-empty-icon">🍔</span>
                <p>Your cart is empty</p>
                <p class="cart-empty-sub">Add some delicious burgers!</p>
            </div>
        `;
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';

    cartBody.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span class="cart-item-img">🍔</span>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price * item.quantity}</div>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn minus" data-id="${item.id}" data-delta="-1">−</button>
                <span class="qty-num">${item.quantity}</span>
                <button class="qty-btn plus" data-id="${item.id}" data-delta="1">+</button>
            </div>
        </div>
    `).join('');

    cartTotal.textContent = `₹${getCartTotal()}`;

    // Attach quantity button listeners
    cartBody.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id, 10);
            const delta = parseInt(this.dataset.delta, 10);
            updateQuantity(id, delta);
        });
    });

    // Attach checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout, { once: true });
    }
}

function handleCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty! Add some items first.');
        return;
    }

    closeCart();
    showToast('🎉 Order placed successfully! Thank you for choosing Burger Zing! Your food is being prepared.');
    cart = [];
    updateCartBadge();
}

// ============================================================
// 13. TOAST NOTIFICATION SYSTEM
// ============================================================
function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    // Remove after duration
    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => {
            if (toast.parentNode) toast.remove();
        }, 300);
    }, 3000);
}

// ============================================================
// 14. NEWSLETTER FORM
// ============================================================
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value.trim();

        if (!email) {
            showToast('Please enter a valid email address.');
            return;
        }

        showToast(`✅ Subscribed! Welcome to the Zing family! Check your inbox at ${email}`);
        form.reset();
    });
}

// ============================================================
// 15. SMOOTH SCROLL
// ============================================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#' || href === '') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navbarHeight = document.getElementById('navbar')?.offsetHeight || 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}