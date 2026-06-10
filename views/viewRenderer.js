/**
 * ============================================
 * ViewRenderer.js - Vista (MVC)
 * 
 * Responsable de toda la manipulación del DOM:
 * - Renderizar elementos HTML dinámicamente
 * - Crear y gestionar animaciones visuales
 * - Manejar el observador de intersección (scroll)
 * - Controlar los corazones flotantes
 * - Gestionar el efecto contador animado
 * 
 * NOTA: Este módulo NO maneja lógica de negocio
 * ni datos directamente. Recibe datos del Controlador.
 * ============================================
 */

'use strict';

var ViewRenderer = (function () {

    // ============================================
    // REFERENCIAS A ELEMENTOS DEL DOM
    // Se cachean para evitar consultas repetidas
    // ============================================

    var elementos = {
        particulasContainer: null,    // Contenedor de corazones flotantes
        introTexto: null,             // Contenedor del texto de intro
        razonesGrid: null,            // Grid de tarjetas de razones
        galeriaGrid: null,            // Grid de fotos
        cartaContenido: null,         // Contenido de la carta
        contadorRazones: null,        // Elemento del contador numérico
        nav: null,                    // Barra de navegación
        lightbox: null,               // Modal del lightbox
        lightboxImagen: null,         // Imagen del lightbox
        lightboxCaption: null         // Caption del lightbox
    };

    /**
     * Referencia al observador de intersección
     * para animaciones al hacer scroll
     */
    var scrollObserver = null;

    /**
     * Intervalo para la generación de corazones
     */
    var heartInterval = null;

    /**
     * Flag para evitar que el contador se anime más de una vez
     */
    var contadorAnimado = false;


    // ============================================
    // INICIALIZACIÓN
    // ============================================

    /**
     * Cachea las referencias a elementos del DOM
     * Se llama una sola vez al iniciar la aplicación
     */
    function cachearElementos() {
        elementos.particulasContainer = document.getElementById('particulas-container');
        elementos.introTexto = document.getElementById('intro-texto');
        elementos.razonesGrid = document.getElementById('razones-grid');
        elementos.galeriaGrid = document.getElementById('galeria-grid');
        elementos.cartaContenido = document.getElementById('carta-contenido');
        elementos.contadorRazones = document.getElementById('contador-razones');
        elementos.nav = document.getElementById('nav-principal');
        elementos.lightbox = document.getElementById('lightbox');
        elementos.lightboxImagen = document.getElementById('lightbox-imagen');
        elementos.lightboxCaption = document.getElementById('lightbox-caption');
    }

    /**
     * Configura el Intersection Observer para animaciones de scroll
     * Los elementos con clase "animacion-scroll" se animarán al entrar al viewport
     */
    function configurarScrollObserver() {
        // Verificar soporte del navegador
        if (!('IntersectionObserver' in window)) {
            // Fallback: mostrar todos los elementos inmediatamente
            var elementosScroll = document.querySelectorAll('.animacion-scroll');
            elementosScroll.forEach(function (el) {
                el.classList.add('animacion-scroll--visible');
            });
            return;
        }

        // Configuración del observer
        var opciones = {
            root: null,           // Usa el viewport como referencia
            rootMargin: '0px',    // Sin margen adicional
            threshold: 0.15       // Se activa cuando 15% del elemento es visible
        };

        // Crear el observer
        scrollObserver = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    // Agregar clase de animación cuando el elemento es visible
                    entrada.target.classList.add('animacion-scroll--visible');

                    // Verificar si es la sección del contador para animarlo
                    if (entrada.target.closest('#razones') && !contadorAnimado) {
                        contadorAnimado = true;
                        // Notificar al controlador que debe iniciar el contador
                        var evento = new CustomEvent('contadorVisible');
                        document.dispatchEvent(evento);
                    }

                    // Dejar de observar el elemento una vez animado (optimización)
                    scrollObserver.unobserve(entrada.target);
                }
            });
        }, opciones);

        // Observar todos los elementos con la clase de animación
        var elementosParaAnimar = document.querySelectorAll('.animacion-scroll');
        elementosParaAnimar.forEach(function (el) {
            scrollObserver.observe(el);
        });
    }


    // ============================================
    // RENDERIZADO DE SECCIONES
    // ============================================

    /**
     * Renderiza la sección de introducción con los datos proporcionados
     * @param {Object} data - Datos de la intro (citaPrincipal, textoSecundario, dedicatoria)
     */
    function renderizarIntro(data) {
        if (!elementos.introTexto) return;

        // Construir el HTML de la sección intro
        var html =
            '<div class="intro__cita">' +
                '<p class="intro__texto-principal">' + data.citaPrincipal + '</p>' +
            '</div>' +
            '<p class="intro__texto-secundario">' + data.textoSecundario + '</p>' +
            '<div class="intro__decoracion">' +
                '<span class="intro__linea"></span>' +
                '<span>' + data.dedicatoria + '</span>' +
                '<span class="intro__linea"></span>' +
            '</div>';

        elementos.introTexto.innerHTML = html;
    }

    /**
     * Renderiza las 100 tarjetas de razones en el grid
     * @param {Array} razones - Array de objetos con las razones
     */
    function renderizarRazones(razones) {
        if (!elementos.razonesGrid) return;

        // Crear un DocumentFragment para mejor rendimiento
        // (se agrega al DOM una sola vez en lugar de 100 veces)
        var fragmento = document.createDocumentFragment();

        razones.forEach(function (razon, index) {
            // Crear la tarjeta
            var tarjeta = document.createElement('article');
            tarjeta.className = 'razon-card animacion-scroll';

            // Agregar clases especiales según el tipo
            if (razon.numero === 100) {
                tarjeta.classList.add('razon-card--final');
            } else if (razon.destacada) {
                tarjeta.classList.add('razon-card--destacada');
            }

            // Agregar delay escalonado para efecto cascada (máximo 0.5s)
            var delayClass = 'animacion-scroll--delay-' + ((index % 5) + 1);
            tarjeta.classList.add(delayClass);

            // Estructura interna de la tarjeta
            tarjeta.innerHTML =
                '<span class="razon-card__numero">' + razon.numero + '</span>' +
                '<p class="razon-card__texto">' + razon.texto + '</p>';

            // Atributo de accesibilidad
            tarjeta.setAttribute('aria-label', 'Razón número ' + razon.numero);

            fragmento.appendChild(tarjeta);
        });

        // Limpiar e insertar todas las tarjetas de golpe
        elementos.razonesGrid.innerHTML = '';
        elementos.razonesGrid.appendChild(fragmento);

        // Registrar las nuevas tarjetas con el observer de scroll
        if (scrollObserver) {
            var tarjetas = elementos.razonesGrid.querySelectorAll('.animacion-scroll');
            tarjetas.forEach(function (tarjeta) {
                scrollObserver.observe(tarjeta);
            });
        }
    }

    /**
     * Renderiza la galería de fotos
     * @param {Array} fotos - Array de objetos con datos de cada foto
     */
    function renderizarGaleria(fotos) {
        if (!elementos.galeriaGrid) return;

        var fragmento = document.createDocumentFragment();

        fotos.forEach(function (foto, index) {
            // Crear contenedor de la foto
            var item = document.createElement('div');
            item.className = 'galeria__item animacion-scroll animacion-scroll--delay-' + ((index % 5) + 1);
            item.setAttribute('data-foto-id', foto.id);
            item.setAttribute('data-foto-index', index);
            item.setAttribute('role', 'button');
            item.setAttribute('tabindex', '0');
            item.setAttribute('aria-label', foto.caption || 'Foto ' + foto.id);

            if (foto.esPlaceholder) {
                // Mostrar placeholder si no hay foto real
                item.innerHTML =
                    '<div class="galeria__placeholder">' +
                        '<span class="galeria__placeholder-icono">📷</span>' +
                        '<span class="galeria__placeholder-texto">Agrega tu foto aquí</span>' +
                    '</div>';
            } else {
                // Mostrar la foto real con overlay
                item.innerHTML =
                    '<img class="galeria__imagen" src="' + foto.src + '" alt="' + foto.caption + '" loading="lazy">' +
                    '<div class="galeria__overlay">' +
                        '<p class="galeria__caption">' + foto.caption + '</p>' +
                    '</div>';
            }

            fragmento.appendChild(item);
        });

        elementos.galeriaGrid.innerHTML = '';
        elementos.galeriaGrid.appendChild(fragmento);

        // Registrar con el observer
        if (scrollObserver) {
            var items = elementos.galeriaGrid.querySelectorAll('.animacion-scroll');
            items.forEach(function (item) {
                scrollObserver.observe(item);
            });
        }
    }

    /**
     * Renderiza la carta final
     * @param {Object} data - Datos de la carta (encabezado, parrafos, firma, posdata)
     */
    function renderizarCarta(data) {
        if (!elementos.cartaContenido) return;

        // Construir los párrafos de la carta
        var parrafosHTML = data.parrafos.map(function (parrafo) {
            return '<p class="carta__parrafo">' + parrafo + '</p>';
        }).join('');

        var html =
            '<h2 class="carta__encabezado">' + data.encabezado + '</h2>' +
            parrafosHTML +
            '<p class="carta__firma">' + data.firma + '</p>' +
            '<p class="carta__posdata">' + data.posdata + '</p>';

        elementos.cartaContenido.innerHTML = html;
    }


    // ============================================
    // CORAZONES FLOTANTES (PARTÍCULAS)
    // ============================================

    /**
     * Crea un corazón flotante individual
     * @param {Object} config - Configuración de las partículas
     */
    function crearCorazonFlotante(config) {
        if (!elementos.particulasContainer) return;

        // Seleccionar símbolo aleatorio
        var simbolo = config.simbolos[Math.floor(Math.random() * config.simbolos.length)];

        // Crear el elemento
        var corazon = document.createElement('span');
        corazon.className = 'corazon-flotante';
        corazon.textContent = simbolo;

        // Posición horizontal aleatoria
        var posX = Math.random() * 100;
        corazon.style.left = posX + '%';

        // Tamaño aleatorio (entre 0.6rem y 1.8rem)
        var tamano = 0.6 + Math.random() * 1.2;
        corazon.style.fontSize = tamano + 'rem';

        // Duración aleatoria de la animación
        var duracion = config.duracionMinima +
            Math.random() * (config.duracionMaxima - config.duracionMinima);
        corazon.style.animationDuration = duracion + 's';

        // Variables CSS para el movimiento lateral y rotación
        var drift = (Math.random() - 0.5) * 150;
        var rotation = Math.random() * 720 - 360;
        corazon.style.setProperty('--drift', drift + 'px');
        corazon.style.setProperty('--rotation', rotation + 'deg');

        // Color aleatorio entre rosa y púrpura
        var colores = ['#e05a72', '#ff7b95', '#8b5cf6', '#ec4899', '#a78bfa'];
        var color = colores[Math.floor(Math.random() * colores.length)];
        corazon.style.color = color;

        // Agregar al contenedor
        elementos.particulasContainer.appendChild(corazon);

        // Eliminar el corazón del DOM cuando termine la animación (limpieza)
        setTimeout(function () {
            if (corazon.parentNode) {
                corazon.parentNode.removeChild(corazon);
            }
        }, duracion * 1000 + 500);
    }

    /**
     * Inicia la generación continua de corazones flotantes
     * @param {Object} config - Configuración de las partículas
     */
    function iniciarCorazonesFlotantes(config) {
        // Crear algunos corazones iniciales con delay escalonado
        for (var i = 0; i < Math.min(config.cantidad, 8); i++) {
            (function (delay) {
                setTimeout(function () {
                    crearCorazonFlotante(config);
                }, delay * 800);
            })(i);
        }

        // Continuar creando corazones a intervalos regulares
        heartInterval = setInterval(function () {
            crearCorazonFlotante(config);
        }, config.intervaloCreacion);
    }

    /**
     * Detiene la generación de corazones
     */
    function detenerCorazones() {
        if (heartInterval) {
            clearInterval(heartInterval);
            heartInterval = null;
        }
    }


    // ============================================
    // CONTADOR ANIMADO
    // ============================================

    /**
     * Anima el contador de razones de 0 al valor final
     * Usa requestAnimationFrame para suavidad
     * @param {Object} config - Configuración del contador (valorFinal, duracion)
     */
    function animarContador(config) {
        if (!elementos.contadorRazones) return;

        var inicio = null;
        var valorActual = 0;

        /**
         * Función recursiva que actualiza el contador frame a frame
         * @param {DOMHighResTimeStamp} timestamp - Tiempo actual del frame
         */
        function paso(timestamp) {
            if (!inicio) inicio = timestamp;

            // Calcular progreso (0 a 1)
            var progreso = Math.min((timestamp - inicio) / config.duracion, 1);

            // Aplicar easing (ease-out) para desacelerar al final
            var easeOut = 1 - Math.pow(1 - progreso, 3);

            // Calcular valor actual
            valorActual = Math.floor(easeOut * config.valorFinal);

            // Actualizar el DOM
            elementos.contadorRazones.textContent = valorActual;

            // Continuar la animación si no ha terminado
            if (progreso < 1) {
                requestAnimationFrame(paso);
            }
        }

        requestAnimationFrame(paso);
    }


    // ============================================
    // NAVEGACIÓN
    // ============================================

    /**
     * Actualiza el estado visual de la navegación según el scroll
     * @param {number} scrollY - Posición actual del scroll vertical
     */
    function actualizarNavegacion(scrollY) {
        if (!elementos.nav) return;

        // Agregar/quitar clase de fondo según posición de scroll
        if (scrollY > 80) {
            elementos.nav.classList.add('nav--scrolled');
        } else {
            elementos.nav.classList.remove('nav--scrolled');
        }
    }

    /**
     * Marca el enlace de navegación activo según la sección visible
     * @param {string} seccionId - ID de la sección actualmente visible
     */
    function marcarEnlaceActivo(seccionId) {
        // Quitar la clase activa de todos los enlaces
        var enlaces = document.querySelectorAll('.nav__enlace');
        enlaces.forEach(function (enlace) {
            enlace.classList.remove('nav__enlace--activo');

            // Activar el enlace correspondiente a la sección actual
            if (enlace.getAttribute('data-seccion') === seccionId) {
                enlace.classList.add('nav__enlace--activo');
            }
        });
    }


    // ============================================
    // LIGHTBOX
    // ============================================

    /**
     * Abre el lightbox con una foto específica
     * @param {string} src - Ruta de la imagen
     * @param {string} caption - Pie de foto
     */
    function abrirLightbox(src, caption) {
        if (!elementos.lightbox || !elementos.lightboxImagen) return;

        elementos.lightboxImagen.src = src;
        elementos.lightboxCaption.textContent = caption || '';
        elementos.lightbox.classList.add('lightbox--activo');
        elementos.lightbox.setAttribute('aria-hidden', 'false');

        // Bloquear scroll del body cuando el lightbox está abierto
        document.body.style.overflow = 'hidden';
    }

    /**
     * Cierra el lightbox
     */
    function cerrarLightbox() {
        if (!elementos.lightbox) return;

        elementos.lightbox.classList.remove('lightbox--activo');
        elementos.lightbox.setAttribute('aria-hidden', 'true');

        // Restaurar scroll del body
        document.body.style.overflow = '';
    }

    /**
     * Actualiza la imagen del lightbox (para navegación prev/next)
     * @param {string} src - Nueva ruta de imagen
     * @param {string} caption - Nuevo pie de foto
     */
    function actualizarLightbox(src, caption) {
        if (!elementos.lightboxImagen) return;
        elementos.lightboxImagen.src = src;
        elementos.lightboxCaption.textContent = caption || '';
    }


    // ============================================
    // API PÚBLICA DE LA VISTA
    // ============================================

    return {
        /**
         * Inicializa la vista: cachea elementos y configura el observer
         */
        init: function () {
            cachearElementos();
            configurarScrollObserver();
        },

        /** Renderiza la sección intro */
        renderizarIntro: renderizarIntro,

        /** Renderiza las tarjetas de razones */
        renderizarRazones: renderizarRazones,

        /** Renderiza la galería de fotos */
        renderizarGaleria: renderizarGaleria,

        /** Renderiza la carta final */
        renderizarCarta: renderizarCarta,

        /** Inicia los corazones flotantes */
        iniciarCorazonesFlotantes: iniciarCorazonesFlotantes,

        /** Detiene los corazones flotantes */
        detenerCorazones: detenerCorazones,

        /** Anima el contador de razones */
        animarContador: animarContador,

        /** Actualiza la navegación según el scroll */
        actualizarNavegacion: actualizarNavegacion,

        /** Marca el enlace de nav activo */
        marcarEnlaceActivo: marcarEnlaceActivo,

        /** Abre el lightbox */
        abrirLightbox: abrirLightbox,

        /** Cierra el lightbox */
        cerrarLightbox: cerrarLightbox,

        /** Actualiza la imagen del lightbox */
        actualizarLightbox: actualizarLightbox
    };

})();
