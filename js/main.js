/**
 * ============================================
 * main.js - Punto de Entrada Principal
 * 
 * Este archivo es el punto de arranque de la aplicación.
 * Espera a que el DOM esté completamente cargado y luego
 * inicializa el Controlador, que a su vez inicializa
 * la Vista y obtiene datos del Modelo.
 * 
 * Orden de carga de scripts:
 * 1. models/dataModel.js   → Datos puros
 * 2. views/viewRenderer.js → Renderizado del DOM
 * 3. controllers/appController.js → Lógica y eventos
 * 4. js/main.js (este archivo) → Inicialización
 * ============================================
 */

'use strict';

/**
 * Punto de entrada: se ejecuta cuando el DOM está listo
 * Verifica que los módulos MVC estén disponibles antes de inicializar
 */
document.addEventListener('DOMContentLoaded', function () {

    // Verificar que todos los módulos MVC se cargaron correctamente
    if (typeof DataModel === 'undefined') {
        console.error('❌ Error: DataModel no se pudo cargar.');
        return;
    }
    if (typeof ViewRenderer === 'undefined') {
        console.error('❌ Error: ViewRenderer no se pudo cargar.');
        return;
    }
    if (typeof AppController === 'undefined') {
        console.error('❌ Error: AppController no se pudo cargar.');
        return;
    }

    // Inicializar la aplicación a través del Controlador
    AppController.init();

    // Mensaje en consola (porque cada detalle cuenta 💕)
    console.log('%c💝 Página cargada con mucho amor 💝', 
        'color: #e05a72; font-size: 16px; font-weight: bold;');
    console.log('%cPara ti, siempre ❤', 
        'color: #d4a853; font-size: 12px; font-style: italic;');
});
