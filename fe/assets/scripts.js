// ============================================
// ARCHIVO: main.js
// UBICACIÓN: assets/scripts/main.js
// PROPÓSITO: Funcionalidad interactiva del landing page
// ESTRATEGIA: Progressive Enhancement
//   - HTML y CSS funcionan sin JS
//   - JS mejora la experiencia
// ============================================

// ========== 1. PATRÓN DE INICIALIZACIÓN ==========
// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    /*
      DOMContentLoaded vs window.onload:
      - DOMContentLoaded: HTML parseado, sin esperar imágenes
      - window.onload: Todo cargado (imágenes, CSS, scripts)
      
      Usamos DOMContentLoaded porque la funcionalidad
      no depende de recursos externos.
    */
    
    // ========== 2. DECLARACIÓN DE VARIABLES GLOBALES ==========
    // Cachear elementos DOM para mejor performance
    const loginForm = document.getElementById('login-form');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.querySelector('.search-btn');
    const togglePasswordBtn = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('password');
    const quantityButtons = document.querySelectorAll('.qty-btn');
    const quantityValue = document.querySelector('.qty-value');
    const socialButtons = document.querySelectorAll('.social-btn');
    const subscribeForm = document.querySelector('.subscribe-form');
    const navLinks = document.querySelectorAll('.nav-link');
    const playButtons = document.querySelectorAll('.play-btn');
    /*
      POR QUÉ CACHEAR ELEMENTOS:
      1. Una sola consulta al DOM
      2. Mejor performance (DOM queries son costosas)
      3. Código más limpio y mantenible
      
      querySelector vs getElementById:
      - getElementById: más rápido, solo por ID
      - querySelector: más flexible (cualquier selector CSS)
    */
    
    // ========== 3. FUNCIONES DE VALIDACIÓN ==========
    /**
     * VALIDACIÓN DEL FORMULARIO DE LOGIN
     * @param {Event} event - Evento submit del formulario
     * @returns {boolean} - false para prevenir envío
     * 
     * Responsabilidades:
     * 1. Prevenir envío por defecto
     * 2. Validar campos
     * 3. Mostrar errores
     * 4. Simular envío exitoso
     */
    function validateLoginForm(event) {
        event.preventDefault(); // Paso 1: Prevenir envío normal
        
        // Obtener valores de los campos
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        let isValid = true; // Bandera de validación
        
        // Paso 2: Limpiar mensajes anteriores
        clearValidationMessages();
        
        // VALIDACIÓN DE NOMBRE DE USUARIO
        if (!username) {
            // Caso 1: Campo vacío
            showError('username', 'Por favor ingresa tus nombres completos');
            isValid = false;
        } else if (username.length < 3) {
            // Caso 2: Muy corto
            showError('username', 'El nombre debe tener al menos 3 caracteres');
            isValid = false;
        }
        /*
          TÉCNICAS DE VALIDACIÓN:
          1. Validación en cliente (JS): Respuesta inmediata
          2. Validación en servidor (PHP/Node): Seguridad
          
          Siempre validar en ambos lados.
        */
        
        // VALIDACIÓN DE CONTRASEÑA
        if (!password) {
            showError('password', 'Por favor ingresa tu clave');
            isValid = false;
        } else if (password.length < 6) {
            showError('password', 'La clave debe tener al menos 6 caracteres');
            isValid = false;
        }
        
        // Paso 4: Si todo es válido, simular envío
        if (isValid) {
            simulateLogin(username); // Función de demostración
        }
        
        return false; // Prevenir envío real (form action="...")
    }
    
    /**
     * MOSTRAR MENSAJE DE ERROR EN FORMULARIO
     * @param {string} fieldId - ID del campo con error
     * @param {string} message - Mensaje de error
     * 
     * Técnica: Crear elemento dinámico de error
     * Alternativa: usar constraint validation API nativa
     */
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const formGroup = field.closest('.form-group'); // Padre más cercano
        
        // Crear elemento de error si no existe
        let errorElement = formGroup.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            
            // Estilos inline (mejor en CSS, pero para demo)
            errorElement.style.color = '#dc3545'; // Rojo Bootstrap
            errorElement.style.fontSize = '0.875rem'; // 14px
            errorElement.style.marginTop = '0.25rem';
            
            formGroup.appendChild(errorElement); // Añadir al DOM
        }
        
        errorElement.textContent = message; // Establecer mensaje
        field.style.borderColor = '#dc3545'; // Resaltar campo
    }
    
    /**
     * LIMPIAR MENSAJES DE VALIDACIÓN
     * Usado antes de validar nuevamente
     */
    function clearValidationMessages() {
        // Remover todos los elementos .error-message
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        
        // Restaurar bordes originales
        document.querySelectorAll('input').forEach(input => {
            input.style.borderColor = '';
        });
    }
    
    /**
     * SIMULAR INICIO DE SESIÓN EXITOSO
     * @param {string} username - Nombre del usuario
     * 
     * En producción: fetch() a API real
     * Aquí: demo con setTimeout
     */
    function simulateLogin(username) {
        const loginButton = document.querySelector('.btn-login');
        const originalText = loginButton.innerHTML; // Guardar estado original
        
        // Paso 1: Mostrar estado de carga
        loginButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Iniciando sesión...';
        loginButton.disabled = true; // Prevenir múltiples clics
        
        /*
          ICONOS DINÁMICOS:
          fa-spinner: ícono de carga
          fa-spin: animación CSS de rotación
          Clases de Font Awesome para estados
        */
        
        // Paso 2: Simular llamada a API (1500ms)
        setTimeout(() => {
            // Paso 3: Mostrar éxito
            loginButton.innerHTML = '<i class="fas fa-check"></i> ¡Bienvenido, ' + username + '!';
            loginButton.style.backgroundColor = '#28a745'; // Verde Bootstrap
            
            // Paso 4: Restaurar después de 3 segundos
            setTimeout(() => {
                loginButton.innerHTML = originalText;
                loginButton.disabled = false;
                loginButton.style.backgroundColor = ''; // Volver al original
                loginForm.reset(); // Limpiar formulario
            }, 3000);
        }, 1500);
    }
    
    // ========== 4. FUNCIONALIDAD DE BÚSQUEDA ==========
    /**
     * MANEJAR BÚSQUEDA DE SERVICIOS
     * 
     * Técnica: Filtrado en cliente
     * En producción: fetch() a API de búsqueda
     */
    function handleSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        
        // Validación básica
        if (!searchTerm) {
            alert('Por favor ingresa un término de búsqueda');
            searchInput.focus(); // UX: poner foco en campo
            return;
        }
        
        // Obtener todos los servicios
        const services = document.querySelectorAll('.service-item h4');
        let found = false; // Bandera para resultados
        
        // Iterar sobre cada servicio
        services.forEach(service => {
            const serviceText = service.textContent.toLowerCase();
            const serviceItem = service.closest('.service-item');
            
            // Comprobar coincidencia
            if (serviceText.includes(searchTerm)) {
                // Resaltar servicio encontrado
                serviceItem.style.backgroundColor = '#e8f4fd';
                serviceItem.style.border = '2px solid var(--primary-bg)';
                found = true;
                
                // Scroll suave al servicio
                serviceItem.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' // Centrar en viewport
                });
            } else {
                // Restaurar estilos originales
                serviceItem.style.backgroundColor = '';
                serviceItem.style.border = '';
            }
        });
        
        // Feedback si no hay resultados
        if (!found) {
            alert('No se encontraron servicios con ese término. Intenta con otra palabra.');
        }
    }
    
    // ========== 5. SELECTOR DE CANTIDAD ==========
    /**
     * ACTUALIZAR CANTIDAD DEL PRODUCTO
     * @param {number} change - Cambio (+1 o -1)
     */
    function updateQuantity(change) {
        let currentQty = parseInt(quantityValue.textContent);
        let newQty = currentQty + change;
        
        // Validación: mínimo 1
        if (newQty < 1) newQty = 1;
        
        // Actualizar UI
        quantityValue.textContent = newQty;
        updatePrice(newQty); // Actualizar precio total
    }
    
    /**
     * ACTUALIZAR PRECIO TOTAL
     * @param {number} quantity - Nueva cantidad
     */
    function updatePrice(quantity) {
        const unitPrice = 31; // Precio unitario fijo
        const totalPrice = quantity * unitPrice;
        const priceElement = document.querySelector('.service-price');
        
        // Actualizar texto
        priceElement.textContent = `$${totalPrice}`;
        
        // Efecto visual de actualización
        priceElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
            priceElement.style.transform = 'scale(1)';
        }, 300);
    }
    
    // ========== 6. LOGIN CON REDES SOCIALES ==========
    /**
     * MANEJAR CLIC EN BOTONES DE REDES SOCIALES
     * @param {string} platform - Nombre de la plataforma
     */
    function handleSocialLogin(platform) {
        // Demo: alerta (en producción: OAuth flow)
        alert(`Iniciando sesión con ${platform}. Esta función se implementaría con las APIs correspondientes.`);
        
        // Efecto visual de feedback táctil
        const button = event.currentTarget;
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 200);
    }
    
    // ========== 7. SUSCRIPCIÓN A NEWSLETTER ==========
    /**
     * MANEJAR SUSCRIPCIÓN
     * @param {Event} event - Evento submit
     */
    function handleSubscribe(event) {
        event.preventDefault();
        const emailInput = subscribeForm.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        // Validar formato de email
        if (!validateEmail(email)) {
            alert('Por favor ingresa un correo electrónico válido');
            emailInput.focus();
            return;
        }
        
        const subscribeBtn = subscribeForm.querySelector('.btn-subscribe');
        const originalText = subscribeBtn.textContent;
        
        // Mostrar estado de carga
        subscribeBtn.textContent = 'Suscribiendo...';
        subscribeBtn.disabled = true;
        
        // Simular envío a servidor
        setTimeout(() => {
            subscribeBtn.textContent = '¡Suscrito!';
            subscribeBtn.style.backgroundColor = '#28a745';
            
            // Restaurar después de 2 segundos
            setTimeout(() => {
                subscribeBtn.textContent = originalText;
                subscribeBtn.disabled = false;
                subscribeBtn.style.backgroundColor = '';
                emailInput.value = ''; // Limpiar campo
                alert('¡Gracias por suscribirte! Recibirás nuestras novedades pronto.');
            }, 2000);
        }, 1000);
    }
    
    /**
     * VALIDAR FORMATO DE EMAIL CON REGEX
     * @param {string} email - Email a validar
     * @returns {boolean} - true si es válido
     */
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
        /*
          EXPLICACIÓN REGEX:
          ^         : inicio de string
          [^\s@]+   : uno o más caracteres que no sean espacio o @
          @         : carácter @
          [^\s@]+   : dominio (sin espacios o @)
          \.        : punto literal
          [^\s@]+   : extensión (com, org, etc.)
          $         : fin de string
          
          Alternativa: input[type="email"] tiene validación nativa
        */
    }
    
    // ========== 8. NAVEGACIÓN SUAVE (SMOOTH SCROLL) ==========
    /**
     * MANEJAR NAVEGACIÓN SUAVE ENTRE SECCIONES
     * @param {Event} event - Evento click del enlace
     */
    function handleSmoothNavigation(event) {
        event.preventDefault(); // Prevenir salto brusco
        const targetId = this.getAttribute('href'); // Ej: "#services"
        
        // Solo para enlaces internos (#)
        if (targetId.startsWith('#')) {
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Scroll suave con opciones
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Ajustar para header fijo
                    behavior: 'smooth'
                });
                
                // Actualizar estado activo en navegación
                navLinks.forEach(link => {
                    link.setAttribute('aria-current', 'false');
                    link.classList.remove('active');
                });
                
                this.setAttribute('aria-current', 'page');
                this.classList.add('active');
            }
        }
    }
    
    // ========== 9. REPRODUCCIÓN DE VIDEOS ==========
    /**
     * CONTROLAR REPRODUCCIÓN DE VIDEOS EMBEBIDOS
     * @param {Event} event - Evento click del botón play
     */
    function handleVideoPlay(event) {
        event.preventDefault();
        const videoContainer = this.closest('.video-container');
        const iframe = videoContainer.querySelector('iframe');
        
        if (iframe) {
            // Obtener src actual
            const currentSrc = iframe.src;
            
            // Añadir autoplay=1 si no está presente
            if (!currentSrc.includes('autoplay=1')) {
                iframe.src = currentSrc.includes('?') 
                    ? currentSrc + '&autoplay=1' 
                    : currentSrc + '?autoplay=1';
            }
            
            // Ocultar botón de play
            this.style.display = 'none';
        }
    }
    
    // ========== 10. TOGGLE VISIBILIDAD DE CONTRASEÑA ==========
    /**
     * MOSTRAR/OCULTAR CONTRASEÑA
     */
    function togglePasswordVisibility() {
        const type = passwordInput.getAttribute('type') === 'password' 
            ? 'text' 
            : 'password';
        
        passwordInput.setAttribute('type', type); // Cambiar tipo
        
        // Cambiar ícono dinámicamente
        const icon = this.querySelector('i');
        icon.className = type === 'password' 
            ? 'fas fa-eye' 
            : 'fas fa-eye-slash';
        
        // Actualizar aria-label para screen readers
        this.setAttribute('aria-label', 
            type === 'password' 
                ? 'Mostrar clave' 
                : 'Ocultar clave');
    }
    
    // ========== 11. MANEJO DE EVENTOS DE TECLADO (ACCESSIBILITY) ==========
    /**
     * MANEJAR NAVEGACIÓN CON TECLADO
     * @param {KeyboardEvent} event - Evento keydown
     */
    function handleKeyboardNavigation(event) {
        // Detectar navegación con Tab
        if (event.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
            /*
              Esta clase puede mostrar outlines específicos
              Mejora accesibilidad sin afectar diseño de ratón
            */
        }
        
        // Buscar con Enter en campo de búsqueda
        if (event.key === 'Enter' && event.target === searchInput) {
            handleSearch();
        }
        
        // Cerrar menús desplegables con Escape
        if (event.key === 'Escape') {
            document.querySelectorAll('[aria-expanded="true"]').forEach(el => {
                el.setAttribute('aria-expanded', 'false');
            });
        }
    }
    
    // ========== 12. EFECTOS HOVER (UX ENHANCEMENT) ==========
    /**
     * EFECTO HOVER EN TARJETAS DE SERVICIO
     * @param {MouseEvent} event - Evento mouseenter/mouseleave
     */
    function handleServiceHover(event) {
        const serviceCard = event.currentTarget;
        serviceCard.style.transform = event.type === 'mouseenter' 
            ? 'translateY(-10px)' 
            : 'translateY(0)';
        /*
          translateY vs margin-top:
          - translateY: mejor performance (compositor layer)
          - No afecta layout de otros elementos
        */
    }
    
    // ========== 13. INICIALIZACIÓN DE EVENT LISTENERS ==========
    /*
      REGISTRO DE EVENTOS:
      Asignar funciones a eventos del DOM
      Patrón: separar declaración de asignación
    */
    
    // Formulario de login - Submit
    if (loginForm) {
        loginForm.addEventListener('submit', validateLoginForm);
    }
    
    // Búsqueda - Click y Enter
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                handleSearch();
            }
        });
    }
    
    // Contraseña - Toggle visibility
    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener('click', togglePasswordVisibility);
    }
    
    // Selector de cantidad - Botones +/-
    if (quantityButtons.length > 0) {
        quantityButtons.forEach(button => {
            button.addEventListener('click', function() {
                const change = this.textContent === '+' ? 1 : -1;
                updateQuantity(change);
            });
        });
    }
    
    // Botones de redes sociales
    if (socialButtons.length > 0) {
        socialButtons.forEach(button => {
            const platform = button.textContent.trim();
            button.addEventListener('click', () => handleSocialLogin(platform));
        });
    }
    
    // Suscripción a newsletter
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', handleSubscribe);
    }
    
    // Navegación suave
    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', handleSmoothNavigation);
        });
    }
    
    // Reproducción de videos
    if (playButtons.length > 0) {
        playButtons.forEach(button => {
            button.addEventListener('click', handleVideoPlay);
        });
    }
    
    // Eventos de teclado (document-wide)
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    // Eventos de ratón (detectar cambio de método de entrada)
    document.addEventListener('mouseup', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Hover en servicios
    document.querySelectorAll('.service-item').forEach(item => {
        item.addEventListener('mouseenter', handleServiceHover);
        item.addEventListener('mouseleave', handleServiceHover);
    });
    
    // ========== 14. CARGA DIFERIDA DE IMÁGENES (PERFORMANCE) ==========
    /**
     * LAZY LOADING DE IMÁGENES CON INTERSECTION OBSERVER
     * API moderna para detectar elementos visibles
     */
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        // Verificar soporte del navegador
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        // Cargar imagen (de data-src a src)
                        img.src = img.dataset.src;
                        imageObserver.unobserve(img); // Dejar de observar
                    }
                });
            });
            
            // Observar cada imagen
            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback para navegadores antiguos
            images.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }
    
    // Inicializar lazy loading
    lazyLoadImages();
    
    // ========== 15. MANEJO RESPONSIVE CON JS ==========
    /**
     * AJUSTAR MENÚ EN DISPOSITIVOS MÓVILES
     */
    function handleResponsiveMenu() {
        const navMenu = document.querySelector('.nav-menu');
        const screenWidth = window.innerWidth;
        
        if (screenWidth <= 768) {
            if (!navMenu.classList.contains('mobile-menu')) {
                navMenu.classList.add('mobile-menu');
                // En producción: aquí transformar menú a hamburguesa
            }
        } else {
            navMenu.classList.remove('mobile-menu');
        }
    }
    
    // Inicializar y escuchar resize
    handleResponsiveMenu();
    window.addEventListener('resize', handleResponsiveMenu);
    
    // ========== 16. ANUNCIOS PARA SCREEN READERS (ACCESSIBILITY) ==========
    /**
     * MANEJAR ANUNCIOS PARA LECTORES DE PANTALLA
     * @param {string} message - Mensaje a anunciar
     */
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);
        
        // Remover después de anunciar
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
    
    // ========== 17. INICIALIZACIÓN FINAL Y LOGGING ==========
    console.log('TributarioSAC - Landing Page cargado correctamente');
    
    // Anunciar carga completa para screen readers
    setTimeout(() => {
        announceToScreenReader('Página de TributarioSAC cargada completamente. Usa Tab para navegar.');
    }, 1000);
});

// ========== 18. POLYFILL PARA NAVEGADORES ANTIGUOS ==========
/*
  Polyfill para Element.closest()
  Necesario para IE11 y navegadores antiguos
  Nos permite usar element.closest(selector) con confianza
*/
if (!Element.prototype.closest) {
    Element.prototype.closest = function(s) {
        var el = this;
        do {
            if (Element.prototype.matches.call(el, s)) return el;
            el = el.parentElement || el.parentNode;
        } while (el !== null && el.nodeType === 1);
        return null;
    };
}

// ========== 19. BUENAS PRÁCTICAS IMPLEMENTADAS ==========
/*
  1. DOMContentLoaded para inicialización segura
  2. Cacheo de selectores DOM para performance
  3. Funciones puras cuando es posible
  4. Validación robusta de formularios
  5. Feedback visual para todas las interacciones
  6. Manejo de errores y casos límite
  7. Accesibilidad (teclado, screen readers)
  8. Performance (lazy loading, event delegation)
  9. Responsive con JavaScript complementario
  10. Polyfills para compatibilidad
  11. Comentarios descriptivos en español
  12. Estructura modular y organizada
*/

// ========== 20. PARA PRODUCCIÓN (MEJORAS SUGERIDAS) ==========
/*
  1. Minificar y comprimir el archivo
  2. Usar módulos ES6 (import/export)
  3. Implementar error boundaries
  4. Añadir analytics y tracking
  5. Internacionalización (i18n)
  6. Service Worker para offline
  7. Pruebas unitarias (Jest, Mocha)
  8. TypeScript para tipado estático
*/