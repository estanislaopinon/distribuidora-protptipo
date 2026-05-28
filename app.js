/* ==========================================================================
   SISTEMA DE INTERNACIONALIZACIÓN (i18n)
   ========================================================================== */
const TRANSLATIONS = {
    es: {
        tagline: "Planificación de Rutas de Reparto Inteligente",
        sidebar_title: "Gestión de Locales",
        label_store_name: "Nombre del Local",
        label_store_address: "Dirección",
        label_time_start: "Apertura",
        label_time_end: "Cierre",
        label_priority: "Prioridad de Reparto",
        priority_low: "Baja (Flexible)",
        priority_medium: "Media (Estándar)",
        priority_high_val: "Alta (Urgente)",
        btn_add_store: "Agregar a la Ruta",
        btn_update_store: "Guardar Cambios",
        btn_cancel_edit: "Cancelar",
        list_title: "Locales Agregados",
        btn_clear_all: "Limpiar Todo",
        empty_list_text: "No has ingresado ningún local en el recorrido todavía.",
        dashboard_title: "Optimización de Recorrido",
        algo_active: "Algoritmo: Proximidad (Vecino Más Cercano)",
        btn_optimize: "Calcular Ruta Óptima",
        metric_stops: "Puntos de Entrega",
        metric_distance: "Distancia Total",
        metric_duration: "Tiempo Estimado",
        metric_conflicts: "Estado Horarios",
        map_title: "Mapa Interactivo de Distribución Real",
        empty_map_text: "Agrega locales y haz clic en \"Calcular Ruta Óptima\" para visualizar el mapa de distribución real.",
        loading_optimizing: "Calculando Ruta Óptima...",
        loading_subtext: "Verificando horarios de apertura, distancias relativas y restricciones...",
        timeline_title: "Cronograma del Recorrido Secuencial",
        timeline_subtitle: "Detalle paso a paso del viaje optimizado considerando ventanas horarias de atención.",
        empty_timeline_text: "El cronograma detallado aparecerá después de optimizar el recorrido.",
        modal_title: "Guía de Accesibilidad y Usabilidad",
        modal_intro: "Este prototipo fue diseñado siguiendo estrictos criterios de accesibilidad (WCAG 2.1 AA) e internacionalización para asegurar un uso universal y fluido:",
        modal_shortcuts_title: "Atajos de Teclado Implementados",
        table_key: "Tecla / Combinación",
        table_action: "Acción en la Interfaz",
        shortcut_tab: "Avanza al siguiente elemento interactivo con un indicador visual de alta visibilidad.",
        shortcut_shift_tab: "Retrocede al elemento interactivo anterior.",
        shortcut_enter: "Activa botones, selecciona opciones en el menú o abre el detalle de locales.",
        shortcut_optimize: "Calcula la Ruta Óptima de forma inmediata (cuando hay locales agregados).",
        shortcut_lang: "Cambia el idioma de la aplicación instantáneamente entre Español e Inglés.",
        shortcut_theme: "Alterna el tema visual entre Modo Oscuro (noche) y Modo Claro (día).",
        shortcut_form: "Enfoca automáticamente el primer campo del formulario \"Nombre del Local\".",
        shortcut_esc: "Cierra este cuadro de diálogo de ayuda.",
        a11y_color_title: "Aspecto Visual (Color/Contraste)",
        a11y_color_desc: "Todas las combinaciones cromáticas superan un ratio de contraste de 4.5:1, garantizando legibilidad ante fatiga visual o discapacidades visuales leves.",
        a11y_structure_title: "Estructura Semántica",
        a11y_structure_desc: "Uso estricto de HTML5 semántico y roles ARIA para una interpretación impecable por lectores de pantalla.",
        modal_btn_close: "Entendido, cerrar ayuda",
        skip_to_content: "Saltar al contenido principal",
        
        // Notificaciones toast
        toast_store_added: "¡Local '{name}' agregado con éxito!",
        toast_store_updated: "¡Local '{name}' actualizado con éxito!",
        toast_store_deleted: "Local eliminado del recorrido.",
        toast_all_cleared: "Se limpiaron todos los locales de la ruta.",
        toast_optimize_success: "¡Ruta calculada con éxito! Se reordenaron los locales según horarios óptimos.",
        toast_optimize_empty: "Por favor, agrega al menos un local para optimizar la ruta.",
        toast_error_fields: "Por favor, corrige los errores en el formulario antes de guardar.",
        toast_theme_dark: "Modo Oscuro premium activado.",
        toast_theme_light: "Modo Claro activado.",
        toast_map_clicked: "Ubicación geográfica capturada del mapa.",
        
        // Datos del recorrido
        depot_start: "Depósito Central (Inicio)",
        depot_end: "Depósito Central (Fin)",
        priority_label: "Prioridad",
        window_label: "Ventana",
        arrival_label: "Llegada",
        departure_label: "Salida",
        waiting_label: "Espera requerida",
        conflict_label: "Fuera de ventana",
        status_on_time: "Todos a Tiempo",
        status_delayed: "Conflictos Encontrados",
        status_empty: "Sin Datos",
        h_open: "Apertura",
        h_close: "Cierre",
        alert_time_window: "El horario de cierre debe ser posterior al de apertura.",
        alert_name_required: "El nombre del local es obligatorio.",
        alert_address_required: "La dirección es obligatoria.",
        waiting_mins: "{mins} min de espera por apertura",
        conflict_warning: "Llegada {mins} min tarde de la ventana",
        service_label: "Servicio",
        service_desc: "Descarga de mercadería ({mins} min)"
    },
    en: {
        tagline: "Intelligent Delivery Route Planning",
        sidebar_title: "Store Management",
        label_store_name: "Store Name",
        label_store_address: "Address",
        label_time_start: "Opening Time",
        label_time_end: "Closing Time",
        label_priority: "Delivery Priority",
        priority_low: "Low (Flexible)",
        priority_medium: "Medium (Standard)",
        priority_high_val: "High (Urgent)",
        btn_add_store: "Add to Route",
        btn_update_store: "Save Changes",
        btn_cancel_edit: "Cancel",
        list_title: "Added Stores",
        btn_clear_all: "Clear All",
        empty_list_text: "You haven't entered any stores for the route yet.",
        dashboard_title: "Route Optimization",
        algo_active: "Algorithm: Proximity (Nearest Neighbor)",
        btn_optimize: "Calculate Optimal Route",
        metric_stops: "Delivery Points",
        metric_distance: "Total Distance",
        metric_duration: "Estimated Time",
        metric_conflicts: "Schedules Status",
        map_title: "Interactive Real Distribution Map",
        empty_map_text: "Add stores and click \"Calculate Optimal Route\" to visualize the real distribution map.",
        loading_optimizing: "Calculating Optimal Route...",
        loading_subtext: "Verifying opening times, relative distances and constraints...",
        timeline_title: "Sequential Route Timeline",
        timeline_subtitle: "Step-by-step detail of the optimized journey considering operational time windows.",
        empty_timeline_text: "Detailed timeline will appear after optimizing the route.",
        modal_title: "Accessibility & Usability Guide",
        modal_intro: "This prototype was designed following strict accessibility criteria (WCAG 2.1 AA) and internationalization to ensure universal and seamless use:",
        modal_shortcuts_title: "Keyboard Shortcuts Implemented",
        table_key: "Key / Combination",
        table_action: "Interface Action",
        shortcut_tab: "Advances to the next interactive element with a high-visibility visual indicator.",
        shortcut_shift_tab: "Goes back to the previous interactive element.",
        shortcut_enter: "Activates buttons, selects menu options or opens store details.",
        shortcut_optimize: "Calculates the Optimal Route immediately (when stores are added).",
        shortcut_lang: "Instantly switches the application language between Spanish and English.",
        shortcut_theme: "Toggles visual theme between Dark Mode (night) and Light Mode (day).",
        shortcut_form: "Automatically focuses the first field of the form \"Store Name\".",
        shortcut_esc: "Closes this accessibility help dialog.",
        a11y_color_title: "Visual Aspect (Color/Contrast)",
        a11y_color_desc: "All color combinations exceed a contrast ratio of 4.5:1, ensuring legibility against visual fatigue or mild vision impairments.",
        a11y_structure_title: "Semantic Structure",
        a11y_structure_desc: "Strict use of semantic HTML5 and ARIA roles for flawless interpretation by screen readers.",
        modal_btn_close: "Understood, close help",
        skip_to_content: "Skip to main content",
        
        // Toast notifications
        toast_store_added: "Store '{name}' successfully added!",
        toast_store_updated: "Store '{name}' successfully updated!",
        toast_store_deleted: "Store removed from the route.",
        toast_all_cleared: "All stores cleared from the route.",
        toast_optimize_success: "Route calculated successfully! Stores reordered for optimal schedules.",
        toast_optimize_empty: "Please add at least one store to optimize the route.",
        toast_error_fields: "Please correct form errors before saving.",
        toast_theme_dark: "Premium Dark Mode enabled.",
        toast_theme_light: "Light Mode enabled.",
        toast_map_clicked: "Geographic location captured from the map.",
        
        // Route data
        depot_start: "Central Depot (Start)",
        depot_end: "Central Depot (End)",
        priority_label: "Priority",
        window_label: "Window",
        arrival_label: "Arrival",
        departure_label: "Departure",
        waiting_label: "Waiting required",
        conflict_label: "Outside window",
        status_on_time: "All on Time",
        status_delayed: "Conflicts Found",
        status_empty: "No Data",
        h_open: "Open",
        h_close: "Close",
        alert_time_window: "Closing time must be after opening time.",
        alert_name_required: "Store name is required.",
        alert_address_required: "Address is required.",
        waiting_mins: "{mins} min waiting for opening",
        conflict_warning: "{mins} min late arrival",
        service_label: "Service",
        service_desc: "Cargo unloading ({mins} min)"
    }
};

/* ==========================================================================
   ESTADO GLOBAL DE LA APLICACIÓN
   ========================================================================== */
let appState = {
    lang: 'es',
    theme: 'dark',
    stores: [],
    isOptimized: false,
    editingStoreId: null
};

// Objeto de mapa global y capas de Leaflet
let map;
let tileLayer;
let routePolyline;
let markersGroup;
let tempClickedCoords = null; // Coordenada capturada al hacer clic en el mapa

// Depot Central (Concepción del Uruguay, Entre Ríos, Argentina)
const DEPOT_COORDS = { lat: -32.4846, lng: -58.2322 };

// Locales predeterminados geográficos (para demostración rápida en Concepción del Uruguay)
const PRELOADED_STORES = [
    {
        id: "1",
        name: "Supermercado Gran Rex",
        address: "9 de Julio 1200, Concepción del Uruguay",
        timeStart: "08:30",
        timeEnd: "11:30",
        priority: "alta",
        lat: -32.4825,
        lng: -58.2355
    },
    {
        id: "2",
        name: "Minimarket La Esquina",
        address: "Galarza y Urquiza, Concepción del Uruguay",
        timeStart: "09:00",
        timeEnd: "15:00",
        priority: "media",
        lat: -32.4862,
        lng: -58.2310
    },
    {
        id: "3",
        name: "Distribuidora del Uruguay",
        address: "Av. Paysandú 800, Concepción del Uruguay",
        timeStart: "10:30",
        timeEnd: "13:00",
        priority: "baja",
        lat: -32.4912,
        lng: -58.2250
    }
];

/* ==========================================================================
   SELECTORES DOM
   ========================================================================== */
const elements = {
    // Botones Globales
    langToggle: document.getElementById('lang-toggle-btn'),
    themeToggle: document.getElementById('theme-toggle-btn'),
    themeIcon: document.getElementById('theme-icon'),
    helpToggle: document.getElementById('help-toggle-btn'),
    
    // Formulario
    form: document.getElementById('add-store-form'),
    storeName: document.getElementById('store-name'),
    storeAddress: document.getElementById('store-address'),
    timeStart: document.getElementById('time-start'),
    timeEnd: document.getElementById('time-end'),
    storePriority: document.getElementById('store-priority'),
    cancelEditBtn: document.getElementById('cancel-edit-btn'),
    addStoreBtnText: document.getElementById('add-store-btn-text'),
    addStoreBtnIcon: document.getElementById('add-store-btn-icon'),
    
    // Lista de Locales
    storesCount: document.getElementById('stores-count'),
    clearAllBtn: document.getElementById('clear-all-btn'),
    emptyStateList: document.getElementById('empty-state-list'),
    storesList: document.getElementById('stores-list'),
    
    // Dashboard y Optimización
    optimizeBtn: document.getElementById('optimize-btn'),
    metricStops: document.getElementById('metric-stops-val'),
    metricDistance: document.getElementById('metric-distance-val'),
    metricDuration: document.getElementById('metric-duration-val'),
    metricConflicts: document.getElementById('metric-conflicts-val'),
    metricConflictsCard: document.getElementById('metric-conflicts-card'),
    metricConflictIcon: document.getElementById('metric-conflict-icon'),
    metricConflictIconBg: document.getElementById('metric-conflict-icon-bg'),
    
    // Mapa
    emptyStateMap: document.getElementById('empty-state-map'),
    optimizationLoader: document.getElementById('optimization-loader'),
    mapCanvas: document.getElementById('map-canvas-container'),
    
    // Timeline
    emptyStateTimeline: document.getElementById('empty-state-timeline'),
    routeTimeline: document.getElementById('route-timeline'),
    
    // Modal
    helpModal: document.getElementById('help-modal'),
    closeModal: document.getElementById('close-modal-btn'),
    understandBtn: document.getElementById('understand-btn'),
    
    // Notificaciones
    toastContainer: document.getElementById('toast-container')
};

/* ==========================================================================
   SISTEMA DE NOTIFICACIONES TOAST (UI/UX)
   ========================================================================== */
function showToast(messageKey, variables = {}, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast-message ${type}`;
    toast.setAttribute('role', 'alert');
    
    let text = TRANSLATIONS[appState.lang][messageKey] || messageKey;
    // Reemplazo de variables
    for (const key in variables) {
        text = text.replace(`{${key}}`, variables[key]);
    }
    
    let iconName = 'info';
    if (type === 'success') iconName = 'check_circle';
    if (type === 'warning') iconName = 'warning';
    
    toast.innerHTML = `
        <span class="material-symbols-rounded toast-icon">${iconName}</span>
        <span class="toast-text">${text}</span>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    // Transición de salida
    setTimeout(() => {
        toast.classList.add('fade-out');
        toast.addEventListener('transitionend', () => toast.remove());
    }, 4000);
}

/* ==========================================================================
   MOTOR DE TRADUCCIÓN INTERACTIVA (i18n)
   ========================================================================== */
function setLanguage(lang) {
    appState.lang = lang;
    document.documentElement.lang = lang;
    
    // Actualizar elementos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach(elem => {
        const key = elem.getAttribute('data-i18n');
        if (TRANSLATIONS[lang][key]) {
            elem.innerText = TRANSLATIONS[lang][key];
        }
    });

    // Si está en modo de edición, forzar textos e iconos correctos del submit button
    if (appState.editingStoreId) {
        elements.addStoreBtnText.innerText = TRANSLATIONS[lang].btn_update_store;
        elements.addStoreBtnIcon.innerText = 'save';
    }

    // Traducir inputs placeholder
    const placeholders = {
        'store-name': lang === 'es' ? 'Ej. Autoservicio Don Luis' : 'e.g., Central Groceries',
        'store-address': lang === 'es' ? 'Haz clic en el mapa o ingresa dirección' : 'Click map or enter address'
    };
    
    for (const id in placeholders) {
        const input = document.getElementById(id);
        if (input) input.placeholder = placeholders[id];
    }
    
    // Actualizar botón de idioma
    elements.langToggle.querySelector('.btn-text').innerText = lang === 'es' ? 'EN' : 'ES';
    
    // Si ya está renderizado, volver a renderizar para actualizar los textos traducidos del estado dinámico
    updateStoresListUI();
    if (appState.isOptimized) {
        renderOptimizationResults();
    }
    
    localStorage.setItem('distri_route_lang', lang);
}

/* ==========================================================================
   CONTROLADOR DE TEMAS Y MAPAS (DARK/LIGHT)
   ========================================================================== */
function setTheme(theme) {
    appState.theme = theme;
    if (theme === 'dark') {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        document.documentElement.classList.add('dark');
        elements.themeIcon.innerText = 'light_mode';
    } else {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        document.documentElement.classList.remove('dark');
        elements.themeIcon.innerText = 'dark_mode';
    }
    
    // Actualizar capa de mapa Leaflet si el mapa ya existe
    if (map) {
        updateMapTileLayer();
        // Cambiar color de la línea de recorrido si está activa
        if (routePolyline) {
            if (appState.isOptimized) {
                routePolyline.setStyle({
                    color: theme === 'dark' ? '#6366f1' : '#4f46e5'
                });
            } else {
                routePolyline.setStyle({
                    color: theme === 'dark' ? '#64748b' : '#94a3b8'
                });
            }
        }
    }
    
    localStorage.setItem('distri_route_theme', theme);
}

function updateMapTileLayer() {
    if (tileLayer) {
        map.removeLayer(tileLayer);
    }
    
    // CartoDB es un proveedor libre, estético y premium
    const tileUrl = appState.theme === 'dark' 
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
        
    tileLayer = L.tileLayer(tileUrl, {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    });
    
    tileLayer.addTo(map);
}

/* ==========================================================================
   CÁLCULOS GEOGRÁFICOS DE DISTANCIA (Fórmula de Haversine)
   ========================================================================== */
function getHaversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radio de la Tierra en Kilómetros
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

/**
 * Convierte texto de dirección en coordenadas lat/lng de forma determinista y offline.
 * @param {string} addressText Texto ingresado en el input de dirección.
 * @returns {{lat: number, lng: number}} Coordenadas resultantes.
 */
function parseAddressToCoords(addressText) {
    // 1. Validar si es un par de coordenadas manuales (lat, lng)
    const coordRegex = /^\s*(-?\d+(\.\d+)?)\s*,\s*(-?\d+(\.\d+)?)\s*$/;
    const match = addressText.match(coordRegex);
    if (match) {
        const lat = parseFloat(match[1]);
        const lng = parseFloat(match[3]);
        if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
            return { lat, lng };
        }
    }

    const text = addressText.toLowerCase().trim();
    
    // 2. Diccionario local de coordenadas base para calles de Concepción del Uruguay
    const mockStreets = {
        '9 de julio': { lat: -32.4825, lng: -58.2355 },
        'galarza': { lat: -32.4862, lng: -58.2310 },
        'urquiza': { lat: -32.4862, lng: -58.2310 },
        'paysandu': { lat: -32.4912, lng: -58.2250 },
        'paysandú': { lat: -32.4912, lng: -58.2250 },
        'suipacha': { lat: -32.4808, lng: -58.2380 },
        'san martin': { lat: -32.4845, lng: -58.2285 },
        'san martín': { lat: -32.4845, lng: -58.2285 },
        'eva peron': { lat: -32.4770, lng: -58.2420 },
        'eva perón': { lat: -32.4770, lng: -58.2420 },
        'rocamora': { lat: -32.4815, lng: -58.2410 },
        'j. j. bruno': { lat: -32.4846, lng: -58.2322 },
        'jj bruno': { lat: -32.4846, lng: -58.2322 },
        'bruno': { lat: -32.4846, lng: -58.2322 },
        'posadas': { lat: -32.4830, lng: -58.2395 },
        'mitre': { lat: -32.4875, lng: -58.2325 },
        'alberdi': { lat: -32.4890, lng: -58.2340 },
        '3 de febrero': { lat: -32.4810, lng: -58.2315 },
        'artigas': { lat: -32.4950, lng: -58.2280 },
        'defensa': { lat: -32.4975, lng: -58.2190 },
        'yrigoyen': { lat: -32.4790, lng: -58.2330 },
        'araoz': { lat: -32.4935, lng: -58.2410 },
        'aráoz': { lat: -32.4935, lng: -58.2410 },
        'constituyentes': { lat: -32.4870, lng: -58.2450 },
        '14 de julio': { lat: -32.4760, lng: -58.2305 },
        '21 de noviembre': { lat: -32.4785, lng: -58.2320 },
        '25 de mayo': { lat: -32.4855, lng: -58.2290 },
        'españa': { lat: -32.4850, lng: -58.2390 },
        'ameghino': { lat: -32.4750, lng: -58.2360 },
        'congreso de oriente': { lat: -32.4725, lng: -58.2370 }
    };

    // Buscar coincidencia de calle en el texto ingresado
    for (const street in mockStreets) {
        if (text.includes(street)) {
            // Aplicar un desvío determinista fino para que diferentes números/detalles no se superpongan
            const hash = getSimpleHash(text);
            const offsetLat = ((hash % 100) - 50) * 0.0001; // Desvío máximo de +-0.005 grados
            const offsetLng = (((hash >> 2) % 100) - 50) * 0.0001;
            return {
                lat: mockStreets[street].lat + offsetLat,
                lng: mockStreets[street].lng + offsetLng
            };
        }
    }

    // 3. Fallback: Desplazamiento determinista respecto del depósito central
    const hash = getSimpleHash(text);
    const offsetLat = ((hash % 200) - 100) * 0.0001; // Desvío máximo de +-0.01 grados (~1km)
    const offsetLng = (((hash >> 3) % 200) - 100) * 0.0001;
    return {
        lat: DEPOT_COORDS.lat + offsetLat,
        lng: DEPOT_COORDS.lng + offsetLng
    };
}

/**
 * Función de hashing rápida no criptográfica para estabilidad de coordenadas.
 */
function getSimpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
}

/* ==========================================================================
   VALIDACIÓN Y MANEJO DEL FORMULARIO DE LOCALES
   ========================================================================== */
function clearFormErrors() {
    document.getElementById('store-name-error').innerText = '';
    document.getElementById('store-address-error').innerText = '';
    document.getElementById('time-window-error').innerText = '';
}

function validateForm() {
    clearFormErrors();
    let isValid = true;
    const langDict = TRANSLATIONS[appState.lang];
    
    if (!elements.storeName.value.trim()) {
        document.getElementById('store-name-error').innerText = langDict.alert_name_required;
        isValid = false;
    }
    
    if (!elements.storeAddress.value.trim()) {
        document.getElementById('store-address-error').innerText = langDict.alert_address_required;
        isValid = false;
    }
    
    const startVal = elements.timeStart.value;
    const endVal = elements.timeEnd.value;
    
    if (startVal && endVal) {
        const startMin = timeToMinutes(startVal);
        const endMin = timeToMinutes(endVal);
        if (endMin <= startMin) {
            document.getElementById('time-window-error').innerText = langDict.alert_time_window;
            isValid = false;
        }
    }
    
    return isValid;
}

function timeToMinutes(timeStr) {
    const [h, m] = timeStr.split(':').map(Number);
    return h * 60 + m;
}

function minutesToTimeStr(totalMins) {
    const hours = Math.floor(totalMins / 60) % 24;
    const mins = Math.floor(totalMins % 60);
    return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

// Agregar o editar local en el estado (con lat/lng real)
elements.form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
        showToast('toast_error_fields', {}, 'warning');
        return;
    }
    
    const isEditing = appState.editingStoreId !== null;
    let lat, lng;
    
    if (isEditing) {
        const storeToUpdate = appState.stores.find(s => s.id === appState.editingStoreId);
        if (!storeToUpdate) return;
        
        const currentInputAddress = elements.storeAddress.value.trim();
        
        // Si el usuario hizo clic en el mapa y capturó coordenadas
        if (tempClickedCoords) {
            lat = tempClickedCoords.lat;
            lng = tempClickedCoords.lng;
            tempClickedCoords = null; // Resetear temporal
        } else if (currentInputAddress === storeToUpdate.address) {
            // Preservar exactamente las coordenadas si el texto del input no cambió
            lat = storeToUpdate.lat;
            lng = storeToUpdate.lng;
        } else {
            // Si la dirección fue alterada textualmente, la parseamos de manera determinista
            const coords = parseAddressToCoords(currentInputAddress);
            lat = coords.lat;
            lng = coords.lng;
        }
        
        storeToUpdate.name = elements.storeName.value.trim();
        storeToUpdate.address = currentInputAddress;
        storeToUpdate.timeStart = elements.timeStart.value;
        storeToUpdate.timeEnd = elements.timeEnd.value;
        storeToUpdate.priority = elements.storePriority.value;
        storeToUpdate.lat = lat;
        storeToUpdate.lng = lng;
        
        appState.isOptimized = false; // Requiere re-optimización al modificar local
        
        window.cancelEditStore(); // Sale del modo de edición y limpia el formulario
        updateStoresListUI();
        showToast('toast_store_updated', { name: storeToUpdate.name }, 'success');
        
        // Centrar suavemente el mapa en el punto actualizado
        map.panTo([lat, lng]);
    } else {
        // Modo Creación
        const currentInputAddress = elements.storeAddress.value.trim();
        
        // Si el usuario hizo clic en el mapa y capturó coordenadas
        if (tempClickedCoords) {
            lat = tempClickedCoords.lat;
            lng = tempClickedCoords.lng;
            tempClickedCoords = null; // Resetear temporal
        } else {
            // Parsear la dirección ingresada textualmente de manera determinista y offline
            const coords = parseAddressToCoords(currentInputAddress);
            lat = coords.lat;
            lng = coords.lng;
        }
        
        const newStore = {
            id: Date.now().toString(),
            name: elements.storeName.value.trim(),
            address: currentInputAddress,
            timeStart: elements.timeStart.value,
            timeEnd: elements.timeEnd.value,
            priority: elements.storePriority.value,
            lat: lat,
            lng: lng
        };
        
        appState.stores.push(newStore);
        appState.isOptimized = false; // Requiere re-optimización al añadir local
        
        // Resetear formulario manteniendo valores lógicos por defecto
        elements.storeName.value = '';
        elements.storeAddress.value = '';
        elements.timeStart.value = '08:00';
        elements.timeEnd.value = '13:00';
        elements.storePriority.value = 'media';
        
        elements.storeName.focus(); // Usabilidad: Foco para continuar ingresando
        
        updateStoresListUI();
        showToast('toast_store_added', { name: newStore.name }, 'success');
        
        // Centrar suavemente el mapa en el nuevo punto agregado para dar feedback inmediato al usuario
        map.panTo([lat, lng]);
    }
});

// Eliminar local del estado
window.deleteStore = function(id) {
    if (appState.editingStoreId === id) {
        window.cancelEditStore();
    }
    const storeToDelete = appState.stores.find(s => s.id === id);
    appState.stores = appState.stores.filter(s => s.id !== id);
    appState.isOptimized = false;
    
    updateStoresListUI();
    showToast('toast_store_deleted', {}, 'info');
};

// Iniciar edición de un local
window.startEditStore = function(id) {
    const store = appState.stores.find(s => s.id === id);
    if (!store) return;
    
    appState.editingStoreId = id;
    
    // Cargar datos en el formulario
    elements.storeName.value = store.name;
    elements.storeAddress.value = store.address;
    elements.timeStart.value = store.timeStart;
    elements.timeEnd.value = store.timeEnd;
    elements.storePriority.value = store.priority;
    
    // Mostrar botón de cancelar y actualizar botón de envío
    elements.cancelEditBtn.classList.remove('hidden');
    elements.addStoreBtnText.innerText = TRANSLATIONS[appState.lang].btn_update_store;
    elements.addStoreBtnIcon.innerText = 'save';
    
    // Limpiar errores previos del formulario
    clearFormErrors();
    
    // Foco en el primer input
    elements.storeName.focus();
};

// Cancelar edición de un local
window.cancelEditStore = function() {
    appState.editingStoreId = null;
    tempClickedCoords = null; // Limpiar captura de coordenadas temporal
    
    // Limpiar formulario y restablecer valores por defecto
    elements.storeName.value = '';
    elements.storeAddress.value = '';
    elements.timeStart.value = '08:00';
    elements.timeEnd.value = '13:00';
    elements.storePriority.value = 'media';
    
    // Ocultar botón de cancelar y restaurar botón de envío
    elements.cancelEditBtn.classList.add('hidden');
    elements.addStoreBtnText.innerText = TRANSLATIONS[appState.lang].btn_add_store;
    elements.addStoreBtnIcon.innerText = 'add_circle';
    
    // Limpiar errores del formulario
    clearFormErrors();
    
    // Foco en el primer input para comodidad del usuario
    elements.storeName.focus();
};

// Registrar listener para botón de cancelar
elements.cancelEditBtn.addEventListener('click', window.cancelEditStore);

/* ==========================================================================
   ACTUALIZACIÓN DE INTERFAZ DEL LISTADO (CRUD lateral)
   ========================================================================== */
function updateStoresListUI() {
    const langDict = TRANSLATIONS[appState.lang];
    elements.storesCount.innerText = appState.stores.length;
    
    if (appState.stores.length === 0) {
        elements.emptyStateList.classList.remove('hidden');
        elements.storesList.classList.add('hidden');
        elements.clearAllBtn.disabled = true;
        elements.optimizeBtn.disabled = true;
        
        // Resetear métricas vacías
        resetMetrics();
        resetMapAndTimelineUI();
    } else {
        elements.emptyStateList.classList.add('hidden');
        elements.storesList.classList.remove('hidden');
        elements.clearAllBtn.disabled = false;
        elements.optimizeBtn.disabled = false;
        
        // Rellenar lista con tarjetas
        elements.storesList.innerHTML = appState.stores.map(store => {
            const prioClass = store.priority;
            const prioLabel = prioClass === 'alta' ? langDict.priority_high_val : (prioClass === 'media' ? langDict.priority_medium : langDict.priority_low);
            const prioBg = prioClass === 'alta' ? 'bg-error-col' : (prioClass === 'media' ? 'bg-warning-col' : 'bg-slate-400 dark:bg-slate-500');
            
            return `
                <li class="store-card-item relative flex items-center justify-between gap-3 p-3 pl-4 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark hover:border-accent-col/40 dark:hover:border-accent-col/40 hover:-translate-y-[2px] transition-all duration-300 cursor-pointer shadow-sm group" tabindex="0" aria-label="Local ${store.name}, dirección ${store.address}, prioridad ${prioLabel}">
                    <div class="priority-indicator absolute left-0 top-0 bottom-0 w-1.5 rounded-l-xl ${prioBg}"></div>
                    <div class="store-card-details flex flex-col gap-0.5 flex-grow overflow-hidden">
                        <span class="store-card-name text-xs font-extrabold text-slate-800 dark:text-slate-100 truncate max-w-[180px]">${store.name}</span>
                        <div class="store-card-meta flex flex-col gap-0.5 mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                            <span class="meta-item flex items-center gap-1">
                                <span class="material-symbols-rounded text-xs text-primary-col">location_on</span>
                                <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 160px;">${store.address}</span>
                            </span>
                            <span class="meta-item flex items-center gap-1">
                                <span class="material-symbols-rounded text-xs text-indigo-400">schedule</span>
                                <span>${store.timeStart} - ${store.timeEnd}</span>
                            </span>
                        </div>
                    </div>
                    <div class="store-card-actions flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                        <button onclick="startEditStore('${store.id}')" class="action-btn-small w-7 h-7 rounded-lg flex items-center justify-center border border-border-light dark:border-border-dark bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer" aria-label="${appState.lang === 'es' ? 'Editar local' : 'Edit store'} ${store.name}">
                            <span class="material-symbols-rounded text-sm">edit</span>
                        </button>
                        <button onclick="deleteStore('${store.id}')" class="action-btn-small w-7 h-7 rounded-lg flex items-center justify-center border border-border-light dark:border-border-dark bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:bg-red-100 dark:hover:bg-red-950/40 hover:text-red-600 dark:hover:text-red-400 transition-all cursor-pointer" aria-label="${appState.lang === 'es' ? 'Eliminar local' : 'Delete store'} ${store.name}">
                            <span class="material-symbols-rounded text-sm">delete</span>
                        </button>
                    </div>
                </li>
            `;
        }).join('');
        
        // Renderizar mapa de forma reactiva en tiempo real (modo borrador)
        renderLeafletMap();
    }
}

// Limpiar todos los locales
elements.clearAllBtn.addEventListener('click', () => {
    appState.stores = [];
    appState.isOptimized = false;
    updateStoresListUI();
    showToast('toast_all_cleared', {}, 'info');
});

function resetMetrics() {
    elements.metricStops.innerText = '-';
    elements.metricDistance.innerText = '-';
    elements.metricDuration.innerText = '-';
    elements.metricConflicts.innerText = '-';
    
    // Restaurar estilo de la card de conflictos
    elements.metricConflictsCard.className = 'metric-card';
    elements.metricConflictIcon.innerText = 'check_circle';
    elements.metricConflictIconBg.className = 'metric-icon-wrapper purple';
}

function resetMapAndTimelineUI() {
    elements.emptyStateMap.classList.remove('hidden');
    elements.emptyStateTimeline.classList.remove('hidden');
    elements.routeTimeline.classList.add('hidden');
    
    // Limpiar marcadores y polilíneas Leaflet
    if (markersGroup) {
        markersGroup.clearLayers();
    }
    if (routePolyline) {
        map.removeLayer(routePolyline);
        routePolyline = null;
    }
    
    // Dibujar únicamente el Depot en el mapa vacío
    drawDepotMarkerOnly();
}

function drawDepotMarkerOnly() {
    if (!map || !markersGroup) return;
    
    const langDict = TRANSLATIONS[appState.lang];
    
    // Crear un icono HTML personalizado para el depot
    const depotIcon = L.divIcon({
        className: 'custom-marker-div',
        html: `<div class="radar-marker depot" title="${langDict.depot_start}"><span class="material-symbols-rounded" style="font-size:12px; line-height: 20px;">warehouse</span></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });
    
    L.marker([DEPOT_COORDS.lat, DEPOT_COORDS.lng], { icon: depotIcon })
        .addTo(markersGroup)
        .bindPopup(`<b>${langDict.depot_start}</b><br>${langDict.departure_label}: 08:00`);
        
    map.setView([DEPOT_COORDS.lat, DEPOT_COORDS.lng], 13);
}

/* ==========================================================================
   ALGORITMO Y LÓGICA DE OPTIMIZACIÓN (Simulada / Dinámica)
   ========================================================================== */
elements.optimizeBtn.addEventListener('click', runOptimizationWorkflow);

function runOptimizationWorkflow() {
    if (appState.stores.length === 0) {
        showToast('toast_optimize_empty', {}, 'warning');
        return;
    }
    
    // 1. Mostrar pantalla de carga con micro-animaciones fluidas
    elements.optimizationLoader.classList.remove('hidden');
    
    // Simulamos un procesamiento de 1.8 segundos para emular análisis en la nube
    setTimeout(() => {
        calculateOptimalRoute();
        appState.isOptimized = true;
        elements.optimizationLoader.classList.add('hidden');
        renderOptimizationResults();
        showToast('toast_optimize_success', {}, 'success');
    }, 1.800);
}

let optimizedRouteResult = [];
let routeStats = {
    distance: 0,
    duration: 0,
    hasConflicts: false
};

function calculateOptimalRoute() {
    // Clona los locales ingresados por el usuario
    let remainingStores = [...appState.stores];
    let route = [];
    
    // Hora de salida del Depot: 08:00 AM (480 minutos)
    let currentMins = 480; 
    let currentPos = { lat: DEPOT_COORDS.lat, lng: DEPOT_COORDS.lng };
    let totalDistance = 0;
    
    /* 
       ALGORITMO GEOGRÁFICO HORARIO:
       Calcula secuencialmente la mejor parada siguiente minimizando una función
       de coste que pondera:
       1) Distancia geográfica real (Fórmula de Haversine).
       2) Ventana horaria de atención (Evitar retrasos, penalización severa).
       3) Prioridad del local.
    */
    while (remainingStores.length > 0) {
        let bestIndex = 0;
        let bestScore = Infinity;
        let calculatedDetailsForBest = null;
        
        for (let i = 0; i < remainingStores.length; i++) {
            const store = remainingStores[i];
            
            // Distancia real en kilómetros
            const dist = getHaversineDistance(currentPos.lat, currentPos.lng, store.lat, store.lng);
            
            // Tiempo de viaje: Supone velocidad promedio 35 km/h en ciudad (~1.7 min por kilómetro)
            const travelTimeMins = Math.round(dist * 1.7);
            const arrivalMins = currentMins + travelTimeMins;
            
            // Análisis de ventana horaria
            const startLimitMins = timeToMinutes(store.timeStart);
            const endLimitMins = timeToMinutes(store.timeEnd);
            
            let waitTimeMins = 0;
            let isLate = false;
            
            if (arrivalMins < startLimitMins) {
                // Llegamos antes: espera obligatoria
                waitTimeMins = startLimitMins - arrivalMins;
            } else if (arrivalMins > endLimitMins) {
                // Llegamos tarde: conflicto horaria detectado
                isLate = true;
            }
            
            // --- ALGORITMO DE PROXIMIDAD GEOGRÁFICA Y RESTRICCIONES (VRP) ---
            // 1. Coste de Proximidad Física (Distancia real en kilómetros - factor primordial)
            const distanceCost = dist; // 1 km de desvío = 1 unidad de coste
            
            // 2. Coste de Espera: penaliza esperar inactivo ante local cerrado (ej: 10 min de espera equivalen a 1 km de coste)
            const waitCost = waitTimeMins * 0.1;
            
            // 3. Coste de Prioridad: sutil inclinación por prioridad (no interrumpe cercanías muy distantes)
            // Alta prioridad resta 1.5 km de coste equivalente. Baja prioridad suma 1.5 km de coste.
            const priorityCost = store.priority === 'alta' ? -1.5 : (store.priority === 'baja' ? 1.5 : 0);
            
            // 4. Penalización por Retraso: penalización crítica por violar la ventana de cierre (Hard Time Window)
            const delayPenalty = isLate ? 1000 : 0;
            
            // Score final: Prioriza cercanía física (proximidad), penaliza demoras y respeta prioridades de forma equilibrada
            const score = distanceCost + waitCost + priorityCost + delayPenalty;
            
            if (score < bestScore) {
                bestScore = score;
                bestIndex = i;
                calculatedDetailsForBest = {
                    arrivalMins: arrivalMins,
                    waitTimeMins: waitTimeMins,
                    isLate: isLate,
                    delayMins: isLate ? (arrivalMins - endLimitMins) : 0,
                    dist: dist,
                    travelTimeMins: travelTimeMins
                };
            }
        }
        
        // Asignar el mejor local
        const selectedStore = remainingStores[bestIndex];
        remainingStores.splice(bestIndex, 1);
        
        // Tiempo de descarga/servicio: fijo de 20 minutos
        const serviceTimeMins = 20;
        const departureMins = calculatedDetailsForBest.arrivalMins + calculatedDetailsForBest.waitTimeMins + serviceTimeMins;
        
        route.push({
            ...selectedStore,
            routeDetails: {
                ...calculatedDetailsForBest,
                departureMins: departureMins,
                serviceTimeMins: serviceTimeMins
            }
        });
        
        totalDistance += calculatedDetailsForBest.dist;
        currentMins = departureMins;
        currentPos = { lat: selectedStore.lat, lng: selectedStore.lng };
    }
    
    // Regreso final al Depot Central
    const lastStore = route[route.length - 1];
    const returnDist = getHaversineDistance(lastStore.lat, lastStore.lng, DEPOT_COORDS.lat, DEPOT_COORDS.lng);
    const returnTravelTime = Math.round(returnDist * 1.7);
    const returnArrivalMins = currentMins + returnTravelTime;
    
    totalDistance += returnDist;
    optimizedRouteResult = route;
    
    // Verificar conflictos
    const hasConflicts = route.some(s => s.routeDetails.isLate);
    const totalTimeMins = returnArrivalMins - 480;
    
    routeStats = {
        distance: parseFloat(totalDistance.toFixed(1)),
        duration: totalTimeMins,
        hasConflicts: hasConflicts,
        returnArrivalMins: returnArrivalMins,
        returnTravelTime: returnTravelTime,
        returnDist: returnDist
    };
}

/* ==========================================================================
   RENDERIZADO DE RESULTADOS (Métricas, Mapa e Historial)
   ========================================================================== */
function renderOptimizationResults() {
    const langDict = TRANSLATIONS[appState.lang];
    
    // 1. Ocultar overlays de empty state
    elements.emptyStateMap.classList.add('hidden');
    elements.emptyStateTimeline.classList.add('hidden');
    elements.routeTimeline.classList.remove('hidden');
    
    // 2. Rellenar tarjetas de métricas
    elements.metricStops.innerText = appState.stores.length;
    elements.metricDistance.innerText = `${routeStats.distance} km`;
    
    const dHours = Math.floor(routeStats.duration / 60);
    const dMins = routeStats.duration % 60;
    elements.metricDuration.innerText = `${dHours}h ${dMins}m`;
    
    if (routeStats.hasConflicts) {
        elements.metricConflicts.innerText = langDict.status_delayed;
        elements.metricConflictsCard.className = 'metric-card error-gradient-hover';
        elements.metricConflictIcon.innerText = 'warning';
        elements.metricConflictIconBg.className = 'metric-icon-wrapper red';
        elements.metricConflictsCard.style.border = '1px solid var(--error-color)';
    } else {
        elements.metricConflicts.innerText = langDict.status_on_time;
        elements.metricConflictsCard.className = 'metric-card success-gradient-hover';
        elements.metricConflictIcon.innerText = 'check_circle';
        elements.metricConflictIconBg.className = 'metric-icon-wrapper green';
        elements.metricConflictsCard.style.border = '1.5px solid var(--success-color)';
    }
    
    // 3. Dibujar mapa Leaflet Real
    renderLeafletMap();
    
    // 4. Renderizar el Timeline
    renderTimelineUI();
}

function drawOptimizedPolyline(coords) {
    if (routePolyline) {
        map.removeLayer(routePolyline);
    }
    
    routePolyline = L.polyline(coords, {
        color: appState.theme === 'dark' ? '#6366f1' : '#4f46e5',
        weight: 6,
        opacity: 0.95,
        className: 'route-polyline-animated'
    }).addTo(map);
    
    if (map && routePolyline) {
        map.fitBounds(routePolyline.getBounds(), { padding: [40, 40] });
    }
}

async function getOSRMRoute(coords) {
    const osrmCoords = coords.map(c => `${c[1]},${c[0]}`).join(';');
    const url = `https://router.project-osrm.org/route/v1/driving/${osrmCoords}?overview=full&geometries=geojson`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('OSRM API Error');
        const data = await response.json();
        
        if (data.code !== 'Ok' || !data.routes || data.routes.length === 0) {
            throw new Error('OSRM routing failed');
        }
        
        return data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
    } catch (e) {
        console.warn('Fallback to straight line routing due to OSRM error:', e);
        return null;
    }
}

function renderLeafletMap() {
    const langDict = TRANSLATIONS[appState.lang];
    
    // Limpiar marcadores anteriores
    markersGroup.clearLayers();
    if (routePolyline) {
        map.removeLayer(routePolyline);
        routePolyline = null;
    }
    
    // Ocultar overlay de mapa vacío si hay locales cargados
    if (appState.stores.length > 0) {
        elements.emptyStateMap.classList.add('hidden');
    } else {
        elements.emptyStateMap.classList.remove('hidden');
        drawDepotMarkerOnly();
        return;
    }
    
    // 1. Agregar Depot Marker
    const depotIcon = L.divIcon({
        className: 'custom-marker-div',
        html: `<div class="radar-marker depot" title="${langDict.depot_start}"><span class="material-symbols-rounded" style="font-size:12px; line-height: 20px;">warehouse</span></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });
    L.marker([DEPOT_COORDS.lat, DEPOT_COORDS.lng], { icon: depotIcon })
        .addTo(markersGroup)
        .bindPopup(`<b>${langDict.depot_start}</b><br>${langDict.departure_label}: 08:00`);
        
    // Coordenadas para la línea de ruta
    let pathCoords = [[DEPOT_COORDS.lat, DEPOT_COORDS.lng]];
    
    if (appState.isOptimized) {
        // --- MODO OPTIMIZADO: Muestra marcadores con número y trayecto animado ---
        optimizedRouteResult.forEach((store, index) => {
            const orderNum = index + 1;
            const badgeClass = store.routeDetails.isLate ? 'warning' : 'success';
            const priorityLabel = store.priority === 'alta' ? langDict.priority_high_val : (store.priority === 'media' ? langDict.priority_medium : langDict.priority_low);
            
            const storeIcon = L.divIcon({
                className: 'custom-marker-div',
                html: `<div class="radar-marker ${badgeClass}" title="${store.name}">${orderNum}</div>`,
                iconSize: [24, 24],
                iconAnchor: [12, 12]
            });
            
            const popupContent = `
                <div>
                    <h4>${orderNum}. ${store.name}</h4>
                    <p><b>${langDict.label_store_address}:</b> ${store.address}</p>
                    <p><b>${langDict.window_label}:</b> ${store.timeStart} - ${store.timeEnd}</p>
                    <p><b>${langDict.arrival_label}:</b> ${minutesToTimeStr(store.routeDetails.arrivalMins)} hs</p>
                    <p><b>${langDict.priority_label}:</b> ${priorityLabel}</p>
                </div>
            `;
            
            L.marker([store.lat, store.lng], { icon: storeIcon })
                .addTo(markersGroup)
                .bindPopup(popupContent);
                
            pathCoords.push([store.lat, store.lng]);
        });
        
        // Regreso final al depot
        pathCoords.push([DEPOT_COORDS.lat, DEPOT_COORDS.lng]);
        
        // Primero dibujamos la línea recta por defecto (como fallback inmediato)
        drawOptimizedPolyline(pathCoords);
        
        // Intentamos cargar el trazado por calles de OSRM de forma asíncrona
        getOSRMRoute(pathCoords).then(streetCoords => {
            if (streetCoords) {
                // Si la API responde, actualizamos la polilínea con el trazado real por calles!
                drawOptimizedPolyline(streetCoords);
            }
        });
        
    } else {
        // --- MODO BORRADOR / NO OPTIMIZADO: Muestra marcadores e itinerario preliminar de ingreso ---
        appState.stores.forEach((store) => {
            const priorityLabel = store.priority === 'alta' ? langDict.priority_high_val : (store.priority === 'media' ? langDict.priority_medium : langDict.priority_low);
            
            const storeIcon = L.divIcon({
                className: 'custom-marker-div',
                html: `<div class="radar-marker draft" title="${store.name}"><span class="material-symbols-rounded" style="font-size:12px; line-height: 20px;">storefront</span></div>`,
                iconSize: [24, 24],
                iconAnchor: [12, 12]
            });
            
            const popupContent = `
                <div>
                    <h4>${store.name} <small style="color:var(--text-muted); font-weight:normal;">(${langDict.status_empty})</small></h4>
                    <p><b>${langDict.label_store_address}:</b> ${store.address}</p>
                    <p><b>${langDict.window_label}:</b> ${store.timeStart} - ${store.timeEnd}</p>
                    <p><b>${langDict.priority_label}:</b> ${priorityLabel}</p>
                </div>
            `;
            
            L.marker([store.lat, store.lng], { icon: storeIcon })
                .addTo(markersGroup)
                .bindPopup(popupContent);
                
            pathCoords.push([store.lat, store.lng]);
        });
        
        // Regreso final al depot
        pathCoords.push([DEPOT_COORDS.lat, DEPOT_COORDS.lng]);
        
        // Dibujar polilínea preliminar de borrador (discontinua y grisácea)
        routePolyline = L.polyline(pathCoords, {
            color: appState.theme === 'dark' ? '#64748b' : '#94a3b8',
            weight: 3,
            opacity: 0.6,
            dashArray: '5, 8'
        }).addTo(map);
    }
    
    // Ajustar el zoom del mapa automáticamente para mostrar todo el trayecto
    if (pathCoords.length > 1) {
        setTimeout(() => {
            if (routePolyline) {
                map.fitBounds(routePolyline.getBounds(), { padding: [40, 40] });
            }
        }, 100);
    }
}

function renderTimelineUI() {
    const langDict = TRANSLATIONS[appState.lang];
    let timelineHTML = '';
    
    // Depot inicial
    timelineHTML += `
        <div class="timeline-step-card relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark shadow-sm hover:border-accent-col/40 hover:-translate-y-[2px] transition-all duration-300 cursor-pointer" tabindex="0">
            <div class="timeline-badge absolute left-[-41px] top-4 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white dark:border-base-dark text-white shadow-md z-10 bg-primary-col">
                <span class="material-symbols-rounded" style="font-size: 11px;">local_shipping</span>
            </div>
            <div class="timeline-step-content flex flex-col gap-1.5 flex-grow overflow-hidden pl-1">
                <div class="timeline-step-name-row flex items-center gap-2 flex-wrap">
                    <h4 class="timeline-step-title text-xs font-extrabold text-slate-800 dark:text-slate-100">${langDict.depot_start}</h4>
                    <span class="tag px-2 py-0.5 rounded-full text-[9px] font-extrabold border bg-primary-col/10 text-primary-col border-primary-col/20">Depot</span>
                </div>
                <div class="timeline-step-details flex flex-col sm:flex-row gap-x-4 gap-y-1 text-[10px] text-slate-500 dark:text-slate-400">
                    <span class="detail-block flex items-center gap-1.5">
                        <span class="material-symbols-rounded text-xs text-slate-400">location_on</span>
                        <span>Av. J. J. Bruno 1500, Concepción del Uruguay</span>
                    </span>
                </div>
            </div>
            <div class="timeline-time-col flex flex-col text-left sm:text-right sm:min-w-[90px] border-t sm:border-t-0 sm:border-l border-border-light dark:border-border-dark pt-2 sm:pt-0 sm:pl-4 mt-2 sm:mt-0">
                <span class="time-arrival text-xs font-extrabold text-slate-850 dark:text-slate-100">08:00</span>
                <span class="time-label text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-0.5">${langDict.departure_label}</span>
            </div>
        </div>
    `;
    
    // Locales ordenados
    optimizedRouteResult.forEach((store, index) => {
        const orderNum = index + 1;
        const details = store.routeDetails;
        const badgeClass = details.isLate ? 'bg-error-col' : 'bg-success-col';
        const tagText = details.isLate ? langDict.conflict_label : langDict.status_on_time;
        const tagClass = details.isLate 
            ? 'bg-error-col/10 text-error-col border-error-col/20' 
            : 'bg-success-col/10 text-success-col border-success-col/20';
        
        let waitMinsHtml = '';
        if (details.waitTimeMins > 0) {
            waitMinsHtml = `
                <div class="delay-notice inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9px] font-bold mt-1.5 border bg-amber-500/10 text-amber-600 dark:text-amber-500 border-amber-500/25">
                    <span class="material-symbols-rounded text-xs">hourglass_bottom</span>
                    <span>${langDict.waiting_mins.replace('{mins}', details.waitTimeMins)}</span>
                </div>
            `;
        }
        
        let delayHtml = '';
        if (details.isLate) {
            delayHtml = `
                <div class="delay-notice inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9px] font-bold mt-1.5 border bg-rose-500/10 text-rose-600 dark:text-rose-500 border-rose-500/25 animate-bounce">
                    <span class="material-symbols-rounded text-xs">error</span>
                    <span>${langDict.conflict_warning.replace('{mins}', details.delayMins)}</span>
                </div>
            `;
        }
        
        timelineHTML += `
            <div class="timeline-step-card relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark shadow-sm hover:border-accent-col/40 hover:-translate-y-[2px] transition-all duration-300 cursor-pointer" tabindex="0">
                <div class="timeline-badge absolute left-[-41px] top-4 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white dark:border-base-dark text-white text-[10px] font-extrabold shadow-md z-10 ${badgeClass}">${orderNum}</div>
                <div class="timeline-step-content flex flex-col gap-1.5 flex-grow overflow-hidden pl-1">
                    <div class="timeline-step-name-row flex items-center gap-2 flex-wrap">
                        <h4 class="timeline-step-title text-xs font-extrabold text-slate-800 dark:text-slate-100">${store.name}</h4>
                        <span class="tag px-2 py-0.5 rounded-full text-[9px] font-extrabold border ${tagClass}">${tagText}</span>
                    </div>
                    <div class="timeline-step-details flex flex-col sm:flex-row gap-x-4 gap-y-1 text-[10px] text-slate-500 dark:text-slate-400">
                        <span class="detail-block flex items-center gap-1.5" title="${langDict.label_store_address}">
                            <span class="material-symbols-rounded text-xs text-slate-400">location_on</span>
                            <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 200px;">${store.address}</span>
                        </span>
                        <span class="detail-block flex items-center gap-1.5" title="${langDict.window_label}">
                            <span class="material-symbols-rounded text-xs text-slate-400">history_toggle_off</span>
                            <span>${langDict.window_label}: ${store.timeStart} - ${store.timeEnd}</span>
                        </span>
                        <span class="detail-block flex items-center gap-1.5" title="${langDict.service_label}">
                            <span class="material-symbols-rounded text-xs text-slate-400">package_2</span>
                            <span>${langDict.service_desc.replace('{mins}', details.serviceTimeMins)}</span>
                        </span>
                    </div>
                    <div class="flex gap-2">${waitMinsHtml}${delayHtml}</div>
                </div>
                <div class="timeline-time-col flex flex-col text-left sm:text-right sm:min-w-[90px] border-t sm:border-t-0 sm:border-l border-border-light dark:border-border-dark pt-2 sm:pt-0 sm:pl-4 mt-2 sm:mt-0">
                    <span class="time-arrival text-xs font-extrabold text-slate-850 dark:text-slate-100">${minutesToTimeStr(details.arrivalMins)}</span>
                    <span class="time-label text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-0.5">${langDict.arrival_label}</span>
                    <span class="time-label text-[8px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider mt-1 opacity-75">${langDict.departure_label}: ${minutesToTimeStr(details.departureMins)}</span>
                </div>
            </div>
        `;
    });
    
    // Depot final
    timelineHTML += `
        <div class="timeline-step-card relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark shadow-sm hover:border-accent-col/40 hover:-translate-y-[2px] transition-all duration-300 cursor-pointer" tabindex="0">
            <div class="timeline-badge absolute left-[-41px] top-4 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white dark:border-base-dark text-white shadow-md z-10 bg-primary-col">
                <span class="material-symbols-rounded" style="font-size: 11px;">warehouse</span>
            </div>
            <div class="timeline-step-content flex flex-col gap-1.5 flex-grow overflow-hidden pl-1">
                <div class="timeline-step-name-row flex items-center gap-2 flex-wrap">
                    <h4 class="timeline-step-title text-xs font-extrabold text-slate-800 dark:text-slate-100">${langDict.depot_end}</h4>
                    <span class="tag px-2 py-0.5 rounded-full text-[9px] font-extrabold border bg-primary-col/10 text-primary-col border-primary-col/20">Depot</span>
                </div>
                <div class="timeline-step-details flex flex-col sm:flex-row gap-x-4 gap-y-1 text-[10px] text-slate-500 dark:text-slate-400">
                    <span class="detail-block flex items-center gap-1.5">
                        <span class="material-symbols-rounded text-xs text-slate-400">location_on</span>
                        <span>Av. J. J. Bruno 1500, Concepción del Uruguay</span>
                    </span>
                    <span class="detail-block flex items-center gap-1.5">
                        <span class="material-symbols-rounded text-xs text-slate-400">distance</span>
                        <span>${routeStats.returnDist.toFixed(1)} km de viaje final</span>
                    </span>
                </div>
            </div>
            <div class="timeline-time-col flex flex-col text-left sm:text-right sm:min-w-[90px] border-t sm:border-t-0 sm:border-l border-border-light dark:border-border-dark pt-2 sm:pt-0 sm:pl-4 mt-2 sm:mt-0">
                <span class="time-arrival text-xs font-extrabold text-slate-855 dark:text-slate-100">${minutesToTimeStr(routeStats.returnArrivalMins)}</span>
                <span class="time-label text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-0.5">${langDict.arrival_label}</span>
            </div>
        </div>
    `;
    
    elements.routeTimeline.innerHTML = timelineHTML;
}

/* ==========================================================================
   INTERACCIÓN CON TECLADO, MODALES Y ACCESIBILIDAD (A11y)
   ========================================================================== */
// Control del Modal de Ayuda
function openHelpModal() {
    elements.helpModal.classList.remove('hidden');
    elements.understandBtn.focus(); // Ubicar foco inicial
    document.addEventListener('keydown', trapFocus);
}

function closeHelpModal() {
    elements.helpModal.classList.add('hidden');
    elements.helpToggle.focus(); // Devolver foco al disparador
    document.removeEventListener('keydown', trapFocus);
}

elements.helpToggle.addEventListener('click', openHelpModal);
elements.closeModal.addEventListener('click', closeHelpModal);
elements.understandBtn.addEventListener('click', closeHelpModal);

// Cerrar con tecla ESC
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !elements.helpModal.classList.contains('hidden')) {
        closeHelpModal();
    }
});

// Atrapador de foco por teclado para cumplir con accesibilidad (Keyboard trap)
function trapFocus(e) {
    if (e.key !== 'Tab') return;
    
    const focusableElems = elements.helpModal.querySelectorAll('button, [tabindex="0"], a');
    const firstElem = focusableElems[0];
    const lastElem = focusableElems[focusableElems.length - 1];
    
    if (e.shiftKey) {
        if (document.activeElement === firstElem) {
            lastElem.focus();
            e.preventDefault();
        }
    } else {
        if (document.activeElement === lastElem) {
            firstElem.focus();
            e.preventDefault();
        }
    }
}

// ATAJOS DE TECLADO GLOBALES (Accesibilidad)
window.addEventListener('keydown', (e) => {
    if (e.altKey) {
        const key = e.key.toLowerCase();
        
        if (key === 'o') { // ALT + O : Optimizar Ruta
            e.preventDefault();
            if (!elements.optimizeBtn.disabled) {
                runOptimizationWorkflow();
            }
        }
        else if (key === 'l') { // ALT + L : Cambiar idioma
            e.preventDefault();
            const newLang = appState.lang === 'es' ? 'en' : 'es';
            setLanguage(newLang);
            showToast('toast_map_clicked', {}, 'info'); // Actualizará texto
        }
        else if (key === 't') { // ALT + T : Cambiar Tema
            e.preventDefault();
            const newTheme = appState.theme === 'dark' ? 'light' : 'dark';
            setTheme(newTheme);
            showToast(newTheme === 'dark' ? 'toast_theme_dark' : 'toast_theme_light', {}, 'info');
        }
        else if (key === 'f') { // ALT + F : Enfocar formulario
            e.preventDefault();
            elements.storeName.focus();
        }
    }
});

/* ==========================================================================
   EVENTOS E INICIALIZACIÓN
   ========================================================================== */
elements.langToggle.addEventListener('click', () => {
    const newLang = appState.lang === 'es' ? 'en' : 'es';
    setLanguage(newLang);
});

elements.themeToggle.addEventListener('click', () => {
    const newTheme = appState.theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    showToast(newTheme === 'dark' ? 'toast_theme_dark' : 'toast_theme_light', {}, 'info');
});

// Inicialización de la aplicación
function init() {
    // 1. Cargar preferencias del almacenamiento local
    const savedLang = localStorage.getItem('distri_route_lang') || 'es';
    const savedTheme = localStorage.getItem('distri_route_theme') || 'dark';
    
    // 2. Inicializar Mapa Leaflet Geográfico Real
    map = L.map('map', { 
        zoomControl: true,
        keyboard: true
    });
    
    markersGroup = L.layerGroup().addTo(map);
    
    // Captura de clics en el mapa para usabilidad superior (Clic para obtener coordenadas)
    map.on('click', (e) => {
        const { lat, lng } = e.latlng;
        tempClickedCoords = { lat, lng };
        
        // Escribir en el formulario la dirección simulada georeferenciada
        elements.storeAddress.value = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
        showToast('toast_map_clicked', {}, 'info');
        
        // Poner foco en el nombre del local
        elements.storeName.focus();
    });
    
    setTheme(savedTheme);
    
    // 3. Pre-cargar locales iniciales en el recorrido (UX de demostración rápida)
    appState.stores = [...PRELOADED_STORES];
    
    // Establecer lenguaje e inicializar listado
    setLanguage(savedLang);
    
    // 4. Notificación de bienvenida al usuario
    setTimeout(() => {
        const msg = appState.lang === 'es' 
            ? 'Bienvenido. Puedes hacer clic en el mapa para marcar locales geográficamente, o presionar ALT+O para optimizar la ruta de prueba.'
            : 'Welcome. You can click on the map to place stores geographically, or press ALT+O to optimize the test route.';
        showToast(msg, {}, 'info');
    }, 1200);
}

// Arrancar
document.addEventListener('DOMContentLoaded', init);
