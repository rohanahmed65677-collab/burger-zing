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
        setTimeout(() => {
            preloader.classList.add('hidden');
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

    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') &&
            !navLinks.contains(e.target) &&
            !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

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
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observeElement(el, 'visible', 0.15));

    const menuCards = document.querySelectorAll('.menu-card');
    menuCards.forEach(card => observeElement(card, 'visible', 0.1));

    const menuCategories = document.querySelectorAll('.menu-category');
    menuCategories.forEach((cat, i) => {
        observeElement(cat, 'visible', 0.1);
        cat.style.transitionDelay = `${i * 0.15}s`;
    });

    const reviewCards = document.querySelectorAll('.review-card');
    reviewCards.forEach(card => observeElement(card, 'visible', 0.1));

    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }, { passive: true });
    }
}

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
// 5. ANIMATED COUNTER
// ============================================================
function initAnimatedCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));
}

function animateCounter(element, duration = 2000) {
    const target = parseInt(element.dataset.target, 10);
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(eased * target);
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
    // ===== STARTERS =====
    {
        id: 1,
        name: 'Crispy Zinger Wings',
        description: '6 pieces of golden-fried chicken wings tossed in your choice of buffalo, BBQ, or honey garlic sauce. Served with ranch dip.',
        price: 12,
        badge: 'Bestseller',
        emoji: '🍗',
        category: 'Starters',
        image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'Loaded Nachos Supreme',
        description: 'Crispy tortilla chips topped with melted cheddar, jalapeños, black beans, sour cream, salsa, and fresh guacamole.',
        price: 14,
        badge: 'Popular',
        emoji: '🧀',
        category: 'Starters',
        image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'Spicy Chicken Tacos',
        description: 'Three soft-shell tacos filled with spicy shredded chicken, pico de gallo, shredded lettuce, and a lime crema drizzle.',
        price: 13,
        badge: 'Spicy',
        emoji: '🌮',
        category: 'Starters',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 4,
        name: 'Onion Ring Stack',
        description: 'Beer-battered onion rings fried golden and stacked high. Served with smoky chipotle dipping sauce.',
        price: 9,
        badge: 'New',
        emoji: '🧅',
        category: 'Starters',
        image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 5,
        name: 'Garlic Breadsticks',
        description: 'Freshly baked breadsticks brushed with garlic butter, sprinkled with parmesan, and served with marinara sauce.',
        price: 8,
        badge: 'Veggie',
        emoji: '🥖',
        category: 'Starters',
        image: 'https://images.unsplash.com/photo-1574085733277-851d9d856a3a?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 6,
        name: 'Mozzarella Sticks',
        description: 'Crispy breaded mozzarella sticks fried to perfection. Served with warm marinara dipping sauce.',
        price: 10,
        badge: 'Popular',
        emoji: '🫕',
        category: 'Starters',
        image: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?q=80&w=600&auto=format&fit=crop'
    },

    // ===== MAINS — BURGERS =====
    {
        id: 7,
        name: 'Classic Zinger Burger',
        description: 'Crispy chicken fillet, fresh lettuce, creamy mayo, and our signature Zing sauce in a toasted sesame bun.',
        price: 16,
        badge: 'Bestseller',
        emoji: '🍔',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 8,
        name: 'Double Zinger Tower',
        description: 'Two crispy chicken fillets stacked with melted cheddar, jalapeños, smoky bacon, and Zing sauce on a brioche bun.',
        price: 20,
        badge: 'Premium',
        emoji: '🍔',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 9,
        name: 'Smoked BBQ Brisket Burger',
        description: 'Smoked beef brisket patty with tangy BBQ sauce, crispy onion rings, cheddar, and house ranch dressing.',
        price: 21,
        badge: 'Popular',
        emoji: '🥩',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 10,
        name: 'Mushroom Swiss Melt',
        description: 'Sautéed wild mushrooms, melted Swiss cheese, garlic aioli, arugula, and a juicy angus beef patty on a sesame bun.',
        price: 19,
        badge: 'Premium',
        emoji: '🧀',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 11,
        name: 'Spicy Dynamite Chicken',
        description: 'Crispy chicken breast coated in dynamite sauce with pepper jack cheese, jalapeños, lettuce, and cool ranch.',
        price: 17,
        badge: 'Spicy',
        emoji: '🔥',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13040?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 12,
        name: 'Veggie Garden Burger',
        description: 'Plant-based patty with roasted red peppers, fresh avocado, spinach, hummus, and balsamic glaze on a whole wheat bun.',
        price: 15,
        badge: 'Veggie',
        emoji: '🥬',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=600&auto=format&fit=crop'
    },

    // ===== MAINS — PIZZA =====
    {
        id: 13,
        name: 'Pepperoni Supreme Pizza',
        description: 'Hand-tossed pizza loaded with pepperoni, mozzarella, marinara sauce, and Italian herbs. Classic perfection!',
        price: 22,
        badge: 'Bestseller',
        emoji: '🍕',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 14,
        name: 'BBQ Chicken Ranch Pizza',
        description: 'Grilled chicken, tangy BBQ sauce, red onions, bell peppers, and a drizzle of ranch on a crispy thin crust.',
        price: 24,
        badge: 'Popular',
        emoji: '🍗',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1566843972142-a7fcb70decf5?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 15,
        name: 'Margherita Fresca',
        description: 'Traditional Neapolitan pizza with fresh mozzarella, vine-ripened tomatoes, basil, and extra virgin olive oil.',
        price: 18,
        badge: 'Veggie',
        emoji: '🌿',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop'
    },

    // ===== MAINS — BROAST =====
    {
        id: 16,
        name: 'Classic Broast Bucket',
        description: '8 pieces of golden, crispy broast chicken — marinated in 12 secret spices and pressure-fried to perfection.',
        price: 26,
        badge: 'Bestseller',
        emoji: '🍗',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 17,
        name: 'Spicy Wings Feast',
        description: '10 fiery hot chicken wings glazed in our signature sriracha-honey sauce. Served with celery and blue cheese dip.',
        price: 18,
        badge: 'Hot',
        emoji: '🌶️',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 18,
        name: 'Zing Combo Box',
        description: '2 pieces of broast chicken, crispy fries, coleslaw, garlic mayo, and a soft bun. The complete meal experience!',
        price: 22,
        badge: 'Combo',
        emoji: '📦',
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=600&auto=format&fit=crop'
    },

    // ===== DESSERTS =====
    {
        id: 19,
        name: 'Zing Signature Shake',
        description: 'Thick and creamy vanilla milkshake blended with caramel, crushed Oreos, and topped with whipped cream and a cherry.',
        price: 10,
        badge: 'Bestseller',
        emoji: '🥤',
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 20,
        name: 'Chocolate Explosion',
        description: 'Rich chocolate milkshake with fudge, chocolate chips, and a mountain of whipped cream with chocolate drizzle.',
        price: 11,
        badge: 'Popular',
        emoji: '🍫',
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 21,
        name: 'Berry Blast Lemonade',
        description: 'Refreshing homemade lemonade with fresh strawberries, blueberries, and a hint of mint. Ice cold and zesty!',
        price: 8,
        badge: 'Refreshing',
        emoji: '🍓',
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 22,
        name: 'Warm Brownie Sundae',
        description: 'Warm fudge brownie topped with vanilla ice cream, hot fudge sauce, whipped cream, and a sprinkle of nuts.',
        price: 12,
        badge: 'Premium',
        emoji: '🍨',
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 23,
        name: 'Mango Tango Smoothie',
        description: 'Creamy mango and banana smoothie blended with yogurt and a touch of honey. Tropical refreshment in every sip!',
        price: 9,
        badge: 'New',
        emoji: '🥭',
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 24,
        name: 'Churro Bites & Dip',
        description: 'Cinnamon-sugar churro bites served warm with a side of rich chocolate ganache and salted caramel dipping sauce.',
        price: 10,
        badge: 'New',
        emoji: '🫘',
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=600&auto=format&fit=crop'
    },

    // ===== DRINKS =====
    {
        id: 25,
        name: 'Iced Caramel Latte',
        description: 'Smooth espresso over ice with creamy milk and sweet caramel syrup. The perfect pick-me-up any time of day.',
        price: 8,
        badge: 'Premium',
        emoji: '☕',
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 26,
        name: 'Fresh Orange Juice',
        description: 'Freshly squeezed orange juice served over ice. Pure, natural, and bursting with vitamin C.',
        price: 6,
        badge: 'Veggie',
        emoji: '🍊',
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1610971133668-7f8e6c58c34d?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 27,
        name: 'Classic Cola Float',
        description: 'Ice-cold cola with a scoop of vanilla ice cream, topped with whipped cream and a cherry. Nostalgic delight!',
        price: 7,
        badge: 'Popular',
        emoji: '🥤',
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 28,
        name: 'Berry Iced Tea',
        description: 'House-brewed iced tea infused with mixed berries, a sprig of fresh mint, and a wedge of lemon.',
        price: 6,
        badge: 'Refreshing',
        emoji: '🫐',
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=600&auto=format&fit=crop'
    }
];

// ============================================================
// 8. RENDER MENU (with category sections)
// ============================================================
function initMenuRendering() {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;

    // Group items by category
    const categories = {};
    menuItems.forEach(item => {
        if (!categories[item.category]) {
            categories[item.category] = [];
        }
        categories[item.category].push(item);
    });

    // Define category display order
    const categoryOrder = ['Starters', 'Mains', 'Desserts', 'Drinks'];
    const categoryEmojis = {
        'Starters': '🥗',
        'Mains': '🍽️',
        'Desserts': '🍨',
        'Drinks': '🥤'
    };

    let html = '';

    categoryOrder.forEach(category => {
        if (!categories[category]) return;
        const catEmoji = categoryEmojis[category] || '🍽️';

        html += `<div class="menu-category fade-in">
            <div class="menu-category-header">
                <span class="menu-category-icon">${catEmoji}</span>
                <h3 class="menu-category-title">${category}</h3>
                <span class="menu-category-count">${categories[category].length} items</span>
            </div>
            <div class="menu-category-grid">`;

        categories[category].forEach(item => {
            html += `
                <div class="menu-card">
                    <div class="menu-card-image">
                        <img src="${item.image}" alt="${item.name}" loading="lazy">
                        <div class="menu-card-badge">${item.badge}</div>
                        <div class="menu-card-emoji">${item.emoji}</div>
                    </div>
                    <div class="menu-card-body">
                        <h3>${item.name}</h3>
                        <p class="desc">${item.description}</p>
                        <div class="menu-card-footer">
                            <span class="menu-card-price">$${item.price}</span>
                            <button class="menu-card-btn" data-id="${item.id}">Add to Cart</button>
                        </div>
                    </div>
                </div>`;
        });

        html += `</div></div>`;
    });

    menuGrid.innerHTML = html;

    // Attach event listeners
    menuGrid.querySelectorAll('.menu-card-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id, 10);
            const item = menuItems.find(m => m.id === id);
            if (item) {
                addToCart(item, this);
            }
        });
    });

    // Re-run scroll observer for newly added elements
    const newMenuCards = document.querySelectorAll('.menu-card');
    newMenuCards.forEach(card => observeElement(card, 'visible', 0.1));

    const newCategories = document.querySelectorAll('.menu-category');
    newCategories.forEach((cat, i) => {
        observeElement(cat, 'visible', 0.1);
        cat.style.transitionDelay = `${i * 0.15}s`;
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
        text: '"The Zinger Tower Burger is absolutely incredible! The layers of flavor are perfectly balanced. I\'ve never tasted anything quite like it. A solid 10/10!"',
        stars: 5
    },
    {
        id: 2,
        name: 'Marcus Chen',
        title: 'Regular Customer',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop',
        text: '"I\'ve been coming here since they opened. The consistency is amazing — every single time, the food is hot, fresh, and packed with flavor. Highly recommend the Smoked BBQ Brisket!"',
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

function addToCart(item, btn) {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCartBadge();
    showToast(`${item.name} added to cart! 🎉`);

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

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartBadge();
    renderCartItems();
}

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

function getCartCount() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;

    const count = getCartCount();
    badge.textContent = count;

    badge.classList.remove('pulse');
    void badge.offsetWidth;
    badge.classList.add('pulse');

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
                <p class="cart-empty-sub">Add some delicious food!</p>
            </div>
        `;
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';

    cartBody.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span class="cart-item-img">${item.emoji}</span>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price * item.quantity}</div>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn minus" data-id="${item.id}" data-delta="-1">−</button>
                <span class="qty-num">${item.quantity}</span>
                <button class="qty-btn plus" data-id="${item.id}" data-delta="1">+</button>
            </div>
        </div>
    `).join('');

    cartTotal.textContent = `$${getCartTotal()}`;

    cartBody.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id, 10);
            const delta = parseInt(this.dataset.delta, 10);
            updateQuantity(id, delta);
        });
    });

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