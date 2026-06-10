/**
 * ============================================
 * AppController.js - Controlador (MVC)
 * 
 * Coordina la comunicación entre el Modelo y la Vista:
 * - Inicializa la aplicación
 * - Gestiona eventos del usuario (scroll, clicks, teclado)
 * - Controla la lógica de navegación
 * - Maneja la lógica del lightbox (navegación de fotos)
 * - Coordina el flujo de datos del Modelo a la Vista
 * 
 * NOTA: Este módulo NO manipula el DOM directamente,
 * delega esa responsabilidad a la Vista.
 * ============================================
 */

'use strict';

var AppController = (function () {

    // ============================================
    // ESTADO INTERNO DEL CONTROLADOR
    // ============================================

    /**
     * Índice de la foto actualmente mostrada en el lightbox
     * @type {number}
     */
    var lightboxIndiceActual = 0;

    /**
     * Cache de fotos NO placeholder para la navegación del lightbox
     * @type {Array}
     */
    var fotosReales = [];

    /**
     * Flag para controlar la frecuencia del evento scroll (throttle)
     * @type {boolean}
     */
    var scrollTicking = false;

    /**
     * IDs de las secciones para detección de sección activa
     * @type {Array<string>}
     */
    var seccionesIds = ['hero', 'intro', 'razones', 'galeria', 'carta'];


    // ============================================
    // INICIALIZACIÓN
    // ============================================

    /**
     * Método principal de inicialización
     * Se llama una vez cuando el DOM está listo
     */
    function init() {
        // 1. Inicializar la Vista (cachear elementos DOM)
        ViewRenderer.init();

        // 2. Obtener datos del Modelo y renderizar cada sección
        renderizarTodo();

        // 3. Configurar event listeners
        configurarEventos();

        // 4. Iniciar efectos visuales
        iniciarEfectos();
    }

    /**
     * Obtiene datos del Modelo y los pasa a la Vista para renderizar
     */
    function renderizarTodo() {
        // Renderizar sección intro
        var introData = DataModel.getIntroData();
        ViewRenderer.renderizarIntro(introData);

        // Renderizar las 100 razones
        var razones = DataModel.getRazones();
        ViewRenderer.renderizarRazones(razones);

        // Renderizar galería y cachear fotos reales
        var galeriaData = DataModel.getGaleriaData();
        ViewRenderer.renderizarGaleria(galeriaData);

        // Filtrar solo las fotos reales (no placeholders) para el lightbox
        fotosReales = galeriaData.filter(function (foto) {
            return !foto.esPlaceholder;
        });

        // Renderizar carta final
        var cartaData = DataModel.getCartaData();
        ViewRenderer.renderizarCarta(cartaData);
    }

    /**
     * Inicia los efectos visuales de fondo
     */
    function iniciarEfectos() {
        // Iniciar corazones flotantes
        var particlesConfig = DataModel.getParticlesConfig();
        ViewRenderer.iniciarCorazonesFlotantes(particlesConfig);
    }


    // ============================================
    // GESTIÓN DE EVENTOS
    // ============================================

    /**
     * Configura todos los event listeners de la página
     */
    function configurarEventos() {
        // --- Evento de scroll (con throttle para rendimiento) ---
        window.addEventListener('scroll', manejarScroll, { passive: true });

        // --- Clicks en la galería (delegación de eventos) ---
        var galeriaGrid = document.getElementById('galeria-grid');
        if (galeriaGrid) {
            galeriaGrid.addEventListener('click', manejarClickGaleria);
            // Soporte de teclado para accesibilidad
            galeriaGrid.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    manejarClickGaleria(e);
                }
            });
        }

        // --- Controles del lightbox ---
        var btnCerrar = document.getElementById('lightbox-cerrar');
        var btnPrev = document.getElementById('lightbox-prev');
        var btnNext = document.getElementById('lightbox-next');
        var lightbox = document.getElementById('lightbox');

        if (btnCerrar) {
            btnCerrar.addEventListener('click', ViewRenderer.cerrarLightbox);
        }
        if (btnPrev) {
            btnPrev.addEventListener('click', navegarLightboxAnterior);
        }
        if (btnNext) {
            btnNext.addEventListener('click', navegarLightboxSiguiente);
        }

        // Cerrar lightbox al hacer click en el fondo oscuro
        if (lightbox) {
            lightbox.addEventListener('click', function (e) {
                if (e.target === lightbox || e.target.classList.contains('lightbox__contenido')) {
                    ViewRenderer.cerrarLightbox();
                }
            });
        }

        // --- Atajos de teclado ---
        document.addEventListener('keydown', manejarTeclado);

        // --- Evento personalizado: contador visible ---
        document.addEventListener('contadorVisible', function () {
            var config = DataModel.getContadorConfig();
            ViewRenderer.animarContador(config);
        });

        // --- Navegación suave para los enlaces del nav ---
        var enlacesNav = document.querySelectorAll('.nav__enlace');
        enlacesNav.forEach(function (enlace) {
            enlace.addEventListener('click', function (e) {
                e.preventDefault();
                var targetId = this.getAttribute('href').substring(1);
                var targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // --- Click en el indicador de scroll del hero ---
        var scrollIndicador = document.getElementById('scroll-indicador');
        if (scrollIndicador) {
            scrollIndicador.addEventListener('click', function () {
                var introSection = document.getElementById('intro');
                if (introSection) {
                    introSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
            scrollIndicador.style.cursor = 'pointer';
        }
    }


    // ============================================
    // MANEJO DE SCROLL
    // ============================================

    /**
     * Manejador optimizado del evento scroll
     * Usa requestAnimationFrame para evitar jank visual
     */
    function manejarScroll() {
        if (!scrollTicking) {
            requestAnimationFrame(function () {
                var scrollY = window.scrollY || window.pageYOffset;

                // Actualizar apariencia de la navegación
                ViewRenderer.actualizarNavegacion(scrollY);

                // Detectar la sección activa y actualizar el nav
                detectarSeccionActiva();

                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }

    /**
     * Detecta qué sección es la más visible actualmente
     * y marca su enlace de navegación como activo
     */
    function detectarSeccionActiva() {
        var scrollPos = window.scrollY + window.innerHeight / 3;
        var seccionActiva = 'hero';

        // Iterar las secciones de arriba a abajo
        for (var i = 0; i < seccionesIds.length; i++) {
            var seccion = document.getElementById(seccionesIds[i]);
            if (seccion && seccion.offsetTop <= scrollPos) {
                seccionActiva = seccionesIds[i];
            }
        }

        ViewRenderer.marcarEnlaceActivo(seccionActiva);
    }


    // ============================================
    // MANEJO DE GALERÍA Y LIGHTBOX
    // ============================================

    /**
     * Maneja el click en un item de la galería
     * Abre el lightbox si la foto no es placeholder
     * @param {Event} e - Evento de click
     */
    function manejarClickGaleria(e) {
        // Encontrar el item de galería más cercano (delegación de eventos)
        var item = e.target.closest('.galeria__item');
        if (!item) return;

        var indice = parseInt(item.getAttribute('data-foto-index'), 10);
        var galeriaData = DataModel.getGaleriaData();

        // Verificar que exista la foto y no sea placeholder
        if (galeriaData[indice] && !galeriaData[indice].esPlaceholder) {
            lightboxIndiceActual = indice;
            ViewRenderer.abrirLightbox(
                galeriaData[indice].src,
                galeriaData[indice].caption
            );
        }
    }

    /**
     * Navega a la foto anterior en el lightbox
     */
    function navegarLightboxAnterior() {
        if (fotosReales.length === 0) return;

        // Buscar el índice anterior (cíclico)
        var galeriaData = DataModel.getGaleriaData();
        var intentos = galeriaData.length;

        do {
            lightboxIndiceActual = (lightboxIndiceActual - 1 + galeriaData.length) % galeriaData.length;
            intentos--;
        } while (galeriaData[lightboxIndiceActual].esPlaceholder && intentos > 0);

        if (!galeriaData[lightboxIndiceActual].esPlaceholder) {
            ViewRenderer.actualizarLightbox(
                galeriaData[lightboxIndiceActual].src,
                galeriaData[lightboxIndiceActual].caption
            );
        }
    }

    /**
     * Navega a la siguiente foto en el lightbox
     */
    function navegarLightboxSiguiente() {
        if (fotosReales.length === 0) return;

        var galeriaData = DataModel.getGaleriaData();
        var intentos = galeriaData.length;

        do {
            lightboxIndiceActual = (lightboxIndiceActual + 1) % galeriaData.length;
            intentos--;
        } while (galeriaData[lightboxIndiceActual].esPlaceholder && intentos > 0);

        if (!galeriaData[lightboxIndiceActual].esPlaceholder) {
            ViewRenderer.actualizarLightbox(
                galeriaData[lightboxIndiceActual].src,
                galeriaData[lightboxIndiceActual].caption
            );
        }
    }


    // ============================================
    // MANEJO DE TECLADO
    // ============================================

    /**
     * Maneja atajos de teclado globales
     * @param {KeyboardEvent} e - Evento de teclado
     */
    function manejarTeclado(e) {
        var lightbox = document.getElementById('lightbox');
        var estaAbierto = lightbox && lightbox.classList.contains('lightbox--activo');

        if (!estaAbierto) return;

        switch (e.key) {
            case 'Escape':
                // Cerrar lightbox con Escape
                ViewRenderer.cerrarLightbox();
                break;
            case 'ArrowLeft':
                // Foto anterior con flecha izquierda
                navegarLightboxAnterior();
                break;
            case 'ArrowRight':
                // Foto siguiente con flecha derecha
                navegarLightboxSiguiente();
                break;
        }
    }


    // ============================================
    // API PÚBLICA DEL CONTROLADOR
    // ============================================

    return {
        /**
         * Punto de entrada: inicializa toda la aplicación
         */
        init: init
    };

})();
