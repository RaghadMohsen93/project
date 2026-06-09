
        // Products Data
        const productsData = [
            {
                id: 1,
                name: "NFINIARC cube Gaming Desktop CPU",
                category: "computers",
                price: 6999,
                image: "<img src='images/pc.jpg' alt='Office Productivity' class='product-img' />",
                specs: ["Intel Core i7 Processor", "16GB DDR4 RAM", "1TB NVMe SSD", "NVIDIA RTX 4070 8GB", "Windows 11 Pro", "Liquid Cooling System"],
                description: "High-performance gaming desktop built with cutting-edge components for the ultimate gaming experience. Perfect for gamers and content creators who demand the best performance."
            },
            {
                id: 2,
                name: "lenovo ideacenter ALO computer",
                category: "computers",
                price: 2699,
                image: "<img src='images/lov.jpg' alt='Office Productivity' class='product-img' />",
                specs: ["Intel Core i5 Processor", "8GB LPDDR4 RAM", "512GB SSD", "14\" FHD IPS Display", "Thunderbolt 4", "Windows 11 Home"],
                description: "Sleek and powerful laptop designed for professionals on the go. Combines performance with portability in a premium aluminum chassis."
            },
            {
                id: 3,
                name: "iphone 17 Pro max",
                category: "phones",
                price: 9699,
                image: "<img src='images/photo_iphone.jpg' alt='Office Productivity' class='product-img' />",
                specs: ["6.7\" Super Retina XDR Display", "A16 Bionic Chip", "256GB Storage", "Triple 12MP Camera System", "5G Connectivity", "Face ID"],
                description: "Flagship smartphone with advanced camera system and powerful performance. Experience the future of mobile technology in your hands."
            },
            {
                id: 4,
                name: "Samsung Galaxy S24 Ultra",
                category: "phones",
                price: 2999,
                image: "<img src='images/photo_sum.jpg' alt='Office Productivity' class='product-img' />",
                specs: ["6.2\" LCD Display", "128GB Storage", "Dual Camera System", "4G LTE", "5000mAh Battery", "Android 15"],
                description: "Affordable smartphone that doesn't compromise on essential features. Perfect for everyday use with excellent battery life."
            },
            {
                id: 5,
                name: "Mechanical Keyboard",
                category: "accessories",
                price: 89.99,
                image: "<img src='images/key.jpg' alt='Office Productivity' class='product-img' />",
                specs: ["Cherry MX Blue Switches", "RGB Backlit", "USB-C Connectivity", "Aluminum Frame", "N-Key Rollover", "Detachable Cable"],
                description: "Premium mechanical keyboard with tactile feedback and customizable RGB lighting. Ideal for typing enthusiasts and gamers."
            },
            {
                id: 6,
                name: "Wireless Mouse Pro",
                category: "accessories",
                price: 49.99,
                image: "<img src='images/mouse.jpg' alt='Office Productivity' class='product-img' />",
                specs: ["Wireless 2.4GHz & Bluetooth", "16000 DPI Sensor", "Ergonomic Design", "6 Programmable Buttons", "50-hour Battery", "Lightweight Construction"],
                description: "High-precision wireless gaming mouse with ergonomic design and customizable buttons for optimal comfort and performance."
            },
            {
                id: 7,
                name: "Photo Editor Suite",
                category: "software",
                price: 199.99,
                image: "<img src='images/e.jpg' alt='Office Productivity' class='product-img' />",
                specs: ["Lifetime License", "AI-Powered Tools", "4K Video Support", "RAW File Processing", "Layer-based Editing", "Cross-Platform"],
                description: "Professional photo editing software suite with AI-powered tools for photographers and digital artists. Unlimited creative possibilities."
            },
            {
                id: 8,
                name: "Office Productivity",
                category: "software",
                price: 149.99,
                image: "<img src='images/office.jpg' alt='Office Productivity' class='product-img' />",
                specs: ["1 Year Subscription", "Word, Excel, PowerPoint", "1TB Cloud Storage", "Multi-Device Support", "Real-time Collaboration", "Premium Templates"],
                description: "Complete office suite for home and business with cloud storage and collaboration features. Stay productive anywhere."
            },
            {
                id: 9,
                name: "Operating System Pro",
                category: "system",
                price: 199.99,
                image: "<img src='images/microsoft.jpg' alt='Office Productivity' class='product-img' />",
                specs: ["64-bit Architecture", "Enhanced Security Features", "Regular Updates", "Virtualization Support", "BitLocker Encryption", "Remote Desktop"],
                description: "Latest operating system with enhanced security features and performance improvements. Built for modern computing needs."
            },
            {
                id: 10,
                name: "Antivirus Ultimate",
                category: "system",
                price: 79.99,
                image: "<img src='images/AVG.webp' alt='Office Productivity' class='product-img' />",
                specs: ["1 Year License", "Real-time Protection", "Firewall", "VPN Included", "Password Manager", "Parental Controls"],
                description: "Comprehensive antivirus and security solution with VPN and privacy protection features. Keep your devices safe from threats."
            }
        ];

        // Global State
        let currentPage = 'home';
        let currentProductId = null;
        let currentCategory = null;

        // DOM Elements
        const pages = document.querySelectorAll('.page');
        const navLinks = document.querySelectorAll('.nav-link');
        const themeToggle = document.querySelector('.theme-toggle');
        const themeIcon = document.querySelector('.theme-icon');
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navMenu = document.querySelector('nav ul');
        const cartBadge = document.querySelector('.cart-badge');
        const cartBtn = document.querySelector('.cart-btn');

        // Initialize the application
        function init() {
            // Set up event listeners
            setupEventListeners();
            
            // Initialize theme
            initTheme();
            
            // Initialize cart badge
            updateCartBadge();
            
            // Show home page
            showPage('home');
        }

        // Set up event listeners
        function setupEventListeners() {
            // Navigation
            document.querySelectorAll('.nav-link, .logo, .cart-btn, .btn[data-page]').forEach(element => {
                element.addEventListener('click', (e) => {
                    e.preventDefault();
                    const page = element.getAttribute('data-page');
                    const category = element.getAttribute('data-category');
                    
                    if (page) {
                        if (category) {
                            showPage(page, { category: category });
                        } else {
                            showPage(page);
                        }
                    }
                });
            });

            // Category cards
            document.querySelectorAll('.category-card').forEach(card => {
                card.addEventListener('click', () => {
                    const page = card.getAttribute('data-page');
                    const category = card.getAttribute('data-category');
                    showPage(page, { category: category });
                });
            });

            // Theme toggle
            themeToggle.addEventListener('click', toggleTheme);

            // Mobile menu
            mobileMenuBtn.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });

            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('nav') && !e.target.closest('.mobile-menu-btn')) {
                    navMenu.classList.remove('active');
                }
            });

            // Performance meter
            window.addEventListener('load', () => {
                const loadTime = performance.now();
                console.log(`Page loaded in ${loadTime} milliseconds`);
            });
        }

        // Initialize theme
        function initTheme() {
            const savedTheme = localStorage.getItem('theme') || 'light';
            document.body.classList.toggle('dark-mode', savedTheme === 'dark');
            themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
        }

        // Toggle theme
        function toggleTheme() {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            themeIcon.textContent = isDark ? '☀️' : '🌙';
        }

        // Show page
        function showPage(pageName, options = {}) {
            // Hide all pages
            pages.forEach(page => {
                page.classList.remove('active');
            });

            // Update navigation
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-page') === pageName) {
                    link.classList.add('active');
                }
            });

            // Show selected page
            const targetPage = document.getElementById(pageName);
            if (targetPage) {
                targetPage.classList.add('active');
                currentPage = pageName;

                // Update page content based on page type
                switch(pageName) {
                    case 'products':
                        if (options.category) {
                            document.getElementById('categoryFilter').value = options.category;
                            currentCategory = options.category;
                        }
                        displayProducts();
                        break;
                    case 'product-detail':
                        if (options.productId) {
                            displayProductDetails(options.productId);
                        }
                        break;
                    case 'cart':
                        displayCartItems();
                        break;
                }

                // Close mobile menu
                navMenu.classList.remove('active');
            } else {
                // Show 404 page if page doesn't exist
                document.getElementById('404').classList.add('active');
            }
        }

        // Display products
        function displayProducts() {
            const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
            const category = document.getElementById('categoryFilter')?.value || 'all';

            const filteredProducts = productsData.filter(product => {
                const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                                    product.description.toLowerCase().includes(searchTerm);
                const matchesCategory = category === 'all' || product.category === category;
                return matchesSearch && matchesCategory;
            });

            const productsGrid = document.getElementById('productsGrid');
            if (productsGrid) {
                productsGrid.innerHTML = '';

                filteredProducts.forEach(product => {
                    const productCard = document.createElement('div');
                    productCard.className = 'product-card';
                    productCard.innerHTML = `
                        <div class="product-image">${product.image}</div>
                        <div class="product-content">
                            <h3 class="product-title">${product.name}</h3>
                            <div class="product-specs">${product.specs.join(', ')}</div>
                            <div class="product-price">$${product.price}</div>
                            <div class="product-actions">
                                <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
                                <button class="btn btn-outline" onclick="viewProduct(${product.id})">View Details</button>
                            </div>
                        </div>
                    `;
                    productsGrid.appendChild(productCard);
                });
            }

            // Set up event listeners for filters
            const searchInput = document.getElementById('searchInput');
            const categoryFilter = document.getElementById('categoryFilter');

            if (searchInput && categoryFilter) {
                searchInput.oninput = displayProducts;
                categoryFilter.onchange = displayProducts;
            }
        }

        // View product details
        function viewProduct(productId) {
            currentProductId = productId;
            showPage('product-detail', { productId: productId });
        }

        // Display product details
        function displayProductDetails(productId) {
            const product = productsData.find(p => p.id === productId);
            
            if (!product) {
                showPage('404');
                return;
            }

            // Update product details
            document.getElementById('productName').textContent = product.name;
            document.getElementById('productTitle').textContent = product.name;
            document.getElementById('productPrice').textContent = `$${product.price}`;
            document.getElementById('productDescription').textContent = product.description;
            document.getElementById('productImage').innerHTML = product.image;

            // Update specifications
            const specsList = document.getElementById('productSpecs');
            if (specsList) {
                specsList.innerHTML = '';
                product.specs.forEach(spec => {
                    const li = document.createElement('li');
                    li.textContent = spec;
                    specsList.appendChild(li);
                });
            }

            // Set up add to cart button
            const addToCartBtn = document.getElementById('addToCartBtn');
            if (addToCartBtn) {
                addToCartBtn.onclick = () => addToCart(productId);
            }

            // Set up wishlist button
            const addToWishlistBtn = document.getElementById('addToWishlistBtn');
            if (addToWishlistBtn) {
                addToWishlistBtn.onclick = () => addToWishlist(productId);
            }

            // Display related products
            displayRelatedProducts(product.category, product.id);
        }

        // Display related products
        function displayRelatedProducts(category, currentProductId) {
            const relatedProducts = productsData.filter(p => 
                p.category === category && p.id !== currentProductId
            ).slice(0, 4);

            const relatedGrid = document.getElementById('relatedProducts');
            if (relatedGrid) {
                relatedGrid.innerHTML = '';

                relatedProducts.forEach(product => {
                    const card = document.createElement('div');
                    card.className = 'related-card';
                    card.onclick = () => viewProduct(product.id);
                    card.innerHTML = `
                        <div class="related-image">${product.image}</div>
                        <h3>${product.name}</h3>
                        <div class="product-price">$${product.price}</div>
                    `;
                    relatedGrid.appendChild(card);
                });
            }
        }

        // Add to cart
        function addToCart(productId) {
            const product = productsData.find(p => p.id === productId);
            
            if (!product) return;

            const cart = getCart();
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartBadge();

            // Add animation
            const button = event.target;
            button.classList.add('add-to-cart-animation');
            setTimeout(() => {
                button.classList.remove('add-to-cart-animation');
            }, 500);
        }

        // Add to wishlist
        function addToWishlist(productId) {
            const product = productsData.find(p => p.id === productId);
            
            if (!product) return;

            const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
            const existingItem = wishlist.find(item => item.id === productId);

            if (!existingItem) {
                wishlist.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image
                });
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
                alert(`${product.name} added to wishlist!`);
            } else {
                alert(`${product.name} is already in your wishlist!`);
            }
        }

        // Get cart from localStorage
        function getCart() {
            return JSON.parse(localStorage.getItem('cart')) || [];
        }

        // Update cart badge
        function updateCartBadge() {
            const cart = getCart();
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartBadge.textContent = totalItems;
        }

        // Display cart items
        function displayCartItems() {
            const cart = getCart();
            const cartItems = document.getElementById('cartItems');

            if (!cartItems) return;

            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <div class="icon">🛒</div>
                        <h2>Your cart is empty</h2>
                        <p>Add some products to your cart to see them here.</p>
                        <button class="btn" data-page="products" style="margin-top: 2rem;">Start Shopping</button>
                    </div>
                `;
                
                // Add event listener to the button
                const startShoppingBtn = cartItems.querySelector('.btn');
                if (startShoppingBtn) {
                    startShoppingBtn.addEventListener('click', () => showPage('products'));
                }
                
                updateSummary(0);
                return;
            }

            let itemsHTML = '';
            let subtotal = 0;

            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;

                itemsHTML += `
                    <div class="cart-item">
                        <div class="item-image">${item.image}</div>
                        <div class="item-details">
                            <h3>${item.name}</h3>
                            <div class="item-price">$${item.price}</div>
                        </div>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                        <div class="item-total">$${itemTotal.toFixed(2)}</div>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})" aria-label="Remove item">🗑️</button>
                    </div>
                `;
            });

            cartItems.innerHTML = itemsHTML;
            updateSummary(subtotal);
            
            // Set up shipping options
            document.querySelectorAll('input[name="shipping"]').forEach(radio => {
                radio.addEventListener('change', () => {
                    const cart = getCart();
                    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                    updateSummary(subtotal);
                });
            });
            
            // Set up checkout button
            const checkoutBtn = document.getElementById('checkoutBtn');
            if (checkoutBtn) {
                checkoutBtn.onclick = checkout;
            }
        }

        // Update cart summary
        function updateSummary(subtotal) {
            const taxRate = 0.05;
            const tax = subtotal * taxRate;
            
            // Get selected shipping
            const shippingOption = document.querySelector('input[name="shipping"]:checked');
            let shipping = parseFloat(shippingOption?.value || 4.99);
            
            // Free shipping for orders over $50
            if (subtotal >= 50 && shippingOption?.id === 'free') {
                shipping = 0;
            }

            const total = subtotal + tax + shipping;

            document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
            document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
            document.getElementById('total').textContent = `$${total.toFixed(2)}`;
        }

        // Update quantity
        function updateQuantity(productId, newQuantity) {
            if (newQuantity < 1) {
                removeFromCart(productId);
                return;
            }

            const cart = getCart();
            const item = cart.find(item => item.id === productId);
            
            if (item) {
                item.quantity = newQuantity;
                localStorage.setItem('cart', JSON.stringify(cart));
                displayCartItems();
                updateCartBadge();
            }
        }

        // Remove from cart
        function removeFromCart(productId) {
            const cart = getCart().filter(item => item.id !== productId);
            localStorage.setItem('cart', JSON.stringify(cart));
            displayCartItems();
            updateCartBadge();
        }

        // Checkout
        function checkout() {
            const cart = getCart();
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            alert('Thank you for your order! This is a demo store.');
            localStorage.removeItem('cart');
            displayCartItems();
            updateCartBadge();
        }

        // Contact form handling
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    subject: document.getElementById('subject').value,
                    message: document.getElementById('message').value
                };

                // In a real application, you would send this data to a server
                console.log('Form submitted:', formData);
                
                // Show success message
                alert('Thank you for your message! We will get back to you soon.');
                
                // Reset form
                this.reset();
            });
        }

        // Initialize the application
        window.onload = init;
