/**
 * ============================================
 * DataModel.js - Modelo de Datos (MVC)
 * 
 * Contiene toda la información de la página:
 * - Las 100 razones por las que me gustas
 * - Mensajes de las secciones (intro, carta)
 * - Configuración de la galería de fotos
 * 
 * NOTA: Este archivo solo maneja datos puros,
 * no interactúa con el DOM.
 * ============================================
 */

'use strict';

/**
 * Modelo principal de datos de la aplicación
 * Encapsula toda la información en un objeto inmutable
 */
var DataModel = (function () {

    // ============================================
    // CONFIGURACIÓN DE MENSAJES
    // ============================================

    /**
     * Mensajes de la sección Hero (pantalla principal)
     */
    var heroData = {
        titulo: 'Para Ti',
        subtitulo: 'Porque cada momento contigo es un regalo que la vida me dio'
    };

    /**
     * Contenido de la sección de introducción
     * Puedes personalizar estos textos con tu historia
     */
    var introData = {
        citaPrincipal: 'Dicen que el destino tiene formas curiosas de actuar. ' +
            'Nosotros lo hemos comprobado una y otra vez. ' +
            'No importa cuántas veces la vida nos separe, ' +
            'siempre encontramos el camino de vuelta.',
        textoSecundario: 'Hemos pasado por momentos difíciles, por silencios largos, ' +
            'por distancias que parecían infinitas. Pero aquí estamos, ' +
            'porque lo que siento por ti es más fuerte que cualquier obstáculo. ' +
            'Esta página es mi forma de decirte todo lo que a veces ' +
            'las palabras no me alcanzan para expresar.',
        dedicatoria: 'Para la persona que le da sentido a todo'
    };

    /**
     * Contenido de la carta final
     * Personaliza cada párrafo con tus propias palabras
     */
    var cartaData = {
        encabezado: 'Mi Carta Para Ti',
        parrafos: [
            'Sé que no siempre ha sido fácil. Sé que hemos tropezado, ' +
            'que nos hemos lastimado, que hubo momentos en los que pensamos ' +
            'que todo se había terminado. Pero si algo me ha enseñado ' +
            'esta historia nuestra, es que lo real no se puede ignorar.',

            'Cada vez que intenté olvidarte, cada vez que el silencio ' +
            'llenó el espacio que debías ocupar tú, algo dentro de mí ' +
            'sabía que no era el final. Y tenía razón, porque aquí estamos ' +
            'de nuevo, encontrándonos como siempre lo hacemos.',

            'Quiero que sepas que cada una de las razones que escribí ' +
            'en esta página nació de momentos reales, de recuerdos que ' +
            'guardo como tesoros, de detalles tuyos que se quedaron ' +
            'grabados en mi corazón para siempre.',

            'No te prometo que será perfecto, porque nada lo es. ' +
            'Pero sí te prometo que valdrá la pena. Porque tú vales ' +
            'la pena. Porque nosotros valemos la pena.'
        ],
        firma: 'Con todo mi amor, siempre tuyo',
        posdata: 'P.D. Si llegaste hasta aquí, ya sabes que esto es real. ' +
            'Nunca dejé de sentir esto por ti. ❤'
    };

    // ============================================
    // LAS 100 RAZONES
    // ============================================

    /**
     * Array con las 100 razones por las que me gustas
     * Cada razón es un objeto con:
     * - numero: Número de la razón (1-100)
     * - texto: El texto descriptivo de la razón
     * - destacada: Boolean para resaltar razones especiales
     */
    var razones = [
        { numero: 1, texto: 'Por tu sonrisa, que ilumina hasta mis días más oscuros.', destacada: false },
        { numero: 2, texto: 'Por la forma en que me miras, como si fuera la persona más importante del mundo.', destacada: false },
        { numero: 3, texto: 'Por tu risa contagiosa que llena todo de alegría.', destacada: false },
        { numero: 4, texto: 'Por cómo pronuncias mi nombre, haciéndolo sonar especial.', destacada: false },
        { numero: 5, texto: 'Por tu valentía para enfrentar las dificultades de la vida.', destacada: false },
        { numero: 6, texto: 'Por cómo me haces sentir que todo estará bien con solo estar cerca.', destacada: false },
        { numero: 7, texto: 'Por tu forma única de ver el mundo.', destacada: false },
        { numero: 8, texto: 'Por esos mensajes inesperados que me alegran el día.', destacada: false },
        { numero: 9, texto: 'Por la paz que siento cuando estoy contigo.', destacada: false },
        { numero: 10, texto: 'Por cómo haces que el tiempo se detenga cuando estamos juntos.', destacada: true },

        { numero: 11, texto: 'Por tu inteligencia y la forma en que analizas las cosas.', destacada: false },
        { numero: 12, texto: 'Por esa ternura que muestras cuando bajas la guardia.', destacada: false },
        { numero: 13, texto: 'Por cómo me desafías a ser mejor persona cada día.', destacada: false },
        { numero: 14, texto: 'Por tu fortaleza, que admiro más de lo que imaginas.', destacada: false },
        { numero: 15, texto: 'Por esos silencios cómodos que compartimos.', destacada: false },
        { numero: 16, texto: 'Por la forma en que juegas con tu cabello sin darte cuenta.', destacada: false },
        { numero: 17, texto: 'Por tu dedicación en todo lo que te propones.', destacada: false },
        { numero: 18, texto: 'Por cómo me haces reír cuando menos lo espero.', destacada: false },
        { numero: 19, texto: 'Por esa mirada profunda que dice más que mil palabras.', destacada: false },
        { numero: 20, texto: 'Por la manera en que me abrazas, como si no quisieras soltarme nunca.', destacada: true },

        { numero: 21, texto: 'Por tu voz, que es la melodía más hermosa que he escuchado.', destacada: false },
        { numero: 22, texto: 'Por cómo te preocupas por los demás, aunque no lo demuestres.', destacada: false },
        { numero: 23, texto: 'Por esos pequeños detalles que tienes sin que te los pida.', destacada: false },
        { numero: 24, texto: 'Por la forma en que caminas, con esa seguridad que me encanta.', destacada: false },
        { numero: 25, texto: 'Por tu honestidad, aunque a veces duela.', destacada: false },
        { numero: 26, texto: 'Por cómo me miras cuando crees que no me doy cuenta.', destacada: false },
        { numero: 27, texto: 'Por esa energía que transmites y que me contagia.', destacada: false },
        { numero: 28, texto: 'Por tu capacidad de perdonar y seguir adelante.', destacada: false },
        { numero: 29, texto: 'Por cómo haces que los problemas parezcan más pequeños.', destacada: false },
        { numero: 30, texto: 'Por esa dulzura escondida que solo yo conozco.', destacada: true },

        { numero: 31, texto: 'Porque a pesar de todo, siempre volvemos a encontrarnos.', destacada: false },
        { numero: 32, texto: 'Por la química que existe entre nosotros, imposible de negar.', destacada: false },
        { numero: 33, texto: 'Por cómo me haces sentir mariposas en el estómago, como la primera vez.', destacada: false },
        { numero: 34, texto: 'Por tu determinación para luchar por lo que quieres.', destacada: false },
        { numero: 35, texto: 'Por esos ojos que me atraparon desde el primer momento.', destacada: false },
        { numero: 36, texto: 'Por cómo haces que cada momento juntos sea inolvidable.', destacada: false },
        { numero: 37, texto: 'Por tu sentido del humor que me hace el día más ligero.', destacada: false },
        { numero: 38, texto: 'Por la forma en que me escuchas, con atención genuina.', destacada: false },
        { numero: 39, texto: 'Por cómo hueles, ese aroma que me vuelve loco.', destacada: false },
        { numero: 40, texto: 'Por esa sonrisa tímida que pones cuando te digo algo bonito.', destacada: true },

        { numero: 41, texto: 'Por tu autenticidad, nunca intentas ser alguien que no eres.', destacada: false },
        { numero: 42, texto: 'Por la pasión que pones en las cosas que amas.', destacada: false },
        { numero: 43, texto: 'Por cómo te ves cuando acabas de despertar.', destacada: false },
        { numero: 44, texto: 'Por esas conversaciones profundas a altas horas de la noche.', destacada: false },
        { numero: 45, texto: 'Por hacerme sentir mejor, aun cuando el mundo se me viene encima.', destacada: false },
        { numero: 46, texto: 'Por cómo te emocionas con las cosas pequeñas.', destacada: false },
        { numero: 47, texto: 'Por esa conexión inexplicable que tenemos.', destacada: false },
        { numero: 48, texto: 'Por la forma en que me brillan tus ojitos al verme.', destacada: false },
        { numero: 49, texto: 'Por tu paciencia, aunque a veces se agote.', destacada: false },
        { numero: 50, texto: 'Porque me enseñaste qué es querer de verdad.', destacada: true },

        { numero: 51, texto: 'Por cómo tu presencia llena cualquier espacio.', destacada: false },
        { numero: 52, texto: 'Por esos momentos de locura que compartimos.', destacada: false },
        { numero: 53, texto: 'Por tu lealtad, una de las cosas que más valoro de ti.', destacada: false },
        { numero: 54, texto: 'Por cómo me motivas sin siquiera proponértelo.', destacada: false },
        { numero: 55, texto: 'Por esa vulnerabilidad que me muestras solo a mí.', destacada: false },
        { numero: 56, texto: 'Por la forma en que dices "te amo" y mi mundo cambia.', destacada: false },
        { numero: 57, texto: 'Por cómo haces que quiera ser la mejor versión de mí.', destacada: false },
        { numero: 58, texto: 'Por tus manos, que encajan perfectamente con las mías.', destacada: false },
        { numero: 59, texto: 'Por esa terquedad que me desespera pero que secretamente amo.', destacada: false },
        { numero: 60, texto: 'Por cómo peleas por lo nuestro aunque sea difícil.', destacada: true },

        { numero: 61, texto: 'Por tu forma de amar, intensa y profunda.', destacada: false },
        { numero: 62, texto: 'Por cómo me haces sentir la persona más afortunada del mundo.', destacada: false },
        { numero: 63, texto: 'Por esas miradas cómplices que solo nosotros entendemos.', destacada: false },
        { numero: 64, texto: 'Por tu creatividad y la forma en que expresas tus ideas.', destacada: false },
        { numero: 65, texto: 'Por cómo te iluminas cuando hablas de algo que te apasiona.', destacada: false },
        { numero: 66, texto: 'Por esa capacidad de hacerme sentir en casa estando contigo.', destacada: false },
        { numero: 67, texto: 'Por los sacrificios que has hecho por nosotros.', destacada: false },
        { numero: 68, texto: 'Por cómo me cuidas cuando estoy mal.', destacada: false },
        { numero: 69, texto: 'Por tu forma de besar, que me hace olvidar todo lo demás.', destacada: false },
        { numero: 70, texto: 'Por esas fotos que me mandas que me alegran el día.', destacada: true },

        { numero: 71, texto: 'Por tu espíritu libre que me inspira a vivir más.', destacada: false },
        { numero: 72, texto: 'Por cómo te enojas cuando algo te molesta, me pareces adorable.', destacada: false },
        { numero: 73, texto: 'Por la forma en que me defiendes ante los demás.', destacada: false },
        { numero: 74, texto: 'Por cómo haces que las distancias no importen.', destacada: false },
        { numero: 75, texto: 'Por tu corazón noble, aunque lo escondas tras una coraza.', destacada: false },
        { numero: 76, texto: 'Por esas noches en las que no queríamos soltar el teléfono.', destacada: false },
        { numero: 77, texto: 'Por la forma en que me miras a los ojos cuando me hablas.', destacada: false },
        { numero: 78, texto: 'Por cómo cada reencuentro se siente como la primera vez.', destacada: false },
        { numero: 79, texto: 'Por tu capacidad de sorprenderme siempre.', destacada: false },
        { numero: 80, texto: 'Por esa complicidad que hemos construido con el tiempo.', destacada: true },

        { numero: 81, texto: 'Por cómo me apoyas en mis sueños y proyectos.', destacada: false },
        { numero: 82, texto: 'Por tu piel suave y ese calor que transmites.', destacada: false },
        { numero: 83, texto: 'Por la manera en que me dices las cosas sin filtro.', destacada: false },
        { numero: 84, texto: 'Por cómo me haces extrañarte tanto cuando no estás.', destacada: false },
        { numero: 85, texto: 'Por esos planes a futuro que hacemos juntos.', destacada: false },
        { numero: 86, texto: 'Por tu aroma, que se queda impregnado en mi mente.', destacada: false },
        { numero: 87, texto: 'Por cómo haces que cada día a tu lado cuente.', destacada: false },
        { numero: 88, texto: 'Por esa forma única que tienes de quererme.', destacada: false },
        { numero: 89, texto: 'Por los recuerdos que hemos creado juntos.', destacada: false },
        { numero: 90, texto: 'Por cómo superas los obstáculos sin rendirte.', destacada: true },

        { numero: 91, texto: 'Por tu mirada de complicidad cuando compartimos un secreto.', destacada: false },
        { numero: 92, texto: 'Por la forma en que me aceptas siempre después de cada distancia.', destacada: false },
        { numero: 93, texto: 'Por cómo haces que crea en el amor verdadero.', destacada: false },
        { numero: 94, texto: 'Por esos detalles que demuestran que me conoces mejor que nadie.', destacada: false },
        { numero: 95, texto: 'Por tu forma de ser, imperfecta y perfecta a la vez.', destacada: false },
        { numero: 96, texto: 'Por cómo me enseñas algo nuevo cada día.', destacada: false },
        { numero: 97, texto: 'Por el amor que tienes por los animales.', destacada: false },
        { numero: 98, texto: 'Por la forma en que has marcado mi vida para siempre.', destacada: false },
        { numero: 99, texto: 'Por cómo, a pesar de todo lo vivido, sigues eligiéndome.', destacada: false },
        { numero: 100, texto: 'Porque eres tú. Simplemente porque existes y llegaste a mi vida.', destacada: true }
    ];


    // ============================================
    // CONFIGURACIÓN DE LA GALERÍA
    // ============================================

    var galeriaData = [
        {
            id: 1,
            src: 'img/foto1.jpeg',
            caption: 'Nuestra ultima salida juntos',
            esPlaceholder: false
        },
        {
            id: 2,
            src: 'img/foto8.jpeg',
            caption: 'Esa sonrisa que me enamora',
            esPlaceholder: false
        },
        {
            id: 3,
            src: 'img/foto2.jpeg',
            caption: 'Un día para recordar siempre',
            esPlaceholder: false
        },
        {
            id: 4,
            src: 'img/foto4.jpeg',
            caption: 'Juntos contra todo',
            esPlaceholder: false
        },
        {
            id: 5,
            src: 'img/foto5.jpeg',
            caption: 'Mi persona favorita',
            esPlaceholder: false
        },
        {
            id: 6,
            src: 'img/foto6.jpeg',
            caption: 'Momentos que atesoro',
            esPlaceholder: false
        },
        {
            id: 7,
            src: 'img/foto3.jpeg',
            caption: 'Porque contigo todo es mejor',
            esPlaceholder: false
        },
        {
            id: 8,
            src: 'img/foto12.jpeg',
            caption: 'Para siempre en mi corazón',
            esPlaceholder: false
        }
    ];


    // ============================================
    // CONFIGURACIÓN GENERAL
    // ============================================

    /**
     * Configuración de las partículas (corazones flotantes)
     */
    var particlesConfig = {
        cantidad: 15,                  // Número de corazones visibles a la vez
        intervaloCreacion: 3000,       // Milisegundos entre creación de corazones
        duracionMinima: 8,             // Duración mínima de flotación (segundos)
        duracionMaxima: 15,            // Duración máxima de flotación (segundos)
        simbolos: ['♥', '♡', '❤', '💕', '✨']  // Símbolos que se usan como partículas
    };

    /**
     * Configuración del contador animado
     */
    var contadorConfig = {
        valorFinal: 100,               // Número final del contador
        duracion: 2500,                // Duración de la animación en ms
        iniciarEnScroll: true          // Iniciar cuando la sección sea visible
    };


    // ============================================
    // API PÚBLICA DEL MODELO
    // Métodos getters para acceder a los datos
    // ============================================

    return {
        /**
         * Obtiene los datos de la sección hero
         * @returns {Object} Datos del hero (titulo, subtitulo)
         */
        getHeroData: function () {
            return Object.assign({}, heroData);
        },

        /**
         * Obtiene los datos de la sección intro
         * @returns {Object} Datos de la intro (cita, texto, dedicatoria)
         */
        getIntroData: function () {
            return Object.assign({}, introData);
        },

        /**
         * Obtiene los datos de la carta final
         * @returns {Object} Datos de la carta (encabezado, parrafos, firma, posdata)
         */
        getCartaData: function () {
            return Object.assign({}, cartaData);
        },

        /**
         * Obtiene todas las 100 razones
         * @returns {Array} Array de objetos con las razones
         */
        getRazones: function () {
            return razones.slice();
        },

        /**
         * Obtiene una razón específica por su número
         * @param {number} numero - Número de la razón (1-100)
         * @returns {Object|null} Objeto de la razón o null si no existe
         */
        getRazonPorNumero: function (numero) {
            var razon = razones.find(function (r) {
                return r.numero === numero;
            });
            return razon ? Object.assign({}, razon) : null;
        },

        /**
         * Obtiene solo las razones destacadas
         * @returns {Array} Array de razones marcadas como destacadas
         */
        getRazonesDestacadas: function () {
            return razones.filter(function (r) {
                return r.destacada;
            });
        },

        /**
         * Obtiene el total de razones
         * @returns {number} Cantidad total de razones
         */
        getTotalRazones: function () {
            return razones.length;
        },

        /**
         * Obtiene los datos de la galería
         * @returns {Array} Array de objetos con datos de fotos
         */
        getGaleriaData: function () {
            return galeriaData.map(function (foto) {
                return Object.assign({}, foto);
            });
        },

        /**
         * Obtiene la configuración de partículas
         * @returns {Object} Configuración de las partículas/corazones
         */
        getParticlesConfig: function () {
            return Object.assign({}, particlesConfig);
        },

        /**
         * Obtiene la configuración del contador
         * @returns {Object} Configuración del contador animado
         */
        getContadorConfig: function () {
            return Object.assign({}, contadorConfig);
        }
    };

})();
