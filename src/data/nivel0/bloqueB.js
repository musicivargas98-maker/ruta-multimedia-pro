// Contenido didáctico detallado — Nivel 0 (Cimientos), Módulos 5 a 8
// Claves indexadas por el id oficial del módulo en src/data/curriculum.json

export const NIVEL_0_BLOQUE_B = {
  'UNAD-208046': {
    resumen:
      'Entiende vectores, matrices y transformaciones lineales como el motor real detrás de animaciones CSS, shaders, cámaras 3D, videojuegos y edición gráfica.',
    subtemas: [
      {
        titulo: 'Vectores y matrices',
        duracion: '14 min',
        explicacion:
          'Un vector representa magnitud y dirección —en pantalla, un punto 2D `(x, y)`, una velocidad `(vx, vy)`, un color RGB `(r, g, b)` o una posición 3D `(x, y, z)`. Operar con vectores te permite mover personajes, calcular distancias entre elementos (`norma`), encontrar hacia dónde apunta una cámara (`vector normalizado`) o medir si dos objetos miran en la misma dirección (`producto punto`).\n\nUna matriz es una cuadrícula de números que agrupa vectores y operaciones. En gráficos digitales y multimedia, una matriz permite aplicar múltiples cambios geométricos o de color en un solo cálculo ultrarrápido que la GPU procesa en paralelo para millones de píxeles.',
        porQueImporta:
          'Cuando animas elementos con CSS `transform`, programas física 2D en Canvas, ajustas una luz en Blender/Unity o aplicas filtros de color en video, estás usando vectores y matrices. Entender qué significan te quita el miedo a la matemática de gráficos y te abre la puerta a perfiles de Creative Developer y 3D/WebGL.',
        ejemploReal: {
          titulo: 'Caso aplicado: Movimiento diagonal consistente en un juego 2D',
          descripcion:
            'Si un personaje se mueve `+5` en X y `+5` en Y al presionar derecha + arriba, su velocidad diagonal resulta `√(5² + 5²) ≈ 7.07` (41% más rápido en diagonal). Al normalizar el vector dirección `(1, 1)` dividiéndolo por su longitud (`√2`), obtienes `(0.707, 0.707)` y al multiplicarlo por `5` logras exactamente la misma velocidad en cualquier dirección.',
        },
        puntosClave: [
          'Un vector modela posición, dirección, velocidad o color; normalizarlo deja su longitud en 1 conservando la dirección.',
          'El producto punto (`dot product`) indica qué tan alineados están dos vectores: base de iluminación 3D y campos de visión.',
          'Las matrices empaquetan transformaciones y permiten que la GPU procese miles de vértices simultáneamente.',
        ],
        recursos: [
          {
            titulo: '3Blue1Brown — Esencia del Álgebra Lineal (guía visual imprescindible)',
            tipo: 'Video',
            url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
          },
          {
            titulo: 'Khan Academy — Vectores y matrices en español',
            tipo: 'Guía',
            url: 'https://es.khanacademy.org/math/linear-algebra',
          },
        ],
      },
      {
        titulo: 'Transformaciones lineales (base de 2D/3D)',
        duracion: '14 min',
        explicacion:
          'Una transformación lineal toma cada punto de una imagen o modelo 3D y lo reubica aplicando escalado, rotación, inclinación (skew) o reflexión, conservando líneas rectas y proporciones relativas. Al usar coordenadas homogéneas (matrices 3×3 en 2D o 4×4 en 3D), incluimos también la traslación (desplazamiento).\n\nLo crucial en multimedia es el **orden de multiplicación**: rotar primero y trasladar después NO produce el mismo resultado que trasladar primero y rotar después (la multiplicación de matrices no es conmutativa). Por eso en CSS `transform: translateX(100px) rotate(45deg)` se comporta distinto a `rotate(45deg) translateX(100px)`.',
        porQueImporta:
          'Es literalmente la base matemática de SVG, CSS `matrix()`, After Effects, DaVinci Fusion, Blender, Three.js y Unity. Comprender pivotes (`transform-origin`) y orden de transformaciones evita bugs frustrantes en animaciones UI y rigging 2D/3D.',
        ejemploReal: {
          titulo: 'Caso aplicado: Tarjeta 3D interactiva al pasar el mouse',
          descripcion:
            'Al calcular la posición relativa del puntero respecto al centro de una tarjeta, aplicas una rotación proporcional en eje X y eje Y (`rotateX`, `rotateY`) con perspectiva. Componer esa transformación respecto al centro (`transform-origin: center`) hace que la tarjeta gire naturalmente hacia el cursor.',
        },
        puntosClave: [
          'Escalado, rotación y traslación se combinan en una sola matriz de transformación (3×3 en 2D, 4×4 en 3D).',
          'El orden importa: `T × R` ≠ `R × T`; siempre revisa el punto pivote antes de rotar o escalar.',
          'Toda escena 3D transforma vértices de espacio local → mundo → cámara → pantalla usando multiplicación de matrices.',
        ],
        recursos: [
          {
            titulo: 'MDN — Función CSS matrix() y transformaciones 2D/3D',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/CSS/transform-function/matrix',
          },
          {
            titulo: 'Buscar guías: Transformaciones 2D y 3D con matrices en gráficos por computadora',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=transformaciones+lineales+matrices+graficos+2d+3d+ejemplos',
          },
        ],
      },
      {
        titulo: 'Sistemas de ecuaciones',
        duracion: '12 min',
        explicacion:
          'Un sistema de ecuaciones lineales (`Ax = b`) busca los valores desconocidos que satisfacen varias restricciones al mismo tiempo. Geométricamente, resolver un sistema de dos ecuaciones en 2D equivale a encontrar el punto exacto donde se cruzan dos rectas.\n\nEn ingeniería multimedia esto aparece constantemente: calcular si un rayo de clic (raycasting) intersecta un plano 3D, interpolar curvas de animación (Bézier), calibrar mezclas de color o balancear pesos en layouts y presupuestos con múltiples restricciones.',
        porQueImporta:
          'Cuando necesitas hallar una intersección exacta, ajustar una curva de easing o resolver restricciones de diseño/física, los sistemas lineales convierten un problema visual en un cálculo determinista y exacto.',
        ejemploReal: {
          titulo: 'Caso aplicado: Detectar dónde hace clic el jugador sobre un plano en 3D',
          descripcion:
            'El cursor dispara un rayo con origen `O` y dirección `D`. Para saber exactamente en qué coordenada del suelo toca el clic, resuelves una ecuación lineal sencilla para el parámetro `t` donde la coordenada `Y` del rayo iguala la altura del suelo (`O.y + t * D.y = 0`).',
        },
        puntosClave: [
          'Un sistema `Ax = b` puede tener solución única (rectas que se cruzan), infinitas (coinciden) o ninguna (paralelas).',
          'Si el determinante de la matriz es 0, no existe inversa y el sistema no tiene solución única (útil para detectar rayos paralelos a un plano).',
          'Resolver intersecciones e interpolaciones es el uso práctico diario de los sistemas lineales en multimedia.',
        ],
        recursos: [
          {
            titulo: 'Khan Academy — Sistemas de ecuaciones lineales y matrices',
            tipo: 'Guía',
            url: 'https://es.khanacademy.org/math/algebra-home/alg-system-of-equations',
          },
          {
            titulo: 'Desmos — Calculadora gráfica interactiva para visualizar rectas y vectores',
            tipo: 'Referencia',
            url: 'https://www.desmos.com/calculator?lang=es',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'En un minijuego 2D en Canvas, el jugador presiona simultáneamente "Derecha" y "Arriba" sumando `(vx = 4, vy = 4)` en cada frame, pero notas que en diagonal corre visiblemente más rápido que en línea recta. ¿Qué operación vectorial lo corrige?',
        opciones: [
          'Multiplicar el vector por 2 para igualar ambos ejes.',
          'Normalizar el vector de dirección (dividir por su magnitud) antes de multiplicarlo por la velocidad constante.',
          'Invertir los signos de `vx` y `vy`.',
          'Redondear el ángulo a 90 grados.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Al normalizar `(1, 1)` obtienes magnitud 1; al multiplicar por la velocidad deseada (`4`), el personaje se mueve exactamente 4 unidades por frame en cualquier ángulo.',
        explicacionesOpciones: [
          'Multiplicar por 2 lo haría correr el doble de rápido en diagonal.',
          'Correcto: normalizar conserva la dirección exacta y fija la magnitud en 1 antes de escalar por la velocidad.',
          'Invertir signos solo hace que camine en sentido opuesto.',
          'Redondear a 90° impediría el movimiento diagonal.',
        ],
      },
      {
        pregunta:
          'En CSS aplicas `transform: translateX(120px) rotate(45deg)` a un ícono y luego pruebas cambiar el orden a `rotate(45deg) translateX(120px)`, pero el ícono termina en una posición distinta en pantalla. ¿Por qué ocurre?',
        opciones: [
          'Es un bug del navegador en transformaciones CSS.',
          'Porque la multiplicación de matrices de transformación no es conmutativa: el orden en que aplicas traslación y rotación cambia el resultado final.',
          'Porque CSS ignora la segunda transformación si hay más de una.',
          'Porque `rotate` solo funciona con unidades `rad` y no `deg`.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Rotar el eje antes de trasladar mueve el elemento a lo largo del eje rotado (45°), mientras que trasladar primero y rotar sobre su centro lo deja desplazado horizontalmente.',
        explicacionesOpciones: [
          'No es un bug; es el comportamiento matemático exacto del álgebra lineal.',
          'Correcto: `A × B ≠ B × A` en matrices; el orden de transformaciones define la geometría final.',
          'CSS compone todas las funciones de `transform` en orden secuencial.',
          'CSS soporta `deg`, `rad`, `grad` y `turn` sin problema.',
        ],
      },
      {
        pregunta:
          'En una escena 3D necesitas saber si un objeto está frente a la cámara o detrás de ella usando el vector "hacia adelante" de la cámara y el vector hacia el objeto. ¿Qué operación vectorial te da esa respuesta de inmediato?',
        opciones: [
          'La resta de sus longitudes.',
          'El producto punto (dot product): positivo si apunta en la misma dirección, cero si es perpendicular y negativo si está detrás.',
          'El determinante de un escalar.',
          'La división elemento por elemento.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'El signo del producto punto mide la proyección entre dos vectores: `> 0` frente a la cámara, `= 0` a 90°, `< 0` detrás.',
        explicacionesOpciones: [
          'La diferencia de longitudes solo compara distancias, no dirección.',
          'Correcto: el producto punto es una de las operaciones más usadas en shaders, cámaras y detección de visión.',
          'Un escalar no tiene determinante matricial.',
          'Dividir componentes no informa el ángulo entre dos direcciones.',
        ],
      },
      {
        pregunta:
          'Estás calculando la intersección entre un rayo de clic y un plano en un visor 3D, y el sistema de ecuaciones asociado no tiene solución (determinante igual a 0). ¿Qué significa geométricamente?',
        opciones: [
          'El rayo golpea exactamente el centro del plano.',
          'El rayo es paralelo al plano (nunca lo cruza) o yace completamente contenido en él.',
          'El plano tiene textura transparente.',
          'La tarjeta gráfica se quedó sin memoria.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Cuando el sistema no tiene solución única, el rayo no intersecta el plano en un único punto: corre paralelo a él.',
        explicacionesOpciones: [
          'Golpear el centro produciría una única solución exacta.',
          'Correcto: un determinante nulo indica que no hay un punto único de cruce.',
          'La transparencia visual no altera la geometría matemática de intersección.',
          'Es un resultado geométrico normal, no un error de hardware.',
        ],
      },
    ],
    microReto: {
      titulo: 'Laboratorio visual de transformaciones 2D (CSS / Desmos / SVG)',
      tiempoEstimado: '35 min',
      objetivo:
        'Comprobar visualmente cómo afectan los vectores y el orden de transformaciones a un objeto gráfico real.',
      entregable:
        'Pen en CodePen, archivo HTML/SVG en GitHub o gráfica en Desmos comparando 2 órdenes de transformación y 1 vector normalizado.',
      pasos: [
        'Crea un pequeño lienzo (HTML+CSS en CodePen o gráfica en Desmos) con dos figuras idénticas en la misma posición inicial.',
        'Aplica `translateX(100px) rotate(45deg)` a la figura A y `rotate(45deg) translateX(100px)` a la figura B para visualizar la no conmutatividad.',
        'Calcula a mano (o en un pequeño script JS) la magnitud del vector `(6, 8)` y su versión normalizada, y anota el resultado junto a la explicación.',
        'Comparte el enlace o guarda tus conclusiones abajo.',
      ],
      criteriosCalidad: [
        'Muestra visualmente la diferencia entre ambos órdenes de transformación.',
        'Incluye cálculo correcto de magnitud (`√(6²+8²) = 10`) y vector normalizado (`(0.6, 0.8)`).',
        'Explica en 2 líneas cómo aplicarías esto en una animación UI o juego 2D.',
        'Código o documento limpio y reproducible.',
      ],
    },
  },

  'UNAD-204041': {
    resumen:
      'Domina combinatoria, grafos, árboles y lógica booleana: las estructuras que sostienen el DOM web, los menús, las rutas de navegación y la IA de videojuegos.',
    subtemas: [
      {
        titulo: 'Combinatoria y relaciones',
        duracion: '12 min',
        explicacion:
          'La combinatoria responde "¿de cuántas formas distintas pueden combinarse estas opciones?". Cuando diseñas un sistema de componentes UI (ej. un botón con 3 variantes × 3 tamaños × 4 estados = 36 combinaciones), la regla del producto te advierte enseguida cuánta complejidad estás creando.\n\nLas relaciones matemáticas conectan elementos de dos conjuntos (como Usuario → Cursos inscritos, o Módulo → Competencias SENA). Entender relaciones 1-a-1, 1-a-muchos y muchos-a-muchos es literalmente la base de cualquier modelo de datos en JSON o SQL.',
        porQueImporta:
          'En diseño de sistemas (Design Systems en Figma) y modelado de bases de datos para apps multimedia, la combinatoria evita explosiones innecesarias de variantes y las relaciones te permiten estructurar datos limpios sin duplicación.',
        ejemploReal: {
          titulo: 'Caso aplicado: Sistema de variantes de botón en Figma/React',
          descripcion:
            'Si un botón tiene 4 tipos (primario, secundario, fantasma, peligro), 3 tamaños, 2 estados de icono y 5 estados interactivos, existen `4 × 3 × 2 × 5 = 120` variantes. Usar propiedades componibles en vez de 120 componentes manuales ahorra horas de mantenimiento.',
        },
        puntosClave: [
          'Regla del producto: multiplicar opciones independientes revela rápido el número real de estados que debes probar.',
          'Permutaciones importan el orden (ej. orden de niveles); combinaciones no importan el orden (ej. elegir 2 electivos de 6).',
          'Identificar relaciones 1:N y N:M evita duplicar datos en tus archivos JSON y bases de datos.',
        ],
        recursos: [
          {
            titulo: 'Khan Academy — Conteo, permutaciones y combinaciones',
            tipo: 'Guía',
            url: 'https://es.khanacademy.org/math/statistics-probability/counting-permutations-and-combinations',
          },
          {
            titulo: 'Buscar guías: Relaciones 1 a N y N a M en modelado de datos',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=relaciones+uno+a+muchos+muchos+a+muchos+modelado+datos+ejemplos',
          },
        ],
      },
      {
        titulo: 'Grafos y árboles (base de UI, rutas y videojuegos)',
        duracion: '14 min',
        explicacion:
          'Un **grafo** es una red de nodos (vértices) conectados por enlaces (aristas): mapas de navegación, redes sociales, dependencias de módulos o caminos en un mapa de videojuego. Un **árbol** es un grafo jerárquico sin ciclos con una única raíz: exactamente así funcionan el DOM de HTML, el árbol de componentes en React, las carpetas de tu computador y las capas de Figma/After Effects.\n\nRecorrer un árbol o grafo (búsqueda en anchura BFS o profundidad DFS) permite encontrar el camino más corto en un mapa, calcular rutas de menús o validar prerrequisitos de un plan de estudios.',
        porQueImporta:
          'Toda interfaz web es un árbol (DOM) y toda experiencia interactiva no lineal (narrativa interactiva, navegación de app, pathfinding en Unity) es un grafo. Pensar en árboles y grafos hace que React, el enrutamiento y la lógica de juegos cobren sentido inmediato.',
        ejemploReal: {
          titulo: 'Caso aplicado: Árbol de componentes y grafo de prerrequisitos',
          descripcion:
            'Esta misma app ("Ruta Multimedia") es un árbol de componentes React (`App → Sidebar + TopBar + LevelMapView → ModuleWorkspace`). Al mismo tiempo, la relación entre módulos UNAD y competencias SENA forma un grafo donde un módulo puede reforzar varias competencias y una competencia conecta con varios módulos.',
        },
        puntosClave: [
          'Árbol = jerarquía sin ciclos (DOM, carpetas, componentes React, capas de diseño).',
          'Grafo = conexiones libres con posibles ciclos o pesos (mapas, redes, flujos de pantallas, prerrequisitos).',
          'Pensar el flujo de una app como grafo te ayuda a detectar pantallas "huérfanas" o callejones sin salida.',
        ],
        recursos: [
          {
            titulo: 'MDN — Introducción al DOM (el árbol de toda página web)',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model/Introduction',
          },
          {
            titulo: 'VisuAlgo — Visualizador interactivo de grafos y árboles',
            tipo: 'Referencia',
            url: 'https://visualgo.net/en/graphds',
          },
        ],
      },
      {
        titulo: 'Lógica booleana',
        duracion: '10 min',
        explicacion:
          'La lógica booleana (álgebra de Boole) opera sobre valores binarios `0/1` (`false/true`) mediante compuertas y operadores (`AND`, `OR`, `NOT`, `XOR`). Es el lenguaje físico de los procesadores y el lenguaje lógico de los estados de interfaz, permisos, máscaras de bits y circuitos digitales.\n\nOperadores como `XOR` (o exclusivo: verdadero solo cuando las dos entradas son distintas) son muy útiles en toggles, detección de cambios y operaciones gráficas/criptográficas básicas.',
        porQueImporta:
          'Simplificar expresiones booleanas hace tu código más legible, elimina ramas redundantes y evita estados imposibles en componentes interactivos (por ejemplo, que un modal esté cargando y cerrado a la vez).',
        ejemploReal: {
          titulo: 'Caso aplicado: Estado limpio de un menú desplegable',
          descripcion:
            'En vez de tener 3 booleanos sueltos (`isExpanded`, `isCompact`, `isHidden`) que generan `2³ = 8` combinaciones (la mitad inválidas), usas un estado discreto (`"expanded" | "compact"`) en escritorio y un booleano `mobileOpen` solo en móvil, eliminando bugs de estados contradictorios.',
        },
        puntosClave: [
          'Cada variable booleana adicional duplica (`2ⁿ`) el número de combinaciones posibles de estado.',
          'Prefiere estados mutuamente excluyentes (enum/string) en vez de 4 booleanos sueltos que pueden contradecirse.',
          '`XOR` detecta cuando exactamente una de dos condiciones es verdadera.',
        ],
        recursos: [
          {
            titulo: 'MDN — Valores booleanos y expresiones en JavaScript',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Boolean',
          },
          {
            titulo: 'Buscar guías: Álgebra de Boole simplificación aplicada a software',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=algebra+de+boole+simplificacion+aplicada+a+programacion',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Estás diseñando una tarjeta de curso con 3 temas de color, 2 tamaños y 4 estados (normal, hover, activo, deshabilitado). ¿Cuántas combinaciones posibles existen en total?',
        opciones: ['9 combinaciones', '14 combinaciones', '24 combinaciones', '64 combinaciones'],
        correcta: 2,
        explicacionCorrecta:
          'Por la regla del producto: `3 × 2 × 4 = 24` combinaciones posibles.',
        explicacionesOpciones: [
          'Sumar `3 + 2 + 4 = 9` es un error común; las dimensiones independientes se multiplican.',
          'No corresponde al producto de los tres factores.',
          'Correcto: `3 × 2 × 4 = 24`, lo que justifica diseñar estilos componibles en CSS.',
          'Sería el resultado de `4³`, no de `3 × 2 × 4`.',
        ],
      },
      {
        pregunta:
          '¿Cuál de los siguientes ejemplos representa un ÁRBOL (jerarquía estricta sin ciclos) y NO un grafo con ciclos?',
        opciones: [
          'Los enlaces hipervínculo entre todos los artículos de Wikipedia.',
          'La estructura jerárquica de elementos HTML dentro del DOM de una página.',
          'Las rutas de buses bidireccionales de una ciudad.',
          'Las conexiones de amistad entre usuarios de una red social.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'El DOM tiene una única raíz (`<html>`), cada nodo tiene un único padre y no existen ciclos.',
        explicacionesOpciones: [
          'Wikipedia tiene enlaces que se apuntan mutuamente formando ciclos (grafo dirigido).',
          'Correcto: el DOM es el ejemplo clásico de árbol en desarrollo web.',
          'Las rutas de transporte forman ciclos entre estaciones (grafo).',
          'Las amistades forman redes con múltiples ciclos (grafo no dirigido).',
        ],
      },
      {
        pregunta:
          'En un sistema educativo un módulo puede tener varias competencias SENA asociadas, y una misma competencia SENA puede aparecer en varios módulos de la UNAD. ¿Qué tipo de relación es?',
        opciones: [
          'Uno a uno (1:1)',
          'Uno a muchos (1:N)',
          'Muchos a muchos (N:M)',
          'Sin relación',
        ],
        correcta: 2,
        explicacionCorrecta:
          'Ambas entidades pueden vincularse con múltiples instancias de la otra, lo que define una relación muchos-a-muchos (N:M).',
        explicacionesOpciones: [
          'En 1:1 cada módulo tendría exactamente una competencia exclusiva.',
          'En 1:N una competencia pertenecería a un solo módulo.',
          'Correcto: en JSON se modela con arreglos de referencias (`sena_refs`) y en SQL con una tabla intermedia.',
          'Existe una vinculación explícita y bidireccional entre ambos conjuntos.',
        ],
      },
      {
        pregunta:
          'Un componente de carga tiene 3 booleanos independientes: `isLoading`, `isSuccess` e `isError`. ¿Por qué suele ser mejor reemplazarlos por una sola variable `status` (`"idle" | "loading" | "success" | "error"`)?',
        opciones: [
          'Porque JavaScript no permite tener 3 booleanos en un mismo componente.',
          'Porque 3 booleanos generan 8 combinaciones, muchas imposibles (como `isLoading: true` e `isError: true` a la vez), mientras que `status` garantiza estados válidos.',
          'Porque los strings ocupan menos memoria que los bits.',
          'Porque CSS no funciona con variables booleanas.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Reducir estados imposibles por diseño (máquina de estados finitos) elimina una categoría completa de bugs de interfaz.',
        explicacionesOpciones: [
          'JavaScript sí lo permite, pero el diseño de estado resulta frágil.',
          'Correcto: pasar de 8 combinaciones ambiguas a 4 estados mutuamente excluyentes hace el UI predecible.',
          'La razón principal es la integridad lógica del estado, no el tamaño en memoria.',
          'CSS recibe clases derivadas de cualquier estado.',
        ],
      },
    ],
    microReto: {
      titulo: 'Mapa de navegación (grafo) y árbol de componentes de una app',
      tiempoEstimado: '30 min',
      objetivo:
        'Diagramar la arquitectura de pantallas (grafo de flujos) y el árbol de componentes/datos de un proyecto interactivo.',
      entregable:
        'Diagrama en Mermaid (Markdown/GitHub), FigJam o Excalidraw con ambos diagramas y la identificación de relaciones de datos.',
      pasos: [
        'Elige una mini app (ej. portafolio interactivo con filtros, reproductor de cursos o catálogo de servicios).',
        'Dibuja su **árbol de componentes** desde la raíz (`App`) hasta 3 niveles de profundidad (asegurando cero ciclos).',
        'Dibuja el **grafo de navegación** entre pantallas verificando que ningún usuario quede atrapado sin botón de regreso.',
        'Anota al menos 1 relación 1:N y 1 relación N:M de tus datos y comparte el enlace abajo.',
      ],
      criteriosCalidad: [
        'El árbol de componentes tiene raíz única y jerarquía clara sin ciclos.',
        'El grafo de navegación permite entrar y volver desde todas las vistas.',
        'Identifica correctamente una relación 1:N y una N:M.',
        'Evita estados booleanos contradictorios en su modelo de datos.',
      ],
    },
  },

  'UNAD-150001': {
    resumen:
      'Aplica métodos de investigación concretos para definir problemas reales, entrevistar usuarios sin sesgos y evaluar fuentes antes de diseñar o programar.',
    subtemas: [
      {
        titulo: 'Formulación de problemas',
        duracion: '10 min',
        explicacion:
          'Un proyecto fracasa cuando empieza por una solución ("hagamos una app con realidad aumentada") sin haber formulado el problema real. Formular bien un problema implica responder cuatro preguntas: **¿Quién** lo sufre?, **¿Qué** obstáculo concreto enfrenta?, **¿En qué contexto** ocurre? y **¿Cómo medimos** que mejoró?\n\nLa fórmula práctica *Cómo podríamos (HMW)* o el enunciado de problema estructurado convierte deseos vagos del cliente ("necesito más ventas") en hipótesis accionables y verificables.',
        porQueImporta:
          'Es el corazón de la competencia SENA-C01 (analizar información antes de definir la solución) y del UX Research moderno. Saber formular el problema correcto te evita meses construyendo funciones que nadie usa.',
        ejemploReal: {
          titulo: 'Caso aplicado: Redefinir el problema de una tienda online',
          descripcion:
            'Pedido inicial: "Queremos cambiar los colores de la web porque vendemos poco". Tras revisar datos y hablar con compradores, el problema real formulado es: "Los compradores desde celular abandonan el carrito en el paso de envío (68%) porque el costo de domicilio solo aparece al final después de crear cuenta".',
        },
        puntosClave: [
          'Nunca confundas el síntoma o la herramienta deseada con el problema raíz del usuario.',
          'Un buen problema define usuario, fricción observable, contexto y evidencia medible.',
          'Formular bien el problema reduce el alcance a lo que realmente genera impacto.',
        ],
        recursos: [
          {
            titulo: 'Nielsen Norman Group — Problem Statements en UX',
            tipo: 'Guía',
            url: 'https://www.nngroup.com/articles/problem-statements/',
          },
          {
            titulo: 'Buscar guías: Cómo formular un problema de investigación y UX paso a paso',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=formulacion+problema+ux+research+ejemplos+practicos',
          },
        ],
      },
      {
        titulo: 'Recolección de datos de usuario',
        duracion: '12 min',
        explicacion:
          'Para conocer al usuario combinas datos **cuantitativos** (qué ocurre y con qué frecuencia: clics, tasa de abandono, encuestas cerradas) con datos **cualitativos** (por qué ocurre: entrevistas breves de 15 minutos, pruebas de usabilidad observando dónde duda la persona).\n\nLa regla más importante al entrevistar es evitar preguntas sesgadas ("¿te gustaría usar nuestra increíble app?"). Pregunta siempre por **comportamientos pasados reales**: "Cuéntame la última vez que intentaste hacer X; ¿qué fue lo más molesto?".',
        porQueImporta:
          'Con solo 5 pruebas rápidas de usuario detectas alrededor del 80% de los problemas graves de usabilidad de una interfaz. En SENA-C01 y en proyectos UX/UI de Nivel 2, recolectar datos sin sesgo te da argumentos irrefutables para diseñar mejor.',
        ejemploReal: {
          titulo: 'Caso aplicado: Validar el menú de tu portafolio con 5 personas',
          descripcion:
            'Pides a 5 conocidos o colegas: "Sin que yo te explique nada, entra a este enlace desde tu celular y busca cómo ver mi mejor proyecto y contactarme". Observas en silencio mientras hablan en voz alta; si 3 dudan en el mismo botón, tienes evidencia directa para corregirlo.',
        },
        puntosClave: [
          'Cuantitativo responde "cuánto/dónde"; cualitativo responde "por qué".',
          'Pregunta por hechos pasados reales, no por promesas futuras hipotéticas.',
          'Observar a 5 usuarios usando tu prototipo vale más que 100 opiniones internas del equipo.',
        ],
        recursos: [
          {
            titulo: 'Nielsen Norman Group — Por qué bastan 5 usuarios para pruebas de usabilidad',
            tipo: 'Guía',
            url: 'https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/',
          },
          {
            titulo: 'Buscar guías: Guía de entrevistas de usuario sin sesgos (The Mom Test)',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=entrevistas+usuario+ux+evitar+sesgos+preguntas+abiertas',
          },
        ],
      },
      {
        titulo: 'Lectura crítica de fuentes',
        duracion: '10 min',
        explicacion:
          'Internet está lleno de artículos reciclados, estadísticas inventadas y opiniones disfrazadas de verdades absolutas. Leer críticamente significa verificar cuatro filtros antes de citar o aplicar una fuente: (1) **Autoría y respaldo** (¿es documentación oficial, estudio revisado o un post promocional?), (2) **Actualidad** (¿sigue vigente para las herramientas de hoy?), (3) **Evidencia** (¿muestra datos/pruebas reproducibles o solo afirmaciones?), y (4) **Conflicto de interés** (¿quién paga ese artículo?).',
        porQueImporta:
          'En la universidad (UNAD) garantiza rigor académico y evita plagio; en la industria te protege de adoptar tecnologías obsoletas, vulnerabilidades o "mitos de UX/marketing" que hacen perder dinero a tus clientes.',
        ejemploReal: {
          titulo: 'Caso aplicado: Evaluar una comparativa de frameworks',
          descripcion:
            'Encuentras un blog que dice "La herramienta X es 10 veces más rápida que React". Al revisar críticamente notas que el blog pertenece a la empresa creadora de X, el benchmark fue hecho en 2021 y no muestra el repositorio para reproducirlo. Decides contrastarlo con benchmarks independientes y la documentación oficial.',
        },
        puntosClave: [
          'Distingue entre fuente primaria (estándar, paper, doc oficial, dato crudo) y opinión secundaria.',
          'Revisa siempre fecha, autor, evidencia reproducible y posible sesgo comercial.',
          'Contrasta al menos dos fuentes independientes antes de tomar una decisión técnica importante.',
        ],
        recursos: [
          {
            titulo: 'Google Scholar — Búsqueda de artículos académicos y estudios revisados',
            tipo: 'Referencia',
            url: 'https://scholar.google.es/',
          },
          {
            titulo: 'Buscar guías: Criterios CRAAP para evaluar fuentes confiables',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=evaluar+fuentes+confiables+lectura+critica+investigacion',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Un cliente te dice: "El problema es que necesito un chatbot con IA en mi web". ¿Cuál es el error en esa formulación y cómo lo corriges?',
        opciones: [
          'No hay error: si el cliente pide un chatbot, ese es el problema.',
          'Está formulado como una solución y no como un problema; debes investigar primero qué fricción tienen los usuarios (ej. dudas repetitivas sobre precios o horarios) y medirla.',
          'El error es no pedir también una app móvil junto al chatbot.',
          'Se corrige preguntando qué color quiere para el icono del chatbot.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Un chatbot es una posible solución; formular el problema real puede revelar que una tabla clara de precios y preguntas frecuentes resuelve el 80% de dudas sin costo mensual de IA.',
        explicacionesOpciones: [
          'Confundir solución con problema lleva a invertir en funciones innecesarias.',
          'Correcto: primero defines usuario, dolor real y evidencia, luego evalúas la mejor solución.',
          'Agregar más soluciones sin entender el problema agrava el error.',
          'Los detalles estéticos vienen después de validar el problema.',
        ],
      },
      {
        pregunta:
          'Estás entrevistando a un usuario para validar una app de estudio. ¿Cuál pregunta evita el sesgo de cortesía y entrega datos reales?',
        opciones: [
          '"¿Verdad que te encantaría usar una app gratuita para organizar tus estudios?"',
          '"¿Cuánto pagarías si lanzamos esto el próximo mes?"',
          '"Cuéntame cómo organizaste tus horarios de estudio la semana pasada y en qué momento te frustraste o lo dejaste."',
          '"¿Crees que el botón azul se ve moderno y bonito?"',
        ],
        correcta: 2,
        explicacionCorrecta:
          'Preguntar por hechos concretos ocurridos recientemente revela hábitos y fricciones reales, no respuestas amables inventadas.',
        explicacionesOpciones: [
          'Induce a responder "sí" por cortesía y no prueba intención real.',
          'Las promesas hipotéticas de compra rara vez coinciden con el comportamiento real.',
          'Correcto: las experiencias pasadas concretas son la evidencia cualitativa más confiable.',
          'Es una pregunta cerrada y orientada que sesga la opinión.',
        ],
      },
      {
        pregunta:
          'Tu analítica muestra que el 70% de los usuarios sale de la página de registro en el paso 2, pero no sabes por qué. ¿Qué combinación metodológica es más adecuada?',
        opciones: [
          'Cambiar aleatoriamente la tipografía y esperar un mes.',
          'Complementar ese dato cuantitativo con 5 pruebas rápidas cualitativas observando a usuarios intentar completar el paso 2 en voz alta.',
          'Hacer una encuesta de 40 preguntas obligatorias antes de dejarlos entrar.',
          'Ignorar el dato porque el 30% sí logra registrarse.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Lo cuantitativo ya te dijo DÓNDE está la fuga; unas pocas sesiones cualitativas te revelan exactamente POR QUÉ abandonan.',
        explicacionesOpciones: [
          'Cambiar cosas a ciegas rara vez resuelve el problema raíz.',
          'Correcto: combinar analítica (qué/dónde) con observación de usuarios (por qué) es el estándar en UX Research.',
          'Una encuesta larga empeora la fricción y rara vez explica errores de usabilidad específicos.',
          'Un 70% de abandono en registro es una pérdida crítica de conversión.',
        ],
      },
      {
        pregunta:
          'Encuentras un artículo viral que afirma "el 95% de usuarios odia el modo oscuro", sin citar estudio, fecha ni tamaño de muestra, publicado por una agencia que vende plantillas solo en modo claro. ¿Qué concluyes con lectura crítica?',
        opciones: [
          'Que es una verdad científica porque tiene un porcentaje alto.',
          'Que carece de evidencia verificable y presenta sesgo comercial, por lo que no debe usarse como base de decisión sin contrastar fuentes primarias.',
          'Que debes eliminar inmediatamente el modo oscuro de todos tus proyectos.',
          'Que puedes citarlo tal cual en tu informe de ingeniería.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Un porcentaje sin metodología ni fuente primaria, sumado a un claro conflicto de interés, no tiene validez técnica.',
        explicacionesOpciones: [
          'Cualquier artículo puede inventar o distorsionar cifras sin respaldo.',
          'Correcto: la lectura crítica detecta falta de evidencia y sesgo comercial antes de tomar decisiones.',
          'Tomar decisiones de producto por afirmaciones sin respaldo perjudica a tus usuarios.',
          'Citar fuentes sin rigor invalida informes académicos y técnicos.',
        ],
      },
    ],
    microReto: {
      titulo: 'Mini investigación UX express (Problema + 3 entrevistas reales)',
      tiempoEstimado: '40 min',
      objetivo:
        'Practicar formulación de problema y recolección de datos reales entrevistando a 3 personas sobre una app o sitio web existente.',
      entregable:
        'Informe corto de 1 página (Notion/Docs/Markdown) con enunciado del problema, guion de 4 preguntas sin sesgo y 3 hallazgos accionables.',
      pasos: [
        'Elige una web local, la plataforma de tu universidad/SENA o tu propio prototipo.',
        'Redacta un guion de 4 preguntas abiertas sobre hechos reales (sin inducir respuestas) y aplícalo en 5 minutos a 3 personas.',
        'Sintetiza los patrones repetidos en un Enunciado de Problema estructurado (Usuario + Fricción + Contexto + Evidencia).',
        'Propón 2 mejoras concretas priorizadas por impacto y guarda el enlace abajo.',
      ],
      criteriosCalidad: [
        'El enunciado describe el problema del usuario y no una solución disfrazada.',
        'Las preguntas son abiertas y basadas en experiencia real, sin sesgo de confirmación.',
        'Incluye hallazgos reales de al menos 3 personas.',
        'Cierra con recomendaciones concretas y verificables.',
      ],
    },
  },

  'UNAD-213022': {
    resumen:
      'Construye bases sólidas de programación estructurada: variables, control de flujo, funciones modulares y depuración sistemática para cualquier lenguaje.',
    subtemas: [
      {
        titulo: 'Variables, condicionales y bucles',
        duracion: '14 min',
        explicacion:
          'Todo programa interactivo se construye con tres bloques universales: **variables** (guardan y nombran datos con un tipo claro: número, texto, booleano, lista u objeto), **condicionales** (`if / else`, ternarios, `switch` que toman decisiones según reglas) y **bucles** (`for`, `while`, `map/filter` que repiten tareas sobre colecciones sin copiar código).\n\nEscribir buen código desde el día uno significa elegir nombres descriptivos (`modulosCompletados` en vez de `x2`), usar `const` por defecto cuando un valor no se reasigna y evitar condicionales profundamente anidados usando retornos tempranos (*guard clauses*).',
        porQueImporta:
          'Estos tres bloques son idénticos en JavaScript (web), C# (Unity), Python (automatización/IA) y GDScript (Godot). Dominarlos bien hoy hace que aprender cualquier lenguaje en los niveles 2 y 3 sea cuestión de sintaxis y no de volver a empezar.',
        ejemploReal: {
          titulo: 'Caso aplicado: Calcular porcentaje de progreso de un nivel',
          descripcion:
            'Recorres el arreglo `modulos` contando cuántos tienen `estado === "dominado"`. Antes de dividir usas un condicional de seguridad (`if (total === 0) return 0`) para evitar `NaN` (división por cero) y devuelves `Math.round((dominados / total) * 100)`.',
        },
        puntosClave: [
          'Usa nombres autoexplicativos y `const` por defecto; el código se lee 10 veces más de lo que se escribe.',
          'Protege siempre tus condicionales contra casos vacíos, nulos o división por cero.',
          'Los bucles y métodos de arreglo (`filter`, `map`, `reduce`) eliminan repetición manual y reducen errores.',
        ],
        recursos: [
          {
            titulo: 'MDN — Primeros pasos con JavaScript (variables, flujo y bucles)',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting',
          },
          {
            titulo: 'javascript.info — Guía moderna de fundamentos de programación',
            tipo: 'Guía',
            url: 'https://es.javascript.info/first-steps',
          },
        ],
      },
      {
        titulo: 'Funciones y modularidad',
        duracion: '12 min',
        explicacion:
          'Una función encapsula una tarea específica con entradas claras (parámetros) y una salida predecible (`return`). La **modularidad** consiste en dividir un problema grande en funciones pequeñas que hacen una sola cosa bien, en lugar de un archivo gigante de 500 líneas imposibles de entender.\n\nLas funciones puras (que dependen solo de sus argumentos y no modifican variables externas de sorpresa) son las más fáciles de probar, reutilizar y depurar en proyectos reales.',
        porQueImporta:
          'En React, Unity o cualquier codebase profesional, los equipos colaboran sobre módulos pequeños e independientes. Saber cuándo extraer una función reutilizable (como `isValidHttpsUrl` o `calcularProgreso`) es lo que separa un script improvisado de una aplicación mantenible.',
        ejemploReal: {
          titulo: 'Caso aplicado: Separar validación de URLs en una función reutilizable',
          descripcion:
            'En lugar de repetir `url.startsWith("https://")` en 4 formularios distintos, creas `isValidHttpsUrl(rawUrl)` en `utils/styles.js`. Cuando luego decides validar también que tenga un dominio con punto usando `new URL()`, cambias una sola función y automáticamente se corrige toda la app.',
        },
        puntosClave: [
          'Una función debe tener una sola responsabilidad clara y un nombre que empiece por verbo (`calcular...`, `validar...`, `formatear...`).',
          'Recibe datos por parámetros y devuelve resultados con `return` en vez de depender de variables globales ocultas.',
          'Modularizar hace que corregir un error o agregar una mejora afecte un único lugar del código.',
        ],
        recursos: [
          {
            titulo: 'MDN — Funciones: bloques reutilizables de código',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Functions',
          },
          {
            titulo: 'MDN — Módulos en JavaScript (import / export)',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Modules',
          },
        ],
      },
      {
        titulo: 'Depuración básica y lógica algorítmica',
        duracion: '12 min',
        explicacion:
          'Un algoritmo es una secuencia finita y ordenada de pasos sin ambigüedad para transformar una entrada en una salida esperada. Antes de teclear código, diseña el algoritmo en 4 o 5 pasos en español (pseudocódigo) y pruébalo con un ejemplo pequeño a mano.\n\nCuando algo falla, depurar profesionalmente implica: (1) **Leer el mensaje de error completo** (archivo, línea y tipo: `TypeError`, `ReferenceError`, `SyntaxError`), (2) **Reproducir** el fallo de forma consistente, (3) **Inspeccionar** valores reales con `console.log` dirigido o breakpoints en DevTools, y (4) **Verificar** que el arreglo no rompió otros casos.',
        porQueImporta:
          'Los programadores profesionales pasan más tiempo leyendo y depurando código que escribiendo desde cero. Perderle el miedo a los errores rojos en consola y aprender a leer un *stack trace* te da autonomía total.',
        ejemploReal: {
          titulo: 'Caso aplicado: Leer un TypeError en 15 segundos',
          descripcion:
            'Consola muestra `TypeError: Cannot read properties of undefined (reading "length") at LevelMapView.jsx:84`. En vez de entrar en pánico, vas a la línea 84, inspeccionas qué variable está antes de `.length` (ej. `mod.subtemas`) y agregas un respaldo seguro (`mod.subtemas?.length || 0`).',
        },
        puntosClave: [
          'Diseña primero los pasos en pseudocódigo y prueba con 1 caso normal y 1 caso borde (ej. lista vacía).',
          'El mensaje de error y la línea del stack trace casi siempre te dicen exactamente dónde empezar.',
          'Usa breakpoints o logs etiquetados (`console.log({ entrada, resultado })`) para ver la realidad en vez de suponer.',
        ],
        recursos: [
          {
            titulo: 'Chrome DevTools — Guía oficial para depurar JavaScript',
            tipo: 'Documentación',
            url: 'https://developer.chrome.com/docs/devtools/javascript?hl=es-419',
          },
          {
            titulo: 'Buscar guías: Lógica algorítmica y pseudocódigo ejercicios resueltos',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=logica+algoritmica+pseudocodigo+ejercicios+javascript+principiantes',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Escribes una función `calcularPromedio(notas)` que suma las notas de un arreglo y divide entre `notas.length`. Funciona perfecto con `[4, 5, 3]`, pero al pasarle `[]` (un estudiante sin notas aún) devuelve `NaN`. ¿Cuál es la mejor corrección?',
        opciones: [
          'Impedir que existan arreglos vacíos en toda la aplicación.',
          'Agregar una cláusula de guarda al inicio: `if (!notas || notas.length === 0) return 0`.',
          'Reemplazar `notas.length` por el número fijo `3`.',
          'Convertir `NaN` a texto para mostrarlo en pantalla.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Una cláusula de guarda al principio maneja el caso borde limpiamente y evita la división `0 / 0 = NaN`.',
        explicacionesOpciones: [
          'En aplicaciones reales los arreglos vacíos son normales (usuarios nuevos, búsquedas sin resultados).',
          'Correcto: protege contra `null`/`undefined`/vacío y mantiene la función predecible.',
          'Hardcodear `3` rompe el cálculo para cualquier arreglo de otro tamaño.',
          'Mostrar `"NaN"` al usuario es un bug visual evidente.',
        ],
      },
      {
        pregunta:
          'Tienes una función de 180 líneas que valida el formulario, calcula descuentos, formatea moneda y envía el correo. Cada vez que cambias el descuento se daña el formato de moneda. ¿Qué principio de ingeniería debes aplicar?',
        opciones: [
          'Unir aún más lógica en esa misma función para tener todo en un solo sitio.',
          'Modularizar: dividir en funciones pequeñas con una sola responsabilidad (`validarDatos`, `calcularDescuento`, `formatearMoneda`).',
          'Copiar y pegar las 180 líneas en dos archivos distintos.',
          'Eliminar los comentarios del código.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Separar responsabilidades en funciones pequeñas e independientes permite modificar y probar cada pieza sin dañar las demás.',
        explicacionesOpciones: [
          'Aumentar el acoplamiento hace que cada cambio sea todavía más riesgoso.',
          'Correcto: la modularidad aísla cambios, mejora la legibilidad y facilita la reutilización.',
          'Duplicar código multiplica los lugares donde deberás corregir cada error.',
          'Los comentarios no causan acoplamiento funcional.',
        ],
      },
      {
        pregunta:
          'La consola arroja `ReferenceError: totalModulos is not defined at stats.js:42`. ¿Qué te indica exactamente ese error?',
        opciones: [
          'Que el navegador no tiene conexión a internet.',
          'Que en la línea 42 de `stats.js` intentaste leer una variable llamada `totalModulos` que no fue declarada (o está mal escrita / fuera de alcance).',
          'Que falta un punto y coma en la línea 1.',
          'Que el arreglo `totalModulos` está vacío.',
        ],
        correcta: 1,
        explicacionCorrecta:
          '`ReferenceError` siempre señala un identificador inexistente en el ámbito actual (error de escritura o variable no declarada).',
        explicacionesOpciones: [
          'Los errores de red se muestran como errores de `fetch` o HTTP, no `ReferenceError`.',
          'Correcto: te da tanto el nombre exacto del identificador como el archivo y línea donde buscar.',
          'Un error de sintaxis arrojaría `SyntaxError`, no `ReferenceError`.',
          'Un arreglo vacío sí está definido y nunca lanza `ReferenceError`.',
        ],
      },
      {
        pregunta:
          '¿Cuál de estas dos funciones es "pura" y más segura para reutilizar en múltiples vistas?',
        opciones: [
          'Una función que modifica directamente una variable global `window.contador++` y no retorna nada.',
          'Una función `calcularPorcentaje(completados, total)` que solo usa sus parámetros y retorna un número sin alterar nada externo.',
          'Una función que borra un registro de `localStorage` cada vez que se consulta el título.',
          'Una función que depende de variables ocultas declaradas en otro archivo.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Una función pura produce siempre la misma salida para las mismas entradas y no provoca efectos secundarios inesperados.',
        explicacionesOpciones: [
          'Modificar estado global oculto crea errores difíciles de rastrear.',
          'Correcto: es predecible, testeable y segura en cualquier contexto.',
          'Mezclar lecturas con borrados secundarios causa pérdida de datos inesperada.',
          'Depender de estado oculto rompe la portabilidad de la función.',
        ],
      },
    ],
    microReto: {
      titulo: 'Calculadora modular de progreso y estadísticas en JavaScript',
      tiempoEstimado: '35–45 min',
      objetivo:
        'Escribir un pequeño módulo JS con 3 funciones puras que procesen una lista de módulos de estudio (similar al motor real de esta app) y probar casos borde.',
      entregable:
        'Gist de GitHub, CodePen o archivo `.js` con 3 funciones limpias y sus pruebas en consola.',
      pasos: [
        'Crea un arreglo de 5 objetos módulo (`{ nombre, origen, estado, subtemasHechos, subtemasTotal }`).',
        'Implementa 3 funciones puras: `filtrarPorOrigen(lista, origen)`, `calcularPorcentajeDominado(lista)` (protegido contra lista vacía) y `obtenerSiguientePendiente(lista)`.',
        'Ejecuta pruebas en la consola del navegador o Node con la lista normal y con una lista vacía `[]` verificando que nunca aparezca `NaN` ni `undefined` roto.',
        'Sube el código y pega el enlace o notas abajo.',
      ],
      criteriosCalidad: [
        'Las 3 funciones tienen nombres claros y una sola responsabilidad cada una.',
        'Maneja correctamente listas vacías sin retornar `NaN` ni lanzar errores.',
        'Usa `const`, métodos de arreglo o bucles limpios sin variables globales ocultas.',
        'Incluye al menos 3 pruebas ejecutadas y verificadas.',
      ],
    },
  },
}
