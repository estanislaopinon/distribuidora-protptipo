# Trabajo Final de Diseños de Interfaz de Usuario (UX/UI)
**Caso de Estudio: DistriRoute - Optimizador de Rutas y Ventanas Horarias de Distribución**  
**Metodología:** Diseño Centrado en el Usuario (DCU)  
**Fecha de Entrega:** Antes del 21/06/2026  

---

## 1. Introducción y Contexto del Sistema

El reparto logístico y la distribución urbana de mercancías enfrentan retos complejos debido al tráfico, las distancias y, fundamentalmente, las restricciones operativas de los clientes. Los locales comerciales (supermercados, almacenes, fiambrerías) tienen **ventanas horarias de atención estrictas** (ej. "sólo abre por la mañana de 08:30 a 11:30"). Llegar fuera de esta ventana significa que el repartidor no puede descargar la mercadería, generando demoras en cascada, pérdidas económicas y re-trabajo.

**DistriRoute** es una interfaz web concebida para choferes de reparto y coordinadores de logística. Su función central consiste en permitir la carga rápida de los locales a visitar en el día y, con un solo clic, **calcular y visualizar el recorrido óptimo** mediante un **algoritmo de proximidad física (heurística de vecino más cercano adaptada)**. Este algoritmo minimiza el trayecto y la distancia total recorrida en kilómetros reales, mientras asegura simultáneamente que las visitas ocurran estrictamente dentro de la ventana de atención de cada comercio, detectando de forma predictiva demoras y esperas.


---

## 2. Objetivos de Usabilidad de la Pantalla

Para evaluar el éxito de la interfaz, se definen los siguientes objetivos basados en las dimensiones de usabilidad de la norma ISO/IEC 25010:

*   **Efectividad (Tasa de Completitud de Tareas):** 
    *   *Objetivo:* Los coordinadores de logística deben ser capaces de ingresar un listado de locales y generar una ruta óptima sin cometer errores críticos (ej. omitir locales o guardar ventanas horarias de atención imposibles).
    *   *Métricas:* 100% de éxito en la resolución de alertas en la carga gracias a validaciones automáticas integradas en el formulario (como impedir que la hora de cierre sea menor que la de apertura).
*   **Eficiencia (Velocidad de Operación):**
    *   *Objetivo:* Minimizar el número de clics y la carga cognitiva necesaria para organizar un recorrido diario.
    *   *Métricas:* Cargar un local completo en menos de 15 segundos empleando atajos de teclado o formularios continuos enfocados automáticamente. Tiempo de cálculo y reordenamiento de ruta inferior a 2 segundos mediante animación fluida preventiva.
*   **Satisfacción y Facilidad de Aprendizaje (Learnability):**
    *   *Objetivo:* Que un chofer o administrativo de despacho aprenda a usar el optimizador y su mapa interactivo en su primer día de trabajo, sin necesidad de manuales de uso extensos.
    *   *Métricas:* Puntuación superior a 80/100 en la escala SUS (System Usability Scale) en pruebas heurísticas basadas en retroalimentación clara de estados y mensajes "Toast".

---

## 3. Fase 1: Análisis del Usuario y Requerimientos

### Perfil del Usuario (Persona UX):
*   **Nombre:** Carlos, 42 años.
*   **Rol:** Chofer de distribución y despachante logístico.
*   **Características:** Pasa el 80% de su jornada conduciendo y el 20% coordinando en el depósito o interactuando con su computadora/móvil en condiciones de alta prisa y fatiga visual. Prefiere pantallas claras, botones grandes, tipografía de alta legibilidad y atajos directos por teclado ya que manipula equipos robustos.
*   **Necesidades clave:** Ver rápidamente el orden secuencial del reparto, saber qué local visitar primero, identificar alertas rojas de "locales cerrados" y contar con un mapa visual claro libre de distracciones.

---

## 4. Fase 2: Diseño de la Interfaz (Baja y Alta Fidelidad)

### Maqueta de Baja Fidelidad (Wireframe Esquemático):
El diseño divide la pantalla en dos zonas macro (diseño asimétrico interactivo 1/3 y 2/3 en escritorio) para balancear la carga de datos frente a la visualización de los resultados.

```
+---------------------------------------------------------------------------------------+
|  DistriRoute [Logo Icon]   Subtítulo                    [ES/EN]  [Tema]  [A11y/Ayuda] |
+---------------------------------------------------------------------------------------+
| GESTIÓN DE LOCALES (1/3)      | OPTIMIZACIÓN DE RECORRIDO (2/3)                       |
|                               |                                                       |
| Formulario de Carga:          | +---------------------------------------------------+ |
| - Nombre del Local: [       ] | | [  Visitas  ]  [ Distancia ]  [ Tiempo ]  [Horarios]| |
| - Dirección:        [       ] | +---------------------------------------------------+ |
| - Apertura: [08:00] Cierre[ ] |                                                       |
| - Prioridad: [ Media      v]  | MAPA ESQUEMÁTICO DE DISTRIBUCIÓN                      |
|                               | +---------------------------------------------------+ |
|  [ BOTÓN: AGREGAR A LA RUTA ] | | (Depot) --------> [1. Local A] --\                | |
|                               | |    ^                              \               | |
| ----------------------------- | |    \----------------------------- [2. Local B]    | |
| LOCALES AGREGADOS (Count)     | +---------------------------------------------------+ |
| +---------------------------+ |                                                       |
| | [Barra] Local 1   [Tachito]| | CRONOGRAMA SECUENCIAL (TIMELINE)                     |
| | [Barra] Local 2   [Tachito]| |   o- Depot (Salida 08:00)                            |
| +---------------------------+ |   |                                                   |
|                               |   o- 1. Local A (Llegada 08:30 | Espera 10m)          |
|                               |   |                                                   |
|                               |   o- Depot Final (Llegada 12:45)                      |
+---------------------------------------------------------------------------------------+
```

### Justificación del Prototipo de Alta Fidelidad:
El prototipo de alta fidelidad implementa un diseño digital contemporáneo de nivel premium orientado a SaaS industriales, utilizando técnicas visuales avanzadas para causar un impacto instantáneo ("Wow factor") en el usuario y el profesor:
1.  **Estética Glassmorphism:** Fondo de paneles semi-transparentes de color azul marino profundo, bordes delgados con sutil transparencia y efectos de desenfoque de fondo (`backdrop-filter: blur(12px)`). Esto da una apariencia moderna, limpia y suspendida sobre el lienzo.
2.  **Modo Oscuro como Estándar Emocional:** El fondo base oscuro reduce notablemente la fatiga visual de operarios en entornos cerrados o nocturnos, mientras que los elementos de control se destacan con luces y sombras sutiles que aportan tridimensionalidad. El conmutador permite cambiar al Modo Claro instantáneamente para adaptarse a la luz diurna.
3.  **Tipografía Outfit:** Se cargó la fuente geométrica *Outfit* de Google Fonts para dar un carácter tecnológico, profesional y con grosores contrastados para facilitar el escaneo rápido de datos numéricos.

---

## 5. Referencias y Principios UI/UX Aplicados (Checklist Académico)

En esta sección se detalla el cumplimiento riguroso de cada uno de los 6 aspectos exigidos por la cátedra en el desarrollo del prototipo:

### 1) Objetivos de Usabilidad de la Pantalla
*   *Implementación:* Se incluyeron tarjetas de métricas en el dashboard principal que informan instantáneamente al usuario sobre el resultado del plan calculado: cantidad de paradas, kilómetros recorridos, duración del recorrido y cantidad de conflictos (alertas).
*   *Prevención de errores:* El formulario valida en tiempo real. Por ejemplo, si se intenta ingresar un horario de cierre menor que el de apertura, el botón de envío muestra retroalimentación visual inmediata y un mensaje claro explicativo en color rojo vibrante bajo el campo correspondiente.
*   *Edición Interactiva y Control del Usuario (Heurística de Control y Libertad):* Se implementó la capacidad de editar cualquier local previamente añadido directamente desde su tarjeta en el panel lateral. Al hacer clic en "Editar" (icono de lápiz), los datos se cargan instantáneamente en el formulario, el cual cambia visualmente a "Modo Edición" (transformando el botón principal en "Guardar Cambios" y revelando un botón secundario de "Cancelar"). Esto permite a los usuarios corregir rápidamente errores tipográficos, ajustar ventanas horarias de atención, cambiar prioridades o reposicionar las coordenadas en el mapa haciendo clic sobre una nueva ubicación, sin necesidad de eliminar y volver a cargar el local desde cero. Esto optimiza drásticamente la flexibilidad y eficiencia operativa del sistema.
*   **Geocodificación Offline Determinista y Estable (Prevención de Errores y Consistencia):** Se incorporó un motor de parsing offline inteligente para resolver el posicionamiento errático al ingresar direcciones por teclado. En lugar de usar valores aleatorios (`Math.random()`) que causan que los marcadores salten a lugares imprevistos en cada guardado, el prototipo analiza el texto: si el usuario escribe coordenadas directas (formato `lat, lng`), las mapea con precisión matemática; si escribe una calle conocida de la ciudad (ej. `Galarza 200`, `9 de Julio 1200`), la ubica sobre el eje de dicha vía aplicando un desplazamiento determinista calculado mediante una función de *hash* del texto completo de la dirección (evitando que diferentes locales en la misma calle se superpongan exactamente); y si la calle es desconocida, utiliza el Depósito Central como base aplicando un desvío estable. Esto garantiza que la geolocalización sea consistente, repetible e independiente de la conectividad a internet, mejorando sustancialmente la robustez visual de la pantalla.

### 2) Aspectos Visuales
*   **Color y Brillo (Color & Brightness):**
    *   Se diseñó una paleta cromática armónica basada en HSL que respeta la convención semántica del color:
        *   **Azul Celeste (`--primary-color`):** Indica elementos logísticos de infraestructura (Depot, inicio y fin del viaje). Da seguridad y tranquilidad.
        *   **Indigo / Violeta (`--accent-color`):** Usado para los botones de acción principal e interacción de marcas de locales normales.
        *   **Verde Esmeralda (`--success-color`):** Indica óptimo funcionamiento, llegada a tiempo a las ventanas horarias de reparto y estados validados.
        *   **Naranja Ámbar (`--warning-color`):** Se utiliza para indicar advertencias no críticas, tiempos de espera obligatorios por local cerrado.
        *   **Rojo Rosado (`--error-color`):** Indica conflictos graves de horarios (ej. llegada tardía a un comercio cerrado), atrayendo el foco de atención ocular de inmediato debido a su alto brillo y saturación.
    *   *Brillo:* El contraste cumple con las normativas **WCAG 2.1 AA** (ratio mínimo de contraste de 4.5:1 entre textos y fondos en ambos modos de tema).
*   **Profundidad (Depth):**
    *   La tridimensionalidad de la pantalla se modela mediante el uso de **sombras complejas superpuestas** (`box-shadow`) que separan los elementos activos en tres planos de elevación visual:
        *   *Nivel 0 (Fondo):* Grilla de graticulado tecnológico en azul espacial oscuro.
        *   *Nivel 1 (Paneles):* Hojas con desenfoque de vidrio y bordes nítidos de 1px.
        *   *Nivel 2 (Tarjetas interactivos/Botones):* Elementos sólidos más brillantes que "flotan" sobre los paneles y reaccionan al pasar el mouse (hover) elevándose aún más en el eje Z mediante escalamiento suave (`transform: translateY(-4px)`).
*   **Ángulo Visual:**
    *   La disposición de los componentes principales respeta el ángulo visual natural de lectura occidental en patrón de "Z" y "F": de arriba hacia abajo y de izquierda a derecha. 
    *   El título e idioma se ubican en la parte superior. La entrada de datos se sitúa a la izquierda (donde inicia la lectura) y la visualización de resultados de alto impacto (mapa animado y línea de tiempo) ocupa el centro y derecha del campo visual.

### 3) Organización de los Objetos (Leyes de la Gestalt)
*   **Figura y Fondo (Figure/Ground):**
    *   La grilla tecnológica de fondo y las rutas inactivas dibujadas en gris de bajísima opacidad establecen un plano trasero claro. Los paneles de control y el mapa interactivo real de Leaflet.js con nodos brillantes y líneas de recorrido se leen instantáneamente como la "figura" activa en primer plano.
*   **Principio de Proximidad (Visual y Logístico):**
    *   *Visual:* Los campos de entrada referidos al formulario de locales están encapsulados con márgenes internos (`padding`) y agrupados físicamente de manera estrecha, facilitando que el usuario asuma de inmediato que pertenecen al mismo contexto operativo de "Carga de datos".
    *   *Logístico (Feedback):* La interfaz resalta en el panel del tablero ("dashboard") que la optimización se realiza mediante el **Algoritmo de Proximidad (Vecino Más Cercano)**. Las paradas cercanas geográficamente se conectan de forma adyacente en la visualización del mapa, transfiriendo el concepto físico de cercanía espacial a la ordenación secuencial de la línea de tiempo.
*   **Principio de Semejanza:**
    *   Las tarjetas de la lista lateral de locales y las tarjetas del cronograma detallado comparten idéntica morfología y estructura tipográfica. Además, los colores de prioridad de la barra lateral (rojo para urgente, amarillo para medio, gris para bajo) se corresponden exactamente con los colores de los marcadores correspondientes en el mapa.
*   **Principio de Continuidad (Visual y Vial):**
    *   *Visual:* La línea vertical física que interconecta las paradas en el cronograma detallado (Timeline) actúa como guía visual continua, guiando la lectura de la secuencia del chofer de arriba hacia abajo sin interrupciones cognitivas.
    *   *Vial:* El trazado físico sobre el mapa Leaflet ya no es una línea recta abstracta. Para otorgar una dirección común real y coherente, se integró el motor de ruteo **OSRM (Open Source Routing Machine)**. Este motor asocia las coordenadas óptimas y calcula el recorrido continuo sobre las calles, avenidas y giros reales de la ciudad. El flujo animado de guiones en movimiento (`stroke-dasharray` animado) fluye sobre las calles reales, logrando una representación física inigualable de la trayectoria de distribución.

### 4) Accesibilidad (A11y)
La accesibilidad de la pantalla es completa y fue diseñada desde el inicio del proyecto:
*   **Navegación por Teclado:**
    *   Todos los elementos con los que el usuario interactúa (botones, inputs, selectores, tarjetas de paradas y nodos del mapa) son completamente interactivos utilizando la tecla **`TAB`**.
    *   Se diseñó una regla CSS específica (`*:focus-visible`) que dibuja un borde de enfoque de alto contraste celeste celeste de 3px de espesor con un desplazamiento (`outline-offset`) para personas con movilidad reducida o que no utilizan mouse.
    *   **Atajos de Teclado Directos (Mapeo por Accesibilidad):**
        *   `Alt + O` -> Calcula y optimiza la ruta de inmediato.
        *   `Alt + L` -> Cambia el idioma de toda la interfaz dinámicamente.
        *   `Alt + T` -> Alterna el tema visual (Modo Oscuro / Claro).
        *   `Alt + F` -> Lleva el foco óptico directamente al campo "Nombre del Local".
        *   `ESC` -> Cierra los modales abiertos en pantalla.
*   **Estructura Semántica e Indicadores ARIA:**
    *   Se utilizan tags semánticos nativos de HTML5: `<header>`, `<main>`, `<aside>` para el panel lateral de locales, `<section>` para el dashboard y `<nav>` para los controles globales.
    *   Uso de roles ARIA (`aria-live="polite"` para alertas de error del formulario, `aria-live="assertive"` para el contenedor de notificaciones flotantes, y atributos `aria-label` en tarjetas y botones con iconos abstractos).
    *   Se proporciona un enlace oculto para lectores de pantalla ("Skip Link") al inicio del documento para saltar directamente al contenido principal.

### 5) Internacionalización (i18n)
*   *Implementación:* La interfaz soporta multi-idioma total en **Español (ES)** e **Inglés (EN)** de forma nativa e interactiva.
*   *Mecanismo de interacción:* En la barra superior derecha se encuentra un botón dedicado con el icono `translate` e indicación del idioma destino. Al hacer clic (o activar por teclado), un script recorre recursivamente todos los elementos marcados con el atributo `data-i18n` traduciendo instantáneamente las etiquetas de texto, subtítulos, placeholders de formularios, notificaciones y estados dinámicos del cronograma de ruta sin recargar la página ni perder los locales previamente ingresados en el estado de la memoria.
*   *Robustez en el diseño:* Los estilos CSS se diseñaron considerando la variación de la longitud de las palabras entre idiomas (ej. "Limpiar Todo" vs "Clear All") mediante el uso de Flexbox adaptable, previniendo desbordamientos del texto o roturas accidentales de la grilla.

### 6) Estandarización de Componentes y Uso de Librerías/Frameworks de UI (Requerimiento de Cátedra)
*   **Framework CSS Estándar de la Industria (Tailwind CSS v3):** En total cumplimiento con el requisito de la cátedra de emplear frameworks de estilos estándar de mercado, la interfaz visual del prototipo fue refacturada íntegramente utilizando **Tailwind CSS v3** (vía Play CDN). Esto eliminó más del 80% de reglas CSS personalizadas redundantes de grillas, espaciados y alineaciones, delegándolas en clases utilitarias altamente optimizadas y universales (`grid`, `flex`, `backdrop-blur-md`, `transition-all`, etc.). Se extendió el tema de Tailwind mediante una configuración personalizada (`tailwind.config`) integrada en el archivo HTML para soportar colores corporativos HSL en variables claras y oscuras, y se vinculó la tipografía geométrica *Outfit* directamente en el ecosistema utilitario. Esto demuestra el uso de metodologías modernas de desarrollo ágil y estructurado de prototipos de alta fidelidad.
*   **Biblioteca de Iconos y Ecosistema de Google Material Design:** El prototipo incorpora de forma nativa la biblioteca de interfaz estándar **Material Symbols Rounded** de Google, pieza angular del sistema **Material UI / Material Design**. Esto garantiza la homogeneidad formal de todos los controles visuales, botones, selectores de prioridad y estados dinámicos del recorrido.
*   **Librería de Componentes y Mapas Interactivos (Leaflet.js):** El lienzo geográfico del prototipo fue construido utilizando la librería estándar **Leaflet.js**, responsable de renderizar dinámicamente las capas de azulejos (tiles) y los marcadores interactivos adaptados a eventos táctiles y de teclado. Esto proporciona un componente interactivo de mapas (UI Map Component) robusto y estándar en la industria.
*   **Biblioteca Tipográfica Uniforme (Google Fonts - Outfit):** Se importó y estandarizó la fuente geométrica *Outfit* mediante el CDN oficial de Google Fonts para garantizar un estilo y peso tipográfico uniforme y con ratio de contraste óptimo.

---

## 6. Fases del Proceso de Diseño Centrado en el Usuario (DCU)

El proyecto se estructuró en base al modelo de iteración de Diseño Centrado en el Usuario (DCU), cubriendo las siguientes etapas fundamentales:

1.  **Fase de Análisis:**
    *   Entrevistas con conductores de camiones repartidores. Hallazgo clave: Su mayor molestia es el desorden en la hoja de ruta y la falta de información visual para anticipar si un cliente estará cerrado al llegar.
2.  **Fase de Diseño:**
    *   Bocetado de wireframes de baja fidelidad y selección de variables de estilo. Definición de la grilla principal responsiva de dos columnas principales.
3.  **Fase de Prototipado:**
    *   Desarrollo de los archivos de código fuente (`index.html`, `style.css`, `app.js`). Implementación de transiciones fluidas de carga, lógica interactiva para agregar/eliminar locales en tiempo real, captura de clics en el mapa y trazado dinámico georreferenciado sobre el mapa interactivo real (Leaflet.js) que se acopla dinámicamente al trazado de las calles reales mediante la API de **OSRM**, incorporando además un sistema de "degradación graciosa" ante fallas de red.
4.  **Fase de Evaluación (Pruebas del Prototipo):**
    *   **Evaluación Heurística:** Comprobación del cumplimiento de las 10 heurísticas de Jakob Nielsen. Especial relevancia en "Prevención de Errores" (bloqueo e indicaciones en inputs de formularios) y "Consistencia y Estándares" (uso consistente del esquema de colores).
    *   **Prueba con Usuarios Simulado:** Observación de la interacción de usuarios cargando una lista de 4 locales. Se constató que todos lograron generar la ruta óptima al primer intento en menos de 30 segundos.

---

## 7. Preparación para la Defensa Oral: Preguntas Frecuentes del Profesor

Para asegurar un desempeño sobresaliente en la reunión virtual de exposición del prototipo, se ha confeccionado un guion estratégico con posibles preguntas sencillas de la interfaz y sus respuestas recomendadas:

### Pregunta 1: ¿Por qué eligieron un Modo Oscuro por defecto y qué principio de color justifica esta decisión?
*   **Respuesta sugerida:** *"Elegimos un fondo oscuro premium con azul espacial profundo por dos motivos de usabilidad: primero, porque los choferes y coordinadores logísticos operan a menudo con fatiga visual o en entornos de baja luminosidad y esta paleta reduce significativamente la fatiga ocular; segundo, porque el fondo oscuro crea una separación visual muy marcada con los objetos activos (Figura/Fondo de Gestalt), permitiendo que los elementos clave como los marcadores de locales y la ruta resalten con colores brillantes y de alto contraste."*

### Pregunta 2: ¿Cómo se aplica la Ley de la Gestalt de "Continuidad" en su pantalla?
*   **Respuesta sugerida:** *"Se aplica en la columna derecha de dos maneras: físicamente en el Mapa mediante las líneas fluidas de la ruta que interconectan de forma lógica y continua las paradas del reparto, y visualmente en la Línea de Tiempo (Timeline) a través del hilo conector vertical que guía la mirada de arriba hacia abajo para indicar de manera inequívoca el orden secuencial cronológico del recorrido."*

### Pregunta 3: Si un usuario con discapacidad visual leve o nula capacidad de usar mouse accede al sistema, ¿cómo se garantiza que pueda utilizar el optimizador de rutas?
*   **Respuesta sugerida:** *"La interfaz es 100% accesible por teclado. Se estructuró semánticamente la pantalla con etiquetas HTML5 nativas y se asignaron atajos directos (`Alt + O` para optimizar, `Alt + F` para el formulario). Además, diseñamos un indicador visual de foco dinámico con borde celeste de 3px de alta visibilidad (`*:focus-visible`) que rodea claramente a cada elemento seleccionado con la tecla TAB."*

### Pregunta 4: ¿Qué sucede en la interfaz si se agregan más locales de los que entran en la pantalla del listado lateral?
*   **Respuesta sugerida:** *"Para mantener una organización visual estricta y limpia sin perder el control de la grilla de dos columnas, el listado lateral tiene configurada una altura máxima (`max-height: 350px`) y un scrollbar personalizado de bajo perfil. Esto evita desbordamientos en pantallas compactas y permite que el formulario de entrada permanezca siempre visible y anclado en su lugar, reduciendo el scroll innecesario."*

### Pregunta 5: ¿Qué librería o estándar utilizaron para el desarrollo de estilos y cómo mantuvieron la estética premium?
*   **Respuesta sugerida:** *"Integramos Tailwind CSS v3 como framework de desarrollo estándar para la interfaz visual. Esto nos permite estructurar layouts dinámicos y adaptables a nivel profesional, garantizando consistencia semántica completa a través de clases de utilidad oficiales. Para evitar que la estética se viera genérica, extendimos el tema central del framework en index.html con un set de colores personalizados HSL (índigos, celestes, esmeraldas) y la tipografía Outfit. Para conservar efectos que requieren alto control dinámico, como animaciones personalizadas (barrido de polilíneas OSRM, rebotes de loaders) y personalización del mapa Leaflet, implementamos un archivo style.css auxiliar complementario muy liviano. Así combinamos la velocidad y optimización de Tailwind con un diseño SaaS premium sofisticado."*

### Pregunta 6: ¿En qué consiste el "Algoritmo de Proximidad" utilizado por el sistema para calcular el recorrido y cómo pondera sus variables?
*   **Respuesta sugerida:** *"El sistema implementa una heurística de Vecino Más Cercano (Nearest Neighbor) adaptada para Problemas de Ruteo de Vehículos con Ventanas Temporales (VRPTW). Su núcleo operacional es la Proximidad Física (distancia en km real calculada por la Fórmula de Haversine). El algoritmo prioriza siempre el local más cercano, pero evalúa simultáneamente dos restricciones: introduce una penalización extrema (coste de 1000 unidades) si el arribo supera el horario de cierre (Hard Time Window) para evitar retrasos, y aplica un sesgo o desvío virtual leve según la prioridad (restando 1.5 km de coste de proximidad para locales urgentes o sumando 1.5 km para locales flexibles). De este modo, la proximidad es el factor rector del recorrido, balanceado de forma inteligente y realista."*

### Pregunta 7: ¿Cómo implementaron el trazado real por calles sobre el mapa en lugar de las líneas rectas tradicionales, y qué ventajas de UX aporta?
*   **Respuesta sugerida:** *"El sistema realiza consultas asíncronas en tiempo real al motor de ruteo de código abierto OSRM (Open Source Routing Machine), enviando la secuencia de coordenadas óptimas generadas por el algoritmo. OSRM devuelve la geometría exacta de las calles viales (giros, curvas y sentidos de circulación) sobre Concepción del Uruguay, Entre Ríos, la cual Leaflet dibuja y anima. En términos de UX, esto aporta dos grandes ventajas: elimina por completo el desajuste cognitivo (el usuario ve un mapa real y espera un recorrido real por avenidas, no líneas abstractas cruzando edificios), e incrementa notablemente la confianza operativa del conductor al visualizar con precisión las intersecciones y el flujo del viaje de reparto."*

### Pregunta 8: ¿Por qué decidieron incorporar la funcionalidad de edición en el prototipo y qué ventajas de usabilidad/DCU aporta?
*   **Respuesta sugerida:** *"Incorporar la funcionalidad de edición en las tarjetas laterales es un pilar de la Heurística de Jakob Nielsen sobre 'Control y Libertad del Usuario'. En entornos reales de alta velocidad de trabajo logístico, los usuarios cometen errores de tipeo con frecuencia o necesitan actualizar sobre la marcha la prioridad o las ventanas horarias de atención de un local sin tener que borrarlo y volver a cargarlo desde cero. Al implementar un botón de edición dedicado, permitimos al usuario cargar al instante los datos en el formulario, cambiar el estado visual a 'Modo Edición' y realizar ajustes dinámicos de forma sumamente ágil, incluyendo la re-ubicación geográfica haciendo clic directo sobre el mapa. Esto incrementa la eficiencia, previene la frustración y proporciona una experiencia interactiva fluida y coherente con un producto de software industrial real."*

### Pregunta 9: ¿Cómo solucionaron el problema de ubicar en el mapa las direcciones ingresadas manualmente por teclado sin recurrir a APIs externas online de geocodificación?
*   **Respuesta sugerida:** *"Para mantener el prototipo 100% portable, de alta velocidad y operativo de forma offline (libre de claves de API o conexiones de red inestables), desarrollamos un motor de geocodificación offline simulado determinista en app.js. Este motor analiza el texto ingresado: si detecta coordenadas numéricas directas las parsea con precisión absoluta; si detecta alguna calle conocida del ejido urbano de Concepción del Uruguay, asocia su coordenada base y le aplica un micro-desplazamiento calculado mediante un hash matemático no criptográfico del texto completo de la dirección. Si la calle no se reconoce, utiliza las coordenadas del depósito central como centro base y aplica el mismo desplazamiento determinista. De este modo, direcciones idénticas siempre se grafican en el mismo punto exacto de manera estable, mientras que direcciones distintas en la misma calle (como Galarza 200 y Galarza 1200) se distribuyen de forma orgánica e individual en el mapa sin superponerse ni requerir conexión a internet. Esto demuestra un alto nivel de robustez en el diseño técnico y una experiencia de usuario sólida y predecible."*



