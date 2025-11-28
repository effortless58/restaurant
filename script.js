// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            // Animate hamburger
            const spans = hamburger.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-menu li a').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                
                // Reset hamburger animation
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Cart System
    let cart = [];

    // Load cart from localStorage
    function loadCart() {
        const savedCart = localStorage.getItem('motivlab_cart');
        if (savedCart) {
            try {
                cart = JSON.parse(savedCart);
                updateCartBadge();
            } catch (e) {
                console.error('Error loading cart:', e);
                cart = [];
            }
        }
    }

    // Save cart to localStorage
    function saveCart() {
        localStorage.setItem('motivlab_cart', JSON.stringify(cart));
        updateCartBadge();
    }

    // Update cart badge
    function updateCartBadge() {
        const badge = document.querySelector('.cart-icon .badge');
        if (badge) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            badge.textContent = totalItems;
            badge.style.display = totalItems > 0 ? 'inline-block' : 'none';
        }
    }

    // Add to cart function
    function addToCart(itemName, itemPrice, itemImage) {
        // Check if item already exists in cart
        const existingItem = cart.find(item => item.name === itemName);
        
        if (existingItem) {
            existingItem.quantity += 1;
            showAlert(`${itemName} quantity updated in cart!`, 'success');
        } else {
            cart.push({
                name: itemName,
                price: itemPrice,
                image: itemImage || '🍽️',
                quantity: 1
            });
            showAlert(`${itemName} added to cart!`, 'success');
        }
        
        saveCart();
    }

    // Add to order buttons - Main menu items
    const addToOrderBtns = document.querySelectorAll('.add-to-order');
    addToOrderBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const itemCard = this.closest('.menu-item');
            if (itemCard) {
                const itemName = itemCard.querySelector('h3').textContent.trim();
                const itemPrice = itemCard.querySelector('.price').textContent.trim();
                const itemImage = itemCard.querySelector('.menu-image') ? 
                    itemCard.querySelector('.menu-image').textContent.trim() : '🍽️';
                
                addToCart(itemName, itemPrice, itemImage);
            }
        });
    });

    // Add to cart buttons - Special items
    const addBtns = document.querySelectorAll('.add-btn');
    addBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const itemCard = this.closest('.special-card');
            if (itemCard) {
                const itemName = itemCard.querySelector('h3').textContent.trim();
                const itemPrice = itemCard.querySelector('.price').textContent.trim();
                const itemImage = itemCard.querySelector('.special-image') ? 
                    itemCard.querySelector('.special-image').textContent.trim() : '🍽️';
                
                addToCart(itemName, itemPrice, itemImage);
            }
        });
    });

    // Initialize cart on page load
    loadCart();

    // Menu Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuCategories = document.querySelectorAll('.menu-category');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');

                const category = this.getAttribute('data-category');

                // Show/hide menu categories
                menuCategories.forEach(cat => {
                    if (category === 'all') {
                        cat.style.display = 'block';
                    } else {
                        const catType = cat.getAttribute('data-category');
                        if (catType === category) {
                            cat.style.display = 'block';
                        } else {
                            cat.style.display = 'none';
                        }
                    }
                });
            });
        });
    }

    // Gallery Filter
    const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (galleryFilterBtns.length > 0) {
        galleryFilterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                galleryFilterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                const filter = this.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    if (filter === 'all') {
                        item.style.display = 'block';
                    } else {
                        const itemCategory = item.getAttribute('data-category');
                        if (itemCategory === filter) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    }
                });
            });
        });
    }

    // Contact Form
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Validate fields
            if (!name || !email || !phone || !subject || !message) {
                showAlert('Please fill in all required fields', 'error');
                return;
            }
            
            // Simulate form submission
            showAlert('Thank you! Your message has been sent successfully. We will get back to you soon.', 'success');
            contactForm.reset();
        });
    }

    // Alert System
    function showAlert(message, type) {
        // Remove any existing alerts
        const existingAlerts = document.querySelectorAll('.custom-alert');
        existingAlerts.forEach(alert => alert.remove());

        const alertDiv = document.createElement('div');
        alertDiv.className = `custom-alert alert-${type}`;
        alertDiv.innerHTML = `
            <span>${message}</span>
            <button class="alert-close" onclick="this.parentElement.remove()">×</button>
        `;
        
        // Add styles inline to ensure they work
        alertDiv.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 10000;
            max-width: 350px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideInRight 0.3s ease;
            font-size: 14px;
        `;

        if (type === 'success') {
            alertDiv.style.backgroundColor = '#d4edda';
            alertDiv.style.color = '#155724';
            alertDiv.style.border = '1px solid #c3e6cb';
        } else if (type === 'error') {
            alertDiv.style.backgroundColor = '#f8d7da';
            alertDiv.style.color = '#721c24';
            alertDiv.style.border = '1px solid #f5c6cb';
        } else {
            alertDiv.style.backgroundColor = '#d1ecf1';
            alertDiv.style.color = '#0c5460';
            alertDiv.style.border = '1px solid #bee5eb';
        }

        const closeBtn = alertDiv.querySelector('.alert-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: inherit;
            padding: 0;
            line-height: 1;
        `;
        
        document.body.appendChild(alertDiv);
        
        setTimeout(() => {
            alertDiv.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => alertDiv.remove(), 300);
        }, 3000);
    }

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Countdown Timer (for flash sales)
    function updateTimer() {
        const timeBoxes = document.querySelectorAll('.time-box');
        if (timeBoxes.length === 0) return;
        
        let hours = 5;
        let minutes = 23;
        let seconds = 47;
        
        setInterval(() => {
            seconds--;
            
            if (seconds < 0) {
                seconds = 59;
                minutes--;
            }
            
            if (minutes < 0) {
                minutes = 59;
                hours--;
            }
            
            if (hours < 0) {
                hours = 23;
                minutes = 59;
                seconds = 59;
            }
            
            if (timeBoxes[0]) timeBoxes[0].textContent = String(hours).padStart(2, '0');
            if (timeBoxes[1]) timeBoxes[1].textContent = String(minutes).padStart(2, '0');
            if (timeBoxes[2]) timeBoxes[2].textContent = String(seconds).padStart(2, '0');
        }, 1000);
    }

    updateTimer();

    console.log('MotivLab Restaurant - Website Loaded Successfully!');
    console.log('Cart items:', cart.length);

}); // End of DOMContentLoaded