document.addEventListener('DOMContentLoaded', async () => {
    // === META PIXEL ===
    const META_PIXEL_ID = '2226261661268668';
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', META_PIXEL_ID);
    fbq('track', 'PageView');

    // Inyectar noscript de respaldo
    const noscript = document.createElement('noscript');
    const img = document.createElement('img');
    img.height = 1;
    img.width = 1;
    img.style.display = 'none';
    img.src = `https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`;
    noscript.appendChild(img);
    document.body.appendChild(noscript);

    if (typeof SITE_CONFIG === 'undefined') {
        console.error("SITE_CONFIG no está definido.");
        return;
    }
    let cfg = SITE_CONFIG;
    let sanityData = null;

    // Intentar consultar datos desde la API de Sanity CDN
    // Carga todos los documentos de contenido en una sola request eficiente
    try {
        const SANITY_BASE = 'https://v487s9li.apicdn.sanity.io/v2021-10-21/data/query/production';
        const query = encodeURIComponent(`{
            "settings": *[_type == "siteSettings"][0],
            "general": *[_type == "configuracionGeneral"][0],
            "inicio": *[_type == "paginaInicio"][0],
            "tarjetas": *[_type == "tarjetasGlobales"][0],
            "asesorias": *[_type == "paginaAsesorias"][0],
            "metodo": *[_type == "paginaMetodo"][0],
            "herramientas": *[_type == "paginaHerramientas"][0],
            "detras": *[_type == "paginaDetrasDeLab"][0]
        }`);
        const response = await fetch(`${SANITY_BASE}?query=${query}`);
        const result = await response.json();
        if (result && result.result) {
            const r = result.result;
            // Mantener compatibilidad con siteSettings legado
            sanityData = r.settings || {};
            // Mezclar datos del nuevo sistema modular
            if (r.general) Object.assign(sanityData, mapGeneral(r.general));
            if (r.inicio) Object.assign(sanityData, mapInicio(r.inicio));
            if (r.tarjetas) Object.assign(sanityData, mapTarjetasGlobales(r.tarjetas));
            if (r.asesorias) Object.assign(sanityData, mapAsesorias(r.asesorias));
            if (r.metodo) Object.assign(sanityData, mapMetodo(r.metodo));
            if (r.herramientas) Object.assign(sanityData, mapHerramientas(r.herramientas));
            if (r.detras) Object.assign(sanityData, mapDetrasDeLab(r.detras));
            mapSanityDataToConfig(cfg, sanityData);
        }
    } catch (error) {
        console.warn("No se pudo conectar con Sanity API (usando configuración local de config.js):", error);
    }

    // Register GSAP ScrollTrigger if available
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    injectNavbar(cfg);
    injectFooter(cfg);
    initCartSystem(cfg);
    injectProductBlocks(cfg);

    const path = window.location.pathname;
    const page = path.split("/").pop();

    if (page === "" || page === "index.html") {
        renderLanding(cfg);
        if (sanityData) {
            renderHomeBio(sanityData);
            // Aplicar hotspot a la imagen del hero de la home si existe
            const heroImg = document.querySelector('#hero img');
            if (heroImg && sanityData.heroImagen) {
                applySanityHotspot(heroImg, sanityData.heroImagen);
            }
            // Aplicar hotspot a la imagen de presentación del método
            const previewImg = document.querySelector('.metodo-preview-editorial img, .metodo-preview img');
            if (previewImg && sanityData.metodoPreviewImagen) {
                applySanityHotspot(previewImg, sanityData.metodoPreviewImagen);
            }
        }
    } else if (page === "metodo-lab.html") {
        renderMetodoLab(cfg);
        if (sanityData) {
            // Aplicar hero del método
            const heroTitle = document.querySelector('.hero-editorial .hero-bg-text-bottom');
            if (heroTitle && sanityData.metodoTituloHero) heroTitle.innerText = sanityData.metodoTituloHero;

            const heroImg = document.querySelector('.hero-editorial img');
            if (heroImg && sanityData.metodoImagenHero) {
                const url = getSanityImageUrl(sanityData.metodoImagenHero);
                if (url) {
                    heroImg.src = url;
                    applySanityHotspot(heroImg, sanityData.metodoImagenHero);
                }
            }
        }
    } else if (page === "asesorias.html") {
        renderAsesorias(cfg);
        if (sanityData) {
            renderAsesoriasPage(cfg, sanityData);
        }
    } else if (page === "quien-soy.html") {
        if (sanityData) {
            renderBioFromSanity(sanityData);
        }
    }

    initAccordions();
    initSelector();
    
    // Replace old scroll reveal with GSAP animations
    setTimeout(initGsapAnimations, 100);
});

function initGsapAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    // Header scroll effect
    const header = document.getElementById('main-header');
    if (header) {
        ScrollTrigger.create({
            start: 'top -50',
            onUpdate: self => {
                if (self.direction === 1) {
                    header.classList.add('scrolled');
                } else if (self.progress === 0) {
                    header.classList.remove('scrolled');
                }
            }
        });
    }


    // Fade in text elements sequentially
    gsap.utils.toArray('.gsap-fade-up').forEach(elem => {
        gsap.from(elem, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: elem,
                start: "top 85%",
                toggleActions: "play none none none"
            }
        });
    });

    // Staggered reveals (e.g., cards, blog grid)
    gsap.utils.toArray('.gsap-stagger-container').forEach(container => {
        const items = container.querySelectorAll('.gsap-stagger-item');
        gsap.from(items, {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: container,
                start: "top 80%",
                toggleActions: "play none none none"
            }
        });
    });
}

function applyTheme(themeId, temas) {
    const tema = temas.find(t => t.id === themeId);
    if (!tema) return;
    const root = document.documentElement;
    for (const [property, value] of Object.entries(tema.colores)) {
        root.style.setProperty(property, value);
    }
}

function injectNavbar(cfg) {
    const header = document.getElementById('main-header');
    if (!header) return;
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    
    const navLinks = cfg.navegacion.map(link => {
        if (link.submenu) {
            const submenuItems = link.submenu.map(sub => 
                `<li><a href="${sub.url}">${sub.nombre}</a></li>`
            ).join('');
            return `
                <li class="has-submenu">
                    <a href="${link.url}" class="dropdown-trigger">${link.nombre} ▾</a>
                    <ul class="dropdown-menu">
                        ${submenuItems}
                    </ul>
                </li>
            `;
        }
        return `<li><a href="${link.url}" class="${currentPath === link.url ? 'active' : ''}">${link.nombre}</a></li>`;
    }).join('') + `<li class="mobile-only-contact"><a href="${cfg.enlaces.whatsapp}" target="_blank" class="mobile-contact-btn">${cfg.contacto_cta}</a></li>`;

    header.innerHTML = `
        <a href="index.html" class="logo">
            <img src="${cfg.imagenes.logo_navbar}" alt="LAB Logo">
        </a>
        <nav>
            <ul id="nav-links">
                ${navLinks}
            </ul>
        </nav>
        <div style="display: flex; align-items: center; gap: 0.4rem;">
            <div class="header-right-actions" style="display: flex; align-items: center;">
                <a href="${cfg.enlaces.whatsapp}" class="btn desktop-contact-btn" style="padding: 0.7rem 1.8rem; font-size: 0.85rem;">${cfg.contacto_cta}</a>
                <button class="cart-nav-btn" id="cart-toggle-btn" aria-label="Ver carrito">
                    <svg class="cart-icon" viewBox="0 0 24 24">
                        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                    </svg>
                    <span class="cart-badge" id="cart-badge-count" style="display: none;">0</span>
                </button>
            </div>
            <button class="mobile-menu-btn" id="mobile-menu-btn">☰</button>
        </div>
    `;

    // Handle Mobile Menu toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navUl = document.getElementById('nav-links');
    if(mobileBtn && navUl) {
        mobileBtn.addEventListener('click', () => {
            navUl.classList.toggle('active');
        });
    }

    // Handle Mobile Submenu toggle click
    const dropdownTriggers = header.querySelectorAll('.dropdown-trigger');
    dropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            if (window.innerWidth <= 992) {
                e.preventDefault();
                const li = trigger.parentElement;
                li.classList.toggle('active-mobile-dropdown');
            }
        });
    });
}

// ==========================================================================
// LÓGICA DEL CARRITO DE COMPRAS (STRIPE / MERCADO PAGO INTEGRATION)
// ==========================================================================
let cart = JSON.parse(localStorage.getItem('lab_cart')) || [];
let cartCurrency = localStorage.getItem('lab_cart_currency') || 'ARS';

function initCartSystem(cfg) {
    // 1. Create Cart HTML elements dynamically on body if they don't exist
    if (!document.getElementById('cart-drawer-container')) {
        const cartMarkup = `
            <div id="cart-drawer-container">
                <div class="cart-overlay" id="cart-overlay"></div>
                <div class="cart-drawer" id="cart-drawer">
                    <div class="cart-header">
                        <h3>TU COMPRA</h3>
                        <button class="cart-close-btn" id="cart-close-btn">&times;</button>
                    </div>
                    <div class="cart-body" id="cart-items-list">
                        <!-- Items will be injected here -->
                    </div>
                    <div class="cart-footer">
                        <div class="currency-selector-wrapper">
                            <span class="currency-label">MONEDA:</span>
                            <div class="currency-options">
                                <button class="currency-btn ${cartCurrency === 'ARS' ? 'active' : ''}" id="currency-ars-btn">ARS ($)</button>
                                <button class="currency-btn ${cartCurrency === 'USD' ? 'active' : ''}" id="currency-usd-btn">USD (u$s)</button>
                            </div>
                        </div>
                        <div class="cart-totals">
                            <span class="cart-total-label">TOTAL</span>
                            <span class="cart-total-value" id="cart-total-value">$0</span>
                        </div>
                        <button class="btn cart-checkout-btn" id="cart-checkout-btn">INICIAR PAGO</button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', cartMarkup);
    }

    // 2. Setup event listeners for Cart panel open/close
    const cartToggleBtn = document.getElementById('cart-toggle-btn');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartDrawer = document.getElementById('cart-drawer');

    if (cartToggleBtn) {
        cartToggleBtn.addEventListener('click', toggleCart);
    }
    if (cartCloseBtn) {
        cartCloseBtn.addEventListener('click', toggleCart);
    }
    if (cartOverlay) {
        cartOverlay.addEventListener('click', toggleCart);
    }

    function toggleCart() {
        cartOverlay.classList.toggle('active');
        cartDrawer.classList.toggle('active');
        renderCart(cfg);
    }

    // 3. Currency Selector event listeners
    const arsBtn = document.getElementById('currency-ars-btn');
    const usdBtn = document.getElementById('currency-usd-btn');
    
    if (arsBtn && usdBtn) {
        arsBtn.addEventListener('click', () => {
            cartCurrency = 'ARS';
            localStorage.setItem('lab_cart_currency', 'ARS');
            arsBtn.classList.add('active');
            usdBtn.classList.remove('active');
            renderCart(cfg);
        });
        usdBtn.addEventListener('click', () => {
            cartCurrency = 'USD';
            localStorage.setItem('lab_cart_currency', 'USD');
            usdBtn.classList.add('active');
            arsBtn.classList.remove('active');
            renderCart(cfg);
        });
    }

    // 4. Checkout button event listener
    const checkoutBtn = document.getElementById('cart-checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', async () => {
            if (cart.length === 0) return;
            
            if (cartCurrency === 'USD') {
                // Checkout PayPal Sandbox en USD
                checkoutBtn.disabled = true;
                checkoutBtn.textContent = "CONECTANDO CON PAYPAL...";
                
                try {
                    if (!window.paypal) {
                        await new Promise((resolve, reject) => {
                            const script = document.createElement('script');
                            script.src = "https://www.paypal.com/sdk/js?client-id=BAAuCw8J0NdSC0cAt7fKfj4KkyuYysD38xo3eMs453TYG3cmZ-Jti4Adu3jQXR06sHEsQ8-hVHo2e0qoCs&currency=USD";
                            script.onload = resolve;
                            script.onerror = reject;
                            document.head.appendChild(script);
                        });
                    }

                    const totalUsd = cart.reduce((sum, item) => sum + (Number(item.priceUsd) * item.quantity), 0);
                    
                    let paypalContainer = document.getElementById('paypal-button-container');
                    if (!paypalContainer) {
                        paypalContainer = document.createElement('div');
                        paypalContainer.id = 'paypal-button-container';
                        paypalContainer.style.cssText = 'margin-top: 1rem; width: 100%;';
                        checkoutBtn.parentNode.insertBefore(paypalContainer, checkoutBtn.nextSibling);
                    }
                    paypalContainer.innerHTML = '';
                    
                    window.paypal.Buttons({
                        createOrder: (data, actions) => {
                            return actions.order.create({
                                purchase_units: [{
                                    description: "Herramientas de Gestión LAB",
                                    amount: {
                                        currency_code: "USD",
                                        value: totalUsd.toFixed(2)
                                    }
                                }]
                            });
                        },
                        onApprove: async (data, actions) => {
                            const details = await actions.order.capture();
                            const payerEmail = details.payer.email_address;
                            const payerName = (details.payer.name.given_name || '') + ' ' + (details.payer.name.surname || '');
                            
                            try {
                                await fetch('api/paypal_fulfillment.php', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                        order_id: details.id,
                                        payer_email: payerEmail,
                                        payer_name: payerName,
                                        items: cart
                                    })
                                });
                            } catch(e) {
                                console.warn('Notificación PayPal local:', e);
                            }

                            alert(`¡Gracias ${payerName}! Tu pago fue procesado con éxito en PayPal. Enviamos las carpetas de Google Drive a ${payerEmail}.`);
                            cart = [];
                            saveCart();
                            updateBadgeCount();
                            renderCart(cfg);
                            paypalContainer.innerHTML = '';
                        },
                        onError: (err) => {
                            console.error('Error PayPal:', err);
                            alert('Hubo un inconveniente al procesar el pago con PayPal.');
                        }
                    }).render('#paypal-button-container');
                    
                } catch (err) {
                    console.error('Error iniciando PayPal:', err);
                    window.open(`${cfg.enlaces.whatsapp}?text=${encodeURIComponent(generateWhatsAppMessage())}`, '_blank');
                } finally {
                    checkoutBtn.disabled = false;
                    checkoutBtn.textContent = "INICIAR PAGO";
                }
            } else {
                // Checkout Mercado Pago Checkout Pro en ARS
                checkoutBtn.disabled = true;
                checkoutBtn.textContent = "CONECTANDO CON MERCADO PAGO...";
                
                try {
                    let initPoint = null;
                    try {
                        const response = await fetch('api/create_preference.php', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ items: cart })
                        });
                        const resData = await response.json();
                        if (resData.init_point) initPoint = resData.init_point;
                    } catch (e) {
                        console.warn('API PHP local no disponible, ejecutando llamada directa a Mercado Pago...');
                    }

                    // Fallback directo a la API REST de MP para pruebas en servidor local
                    if (!initPoint) {
                        const mpItems = cart.map(item => ({
                            title: item.title,
                            unit_price: Number(item.priceArs),
                            quantity: Number(item.quantity),
                            currency_id: 'ARS'
                        }));
                        const mpRes = await fetch('https://api.mercadopago.com/checkout/preferences', {
                            method: 'POST',
                            headers: {
                                'Authorization': 'Bearer APP_USR-4347499602251908-072908-511329bd3054feb075ad5ef350835cfe-3575896132',
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({ items: mpItems })
                        });
                        const mpData = await mpRes.json();
                        if (mpData.init_point) initPoint = mpData.sandbox_init_point || mpData.init_point;
                    }

                    if (initPoint) {
                        window.location.href = initPoint;
                    } else {
                        window.open(`${cfg.enlaces.whatsapp}?text=${encodeURIComponent(generateWhatsAppMessage())}`, '_blank');
                    }
                } catch (err) {
                    console.error('Error al generar checkout de Mercado Pago:', err);
                    window.open(`${cfg.enlaces.whatsapp}?text=${encodeURIComponent(generateWhatsAppMessage())}`, '_blank');
                } finally {
                    checkoutBtn.disabled = false;
                    checkoutBtn.textContent = "INICIAR PAGO";
                }
            }
        });
    }

    // Initialize display badge count
    updateBadgeCount();
}

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            subtitle: product.subtitle,
            image: product.image,
            priceArs: product.priceArs,
            priceUsd: product.priceUsd,
            quantity: 1
        });
    }
    saveCart();
    updateBadgeCount();
    
    // Auto-open cart drawer when adding product
    const cartOverlay = document.getElementById('cart-overlay');
    const cartDrawer = document.getElementById('cart-drawer');
    if (cartOverlay && cartDrawer) {
        cartOverlay.classList.add('active');
        cartDrawer.classList.add('active');
    }
    
    // Render
    renderCart(window.SITE_CONFIG);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateBadgeCount();
    renderCart(window.SITE_CONFIG);
}

function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
    }
    saveCart();
    updateBadgeCount();
    renderCart(window.SITE_CONFIG);
}

function saveCart() {
    localStorage.setItem('lab_cart', JSON.stringify(cart));
}

function updateBadgeCount() {
    const badge = document.getElementById('cart-badge-count');
    if (!badge) return;
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (totalQty > 0) {
        badge.textContent = totalQty;
        badge.style.display = 'flex';
    } else {
        badge.style.display = 'none';
    }
}

function renderCart(cfg) {
    const list = document.getElementById('cart-items-list');
    const totalVal = document.getElementById('cart-total-value');
    if (!list || !totalVal) return;

    if (cart.length === 0) {
        list.innerHTML = `
            <div class="cart-empty-message">
                <svg viewBox="0 0 24 24" width="48" height="48" fill="rgba(0,0,0,0.15)">
                    <path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3zm7 17H5V8h14v12z"/>
                </svg>
                <p>Tu carrito está vacío</p>
            </div>
        `;
        totalVal.textContent = cartCurrency === 'ARS' ? '$0' : 'u$s 0';
        return;
    }

    list.innerHTML = cart.map(item => {
        const price = cartCurrency === 'ARS' ? item.priceArs : item.priceUsd;
        const symbol = cartCurrency === 'ARS' ? '$' : 'u$s ';
        return `
            <div class="cart-item">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <p class="cart-item-subtitle">${item.subtitle}</p>
                    <p class="cart-item-price">${symbol}${price.toLocaleString()}</p>
                </div>
                <div class="cart-item-controls">
                    <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">Eliminar</button>
                    <div class="quantity-selector">
                        <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Calculate Total
    const total = cart.reduce((sum, item) => {
        const price = cartCurrency === 'ARS' ? item.priceArs : item.priceUsd;
        return sum + (price * item.quantity);
    }, 0);

    const symbol = cartCurrency === 'ARS' ? '$' : 'u$s ';
    totalVal.textContent = symbol + total.toLocaleString();
}

function findProductConfig(id, cfg) {
    const d = cfg.productos_digitales;
    return d.herramientas.find(i => i.id === id) || d.academia.find(i => i.id === id);
}

function generateWhatsAppMessage() {
    const symbol = cartCurrency === 'ARS' ? '$' : 'u$s ';
    let msg = `Hola Laura, me gustaría comprar las siguientes herramientas digitales:\n\n`;
    
    cart.forEach(item => {
        const price = cartCurrency === 'ARS' ? item.priceArs : item.priceUsd;
        msg += `- ${item.title} (Cant: ${item.quantity}) - Subtotal: ${symbol}${(price * item.quantity).toLocaleString()}\n`;
    });
    
    const total = cart.reduce((sum, item) => {
        const price = cartCurrency === 'ARS' ? item.priceArs : item.priceUsd;
        return sum + (price * item.quantity);
    }, 0);
    
    msg += `\n*TOTAL: ${symbol}${total.toLocaleString()}*\n\n`;
    msg += `Moneda seleccionada: ${cartCurrency}. Aguardo los datos de pago.`;
    return msg;
}

// Export cart helper functions to window for onclick handlers
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;

function injectFooter(cfg) {
    const footer = document.getElementById('main-footer');
    if (!footer) return;

    footer.innerHTML = `
        <div class="footer-grid">
            <div class="footer-col gsap-fade-up">
                <img src="${cfg.imagenes.logo_footer}" alt="LAB Logo" style="height: 50px; margin-bottom: 2rem; filter: brightness(0) invert(1);">
                <p style="font-family: var(--fuente-h1-h2); font-size: 1.2rem; margin-bottom: 2rem;">Gastronomía Estratégica</p>
                <div style="display: flex; gap: 1.5rem;">
                    <a href="${cfg.enlaces.instagram}" target="_blank">INSTAGRAM</a>
                    <a href="${cfg.enlaces.facebook}" target="_blank">FACEBOOK</a>
                </div>
            </div>
            <div class="footer-col gsap-fade-up">
                <h4><a href="asesorias.html" style="color: inherit; text-decoration: none;">${cfg.footer.columna_asesorias.titulo}</a></h4>
                <ul>
                    ${cfg.footer.columna_asesorias.links.map(l => `<li><a href="${l.url}">${l.texto}</a></li>`).join('')}
                </ul>
            </div>
            <div class="footer-col gsap-fade-up">
                <h4><a href="metodo-lab.html" style="color: inherit; text-decoration: none;">${cfg.footer.columna_metodo.titulo}</a></h4>
                <ul>
                    ${cfg.footer.columna_metodo.links.map(l => `<li><a href="${l.url}">${l.texto}</a></li>`).join('')}
                </ul>
            </div>
            <div class="footer-col gsap-fade-up">
                <h4><a href="herramientas-gestion.html" style="color: inherit; text-decoration: none;">${cfg.footer.columna_herramientas.titulo}</a></h4>
                <ul>
                    ${cfg.footer.columna_herramientas.links.map(l => `<li><a href="${l.url}">${l.texto}</a></li>`).join('')}
                </ul>
            </div>
            <div class="footer-col gsap-fade-up">
                <h4><a href="quien-soy.html" style="color: inherit; text-decoration: none;">${cfg.footer.columna_quien_soy.titulo}</a></h4>
                <ul>
                    ${cfg.footer.columna_quien_soy.links.map(l => `<li><a href="${l.url}">${l.texto}</a></li>`).join('')}
                </ul>
            </div>
            <div class="footer-col gsap-fade-up">
                <h4><a href="blog.html" style="color: inherit; text-decoration: none;">${cfg.footer.columna_blog.titulo}</a></h4>
                <ul id="footer-blog-list">
                    ${cfg.footer.columna_blog.links.map(l => `<li><a href="${l.url}">${l.texto}</a></li>`).join('')}
                </ul>
            </div>
        </div>
        <div class="footer-bottom gsap-fade-up">
            <p>${cfg.footer.copyright}</p>
            <div>
                <a href="politicas-y-privacidad.html" style="margin-right: 2rem;">${cfg.footer.privacy}</a>
                <a href="#">${cfg.footer.terms}</a>
            </div>
        </div>
    `;

    // Inyectar botón flotante de WhatsApp
    if (!document.getElementById('whatsapp-floating-btn')) {
        const waBtn = document.createElement('a');
        waBtn.id = 'whatsapp-floating-btn';
        waBtn.href = cfg.enlaces.whatsapp;
        waBtn.className = 'whatsapp-btn-floating';
        waBtn.target = '_blank';
        waBtn.setAttribute('aria-label', 'Escribinos por WhatsApp');
        waBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.729-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.488 2.01 14.028.988 11.998.988 6.565.988 2.14 5.356 2.137 10.784c-.001 1.677.452 3.3 1.313 4.726l-.995 3.636 3.73-.968zM17.65 14.88c-.307-.154-1.82-.899-2.102-1.002-.282-.103-.487-.154-.692.154-.205.308-.795 1.002-.974 1.207-.179.205-.359.231-.666.077-.307-.154-1.298-.479-2.472-1.527-.913-.815-1.53-1.822-1.709-2.13-.179-.308-.019-.475.135-.629.139-.138.308-.359.461-.539.154-.179.205-.308.307-.513.103-.205.051-.385-.026-.539-.077-.154-.692-1.67-.949-2.285-.25-.601-.524-.519-.718-.529l-.615-.01c-.205 0-.539.077-.82.385-.282.308-1.077 1.051-1.077 2.564 0 1.513 1.102 2.974 1.256 3.179.154.205 2.169 3.313 5.253 4.641.734.316 1.307.505 1.751.646.737.234 1.41.201 1.94.122.59-.088 1.82-.744 2.077-1.462.256-.718.256-1.333.179-1.462-.076-.128-.282-.205-.589-.359z"/>
            </svg>
        `;
        document.body.appendChild(waBtn);
    }
}

function renderLanding(cfg) {
    const d = cfg.landing;
    const hero = document.getElementById('hero');
    if(hero) {
        hero.innerHTML = `
            <div class="hero-premium-container gsap-fade-up">
                <div class="hero-bg-text-top">${d.hero.titulo_arriba}</div>
                <div class="floating-line-hero"></div>
                <div class="hero-image-center">
                    <img src="${cfg.imagenes.hero_bg}" alt="Laura Bailone" style="object-position: center bottom;">
                </div>
                <div class="floating-line-hero"></div>
                <div class="hero-bg-text-bottom">${d.hero.titulo_abajo}</div>
            </div>
        `;
    }

    const met = document.getElementById('metodo-preview');
    if(met) {
        met.innerHTML = `
            <div class="presentacion-container">
                <div class="presentacion-texto gsap-fade-up">
                    <div class="presentacion-linea"></div>
                    <p class="presentacion-frase">"Ayudo a restaurantes y hoteles a ganar más dinero sin aumentar las ventas mediante el control financiero y la ingeniería del menú."</p>
                    <div class="presentacion-linea"></div>
                    <a href="${cfg.enlaces.whatsapp}" class="btn" style="margin-top: 1.5rem; width: 100%; max-width: 450px;">INICIA CON UNA REUNIÓN DIAGNÓSTICO GRATUITA</a>
                    <p class="presentacion-refuerzo">Detecta fugas, oportunidades y qué tipo de ayuda requiere tu negocio con Laura Bailone.</p>
                </div>
                <div class="presentacion-imagen gsap-fade-up">
                    <div class="circular-frame">
                        <img src="${cfg.imagenes.metodo_preview}" alt="Laura Bailone">
                    </div>
                </div>
            </div>
        `;
    }

    const redir = document.getElementById('metodo-redireccion');
    if(redir) {
        redir.innerHTML = `
            <div class="redir-bg" style="background-image: url('assets/images/laura-bailone-blog-6.webp');">
                <div class="redir-overlay"></div>
                <div class="redir-content gsap-fade-up">
                    <span class="redir-subtitle">MÉTODO LAB</span>
                    <h2 class="redir-title">Impulsa tu<br>negocio gastronómico</h2>
                    <p class="redir-text">Integra estrategia, identidad, bienestar y experiencia para construir negocios gastronómicos y espacios de hospitalidad más rentables, sostenibles, memorables y humanos.</p>
                    <a href="metodo-lab.html" class="btn" style="margin-top: 1.5rem;">CONOCE MI MÉTODO</a>
                </div>
            </div>
            
            <div class="productos-grid gsap-stagger-container" style="max-width: 1200px; margin: -10rem auto 0; padding: 0 5%; position: relative; z-index: 5;">
                <div class="producto-card gsap-stagger-item">
                    <div class="producto-img">
                        <img src="${cfg.imagenes.cards_img_1}" alt="${d.metodo_cards.card_1.titulo}" style="object-position: center 60%;">
                    </div>
                    <span class="producto-categoria">MÉTODO LAB</span>
                    <h4 class="producto-titulo">${d.metodo_cards.card_1.titulo}</h4>
                    <p class="producto-descripcion">${d.metodo_cards.card_1.descripcion}</p>
                    <div class="card-actions-wrapper">
                        <a href="metodo-lab.html#gastronomy" class="link-details">VER DETALLES ➔</a>
                    </div>
                </div>
                <div class="producto-card gsap-stagger-item">
                    <div class="producto-img">
                        <img src="${cfg.imagenes.cards_img_2}" alt="${d.metodo_cards.card_2.titulo}" style="object-position: center 70%;">
                    </div>
                    <span class="producto-categoria">MÉTODO LAB</span>
                    <h4 class="producto-titulo">${d.metodo_cards.card_2.titulo}</h4>
                    <p class="producto-descripcion">${d.metodo_cards.card_2.descripcion}</p>
                    <div class="card-actions-wrapper">
                        <a href="metodo-lab.html#hospitality" class="link-details">VER DETALLES ➔</a>
                    </div>
                </div>
            </div>
        `;
    }
    injectBannerAndBio(cfg);
}
function renderMetodoLab(cfg) {
    const d = cfg.metodo_lab;

    const gastro = document.getElementById('gastronomy-plan');
    if (gastro) {
        gastro.innerHTML = `
            <div class="consultancies-timeline-wrapper" style="margin-top: 2rem; margin-bottom: 2rem;">
                <div class="consultancy-grid plan-grid gsap-fade-up">

                    <!-- Área HEADER: subtítulo, título, descripción -->
                    <div class="plan-header-col">
                        <span class="consultancy-subtitle">${d.plan_gastronomy.subtitulo.toUpperCase()}</span>
                        <h2 class="consultancy-title">${d.plan_gastronomy.titulo}</h2>
                        <p class="consultancy-desc">${d.plan_gastronomy.descripcion}</p>
                    </div>

                    <!-- Área PARA: lista de nichos (derecha en desktop, debajo del header en mobile) -->
                    <div class="plan-para-col" style="padding-top: 2.1rem;">
                        <div class="consultancy-para-area">
                            <ul class="consultancy-list">
                                ${d.plan_gastronomy.para_quien.map(i => `<li>${i}</li>`).join('')}
                            </ul>
                        </div>
                    </div>

                    <!-- Área ACCORDION: desplegables y botones -->
                    <div class="plan-accordion-col">
                        <div class="accordion" style="margin-bottom: 2.5rem;">
                            <div class="accordion-item">
                                <button class="accordion-header">¿Qué trabajamos?</button>
                                <div class="accordion-content">
                                    <div class="accordion-content-inner">
                                        <div class="que-trabajamos-sublist">
                                            ${d.plan_gastronomy.que_trabajamos.map((item, idx) => `
                                                <div class="que-trabajamos-subitem" style="margin-bottom: 1.5rem;">
                                                    <h4 style="font-family: var(--fuente-sans); font-size: 0.95rem; font-weight: 700; color: var(--color-naranja-primario); margin-bottom: 0.4rem;">${idx + 1}. ${item.titulo}</h4>
                                                    <p style="font-size: 0.9rem; line-height: 1.45; margin-bottom: 0.3rem;">${item.descripcion}</p>
                                                    <p class="objetivo" style="font-size: 0.85rem; font-style: italic; opacity: 0.85;"><strong>Objetivo:</strong> ${item.objetivo}</p>
                                                </div>
                                            `).join('')}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-item">
                                <button class="accordion-header">Duración</button>
                                <div class="accordion-content">
                                    <div class="accordion-content-inner">
                                        <p style="font-size: 0.95rem; line-height: 1.5;">${d.plan_gastronomy.duracion}</p>
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-item">
                                <button class="accordion-header">Resultados esperados</button>
                                <div class="accordion-content">
                                    <div class="accordion-content-inner">
                                        <ul class="consultancy-list">
                                            ${d.plan_gastronomy.resultados.map(r => `<li>${r}</li>`).join('')}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="consultancy-cta-wrapper">
                            <a href="${cfg.enlaces.whatsapp}" target="_blank" class="btn">INICIA CON UNA REUNIÓN DIAGNÓSTICO GRATUITA</a>
                            <a href="${cfg.enlaces.brochure_gastronomy || '#'}" target="_blank" class="btn-brochure">BROCHURE</a>
                        </div>
                    </div>

                </div>
            </div>
        `;
    }

    const hosp = document.getElementById('hospitality-plan');
    if (hosp) {
        hosp.innerHTML = `
            <div class="consultancies-timeline-wrapper" style="margin-top: 2rem; margin-bottom: 2rem;">
                <div class="consultancy-grid plan-grid gsap-fade-up">

                    <!-- Área HEADER: subtítulo, título, descripción -->
                    <div class="plan-header-col">
                        <span class="consultancy-subtitle">${d.plan_hospitality.subtitulo.toUpperCase()}</span>
                        <h2 class="consultancy-title">${d.plan_hospitality.titulo}</h2>
                        <p class="consultancy-desc">${d.plan_hospitality.descripcion}</p>
                    </div>

                    <!-- Área PARA: lista de nichos (derecha en desktop, debajo del header en mobile) -->
                    <div class="plan-para-col" style="padding-top: 2.1rem;">
                        <div class="consultancy-para-area">
                            <ul class="consultancy-list">
                                ${d.plan_hospitality.para_quien.map(i => `<li>${i}</li>`).join('')}
                            </ul>
                        </div>
                    </div>

                    <!-- Área ACCORDION: desplegables y botones -->
                    <div class="plan-accordion-col">
                        <div class="accordion" style="margin-bottom: 2.5rem;">
                            <div class="accordion-item">
                                <button class="accordion-header">¿Qué trabajamos?</button>
                                <div class="accordion-content">
                                    <div class="accordion-content-inner">
                                        <div class="que-trabajamos-sublist">
                                            ${d.plan_hospitality.que_trabajamos.map((item, idx) => `
                                                <div class="que-trabajamos-subitem" style="margin-bottom: 1.5rem;">
                                                    <h4 style="font-family: var(--fuente-sans); font-size: 0.95rem; font-weight: 700; color: var(--color-naranja-primario); margin-bottom: 0.4rem;">${idx + 1}. ${item.titulo}</h4>
                                                    <p style="font-size: 0.9rem; line-height: 1.45; margin-bottom: 0.3rem;">${item.descripcion}</p>
                                                    <p class="objetivo" style="font-size: 0.85rem; font-style: italic; opacity: 0.85;"><strong>Objetivo:</strong> ${item.objetivo}</p>
                                                </div>
                                            `).join('')}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-item">
                                <button class="accordion-header">Duración</button>
                                <div class="accordion-content">
                                    <div class="accordion-content-inner">
                                        <p style="font-size: 0.95rem; line-height: 1.5;">${d.plan_hospitality.duracion}</p>
                                    </div>
                                </div>
                            </div>
                            <div class="accordion-item">
                                <button class="accordion-header">Resultados esperados</button>
                                <div class="accordion-content">
                                    <div class="accordion-content-inner">
                                        <ul class="consultancy-list">
                                            ${d.plan_hospitality.resultados.map(r => `<li>${r}</li>`).join('')}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="consultancy-cta-wrapper">
                            <a href="${cfg.enlaces.whatsapp}" target="_blank" class="btn">INICIA CON UNA REUNIÓN DIAGNÓSTICO GRATUITA</a>
                            <a href="${cfg.enlaces.brochure_hospitality || '#'}" target="_blank" class="btn-brochure">BROCHURE</a>
                        </div>
                    </div>

                </div>
            </div>
        `;
    }
    injectBannerAndBio(cfg);
}

function renderAsesorias(cfg) {
    injectBannerAndBio(cfg);
}

function injectBannerAndBio(cfg) {
    const banner = document.getElementById('laura-banner');
    if(banner) {
        banner.innerHTML = `<h1 class="text-giant text-light gsap-fade-up" style="margin:0; white-space: nowrap; font-size: 10vw; letter-spacing: 0;">${cfg.banner_laura.texto}</h1>`;
    }

    const bio = document.getElementById('quien-soy');
    if(bio) {
        bio.innerHTML = `
            <div class="bio-img gsap-fade-up">
                <img src="${cfg.imagenes.laura_bio}" alt="Laura Bailone">
            </div>
            <div class="bio-text gsap-fade-up">
                <h2 style="font-size: 3rem;">${cfg.quien_soy.titulo}</h2>
                <p>${cfg.quien_soy.descripcion}</p>
                <a href="${cfg.enlaces.instagram}" target="_blank" class="font-script" style="font-size: 2.5rem; text-decoration: none;">${cfg.quien_soy.instagram_cta}</a>
            </div>
        `;
    }
}

function initAccordions() {
    const headers = document.querySelectorAll('.accordion-header');
    headers.forEach(header => {
        header.addEventListener('click', () => {
            header.classList.toggle('active');
            const content = header.nextElementSibling;
            if (header.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });
}

function initSelector() {
    const cards = document.querySelectorAll('.selector-card');
    const panels = document.querySelectorAll('.selector-result-panel');
    if (!cards.length) return;

    cards.forEach(card => {
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            panels.forEach(p => p.classList.remove('active'));
            const targetId = card.getAttribute('data-target');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

function injectProductBlocks(cfg) {
    const container = document.getElementById('productos-secciones-globales');
    if (!container) return;

    const d = cfg.productos_digitales;
    const m = cfg.landing.metodo_cards;
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const isIndex = (currentPath === "" || currentPath === "index.html");
    const isMetodoLab = (currentPath === "metodo-lab.html");
    const isAsesorias = (currentPath === "asesorias.html");
    
    container.innerHTML = `
        <!-- Bloque 1: Asesorías -->
        ${isAsesorias ? `
        <div style="max-width: 1200px; margin: 0 auto; padding: 2rem 5% 4rem;">
            <div class="productos-grid gsap-stagger-container">
                ${cfg.landing.servicios_preview.items.map((item, idx) => {
                    let img = item.imagen || cfg.imagenes.servicios_img_1;
                    if (!item.imagen && idx === 0) img = "assets/images/laura-bailone-blog-1.webp";
                    else if (!item.imagen && idx === 1) img = "assets/images/laura-bailone-finanzas-contabilidad-gastronomica.png";
                    else if (!item.imagen && idx === 2) img = cfg.imagenes.servicios_img_3;

                    let targetAnchor = "#ingenieria-de-menu";
                    if (idx === 1) targetAnchor = "#costos-y-metricas";
                    else if (idx === 2) targetAnchor = "#experiencias-gastronomicas";

                    return `
                        <div class="producto-card gsap-stagger-item">
                            <div class="producto-img">
                                <img src="${img}" alt="${item.titulo}" style="object-position: center bottom;">
                            </div>
                            <span class="producto-categoria" style="color: #C85A17;">CONSULTORÍA ESTRATÉGICA</span>
                            <h4 class="producto-titulo">${item.titulo}</h4>
                            <p class="producto-descripcion"><strong style="color: #C85A17;">${item.subtitulo}</strong><br><br>${item.descripcion}</p>
                            <div class="card-actions-wrapper">
                                <a href="${targetAnchor}" class="link-details">VER DETALLES ➔</a>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
        ` : `
        <section id="asesorias-block" class="productos-seccion" style="background-color: var(--color-naranja-claro); padding-top: 4rem; padding-bottom: 5rem; margin-bottom: 0;">
            <h2 class="section-title text-light gsap-fade-up" style="color: #C85A17;">ASESORÍAS</h2>
            <div class="seccion-linea gsap-fade-up" style="background: linear-gradient(to right, transparent, #C85A17 50%, transparent);"></div>
            <div class="productos-grid gsap-stagger-container">
                ${cfg.landing.servicios_preview.items.map((item, idx) => {
                    let img = item.imagen || cfg.imagenes.servicios_img_1;
                    if (!item.imagen && idx === 0) img = "assets/images/laura-bailone-blog-1.webp";
                    else if (!item.imagen && idx === 1) img = "assets/images/laura-bailone-finanzas-contabilidad-gastronomica.png";
                    else if (!item.imagen && idx === 2) img = cfg.imagenes.servicios_img_3;

                    return `
                        <div class="producto-card gsap-stagger-item">
                            <div class="producto-img">
                                <img src="${img}" alt="${item.titulo}" style="object-position: center bottom;">
                            </div>
                            <span class="producto-categoria" style="color: #C85A17;">CONSULTORÍA ESTRATÉGICA</span>
                            <h4 class="producto-titulo">${item.titulo}</h4>
                            <p class="producto-descripcion"><strong style="color: #C85A17;">${item.subtitulo}</strong><br><br>${item.descripcion}</p>
                            <div class="card-actions-wrapper">
                                <a href="asesorias.html" class="link-details">VER DETALLES ➔</a>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </section>
        `}

        ${(!isIndex && !isMetodoLab && !isAsesorias) ? `
        <!-- Bloque 2: Método LAB -->
        <section id="metodo-lab-block" class="productos-seccion" style="padding-top: 6rem;">
            <h2 class="section-title text-light gsap-fade-up">MÉTODO LAB</h2>
            <div class="seccion-linea gsap-fade-up"></div>
            <div class="productos-grid gsap-stagger-container">
                <div class="producto-card gsap-stagger-item">
                    <div class="producto-img">
                        <img src="${cfg.imagenes.cards_img_1}" alt="${m.card_1.titulo}" style="object-position: center 60%;">
                    </div>
                    <span class="producto-categoria">MÉTODO LAB</span>
                    <h4 class="producto-titulo">${m.card_1.titulo}</h4>
                    <p class="producto-descripcion">${m.card_1.descripcion}</p>
                    <div class="card-actions-wrapper">
                        <a href="metodo-lab.html#gastronomy" class="link-details">VER DETALLES ➔</a>
                    </div>
                </div>
                <div class="producto-card gsap-stagger-item">
                    <div class="producto-img">
                        <img src="${cfg.imagenes.cards_img_2}" alt="${m.card_2.titulo}" style="object-position: center 70%;">
                    </div>
                    <span class="producto-categoria">MÉTODO LAB</span>
                    <h4 class="producto-titulo">${m.card_2.titulo}</h4>
                    <p class="producto-descripcion">${m.card_2.descripcion}</p>
                    <div class="card-actions-wrapper">
                        <a href="metodo-lab.html#hospitality" class="link-details">VER DETALLES ➔</a>
                    </div>
                </div>
            </div>
        </section>
        ` : ''}

        <!-- Bloque 3: Herramientas de Gestión LAB (Pegado a Asesorías) -->
        <section id="herramientas" class="productos-seccion tools-section-highlighted" style="display: none !important; padding: 6rem 5% 8rem; margin-top: 0;">
            <div class="herramientas-split-header gsap-fade-up">
                <!-- Columna Izquierda: Título y Subtítulo -->
                <div class="header-col-left">
                    <span class="tools-subtitle">SISTEMAS EXCEL & GOOGLE SHEETS</span>
                    <h2 class="tools-main-title">Herramientas de<br>gestión LAB™</h2>
                </div>
                
                <!-- Línea Divisora -->
                <div class="header-divider"></div>
                
                <!-- Columna Derecha: Textos -->
                <div class="header-col-right">
                    <p class="tools-quote">
                        "Control financiero, control de stock e ingeniería de menús optimizados para tomar mejores decisiones."
                    </p>
                    <p class="tools-desc">
                        Diseñadas específicamente para el sector gastronómico (cafeterías, restaurantes y hoteles boutique). Estas herramientas digitales te permiten automatizar el cálculo de tu Food Cost, estandarizar recetas con fichas técnicas, registrar inventarios con alertas automáticas y analizar la popularidad y rentabilidad de tu oferta.
                    </p>
                </div>
            </div>
            
            <div class="productos-grid tools-4-cols-clean gsap-stagger-container" style="margin-top: 5rem;">
                ${d.herramientas.map(item => `
                    <div class="producto-card tools-column-card gsap-stagger-item">
                        <div class="producto-img">
                            <img src="${item.imagen}" alt="${item.titulo}" style="object-position: ${item.posicion || 'center'};">
                        </div>
                        <span class="producto-categoria">PLANILLAS Y HERRAMIENTAS</span>
                        <h4 class="producto-titulo">${item.titulo}</h4>
                        <p class="producto-descripcion"><strong>${item.subtitulo}</strong><br><br>${item.resumen}</p>
                        <div class="card-actions-wrapper">
                            <a href="herramientas-gestion.html" class="link-details">VER DETALLES ➔</a>
                            <button class="btn btn-add-to-cart" data-id="${item.id}" data-price-ars="${item.precio_ars}" data-price-usd="${item.precio_usd}" data-title="${item.titulo}" data-subtitle="${item.subtitulo}" data-image="${item.imagen}">AÑADIR AL CARRITO</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>

        <!-- Bloque 4: Academia LAB (Oculto hasta lanzamiento) -->
        <section id="academia" class="productos-seccion" style="display: none; padding-top: 6rem; padding-bottom: 8rem;">
            <h2 class="section-title text-light gsap-fade-up">ACADEMIA LAB</h2>
            <div class="seccion-linea gsap-fade-up"></div>
            <div class="productos-grid gsap-stagger-container">
                ${d.academia.map(item => `
                    <div class="producto-card gsap-stagger-item">
                        <div class="producto-img">
                            <img src="${item.imagen}" alt="${item.titulo}">
                        </div>
                        <span class="producto-categoria">CURSOS Y CAPACITACIONES</span>
                        <h4 class="producto-titulo">${item.titulo}</h4>
                        <p class="producto-descripcion"><strong>${item.subtitulo}</strong><br><br>${item.resumen}</p>
                        <div class="card-actions-wrapper">
                            <a href="academia-lab.html" class="link-details">VER DETALLES ➔</a>
                            <button class="btn btn-add-to-cart" data-id="${item.id}" data-price-ars="${item.precio_ars}" data-price-usd="${item.precio_usd}" data-title="${item.titulo}" data-subtitle="${item.subtitulo}" data-image="${item.imagen}">AÑADIR AL CARRITO</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;

    // Re-trigger click events for newly injected add-to-cart buttons
    const addBtns = container.querySelectorAll('.btn-add-to-cart');
    addBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const priceArs = parseInt(btn.getAttribute('data-price-ars'));
            const priceUsd = parseInt(btn.getAttribute('data-price-usd'));
            const title = btn.getAttribute('data-title');
            const subtitle = btn.getAttribute('data-subtitle');
            const image = btn.getAttribute('data-image');
            
            addToCart({ id, priceArs, priceUsd, title, subtitle, image });
        });
    });
}

// === INTEGRACIÓN DE SANITY HELPER FUNCTIONS ===

function getSanityImageUrl(imageObj) {
    if (!imageObj || !imageObj.asset || !imageObj.asset._ref) return null;
    const ref = imageObj.asset._ref;
    const parts = ref.split('-');
    if (parts.length < 4) return null;
    const id = parts[1];
    const dimensions = parts[2];
    const extension = parts[3];
    return `https://cdn.sanity.io/images/v487s9li/production/${id}-${dimensions}.${extension}`;
}

function getSanityFileUrl(fileObj) {
    if (!fileObj || !fileObj.asset || !fileObj.asset._ref) return null;
    const ref = fileObj.asset._ref;
    const parts = ref.split('-');
    if (parts.length < 3) return null;
    const id = parts[1];
    const extension = parts[2];
    return `https://cdn.sanity.io/files/v487s9li/production/${id}.${extension}`;
}

function applySanityHotspot(imgElement, imageObj) {
    if (imgElement && imageObj && imageObj.hotspot) {
        const { x, y } = imageObj.hotspot;
        imgElement.style.objectPosition = `${x * 100}% ${y * 100}%`;
    }
}

// ============================================================
// MAPPERS: Nuevos documentos modulares → estructura compatible
// ============================================================

function mapGeneral(d) {
    if (!d) return {};
    const out = {};
    if (d.whatsappLink) out.whatsappLink = d.whatsappLink;
    if (d.instagramLink) out.instagramLink = d.instagramLink;
    if (d.facebookLink) out.facebookLink = d.facebookLink;
    if (d.textoCta) out.contactoCta = d.textoCta;
    if (d.copyright) out.copyright = d.copyright;
    if (d.logo) out.logoFooter = d.logo;
    return out;
}

function mapInicio(d) {
    if (!d) return {};
    const out = {};
    if (d.heroImagen) out.heroImagen = d.heroImagen;
    if (d.heroTituloTop) out.heroTituloTop = d.heroTituloTop;
    if (d.heroTituloBottom) out.heroTituloBottom = d.heroTituloBottom;
    if (d.heroCita) out.heroCita = d.heroCita;
    if (d.heroBoton) out.heroBoton = d.heroBoton;
    if (d.presentacionScript) out.presentacionScript = d.presentacionScript;
    if (d.presentacionDescripcion) out.metodoPreviewTexto = d.presentacionDescripcion;
    if (d.presentacionBoton) out.presentacionBoton = d.presentacionBoton;
    if (d.presentacionImagen) out.metodoPreviewImagen = d.presentacionImagen;
    return out;
}

function mapTarjetasGlobales(d) {
    if (!d) return {};
    const out = {};
    // Bio Global
    if (d.bioTitular) out.bioTarjetaTitular = d.bioTitular;
    if (d.bioResumen) out.bioTarjetaResumen = d.bioResumen;
    if (d.bioImagenPaisaje) out.bioTarjetaImagenPaisaje = d.bioImagenPaisaje;
    if (d.bioImagenPerfil) out.bioTarjetaImagenPerfil = d.bioImagenPerfil;
    // Tarjetas Asesorías
    const tarjetasAsesorias = [];
    [d.tarjetaAsesoria1, d.tarjetaAsesoria2, d.tarjetaAsesoria3].forEach(t => {
        if (t && (t.titulo || t.descripcion)) {
            tarjetasAsesorias.push({
                titulo: t.titulo || '',
                subtitulo: t.subtitulo || '',
                descripcion: t.descripcion || '',
                imagenTarjeta: t.imagen || null,
            });
        }
    });
    if (tarjetasAsesorias.length > 0) out.tarjetasAsesoriasGlobales = tarjetasAsesorias;
    // Tarjetas Método LAB
    if (d.tarjetaMetodo1) {
        if (d.tarjetaMetodo1.titulo) out.metodoTarjeta1Titulo = d.tarjetaMetodo1.titulo;
        if (d.tarjetaMetodo1.descripcion) out.metodoTarjetaGastronomyResumen = d.tarjetaMetodo1.descripcion;
        if (d.tarjetaMetodo1.imagen) out.metodoTarjeta1Imagen = d.tarjetaMetodo1.imagen;
    }
    if (d.tarjetaMetodo2) {
        if (d.tarjetaMetodo2.titulo) out.metodoTarjeta2Titulo = d.tarjetaMetodo2.titulo;
        if (d.tarjetaMetodo2.descripcion) out.metodoTarjetaHospitalityResumen = d.tarjetaMetodo2.descripcion;
        if (d.tarjetaMetodo2.imagen) out.metodoTarjeta2Imagen = d.tarjetaMetodo2.imagen;
    }
    return out;
}

function mapAsesorias(d) {
    if (!d) return {};
    const out = {};
    if (d.heroImagen) out.asesoriasImagenHero = d.heroImagen;
    if (d.heroTitulo) out.asesoriasTituloHero = d.heroTitulo;
    if (d.introSubtitulo) out.asesoriasIntroSubtitulo = d.introSubtitulo;
    if (d.introTitulo) out.asesoriasIntroTitulo = d.introTitulo;
    if (d.inversionTexto) out.inversionTexto = d.inversionTexto;
    if (d.brochurePdf) out.brochureAsesoriasFile = d.brochurePdf;
    if (d.servicios && d.servicios.length > 0) out.asesoriasServicios = d.servicios;
    return out;
}

function mapMetodo(d) {
    if (!d) return {};
    const out = {};
    if (d.heroImagen) out.metodoImagenHero = d.heroImagen;
    if (d.heroDescripcion) out.metodoDescripcionHero = d.heroDescripcion;
    if (d.brochurePdf) out.brochureMetodoFile = d.brochurePdf;
    if (d.gastronomyDescripcion) out.metodoDetallesGastronomy = d.gastronomyDescripcion;
    if (d.hospitalityDescripcion) out.metodoDetallesHospitality = d.hospitalityDescripcion;
    if (d.gastronomyFases && d.gastronomyFases.length > 0) out.fasesGastronomy = d.gastronomyFases;
    if (d.hospitalityFases && d.hospitalityFases.length > 0) out.fasesHospitality = d.hospitalityFases;
    return out;
}

function mapHerramientas(d) {
    if (!d) return {};
    const out = {};
    if (d.herramientas && d.herramientas.length > 0) {
        out.herramientasLista = d.herramientas.map(h => ({
            titulo: h.titulo || '',
            subtitulo: h.subtitulo || '',
            resumen: h.resumen || '',
            imagen: h.imagen || null,
            precioArs: h.precioArs,
            precioUsd: h.precioUsd,
            linkMercadoPago: h.linkMercadoPago || '',
            linkStripe: h.linkStripe || '',
            id: h.id || '',
        }));
    }
    if (d.academia && d.academia.length > 0) {
        out.academiaLista = d.academia.map(a => ({
            titulo: a.titulo || '',
            subtitulo: a.subtitulo || '',
            resumen: a.resumen || '',
            imagen: a.imagen || null,
            precioArs: a.precioArs,
            precioUsd: a.precioUsd,
            linkMercadoPago: a.linkMercadoPago || '',
            linkStripe: a.linkStripe || '',
            id: a.id || '',
        }));
    }
    return out;
}

function mapDetrasDeLab(d) {
    if (!d) return {};
    const out = {};
    if (d.heroTitulo) out.bioTituloHero = d.heroTitulo;
    if (d.intro) out.bioIntro = d.intro;
    if (d.bloque1) out.bloque1 = d.bloque1;
    if (d.bloque2) out.bloque2 = d.bloque2;
    if (d.bloque3) out.bloque3 = d.bloque3;
    if (d.destacadoFinal) out.bioDestacadoFinal = d.destacadoFinal;
    return out;
}

function mapSanityDataToConfig(cfg, data) {
    if (!data) return;

    // Pestaña 1: General & Redes
    if (data.whatsappLink) cfg.enlaces.whatsapp = data.whatsappLink;
    if (data.instagramLink) cfg.enlaces.instagram = data.instagramLink;
    if (data.facebookLink) cfg.enlaces.facebook = data.facebookLink;
    if (data.contactoCta) cfg.contacto_cta = data.contactoCta;
    if (data.copyright) cfg.footer.copyright = data.copyright;
    if (data.logoFooter) {
        const logoUrl = getSanityImageUrl(data.logoFooter);
        if (logoUrl) cfg.imagenes.logo_footer = logoUrl;
    }

    // Pestaña 2: Home (Inicio)
    if (data.heroTituloTop) cfg.landing.hero.titulo_arriba = data.heroTituloTop;
    if (data.heroTituloBottom) cfg.landing.hero.titulo_abajo = data.heroTituloBottom;
    if (data.heroImagen) {
        const bgUrl = getSanityImageUrl(data.heroImagen);
        if (bgUrl) cfg.imagenes.hero_bg = bgUrl;
    }
    if (data.metodoPreviewTexto) cfg.landing.metodo_preview.descripcion = data.metodoPreviewTexto;
    if (data.metodoPreviewImagen) {
        const previewUrl = getSanityImageUrl(data.metodoPreviewImagen);
        if (previewUrl) cfg.imagenes.metodo_preview = previewUrl;
    }

    // Pestaña 4: Asesorías (Brochure PDF override)
    if (data.brochureAsesoriasFile) {
        const pdfUrl = getSanityFileUrl(data.brochureAsesoriasFile);
        if (pdfUrl) {
            cfg.enlaces.brochure_gastronomy = pdfUrl;
            cfg.enlaces.brochure_hospitality = pdfUrl;
        }
    }
    if (data.asesoriasServicios && data.asesoriasServicios.length > 0) {
        cfg.landing.servicios_preview.items = data.asesoriasServicios.map(s => {
            return {
                titulo: s.titulo,
                subtitulo: s.subtitulo,
                descripcion: s.descripcion,
                imagen: getSanityImageUrl(s.imagenTarjeta) || null
            };
        });
    }
    // Tarjetas globales de asesorías (nuevo sistema)
    if (data.tarjetasAsesoriasGlobales && data.tarjetasAsesoriasGlobales.length > 0) {
        cfg.landing.servicios_preview.items = data.tarjetasAsesoriasGlobales.map(t => ({
            titulo: t.titulo,
            subtitulo: t.subtitulo,
            descripcion: t.descripcion,
            imagen: getSanityImageUrl(t.imagenTarjeta) || null
        }));
    }

    // Hero Inicio — nuevos campos
    if (data.heroCita) cfg.landing.hero.cita = data.heroCita;
    if (data.heroBoton) cfg.landing.hero.boton = data.heroBoton;
    if (data.presentacionScript) cfg.landing.metodo_preview.script = data.presentacionScript;
    if (data.presentacionBoton) cfg.landing.metodo_preview.boton = data.presentacionBoton;

    // Pestaña 5: Método LAB (Fases del método & Brochure PDF override)
    if (data.metodoTarjetaGastronomyResumen) cfg.landing.metodo_cards.card_1.descripcion = data.metodoTarjetaGastronomyResumen;
    if (data.metodoTarjetaHospitalityResumen) cfg.landing.metodo_cards.card_2.descripcion = data.metodoTarjetaHospitalityResumen;
    if (data.metodoTarjeta1Titulo) cfg.landing.metodo_cards.card_1.titulo = data.metodoTarjeta1Titulo;
    if (data.metodoTarjeta2Titulo) cfg.landing.metodo_cards.card_2.titulo = data.metodoTarjeta2Titulo;
    if (data.metodoTarjeta1Imagen) {
        const url = getSanityImageUrl(data.metodoTarjeta1Imagen);
        if (url) cfg.imagenes.gastronomy_plan = url;
    }
    if (data.metodoTarjeta2Imagen) {
        const url = getSanityImageUrl(data.metodoTarjeta2Imagen);
        if (url) cfg.imagenes.hospitality_plan = url;
    }
    if (data.metodoDetallesGastronomy) cfg.metodo_lab.plan_gastronomy.descripcion = data.metodoDetallesGastronomy;
    if (data.metodoDetallesHospitality) cfg.metodo_lab.plan_hospitality.descripcion = data.metodoDetallesHospitality;
    if (data.fasesGastronomy && data.fasesGastronomy.length > 0) {
        cfg.metodo_lab.plan_gastronomy.que_trabajamos = data.fasesGastronomy;
    }
    if (data.fasesHospitality && data.fasesHospitality.length > 0) {
        cfg.metodo_lab.plan_hospitality.que_trabajamos = data.fasesHospitality;
    }
    if (data.brochureMetodoFile) {
        const pdfUrl = getSanityFileUrl(data.brochureMetodoFile);
        if (pdfUrl) {
            cfg.enlaces.brochure_gastronomy = pdfUrl;
            cfg.enlaces.brochure_hospitality = pdfUrl;
        }
    }

    // Pestaña 6: Herramientas — con precios y links de pago
    if (data.herramientasLista && data.herramientasLista.length > 0) {
        cfg.productos_digitales.herramientas = data.herramientasLista.map(item => {
            const imgUrl = getSanityImageUrl(item.imagen);
            return {
                id: item.id || '',
                titulo: item.titulo,
                subtitulo: item.subtitulo,
                resumen: item.resumen,
                imagen: imgUrl || 'assets/images/laura-bailone-rentabilidad-gastronomica.webp',
                precio_ars: item.precioArs || 0,
                precio_usd: item.precioUsd || 0,
                link_mp: item.linkMercadoPago || '',
                link_stripe: item.linkStripe || '',
            };
        });
    }
    if (data.academiaLista && data.academiaLista.length > 0) {
        cfg.productos_digitales.academia = data.academiaLista.map(item => {
            const imgUrl = getSanityImageUrl(item.imagen);
            return {
                id: item.id || '',
                titulo: item.titulo,
                subtitulo: item.subtitulo,
                resumen: item.resumen,
                imagen: imgUrl || 'assets/images/laura-bailone-consultoria-gastronomica.webp',
                precio_ars: item.precioArs || 0,
                precio_usd: item.precioUsd || 0,
                link_mp: item.linkMercadoPago || '',
                link_stripe: item.linkStripe || '',
            };
        });
    }
}

function renderBioFromSanity(data) {
    if (!data) return;

    // Título de la página
    const titleHero = document.querySelector('.behind-lab-title');
    if (titleHero && data.bioTituloHero) titleHero.innerText = data.bioTituloHero;

    // Intro
    const intro = document.getElementById('bio-intro');
    if (intro && data.bioIntro) intro.innerText = data.bioIntro;

    // Bloque 1 (Suiza)
    if (data.bloque1) {
        const title1 = document.getElementById('bio-title-1');
        if (title1 && data.bloque1.titulo) title1.innerText = data.bloque1.titulo;

        const desc1 = document.getElementById('bio-desc-1');
        if (desc1 && data.bloque1.descripcion) desc1.innerText = data.bloque1.descripcion;

        const img1 = document.getElementById('bio-img-1');
        if (img1 && data.bloque1.imagen) {
            const url = getSanityImageUrl(data.bloque1.imagen);
            if (url) {
                img1.src = url;
                applySanityHotspot(img1, data.bloque1.imagen);
            }
        }
    }

    // Bloque 2 (Wellness)
    if (data.bloque2) {
        const title2 = document.getElementById('bio-title-2');
        if (title2 && data.bloque2.titulo) title2.innerText = data.bloque2.titulo;

        const desc2 = document.getElementById('bio-desc-2');
        if (desc2 && data.bloque2.descripcion) desc2.innerText = data.bloque2.descripcion;

        const img2 = document.getElementById('bio-img-2');
        if (img2 && data.bloque2.imagen) {
            const url = getSanityImageUrl(data.bloque2.imagen);
            if (url) {
                img2.src = url;
                applySanityHotspot(img2, data.bloque2.imagen);
            }
        }
    }

    // Bloque 3 (Costa Rica)
    if (data.bloque3) {
        const title3 = document.getElementById('bio-title-3');
        if (title3 && data.bloque3.titulo) title3.innerText = data.bloque3.titulo;

        const desc3 = document.getElementById('bio-desc-3');
        if (desc3 && data.bloque3.descripcion) desc3.innerText = data.bloque3.descripcion;

        const img3 = document.getElementById('bio-img-3');
        if (img3 && data.bloque3.imagen) {
            const url = getSanityImageUrl(data.bloque3.imagen);
            if (url) {
                img3.src = url;
                applySanityHotspot(img3, data.bloque3.imagen);
            }
        }
    }

    // Destacado final
    const finalDest = document.getElementById('bio-destacado-final');
    if (finalDest && data.bioDestacadoFinal) finalDest.innerText = data.bioDestacadoFinal;
}

function renderAsesoriasPage(cfg, data) {
    if (!data) return;

    // Título e imagen del hero de Asesorías
    const titleHero = document.querySelector('.hero-editorial .hero-bg-text-bottom');
    if (titleHero && data.asesoriasTituloHero) titleHero.innerText = data.asesoriasTituloHero;

    const imgHero = document.querySelector('.hero-editorial img');
    if (imgHero && data.asesoriasImagenHero) {
        const url = getSanityImageUrl(data.asesoriasImagenHero);
        if (url) {
            imgHero.src = url;
            applySanityHotspot(imgHero, data.asesoriasImagenHero);
        }
    }

    // Intro
    const introSub = document.querySelector('.asesorias-intro-section .intro-heading-light');
    if (introSub && data.asesoriasIntroSubtitulo) introSub.innerText = data.asesoriasIntroSubtitulo;

    const introTitle = document.querySelector('.asesorias-intro-section .intro-heading-bold');
    if (introTitle && data.asesoriasIntroTitulo) introTitle.innerText = data.asesoriasIntroTitulo;

    // Listado de servicios dinámicos
    const wrapper = document.querySelector('.consultancies-timeline-wrapper');
    if (wrapper && data.asesoriasServicios && data.asesoriasServicios.length > 0) {
        wrapper.innerHTML = data.asesoriasServicios.map((srv) => {
            const paraItems = srv.para ? srv.para.split('\n').filter(i => i.trim() !== '') : [];
            const resItems = srv.resultados ? srv.resultados.split('\n').filter(i => i.trim() !== '') : [];
            return `
                <div class="consultancy-grid gsap-fade-up">
                    <!-- Columna Izquierda -->
                    <div class="consultancy-left-col">
                        <span class="consultancy-subtitle">${srv.subtitulo || ''}</span>
                        <h2 class="consultancy-title">${srv.titulo || ''}</h2>
                        <p class="consultancy-desc">
                            ${srv.descripcion || ''}
                        </p>
                        ${paraItems.length > 0 ? `
                        <div class="consultancy-para-area">
                            <h4 class="list-title">PARA:</h4>
                            <ul class="consultancy-list">
                                ${paraItems.map(i => `<li>${i}</li>`).join('')}
                            </ul>
                        </div>
                        ` : ''}
                        <div class="consultancy-cta-wrapper">
                            <a href="${cfg.enlaces.whatsapp}" target="_blank" class="btn">${cfg.contacto_cta || 'INICIA CON UNA REUNIÓN DIAGNÓSTICO GRATUITA'}</a>
                            <a href="${cfg.enlaces.brochure_gastronomy || 'brochure-asesorias.html'}" target="_blank" class="btn-brochure">BROCHURE</a>
                        </div>
                    </div>
                    
                    <!-- Columna Derecha -->
                    <div class="consultancy-right-col">
                        ${resItems.length > 0 ? `
                        <h4 class="list-title">RESULTADOS:</h4>
                        <ul class="consultancy-list">
                            ${resItems.map(i => `<li>${i}</li>`).join('')}
                        </ul>
                        ` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    // Texto de inversión
    const inversionEl = document.querySelector('.inversion-servicio-box p');
    if (inversionEl && data.inversionTexto) {
        inversionEl.innerText = data.inversionTexto;
    }
}

function renderHomeBio(data) {
    if (!data) return;
    
    if (data.bioTarjetaTitular) {
        const el = document.getElementById('home-bio-headline');
        if (el) el.innerText = data.bioTarjetaTitular;
    }
    if (data.bioTarjetaResumen) {
        const el = document.getElementById('home-bio-description');
        if (el) el.innerText = data.bioTarjetaResumen;
    }
    if (data.bioTarjetaImagenPaisaje) {
        const url = getSanityImageUrl(data.bioTarjetaImagenPaisaje);
        if (url) {
            const el = document.getElementById('home-bio-landscape');
            if (el) {
                el.src = url;
                applySanityHotspot(el, data.bioTarjetaImagenPaisaje);
            }
        }
    }
    if (data.bioTarjetaImagenPerfil) {
        const url = getSanityImageUrl(data.bioTarjetaImagenPerfil);
        if (url) {
            const el = document.getElementById('home-bio-portrait');
            if (el) {
                el.src = url;
                applySanityHotspot(el, data.bioTarjetaImagenPerfil);
            }
        }
    }
}
