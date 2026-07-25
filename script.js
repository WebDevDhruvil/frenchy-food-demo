/* ==========================================================================
   John Marcos Pizza - Main JavaScript
   Matches HTML Elements:
   - #mobile-toggle, #nav-menu, .nav-link
   - #menu-grid, #category-tabs (.tab-btn)
   - #cart-toggle, #cart-close, #cart-drawer, #cart-overlay
   - #cart-items, #cart-count, #cart-subtotal, #cart-total, #checkout-btn
   ========================================================================== */

// --- 1. Menu Dataset ---
const menuItems = [
    {
        id: "p1",
        name: "Marcos Special Pepperoni",
        category: "pizza",
        price: 349,
        description: "Loaded with extra spicy pepperoni slices, rich mozzarella & hot chilli oils.",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "p2",
        name: "Classic Paneer Tikka Pizza",
        category: "pizza",
        price: 299,
        description: "Tender marinated paneer cubes, crunchy onion, bell pepper & Indian spice blend.",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "p3",
        name: "Four Cheese Margherita",
        category: "pizza",
        price: 279,
        description: "Blend of Mozzarella, Cheddar, Parmesan & Fresh Basil with rich Italian sauce.",
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "b1",
        name: "Crispy Veg Supreme Burger",
        category: "burger",
        price: 129,
        description: "Crispy potato herb patty, layered with melted cheddar slice, lettuce & mayo.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "b2",
        name: "Smoky Barbecue Cheese Burger",
        category: "burger",
        price: 169,
        description: "Char-grilled patty glazed with smoky BBQ sauce, jalapenos & fried onions.",
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "pa1",
        name: "Creamy Alfredo Penne",
        category: "pasta",
        price: 219,
        description: "Penne pasta tossed in rich butter parmesan cream sauce with garlic & herbs.",
        image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281288?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "pa2",
        name: "Spicy Arrabbiata Red Pasta",
        category: "pasta",
        price: 199,
        description: "Penne cooked in spicy tomato garlic chili sauce topped with fresh basil leaves.",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "gb1",
        name: "Cheesy Garlic Breadsticks",
        category: "garlic-bread",
        price: 149,
        description: "Freshly baked dough brushed with garlic butter & loaded with melted mozzarella.",
        image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "bv1",
        name: "Cold Coffee Shake",
        category: "beverages",
        price: 99,
        description: "Thick creamy blended espresso shake topped with cocoa powder.",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "d1",
        name: "Warm Choco Lava Cake",
        category: "desserts",
        price: 119,
        description: "Decadent dark chocolate cake with a molten oozing chocolate center.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"
    }
];

// --- 2. Shopping Cart State ---
let cart = JSON.parse(localStorage.getItem('jm_pizza_cart')) || [];

// --- 3. DOM Elements Selection ---
const menuGrid = document.getElementById('menu-grid');
const categoryTabs = document.getElementById('category-tabs');
const cartToggle = document.getElementById('cart-toggle');
const cartClose = document.getElementById('cart-close');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountBadge = document.getElementById('cart-count');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');

// --- 4. Application Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSmoothScrolling();
    initMenuFilter();
    initLocationButtons();
    renderMenu('all');
    updateCartUI();
    initCartDrawer();
    initCheckout();
});

// --- 5. Mobile Menu Toggle ---
function initMobileMenu() {
    if (!mobileToggle || !navMenu) return;

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        }
    });

    // Close menu when clicking any navigation link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-xmark');
            }
        });
    });
}

// --- 6. Smooth Scrolling ---
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 70; // Height of fixed header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// --- 7. Menu Category Filter & Rendering ---
function initMenuFilter() {
    if (!categoryTabs) return;

    categoryTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-btn')) {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            const category = e.target.getAttribute('data-category');
            renderMenu(category);
        }
    });
}

function renderMenu(category) {
    if (!menuGrid) return;
    menuGrid.innerHTML = '';

    const filteredItems = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);

    filteredItems.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'menu-card';
        itemCard.innerHTML = `
            <div class="menu-card-img">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="menu-card-body">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="menu-card-footer">
                    <span class="menu-card-price">₹${item.price}</span>
                    <button class="btn btn-sm btn-primary add-to-cart-btn" data-id="${item.id}">
                        <i class="fa-solid fa-plus"></i> Add
                    </button>
                </div>
            </div>
        `;
        menuGrid.appendChild(itemCard);
    });

    // Attach event listeners to newly created "Add" buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            addToCart(id);
        });
    });
}

// --- 8. Cart Functionality ---
function addToCart(id) {
    const product = menuItems.find(p => p.id === id);
    if (!product) return;

    const existingIndex = cart.findIndex(item => item.id === id);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveAndRefreshCart();
    openCart();
}

function updateQuantity(id, delta) {
    const index = cart.findIndex(item => item.id === id);
    if (index > -1) {
        cart[index].quantity += delta;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
    }
    saveAndRefreshCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveAndRefreshCart();
}

function saveAndRefreshCart() {
    localStorage.setItem('jm_pizza_cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    // 1. Update Cart Counter
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountBadge) {
        cartCountBadge.textContent = totalCount;
    }

    // 2. Render Items inside Cart Drawer
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-msg">
                <i class="fa-solid fa-pizza-slice"></i>
                <p>Your cart is empty.</p>
                <small>Add delicious items from our menu!</small>
            </div>
        `;
    } else {
        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">₹${item.price * item.quantity}</span>
                    <div class="cart-item-controls">
                        <button class="qty-btn minus-btn" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn plus-btn" data-id="${item.id}">+</button>
                        <button class="remove-item remove-btn" data-id="${item.id}" title="Remove item">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });

        // Delegate Quantity and Delete Buttons Events
        cartItemsContainer.querySelectorAll('.minus-btn').forEach(btn => {
            btn.addEventListener('click', () => updateQuantity(btn.getAttribute('data-id'), -1));
        });
        cartItemsContainer.querySelectorAll('.plus-btn').forEach(btn => {
            btn.addEventListener('click', () => updateQuantity(btn.getAttribute('data-id'), 1));
        });
        cartItemsContainer.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', () => removeFromCart(btn.getAttribute('data-id')));
        });
    }

    // 3. Update Totals
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartSubtotal) cartSubtotal.textContent = `₹${total}`;
    if (cartTotal) cartTotal.textContent = `₹${total}`;
}

// --- 9. Cart Drawer Actions ---
function initCartDrawer() {
    if (cartToggle) cartToggle.addEventListener('click', openCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
}

function openCart() {
    if (cartDrawer) cartDrawer.classList.add('active');
    if (cartOverlay) cartOverlay.classList.add('active');
}

function closeCart() {
    if (cartDrawer) cartDrawer.classList.remove('active');
    if (cartOverlay) cartOverlay.classList.remove('active');
}

// --- 10. WhatsApp Checkout & Order Button ---
function initCheckout() {
    if (!checkoutBtn) return;

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Your cart is empty! Add some items before ordering.");
            return;
        }

        const whatsappNumber = "919876543210"; // Replace with real restaurant phone number
        let message = "🍕 *NEW ORDER - John Marcos Pizza*\n\n";

        cart.forEach((item, index) => {
            message += `${index + 1}. *${item.name}* x ${item.quantity} = ₹${item.price * item.quantity}\n`;
        });

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        message += `\n💰 *Total Amount:* ₹${total}\n\n`;
        message += "📍 *Delivery Details:*\nName: \nAddress: \nBranch Preference: [Mansa / Palanpur]\n";

        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    });
}

// --- 11. Location Buttons Handler ---
function initLocationButtons() {
    const branchButtons = document.querySelectorAll('.branch-card .btn');
    branchButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Ensure links open cleanly in a new tab if they are Google Maps links
            const href = btn.getAttribute('href');
            if (href && href.startsWith('http')) {
                btn.setAttribute('target', '_blank');
                btn.setAttribute('rel', 'noopener noreferrer');
            }
        });
    });
}
