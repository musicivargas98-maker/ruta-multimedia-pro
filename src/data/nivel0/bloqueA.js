// Contenido didáctico detallado — Nivel 0 (Cimientos), Módulos 1 a 4
// Claves indexadas por el id oficial del módulo en src/data/curriculum.json

export const NIVEL_0_BLOQUE_A = {
  'UNAD-202456784': {
    resumen:
      'Comprende cómo se conecta el perfil técnico-creativo del SENA con la arquitectura de soluciones de la Ingeniería Multimedia, qué tipos de proyectos existen y cómo se ejecutan sin improvisar.',
    subtemas: [
      {
        titulo: 'Rol del ingeniero multimedia',
        duracion: '10 min',
        explicacion:
          'El ingeniero multimedia es el puente entre el diseño visual/audiovisual y la ingeniería de software. No se limita a operar herramientas de edición ni a escribir código aislado: diseña, integra y evalúa sistemas donde convergen texto, imagen, audio, video, interactividad y datos para resolver un problema concreto de comunicación o negocio.\n\nMientras un perfil puramente operativo ejecuta piezas sueltas (un banner, un corte de video, una pantalla), el ingeniero multimedia define la arquitectura: qué formatos usar, cómo optimizar rendimiento, cómo mantener coherencia entre plataformas y cómo medir si la experiencia realmente funciona para el usuario final.',
        porQueImporta:
          'En el Tecnólogo SENA (SENA-C01) ya entrenaste el levantamiento de requisitos y la producción práctica de piezas. La Ingeniería Multimedia de la UNAD eleva esa base hacia la toma de decisiones técnicas, arquitectura escalable y liderazgo de equipos multidisciplinarios (diseñadores, programadores y clientes), que es exactamente lo que buscan los empleos remotos de nivel mid y senior.',
        ejemploReal: {
          titulo: 'Caso aplicado: Plataforma interactiva para un museo virtual',
          descripcion:
            'Un museo quiere lanzar un recorrido web con audio narrado, modelos 3D ligeros y subtítulos accesibles. El diseñador produce las piezas gráficas y el locutor graba el audio, pero el ingeniero multimedia define los pesos máximos (WebP/AVIF, GLB comprimido, audio en Ogg/MP3), diseña la navegación responsive, conecta la analítica de permanencia y garantiza que cargue en menos de 3 segundos en teléfonos de gama media.',
        },
        puntosClave: [
          'Integra narrativa audiovisual, diseño UX/UI y código bajo criterios medibles de rendimiento y accesibilidad.',
          'Traduce objetivos de negocio del cliente en especificaciones técnicas claras para todo el equipo.',
          'Tu ventaja competitiva es combinar criterio visual (SENA) con pensamiento sistémico e ingeniería (UNAD).',
        ],
        recursos: [
          {
            titulo: 'MDN Web Docs — Fundamentos de desarrollo web y multimedia',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Learn_web_development',
          },
          {
            titulo: 'Buscar guías: Qué hace un Ingeniero Multimedia en la industria digital',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=rol+ingeniero+multimedia+industria+digital+proyectos',
          },
        ],
      },
      {
        titulo: 'Tipologías de proyectos digitales',
        duracion: '12 min',
        explicacion:
          'No todos los proyectos multimedia se planifican ni se construyen igual. Clasificar correctamente la tipología desde el inicio evita elegir herramientas equivocadas o subestimar tiempos y presupuesto.\n\nLas tipologías principales en la industria son: (1) Productos web y apps interactivas (landing pages, SaaS, portales educativos), (2) Producción audiovisual y motion graphics (piezas comerciales, reels, contenido multiplataforma), (3) Experiencias 3D, videojuegos y realidad extendida (Unity, Unreal, WebGL/Three.js), y (4) Ecosistemas transmedia/e-learning donde conviven video, interactividad y seguimiento de progreso.',
        porQueImporta:
          'La competencia SENA-C01 gira precisamente en torno a analizar información para definir la tipología de un proyecto multimedial. En entrevistas y cotizaciones freelance, saber identificar si un cliente necesita una web interactiva, una campaña audiovisual o una app e-learning te permite proponer el alcance correcto y evitar sobrecostos.',
        ejemploReal: {
          titulo: 'Caso aplicado: Restaurante local pidiendo "una app móvil"',
          descripcion:
            'Un cliente pide una app nativa en iOS y Android solo para mostrar su menú y recibir pedidos por WhatsApp. Al analizar la tipología real del proyecto, determinas que una PWA ligera (web instalable con fotos optimizadas y catálogo dinámico) resuelve el problema en 2 semanas a una fracción del costo y sin fricción de tiendas de aplicaciones.',
        },
        puntosClave: [
          'La tipología se define por el objetivo del usuario y el canal de consumo, no por la herramienta de moda.',
          'Cada tipología exige entregables distintos: wireframes y prototipo en web; guion y storyboard en audiovisual; GDD y prototipo jugable en videojuegos.',
          'Elegir la tipología adecuada ahorra semanas de retrabajo y protege la rentabilidad del proyecto.',
        ],
        recursos: [
          {
            titulo: 'W3C — Estándares para aplicaciones web y multimedia',
            tipo: 'Referencia',
            url: 'https://www.w3.org/standards/',
          },
          {
            titulo: 'Buscar guías: Tipologías de proyectos multimedia y entregables',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=tipologias+proyectos+multimedia+entregables+ejemplos',
          },
        ],
      },
      {
        titulo: 'Ciclo de vida de una solución interactiva',
        duracion: '12 min',
        explicacion:
          'Una solución interactiva sólida sigue un ciclo de vida estructurado: (1) Descubrimiento y análisis (objetivo, audiencia, restricciones), (2) Diseño y prototipado (arquitectura de información, wireframes, pruebas tempranas), (3) Producción e implementación (assets optimizados + código modular), (4) Pruebas y aseguramiento de calidad (rendimiento, dispositivos, accesibilidad), y (5) Despliegue, medición y mejora continua.\n\nA diferencia de un modelo rígido donde solo se muestra el resultado al final, los equipos modernos iteran en ciclos cortos (sprint o prototipo validado) para detectar fallas cuando cambiar algo cuesta minutos y no semanas.',
        porQueImporta:
          'Un error clásico al pasar de estudiante a profesional es saltar directo a diseñar en Figma o abrir el editor de código sin validar alcance ni arquitectura. Dominar el ciclo de vida conecta el informe de análisis del SENA con la gestión de proyectos de ingeniería de la UNAD y te permite trabajar de forma profesional en equipos ágiles remotos.',
        ejemploReal: {
          titulo: 'Caso aplicado: Rediseño de una academia online',
          descripcion:
            'Antes de grabar 20 videos y programar la plataforma, el equipo crea un prototipo navegable de 4 pantallas y graba 1 lección piloto. Cinco usuarios reales lo prueban en celular, descubren que la tipografía es pequeña y que los botones confunden. Corregirlo en el prototipo toma 2 horas; corregirlo tras programar habría tomado 2 semanas.',
        },
        puntosClave: [
          'Validar en papel o prototipo antes de producir assets finales reduce drásticamente el retrabajo.',
          'Las pruebas en dispositivos reales (celular lento, pantallas pequeñas) son parte obligatoria del ciclo, no un extra.',
          'El lanzamiento no cierra el proyecto: medir uso real y corregir fricciones es lo que convierte un prototipo en un producto.',
        ],
        recursos: [
          {
            titulo: 'Interaction Design Foundation — Proceso de diseño y ciclo de producto',
            tipo: 'Guía',
            url: 'https://www.interaction-design.org/literature/topics/design-thinking',
          },
          {
            titulo: 'web.dev — Métricas de calidad y rendimiento en producción',
            tipo: 'Documentación',
            url: 'https://web.dev/explore/learn-core-web-vitals',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Una clínica odontológica te contrata porque "necesita presencia digital" y menciona que quiere una app móvil nativa solo para mostrar servicios, ubicación y agendar citas por WhatsApp. ¿Cuál es la decisión más acertada como ingeniero multimedia?',
        opciones: [
          'Aceptar de inmediato la app nativa porque deja mayor presupuesto aunque tarde 5 meses.',
          'Analizar el objetivo y proponer una web responsive/PWA rápida con SEO local y botón directo a agenda, explicando el ahorro en tiempo y mantenimiento.',
          'Entregar únicamente un video promocional para Instagram porque el video convierte mejor.',
          'Empezar a diseñar pantallas en alta fidelidad sin definir alcance para impresionar al cliente.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'El rol del ingeniero multimedia es alinear la tipología del proyecto con el problema real y el presupuesto del cliente, evitando sobreingeniería innecesaria.',
        explicacionesOpciones: [
          'Construir una app nativa innecesaria genera costos altos de publicación y mantenimiento, y los pacientes rara vez instalan una app solo para pedir una cita.',
          'Correcto: una web/PWA rápida resuelve el caso de negocio, aparece en Google y elimina la barrera de descarga en tiendas.',
          'Un video apoya el marketing, pero no resuelve la búsqueda de servicios, ubicación ni el agendamiento estructurado.',
          'Diseñar sin definir alcance ni tipología provoca cambios constantes y pérdida de tiempo.',
        ],
      },
      {
        pregunta:
          'Estás liderando el desarrollo de un curso interactivo con videos, ilustraciones y quizzes. ¿En qué fase resulta MÁS económico detectar que los usuarios no entienden la navegación?',
        opciones: [
          'Después de subir la aplicación a producción y recibir quejas por correo.',
          'Durante la fase de diseño y prototipado interactivo con pruebas tempranas.',
          'Al terminar la edición final de todos los videos y exportar el bundle.',
          'Cuando el cliente firma el acta de entrega final.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Corregir flujos sobre wireframes o prototipos toma minutos u horas, mientras que hacerlo tras implementar código y assets multiplica el costo.',
        explicacionesOpciones: [
          'En producción el error ya afectó usuarios reales y requiere cambios de código, pruebas y nuevo despliegue.',
          'Correcto: validar el flujo en prototipo evita programar y producir contenido sobre una arquitectura confusa.',
          'Cambiar la estructura cuando los videos y el código ya están listos obliga a regrabar o refactorizar.',
          'Detectar problemas al cierre implica retrabajo no presupuestado y deterioro de la relación con el cliente.',
        ],
      },
      {
        pregunta:
          'Un proyecto combina piezas gráficas, micro-videos explicativos, ejercicios interactivos en navegador y seguimiento de progreso. ¿Cómo se clasifica mejor su tipología?',
        opciones: [
          'Pieza audiovisual lineal.',
          'Ecosistema interactivo / e-learning multimedia.',
          'Branding impreso corporativo.',
          'Videojuego AAA en tiempo real.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Al integrar múltiples medios con participación activa del usuario y persistencia de progreso, corresponde a un producto interactivo/e-learning.',
        explicacionesOpciones: [
          'Una pieza audiovisual lineal no incluye interactividad ni seguimiento de progreso.',
          'Correcto: combina medios audiovisuales con lógica interactiva y estado del usuario en web.',
          'No es un proyecto impreso; su núcleo es digital e interactivo.',
          'No requiere motor de render 3D ni mecánicas de videojuego AAA.',
        ],
      },
      {
        pregunta:
          '¿Qué diferencia principalmente al enfoque de Ingeniería Multimedia respecto a la ejecución aislada de una sola herramienta creativa?',
        opciones: [
          'Que el ingeniero nunca usa herramientas visuales y solo escribe bases de datos.',
          'Que integra criterio visual, interactividad, rendimiento técnico y objetivos de negocio dentro de un sistema coherente.',
          'Que trabaja sin comunicarse con diseñadores ni clientes.',
          'Que prioriza efectos pesados aunque la web tarde 15 segundos en abrir.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'La ingeniería multimedia articula diseño, medios y tecnología con enfoque sistémico y foco en el usuario.',
        explicacionesOpciones: [
          'El ingeniero multimedia sí domina fundamentos visuales y herramientas clave; no se limita a bases de datos.',
          'Correcto: conecta experiencia de usuario, medios y arquitectura técnica con resultados medibles.',
          'Al contrario, actúa como puente comunicativo entre áreas técnicas, creativas y de negocio.',
          'El rendimiento es un criterio de ingeniería esencial; 15 segundos de carga destruyen la experiencia.',
        ],
      },
    ],
    microReto: {
      titulo: 'Brief técnico-creativo de un producto multimedia real',
      tiempoEstimado: '30–40 min',
      objetivo:
        'Redactar una ficha de arquitectura inicial (1 página) para un proyecto multimedia real o de tu portafolio, demostrando criterio de tipología y ciclo de vida.',
      entregable:
        'Documento en Notion, Google Docs o repositorio GitHub (README.md) con el brief estructurado de 1 página.',
      pasos: [
        'Elige un negocio real cercano o un proyecto que quieras incluir en tu portafolio (ej. landing interactiva, catálogo web o micro-curso).',
        'Define el problema concreto, el perfil de usuario y la tipología multimedia más adecuada (justificando por qué descartas opciones más costosas).',
        'Traza las 5 fases del ciclo de vida con 1 entregable verificable por fase y una métrica de éxito (ej. tiempo de carga < 2.5s o tasa de registro).',
        'Publica el documento con enlace público HTTPS y revísalo contra la lista de calidad.',
      ],
      criteriosCalidad: [
        'Identifica claramente usuario objetivo, problema y tipología multimedia elegida.',
        'Justifica la decisión técnica (por qué esa solución y no otra más compleja).',
        'Incluye los 5 pasos del ciclo de vida con entregables concretos.',
        'Tiene redacción clara, sin jerga innecesaria y lista para mostrar a un cliente.',
      ],
    },
  },

  'UNAD-200611': {
    resumen:
      'Convierte el razonamiento lógico, las tablas de verdad y los conjuntos en herramientas directas para escribir condiciones sin bugs, filtrar datos y diseñar reglas interactivas.',
    subtemas: [
      {
        titulo: 'Tablas de verdad y proposiciones',
        duracion: '12 min',
        explicacion:
          'Una proposición lógica es una afirmación que solo puede ser verdadera (`true`) o falsa (`false`). Cuando combinas proposiciones con conectores lógicos —Y (`&&`), O (`||`), NO (`!`) e Implicación (`si A entonces B`)— obtienes condiciones exactas que gobiernan todo software interactivo.\n\nLas tablas de verdad te permiten probar todas las combinaciones posibles de entrada sin adivinar. Por ejemplo, las Leyes de De Morgan (`!(A && B)` equivale a `!A || !B`) son el secreto para simplificar condicionales enredados y evitar errores silenciosos en validaciones de formularios o permisos de usuario.',
        porQueImporta:
          'Cada botón habilitado, filtro activo, permiso de sesión o animación condicionada en una web o videojuego depende de lógica proposicional. Dominar tablas de verdad te ahorra horas de depuración buscando por qué un `if` se ejecuta cuando no debería.',
        ejemploReal: {
          titulo: 'Caso aplicado: Desbloquear certificado de un módulo',
          descripcion:
            'Regla de negocio: "El usuario aprueba el módulo SI estudió todos los subtemas (`S`) Y aprobó el quiz (`Q`), O SI el instructor lo validó manualmente (`M`)". En código: `(S && Q) || M`. Al armar la tabla de verdad verificas que sin paréntesis (`S && (Q || M)`) un alumno validado manualmente sin subtemas quedaría bloqueado por error.',
        },
        puntosClave: [
          'En conjunción (`&&`) basta un falso para que todo sea falso; en disyunción (`||`) basta un verdadero para que todo sea verdadero.',
          'Los paréntesis y las Leyes de De Morgan evitan ambigüedades al negar condiciones compuestas.',
          'Antes de escribir un `if` con 3 o más variables, prueba mentalmente los casos límite con una mini tabla de verdad.',
        ],
        recursos: [
          {
            titulo: 'MDN — Operadores lógicos en JavaScript',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Logical_AND',
          },
          {
            titulo: 'Buscar guías: Leyes de De Morgan aplicadas a programación',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=leyes+de+de+morgan+ejemplos+programacion+condicionales',
          },
        ],
      },
      {
        titulo: 'Teoría de conjuntos',
        duracion: '10 min',
        explicacion:
          'Un conjunto es una colección de elementos únicos sin orden obligatorio. Sus operaciones fundamentales —Unión (`A ∪ B`), Intersección (`A ∩ B`) y Diferencia (`A - B`)— modelan casi cualquier sistema de búsqueda, etiquetas, filtros o bases de datos.\n\nEn programación moderna estas operaciones aparecen explícitamente en `Set` de JavaScript, consultas SQL (`INNER JOIN`, `UNION`, `EXCEPT`) y selectores de audiencia en analítica digital.',
        porQueImporta:
          'Cuando construyes filtros combinados en una app (por ejemplo: módulos que sean `UNAD` Y estén `Dominados`), estás calculando una intersección de conjuntos. Entender conjuntos te permite diseñar filtros, etiquetas de portafolio y consultas de datos sin duplicados ni resultados inconsistentes.',
        ejemploReal: {
          titulo: 'Caso aplicado: Buscador de assets en un estudio',
          descripcion:
            'Tienes el conjunto A (archivos con etiqueta "3D") y el conjunto B (archivos con licencia "Comercial"). Si el usuario marca ambos filtros, necesitas la intersección `A ∩ B`. Si busca piezas que sirvan para 3D o 2D, necesitas la unión `A ∪ B`. Si quiere ver qué assets 3D aún NO tienen licencia comercial, calculas la diferencia `A - B`.',
        },
        puntosClave: [
          'Un conjunto elimina duplicados de forma natural (`new Set(...)` en JS).',
          'Intersección = cumple ambas condiciones; Unión = cumple al menos una; Diferencia = está en A pero no en B.',
          'Modelar filtros y permisos como conjuntos simplifica enormemente el código de frontend y backend.',
        ],
        recursos: [
          {
            titulo: 'MDN — Objeto Set y operaciones de conjuntos en JavaScript',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Set',
          },
          {
            titulo: 'Khan Academy — Introducción a conjuntos y diagramas de Venn',
            tipo: 'Guía',
            url: 'https://es.khanacademy.org/math/statistics-probability/probability-library/basic-set-ops/v/intersection-and-union-of-sets',
          },
        ],
      },
      {
        titulo: 'Razonamiento deductivo aplicado a código',
        duracion: '12 min',
        explicacion:
          'El razonamiento deductivo consiste en partir de premisas verificables para llegar a conclusiones inevitables, paso a paso, sin saltos de fe. En desarrollo de software, deducir significa poder trazar el estado de un programa antes de ejecutarlo y aislar un fallo eliminando hipótesis.\n\nCuando un componente falla, un principiante cambia líneas al azar hasta que "parece funcionar". Un ingeniero aplica deducción: "Si la API devuelve 200 y el JSON trae `items`, entonces el fallo no está en la red; está en el mapeo o en el renderizado".',
        porQueImporta:
          'La depuración (debugging) profesional y las pruebas técnicas de empleo remoto evalúan sobre todo tu capacidad de razonamiento deductivo: descomponer reglas complejas en pasos claros y demostrar que tu solución cubre los casos borde.',
        ejemploReal: {
          titulo: 'Caso aplicado: Depurar un reproductor de video sin audio',
          descripcion:
            'Premisa 1: Otros videos del navegador sí suenan (descarta fallo del sistema operativo). Premisa 2: El atributo `muted` está en `false`, pero el navegador bloqueó el `autoplay` con sonido por política de Chrome. Conclusión deductiva: iniciar el video silenciado o disparar `play()` tras un clic explícito del usuario.',
        },
        puntosClave: [
          'Formula hipótesis falsables: cada prueba debe descartar la mitad de las causas posibles.',
          'Verifica siempre los casos límite (lista vacía, valor nulo, número 0, texto con espacios).',
          'Si no puedes explicar en voz alta por qué funciona una condición, todavía no la dominas.',
        ],
        recursos: [
          {
            titulo: 'MDN — Manejo de errores y depuración en el navegador',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/What_went_wrong',
          },
          {
            titulo: 'Buscar guías: Pensamiento lógico y casos borde en programación',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=edge+cases+casos+borde+programacion+logica+ejemplos',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Quieres mostrar un botón de "Enviar entrega" únicamente cuando el enlace NO esté vacío (`hasUrl`) Y NO haya errores de validación (`!hasError`). Un compañero escribe `!(hasUrl || hasError)`. ¿Qué sucede?',
        opciones: [
          'Funciona igual porque negar un OR equivale a un AND positivo.',
          'Es incorrecto: por De Morgan equivale a `!hasUrl && !hasError`, así que solo se mostraría cuando el enlace esté vacío.',
          'Solo falla si el usuario usa navegador móvil.',
          'Funciona bien siempre que `hasError` sea falso.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Por Ley de De Morgan, `!(hasUrl || hasError)` se convierte en `!hasUrl && !hasError`, justo lo opuesto en `hasUrl`. La expresión correcta es `hasUrl && !hasError`.',
        explicacionesOpciones: [
          'Negar un OR invierte AMBAS proposiciones (`!A && !B`), no deja la primera positiva.',
          'Correcto: aplicando De Morgan ves inmediatamente que exigiría `!hasUrl`, bloqueando el envío cuando sí hay enlace.',
          'La lógica booleana es idéntica en todos los navegadores.',
          'Si `hasError` es falso y `hasUrl` es verdadero, `!(true || false)` devuelve `false`, impidiendo enviar.',
        ],
      },
      {
        pregunta:
          'En tu app tienes el conjunto A = {módulos de Nivel 0} y el conjunto B = {módulos con estado Dominado}. Necesitas listar qué módulos del Nivel 0 aún te faltan por dominar. ¿Qué operación de conjuntos aplicas?',
        opciones: [
          'Unión (A ∪ B)',
          'Intersección (A ∩ B)',
          'Diferencia (A - B)',
          'Producto cartesiano (A × B)',
        ],
        correcta: 2,
        explicacionCorrecta:
          'La diferencia `A - B` conserva los elementos que pertenecen a Nivel 0 (A) y excluye los que ya están dominados (B).',
        explicacionesOpciones: [
          'La unión incluiría también los dominados de otros niveles y los ya dominados de N0.',
          'La intersección te daría los módulos de Nivel 0 que YA dominaste, no los que faltan.',
          'Correcto: `A - B` devuelve exactamente los módulos de Nivel 0 que no están en el conjunto de dominados.',
          'El producto cartesiano crea pares ordenados, no filtra los módulos pendientes.',
        ],
      },
      {
        pregunta:
          'Un formulario de registro falla al enviar. Confirmas en DevTools que el servidor devuelve HTTP 201 (creado con éxito) y el usuario aparece en la base de datos, pero la pantalla se queda cargando infinito. Por razonamiento deductivo, ¿dónde debes buscar primero?',
        opciones: [
          'En el cable de internet o en el proveedor de DNS.',
          'En la consulta SQL de inserción del backend.',
          'En el manejo de la respuesta del frontend (actualización del estado de carga tras recibir el 201).',
          'En el tamaño de las imágenes del footer.',
        ],
        correcta: 2,
        explicacionCorrecta:
          'Si la red respondió 201 y el registro se guardó, red y backend ya cumplieron; el fallo está en cómo el frontend procesa la respuesta o limpia el spinner.',
        explicacionesOpciones: [
          'Un HTTP 201 prueba que la petición llegó y volvió correctamente por la red.',
          'Si el usuario ya aparece en la base de datos, el INSERT funcionó.',
          'Correcto: descartadas red y persistencia, el problema se aísla al flujo de estado del frontend.',
          'Las imágenes del footer no bloquean la resolución de una promesa de envío.',
        ],
      },
      {
        pregunta:
          'Una condición dice: "Si un archivo pesa menos de 5 MB (`P`) y su formato es PNG o WebP (`F`), se permite subir". ¿Cuál expresión booleana representa exactamente esta regla?',
        opciones: [
          '`peso < 5 || (formato === "png" && formato === "webp")`',
          '`peso < 5 && (formato === "png" || formato === "webp")`',
          '`peso <= 5 && formato === "png" && formato === "webp"`',
          '`!(peso < 5) || formato === "png"`',
        ],
        correcta: 1,
        explicacionCorrecta:
          'El archivo no puede ser PNG y WebP al mismo tiempo (eso requiere `||`), pero sí debe cumplir simultáneamente el peso y uno de los formatos válidos (`&&` con paréntesis).',
        explicacionesOpciones: [
          'Ningún archivo tiene dos formatos a la vez, y el `||` inicial permitiría cualquier archivo menor a 5 MB aunque fuera un `.exe`.',
          'Correcto: exige peso menor a 5 MB Y que el formato sea uno de los dos permitidos.',
          'Un archivo no puede ser simultáneamente PNG y WebP, así que siempre evaluaría a falso.',
          'Permitiría archivos mayores o iguales a 5 MB.',
        ],
      },
    ],
    microReto: {
      titulo: 'Matriz de reglas y filtros lógicos para una app multimedia',
      tiempoEstimado: '25–35 min',
      objetivo:
        'Diseñar y verificar con tablas de verdad las reglas de acceso/filtrado de una galería multimedia (o de tu propio portafolio) antes de escribir código.',
      entregable:
        'Archivo Markdown o Gist de GitHub con 3 reglas de negocio, sus tablas de verdad, expresiones booleanas simplificadas y casos borde.',
      pasos: [
        'Define 3 reglas reales (ej. quién puede descargar un asset HD, cuándo mostrar la insignia "Listo para portafolio", y un filtro combinado por etiqueta y estado).',
        'Escribe la tabla de verdad completa de la regla más compleja (mínimo 3 variables = 8 filas) verificando que no existan contradicciones.',
        'Traduce cada regla a expresiones booleanas limpias (JavaScript o pseudocódigo) y simplifica al menos una usando De Morgan.',
        'Documenta 3 casos borde (ej. valores vacíos o cero) y cómo debe responder el sistema.',
      ],
      criteriosCalidad: [
        'Las tablas de verdad cubren el 100% de combinaciones sin filas faltantes.',
        'Las expresiones booleanas usan paréntesis correctos y sin ambigüedad.',
        'Incluye al menos una operación de conjuntos (unión, intersección o diferencia) explicada con datos reales.',
        'Describe casos borde concretos y verificables.',
      ],
    },
  },

  'UNAD-200610': {
    resumen:
      'Organiza tu ecosistema digital en la nube, aprende a investigar fuentes técnicas confiables y blinda tus archivos y cuentas para trabajar como un profesional remoto.',
    subtemas: [
      {
        titulo: 'Entornos en la nube y colaboración',
        duracion: '10 min',
        explicacion:
          'Trabajar en multimedia implica manejar archivos pesados (Figma, videos, renders, código, documentación) con varias personas al tiempo. Un entorno en la nube bien estructurado reemplaza el caos de `final_v2_ahora_si_FINAL.psd` por una única fuente de verdad.\n\nLa regla de oro es separar tus espacios por propósito: código y versiones técnicas en GitHub, diseño colaborativo en Figma, documentación viva en Notion/Google Docs y entregables binarios en carpetas con convención fija (`YYYY-MM-DD_proyecto_entregable_v01`).',
        porQueImporta:
          'En equipos remotos (y en la competencia SENA-C07 de trabajo colaborativo), el orden de tus archivos habla por ti antes de que digas una palabra. Un cliente o líder técnico confía de inmediato cuando recibe enlaces bien nombrados, permisos correctos y carpetas limpias.',
        ejemploReal: {
          titulo: 'Caso aplicado: Entrega de campaña para agencia remota',
          descripcion:
            'Creas una carpeta raíz `2026_ClienteX_CampanaLanzamiento` con 4 subcarpetas estándar: `01_Brief_y_Docs`, `02_Editables`, `03_Exportados_Web`, `04_Aprobados_Final`. Compartes solo `04_Aprobados_Final` en modo "Lector" con el cliente y todo el árbol en modo "Editor" con el equipo interno.',
        },
        puntosClave: [
          'Usa siempre convenciones consistentes sin tildes ni espacios en archivos técnicos (`kebab-case` o `snake_case`).',
          'Aplica principio de mínimo privilegio: comparte en modo "Lector" o "Comentarista" salvo que alguien deba editar.',
          'Define una única fuente de verdad para cada tipo de archivo (código en Git, diseño en Figma, docs en Drive/Notion).',
        ],
        recursos: [
          {
            titulo: 'Google Workspace Learning Center — Colaboración en Drive',
            tipo: 'Guía',
            url: 'https://support.google.com/a/users/answer/9282958?hl=es',
          },
          {
            titulo: 'Buscar guías: Convenciones de nombrado de archivos para proyectos digitales',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=convencion+nombrado+archivos+proyectos+dise%C3%B1o+multimedia',
          },
        ],
      },
      {
        titulo: 'Búsqueda y curación técnica',
        duracion: '10 min',
        explicacion:
          'En tecnología nadie memoriza todo; la diferencia entre alguien que se bloquea días y alguien que resuelve en 10 minutos es cómo busca y filtra información. Buscar bien significa usar términos precisos en inglés técnico, operadores de búsqueda (`site:developer.mozilla.org`, comillas exactas para mensajes de error) y contrastar fechas de publicación.\n\nCurar conocimiento consiste en guardar solo lo útil y procesado (snippets probados, guías oficiales, checklists propios) en lugar de acumular 400 pestañas o marcadores que nunca vuelves a abrir.',
        porQueImporta:
          'El ecosistema multimedia cambia cada año (nuevos codecs, Tailwind v4, nuevas APIs de navegador, modelos de IA). Saber ir directo a documentación oficial en vez de tutoriales obsoletos de hace 6 años multiplica tu velocidad de aprendizaje autónomo.',
        ejemploReal: {
          titulo: 'Caso aplicado: Resolver un error de CSS sticky en 2 minutos',
          descripcion:
            'En lugar de buscar "mi barra no se pega css ayuda", buscas `site:developer.mozilla.org position sticky overflow-x clip` y encuentras en segundos que `overflow: hidden` en un ancestro rompe `position: sticky`, mientras que `overflow-x: clip` lo mantiene funcionando.',
        },
        puntosClave: [
          'Prioriza documentación oficial (MDN, docs del framework, repositorios oficiales) sobre blogs repetitivos.',
          'Verifica siempre la fecha y la versión de la herramienta antes de aplicar una solución.',
          'Construye tu propia base de conocimiento personal con notas cortas de soluciones que ya probaste.',
        ],
        recursos: [
          {
            titulo: 'Google Search — Operadores avanzados de búsqueda',
            tipo: 'Referencia',
            url: 'https://support.google.com/websearch/answer/2466433?hl=es',
          },
          {
            titulo: 'DevDocs — Documentación técnica unificada y rápida',
            tipo: 'Documentación',
            url: 'https://devdocs.io/',
          },
        ],
      },
      {
        titulo: 'Seguridad básica de archivos',
        duracion: '10 min',
        explicacion:
          'Perder un proyecto de 3 semanas por un disco dañado o exponer contraseñas en un repositorio público son accidentes 100% evitables. La seguridad práctica tiene tres pilares: (1) Regla de respaldo 3-2-1 (3 copias, en 2 medios distintos, 1 fuera de tu equipo/en la nube), (2) Autenticación en dos pasos (2FA) y gestor de contraseñas únicas para GitHub, Vercel, Google y correo, y (3) Nunca subir archivos `.env`, tokens o llaves privadas a Git ni compartir carpetas con "cualquier persona puede editar".',
        porQueImporta:
          'Cuando manejes repositorios de clientes, cuentas de despliegue (Vercel/Cloudflare) o material audiovisual confidencial antes de un lanzamiento, una buena higiene de seguridad protege tu reputación profesional y evita incidentes legales.',
        ejemploReal: {
          titulo: 'Caso aplicado: Evitar filtrar llaves API en un proyecto web',
          descripcion:
            'Al conectar un servicio externo en Vite, guardas tus credenciales en `.env.local` y confirmas que `.gitignore` incluye `.env*` antes de hacer el primer `git commit`. Además activas 2FA con app autenticadora en GitHub y guardas los códigos de recuperación en un gestor cifrado.',
        },
        puntosClave: [
          'Aplica la regla 3-2-1 para tus proyectos de portafolio y archivos editables importantes.',
          'Activa 2FA y usa contraseñas únicas mediante gestor (ej. Bitwarden) en todas tus cuentas profesionales.',
          'Revisa siempre `.gitignore` y permisos de carpetas compartidas antes de publicar un enlace.',
        ],
        recursos: [
          {
            titulo: 'GitHub Docs — Mantener segura tu cuenta y tus repositorios',
            tipo: 'Documentación',
            url: 'https://docs.github.com/es/authentication/securing-your-account-with-two-factor-authentication-2fa',
          },
          {
            titulo: 'OWASP — Buenas prácticas básicas de seguridad digital',
            tipo: 'Referencia',
            url: 'https://owasp.org/',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Necesitas enviar a un cliente las 5 imágenes finales de una campaña almacenadas en tu Google Drive junto con tus archivos fuente editables. ¿Cuál es la práctica más segura y ordenada?',
        opciones: [
          'Compartir toda tu carpeta de trabajo con permiso de "Editor" para que descargue lo que quiera.',
          'Separar una subcarpeta de entregables aprobados con nombres estandarizados y compartir solo esa carpeta en modo "Lector".',
          'Renombrar todo como `final_final_ok2.png` y enviarlo suelto por chat.',
          'Dejar la carpeta abierta públicamente con permiso de edición para evitar pedir correo.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Separar entregables y aplicar mínimo privilegio (Lector) evita borrados accidentales y proyecta orden profesional.',
        explicacionesOpciones: [
          'Dar permiso de Editor sobre archivos fuente permite borrados o modificaciones accidentales irreversibles.',
          'Correcto: protege tus editables, mantiene trazabilidad y facilita la descarga limpia para el cliente.',
          'Los nombres ambiguos y chats sueltos generan confusión de versiones y pérdida de calidad en compresión.',
          'Un enlace público con edición expone el trabajo del cliente a cualquier tercero.',
        ],
      },
      {
        pregunta:
          'Te aparece un error concreto al compilar Tailwind CSS v4. ¿Qué estrategia de búsqueda técnica es más efectiva?',
        opciones: [
          'Escribir una pregunta muy larga y genérica sin mencionar versión ni el mensaje de error.',
          'Buscar el mensaje exacto entre comillas junto a la versión (`"Tailwind v4"`) o restringir con `site:tailwindcss.com` / GitHub Issues oficiales.',
          'Seguir el primer video de YouTube de hace 4 años que aparezca.',
          'Reinstalar el sistema operativo antes de leer el error.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Citar el error exacto y la versión en fuentes oficiales lleva directo a la causa vigente sin perder tiempo en guías obsoletas.',
        explicacionesOpciones: [
          'Las consultas vagas devuelven resultados irrelevantes o de versiones viejas.',
          'Correcto: usar operadores y la versión exacta filtra el ruido y encuentra soluciones válidas hoy.',
          'Tailwind v4 cambió su configuración frente a v3; un tutorial de hace 4 años te llevará a errores peores.',
          'Nunca resuelve el problema técnico y desperdicia horas.',
        ],
      },
      {
        pregunta:
          'Según la regla de respaldo 3-2-1, ¿qué situación cumple realmente con una copia segura de tu proyecto de grado/portafolio?',
        opciones: [
          'Tener 3 carpetas duplicadas en el Escritorio del mismo portátil.',
          'Tener el proyecto en tu PC, una copia en disco externo y sincronizado en la nube/GitHub.',
          'Guardar el archivo solo en una memoria USB.',
          'Confiar únicamente en que el navegador guardó el caché.',
        ],
        correcta: 1,
        explicacionCorrecta:
          '3 copias totales, en al menos 2 medios físicos distintos (PC + disco externo) y 1 copia externa en la nube (GitHub/Drive).',
        explicacionesOpciones: [
          'Si falla el disco o roban el portátil, pierdes las 3 carpetas al mismo tiempo.',
          'Correcto: sobrevive a fallo de disco, robo del equipo y borrado accidental.',
          'Una sola USB es el medio más propenso a pérdida o daño.',
          'El caché del navegador es temporal y puede borrarse en cualquier momento.',
        ],
      },
      {
        pregunta:
          'Acabas de conectar una API privada en tu proyecto web local usando un archivo `.env.local`. Antes de subir a GitHub, ¿qué debes verificar primero?',
        opciones: [
          'Que `.env.local` esté listado en `.gitignore` y no aparezca en `git status`.',
          'Que `.env.local` se suba al repositorio público para no perder las claves.',
          'Cambiar la extensión a `.txt` y subirlo igualmente.',
          'Pegar la API key directamente en `index.html`.',
        ],
        correcta: 0,
        explicacionCorrecta:
          'Los secretos nunca deben entrar al historial de Git; `.gitignore` y `git status` te confirman que permanecen locales.',
        explicacionesOpciones: [
          'Correcto: evita fugas de credenciales que bots automatizados escanean en segundos en GitHub.',
          'Subir claves a un repo público compromete tus cuentas y puede generar cobros no autorizados.',
          'Cambiar la extensión no oculta el texto plano de las credenciales.',
          'Cualquier visitante vería la clave inspeccionando el código fuente de la página.',
        ],
      },
    ],
    microReto: {
      titulo: 'Estructura profesional de espacio de trabajo y protocolo de respaldo',
      tiempoEstimado: '25–30 min',
      objetivo:
        'Crear una plantilla reutilizable de carpetas en la nube + una mini guía personal de curación y seguridad para todos tus proyectos de Ruta Multimedia.',
      entregable:
        'Enlace a una plantilla en Notion/Drive o repositorio GitHub con tu estructura de carpetas estándar y checklist de seguridad activa.',
      pasos: [
        'Crea tu árbol maestro `Plantilla_Proyecto_Multimedia` (`01_Brief`, `02_Diseno`, `03_Codigo`, `04_Assets`, `05_Entregables_Finales`) y un documento con tu convención de nombres.',
        'Crea tu carpeta o página de "Curación Técnica" con al menos 6 enlaces oficiales útiles (MDN, DevDocs, Tailwind, GitHub Docs, Figma, etc.).',
        'Audita tus cuentas principales (GitHub, correo, Vercel/Drive): activa 2FA donde falte y exporta un respaldo JSON actual de tu progreso en Ruta Multimedia.',
        'Registra abajo tu enlace o notas de verificación.',
      ],
      criteriosCalidad: [
        'Estructura de carpetas clara, numerada y sin espacios/tildes problemáticos.',
        'Incluye reglas explícitas de permisos (interno vs cliente).',
        'Al menos 2 cuentas clave protegidas con 2FA verificada.',
        'Respaldo 3-2-1 definido para los proyectos de tu portafolio.',
      ],
    },
  },

  'UNAD-80017': {
    resumen:
      'Diseña un sistema realista de estudio autónomo semanal y alinea tu avance SENA + UNAD con un plan de carrera medible hacia empleo remoto.',
    subtemas: [
      {
        titulo: 'Aprendizaje autónomo',
        duracion: '10 min',
        explicacion:
          'Estudiar en modalidad virtual o autodidacta suele fallar por una trampa muy común: el aprendizaje pasivo (ver horas de videos sintiendo que entiendes, pero quedarte en blanco al abrir un proyecto vacío). El aprendizaje autónomo efectivo es activo: lees o ves una cápsula corta (15–20 min), la aplicas en un ejercicio real, te autoevalúas y explicas lo aprendido con tus palabras (técnica Feynman).\n\nTu cerebro consolida memoria cuando recupera información con esfuerzo, no cuando subraya en piloto automático.',
        porQueImporta:
          'Tanto la UNAD como el trabajo remoto exigen autogestión sin un jefe encima recordándote qué hacer. Dominar ciclos cortos de estudio activo (teoría breve → práctica → feedback) es exactamente la razón por la que esta plataforma está organizada en 5 pasos.',
        ejemploReal: {
          titulo: 'Caso aplicado: Sesión de 60 minutos de estudio activo',
          descripcion:
            'Minutos 0–15: lees 1 subtema y tomas 3 viñetas propias. Minutos 15–45: resuelves el micro-reto construyendo algo real (aunque sea pequeño). Minutos 45–55: respondes el quiz y corriges tus fallos. Minutos 55–60: escribes tu Nota Feynman cerrando la sesión con claridad.',
        },
        puntosClave: [
          'Reemplaza maratones pasivos de videos por bloques cortos de estudio + práctica inmediata.',
          'La fricción al intentar explicar o construir algo es señal de que estás aprendiendo de verdad.',
          'Mide tu avance por entregables terminados, no por horas frente a la pantalla.',
        ],
        recursos: [
          {
            titulo: 'UNAD — Estrategias de aprendizaje autónomo en ambientes virtuales',
            tipo: 'Referencia',
            url: 'https://www.google.com/search?q=aprendizaje+autonomo+estrategias+estudio+activo+tecnica+feynman',
          },
          {
            titulo: 'Learning Scientists — 6 estrategias respaldadas por ciencia para estudiar mejor',
            tipo: 'Guía',
            url: 'https://www.learningscientists.org/downloadable-materials',
          },
        ],
      },
      {
        titulo: 'Planificación de estudio semanal',
        duracion: '10 min',
        explicacion:
          'La motivación sube y baja; los sistemas sostenibles ganan por constancia. En vez de prometerte "voy a estudiar 5 horas todos los días" (plan que se rompe al tercer día), diseña un horario semanal realista con bloques fijos protegidos en tu calendario (time-blocking) y un objetivo mínimo viable diario.\n\nPor ejemplo: 4 bloques semanales de 90 minutos enfocados en 1 solo módulo a la vez + 1 bloque de repaso/portafolio el fin de semana. Un bloque completado vale diez veces más que un plan ambicioso abandonado.',
        porQueImporta:
          'Con 51 módulos en tu ruta (UNAD + Extras) y 60 RAPs SENA, intentar avanzar en 6 temas al tiempo produce fatiga y sensación de estancamiento. La planificación semanal mantiene ritmo sostenible sin quemarte.',
        ejemploReal: {
          titulo: 'Caso aplicado: Semana tipo trabajando y estudiando',
          descripcion:
            'Lunes y Miércoles (7:00–8:30 pm): lecciones y quiz de 1 módulo de la ruta. Viernes (7:00–8:30 pm): micro-reto práctico y Nota Feynman. Sábado (10:00–11:30 am): pulir proyecto de portafolio o reforzar 2 RAPs del SENA. Domingo libre para descansar sin culpa.',
        },
        puntosClave: [
          'Enfócate en máximo 1–2 módulos activos simultáneamente para ver cierres reales cada semana.',
          'Define un "mínimo no negociable" (ej. 25 minutos) para los días pesados y nunca rompas el hábito.',
          'Agenda el descanso: estudiar sin pausas destruye la retención y la creatividad.',
        ],
        recursos: [
          {
            titulo: 'Todoist — Guía práctica de Time Blocking',
            tipo: 'Guía',
            url: 'https://todoist.com/es/productivity-methods/time-blocking',
          },
          {
            titulo: 'Google Calendar — Organización de bloques de enfoque',
            tipo: 'Referencia',
            url: 'https://calendar.google.com/',
          },
        ],
      },
      {
        titulo: 'Proyecto de vida profesional',
        duracion: '10 min',
        explicacion:
          'Tu proyecto de vida profesional traduce tus estudios en un mapa de empleabilidad concreto: qué roles quieres desbloquear a 6 meses, 1 año y 3 años, qué evidencia pública (portafolio) demuestra que puedes hacer el trabajo y qué brechas técnicas o de idioma necesitas cerrar primero.\n\nNo esperes a tener el diploma para entrar a la industria: cada nivel de esta ruta desbloquea cargos reales (desde editor/creativo digital y maquetador web hasta Frontend Multimedia, 3D/Interactivo o Lead Multimedia).',
        porQueImporta:
          'Conectar tus cursos UNAD y tu Tecnólogo SENA con vacantes reales de LinkedIn o plataformas remotas convierte cada tarea académica en una pieza vendible de tu portafolio en lugar de un archivo olvidado en el computador.',
        ejemploReal: {
          titulo: 'Caso aplicado: Mapa de metas por hitos de portafolio',
          descripcion:
            'Hito 6 meses (N0 + N1): portafolio en Vercel + reel comercial + perfil LinkedIn optimizado para roles Jr. de contenido digital/web. Hito 12 meses (N2): 2 aplicaciones interactivas con React/UI-UX + inglés conversacional técnico para aplicar a vacantes remotas en USD.',
        },
        puntosClave: [
          'Revisa 5 ofertas reales del cargo que deseas y alinea tus proyectos de portafolio con esos requisitos.',
          'Transforma trabajos académicos (UNAD/SENA) en casos de estudio públicos con problema, proceso y resultado.',
          'Revisa tu plan cada trimestre y ajústalo según tus logros y oportunidades reales.',
        ],
        recursos: [
          {
            titulo: 'roadmap.sh — Mapas de carrera reales en tecnología y frontend',
            tipo: 'Referencia',
            url: 'https://roadmap.sh/',
          },
          {
            titulo: 'Buscar guías: Cómo estructurar un caso de estudio para portafolio digital',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=como+hacer+caso+de+estudio+portafolio+ux+frontend+multimedia',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Llevas 3 horas viendo videos de programación sin pausar; sientes que todo tiene sentido, pero al abrir el editor no sabes por dónde empezar. ¿Qué ajuste corrige mejor este problema?',
        opciones: [
          'Ver otras 3 horas del mismo video a velocidad 2x.',
          'Dividir en cápsulas de 15 minutos seguidas inmediatamente de un ejercicio práctico propio y cerrar con una explicación en tus palabras.',
          'Cambiar de carrera porque no tienes memoria fotográfica.',
          'Copiar el código completo del video sin ejecutarlo ni modificarlo.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'La ilusión de competencia ocurre al consumir pasivamente; practicar y explicar activamente en ciclos cortos consolida el aprendizaje.',
        explicacionesOpciones: [
          'Más consumo pasivo aumenta la fatiga sin crear habilidad práctica.',
          'Correcto: la recuperación activa y la práctica inmediata transfieren el conocimiento a habilidad real.',
          'El bloqueo al iniciar en blanco es normal tras estudio pasivo, no falta de capacidad.',
          'Copiar sin probar ni adaptar no desarrolla criterio de resolución de problemas.',
        ],
      },
      {
        pregunta:
          'Tienes trabajo de tiempo completo y solo puedes dedicar 6 horas reales a la semana. ¿Qué planificación tiene mayor probabilidad de sostenerse durante 3 meses?',
        opciones: [
          'Programar 3 horas cada madrugada confiando en fuerza de voluntad.',
          'Reservar 4 bloques fijos de 90 minutos en calendario enfocados en 1 módulo activo y definir un mínimo de 25 min para días difíciles.',
          'Estudiar solo cuando "sobre tiempo" sin horario definido.',
          'Abrir 5 cursos distintos cada noche para sentir que avanzas en todo.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Un plan ajustado a tu energía real con bloques protegidos y foco único vence a los planes heroicos que se abandonan en una semana.',
        explicacionesOpciones: [
          'Sacrificar sueño genera agotamiento rápido y abandono en pocos días.',
          'Correcto: el time-blocking realista y el foco en un módulo mantienen constancia y resultados visibles.',
          'Sin bloque agendado, las urgencias diarias siempre desplazan el estudio.',
          'La multitarea entre 5 cursos impide cerrar entregables y aumenta la frustración.',
        ],
      },
      {
        pregunta:
          '¿Cuál es la forma más estratégica de aprovechar un trabajo académico de la UNAD o un proyecto del SENA dentro de tu proyecto de vida profesional?',
        opciones: [
          'Entregarlo, recibir la nota y borrarlo para liberar espacio.',
          'Documentar el problema, tus decisiones y el resultado final como un caso de estudio público en tu portafolio.',
          'Esperar 4 años hasta graduarte para recién empezar a armar portafolio.',
          'Subir únicamente una captura borrosa sin contexto.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Los reclutadores evalúan evidencia real de cómo piensas y resuelves problemas; cada buen entregable académico puede convertirse en un activo de portafolio.',
        explicacionesOpciones: [
          'Desperdicias horas de esfuerzo que podrían abrirte entrevistas.',
          'Correcto: un caso de estudio demuestra criterio técnico y resultados desde temprano.',
          'Construir portafolio desde el primer año acelera años tu entrada al mercado remoto.',
          'Sin contexto ni enlace funcional, una captura aislada no demuestra tu proceso.',
        ],
      },
      {
        pregunta:
          'Al final de la semana notas que cumpliste tus horas pero no completaste ningún micro-reto ni quiz. ¿Qué indicador deberías corregir?',
        opciones: [
          'Aumentar más horas de lectura pasiva.',
          'Cambiar tu métrica semanal de "horas sentado" a "entregables/subtemas concretos completados".',
          'Saltarte los quizzes porque quitan tiempo.',
          'Estudiar sin metas para evitar presión.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Medir salidas concretas (lecciones aplicadas, micro-retos, commits) garantiza progreso tangible.',
        explicacionesOpciones: [
          'Más horas sin aplicación repiten el mismo problema.',
          'Correcto: enfocarte en entregables pequeños asegura que cada sesión produzca avance real.',
          'Los quizzes revelan rápidamente qué entendiste mal antes de avanzar.',
          'Sin metas claras es muy fácil dispersarse en contenido irrelevante.',
        ],
      },
    ],
    microReto: {
      titulo: 'Hoja de ruta personal de 90 días y calendario semanal',
      tiempoEstimado: '30 min',
      objetivo:
        'Construir tu horario semanal realista con bloques protegidos y definir tus 3 hitos profesionales para los próximos 90 días.',
      entregable:
        'Documento/página en Notion o Markdown con tu tabla semanal de bloques de estudio + 3 metas medibles a 90 días basadas en vacantes reales.',
      pasos: [
        'Busca 3 ofertas laborales reales (remotas o locales) del rol que quieres alcanzar primero y anota las 5 habilidades más repetidas.',
        'Bloquea en tu calendario real (Google Calendar o Notion) tus horarios exactos de estudio semanal y define tu "mínimo viable" de 25 min.',
        'Redacta 3 hitos medibles a 90 días (ej. "Terminar Nivel 0 con 100% de micro-retos y publicar portafolio v1 en Vercel").',
        'Guarda el enlace o resumen en el campo de abajo.',
      ],
      criteriosCalidad: [
        'El horario semanal respeta tu trabajo, sueño y al menos 1 día de descanso.',
        'Las metas a 90 días son medibles (tienen número, entregable y fecha).',
        'Incluye al menos 5 habilidades extraídas de vacantes reales del mercado.',
        'Define un plan B (mínimo viable) para semanas con imprevistos.',
      ],
    },
  },

  'UNAD-40003': {
    resumen:
      'Aprende a redactar propuestas, reportes y documentación claros, sustentar decisiones técnicas sin conflictos y comunicarte con precisión en equipos remotos.',
    subtemas: [
      {
        titulo: 'Redacción clara para clientes y reportes',
        duracion: '10 min',
        explicacion:
          'En la industria digital, escribir bien ahorra reuniones innecesarias y cierra contratos. La redacción profesional usa la estructura de pirámide invertida: empieza por la conclusión o acción requerida, sigue con el contexto clave en viñetas breves y deja los detalles técnicos al final.\n\nEvita bloques gigantes de texto sin pausas y traduce la jerga técnica a impacto de negocio cuando hables con un cliente: en vez de decir "refactoricé el bundling con lazy loading y WebP", di "reduje el tiempo de carga de tu página de 6s a 1.8s para que no pierdas visitantes desde celular".',
        porQueImporta:
          'En proyectos freelance y empleo remoto, el 80% de tu interacción diaria ocurre por escrito (Slack, correo, Notion, GitHub, reportes de avance). Quien escribe con claridad destaca de inmediato como perfil senior.',
        ejemploReal: {
          titulo: 'Caso aplicado: Reporte semanal de avance a cliente',
          descripcion:
            'Asunto: `[Avance Semana 2] Web Clínica Sonrisa — Prototipo listo para revisión`. Cuerpo en 3 bloques cortos: (1) Completado esta semana (3 viñetas con enlace directo), (2) Qué necesito de ti antes del jueves (aprobar textos de inicio), (3) Próximo paso (maquetación responsive).',
        },
        puntosClave: [
          'Pon el objetivo o solicitud en las primeras 2 líneas del mensaje (pirámide invertida).',
          'Traduce mejoras técnicas a beneficios concretos cuando te comuniques con personas no técnicas.',
          'Usa títulos cortos, viñetas y enlaces directos en lugar de párrafos densos de 12 líneas.',
        ],
        recursos: [
          {
            titulo: 'Google Technical Writing — Fundamentos de escritura técnica clara',
            tipo: 'Guía',
            url: 'https://developers.google.com/tech-writing/one',
          },
          {
            titulo: 'Buscar guías: Pirámide invertida en redacción profesional y correos',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=piramide+invertida+redaccion+correos+reportes+clientes',
          },
        ],
      },
      {
        titulo: 'Argumentación',
        duracion: '10 min',
        explicacion:
          'Argumentar en ingeniería y diseño no significa "ganar una discusión", sino respaldar una propuesta con evidencia objetiva para que el equipo tome la mejor decisión. Un argumento sólido sigue el esquema Afirmación → Evidencia → Impacto → Alternativa.\n\nPor ejemplo, al defender un diseño o tecnología frente a un cliente que pide algo contraproducente (como un carrusel pesado con 10 videos automáticos), no dices "eso se ve feo"; muestras datos de velocidad, experiencia móvil y una alternativa visual igual de atractiva pero rápida.',
        porQueImporta:
          'Tanto en revisiones de diseño (SENA-C03/C07) como en sustentaciones universitarias y code reviews, tu capacidad de argumentar con datos en vez de gustos personales te da autoridad profesional.',
        ejemploReal: {
          titulo: 'Caso aplicado: Defender contraste accesible en una marca',
          descripcion:
            'El cliente quiere texto amarillo pastel sobre fondo blanco. En vez de decir "no me gusta", respondes: "Con este tono el contraste es 1.6:1 (debajo del mínimo WCAG AA de 4.5:1), lo que dificulta leer en celular bajo el sol. Propongo usar el amarillo en acentos/fondos y un ámbar oscuro (#92400E) para el texto, manteniendo la identidad intacta".',
        },
        puntosClave: [
          'Sustenta tus decisiones con evidencia (métricas, estándares WCAG, pruebas de usuario, tiempos), no con "me parece".',
          'Siempre acompaña una objeción técnica con al menos una alternativa viable.',
          'Escucha primero el objetivo oculto detrás del pedido del cliente antes de proponer cambios.',
        ],
        recursos: [
          {
            titulo: 'Nielsen Norman Group — Cómo presentar y defender decisiones de UX',
            tipo: 'Guía',
            url: 'https://www.nngroup.com/articles/presenting-ux-research/',
          },
          {
            titulo: 'Buscar guías: Estructura de argumentación técnica con evidencia',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=argumentacion+tecnica+decisiones+dise%C3%B1o+software+evidencia',
          },
        ],
      },
      {
        titulo: 'Comunicación asertiva en remoto',
        duracion: '10 min',
        explicacion:
          'En equipos remotos y asíncronos no existe el lenguaje corporal de oficina; un mensaje seco o vago ("¿ya revisaste eso?" o "hola" sin contexto) genera fricción y retrasos de horas. La comunicación asertiva remota es amable, directa y autosuficiente: da contexto completo en un solo mensaje para que la otra persona pueda responder sin repreguntar 5 veces.\n\nAdemás, incluye comunicar bloqueos temprano ("Llevo 45 min atascado en X, probé A y B; ¿puedes orientarme en C?") y establecer límites sanos de alcance y horarios sin agresividad ni pasividad.',
        porQueImporta:
          'Los empleadores remotos valoran la comunicación asíncrona clara al mismo nivel que la habilidad técnica. Un junior que reporta bloqueos con claridad y propone soluciones progresa el doble de rápido que uno que desaparece 3 días cuando algo falla.',
        ejemploReal: {
          titulo: 'Caso aplicado: Pedir ayuda en Slack/Discord de equipo',
          descripcion:
            'Mal: "Hola, estás? No me sirve el deploy". Bien: "Hola Ana, al desplegar la rama `feat/sidebar` en Vercel falla el build con `Cannot find module ./Sidebar`. Ya verifiqué que el nombre del archivo coincide en minúsculas y corrí `npm run build` local con éxito. ¿Sabes si Vercel tiene alguna variable de root distinta? Adjunto el log".',
        },
        puntosClave: [
          'Evita el "Hola" vacío (regla No Hello): incluye saludo + contexto + pregunta/acción concreta en un solo mensaje.',
          'Al pedir ayuda técnica, explica qué intentaste, qué esperabas y qué ocurrió exactamente.',
          'Comunica retrasos o cambios de alcance antes de la fecha límite, nunca después.',
        ],
        recursos: [
          {
            titulo: 'nohello.net — Por qué enviar mensajes completos en chat remoto',
            tipo: 'Referencia',
            url: 'https://nohello.net/es/',
          },
          {
            titulo: 'GitLab Remote Playbook — Buenas prácticas de comunicación asíncrona',
            tipo: 'Guía',
            url: 'https://handbook.gitlab.com/handbook/company/culture/all-remote/asynchronous/',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Debes escribir un correo a un cliente no técnico explicando que optimizaste el código y comprimiste las imágenes del sitio. ¿Cuál apertura aplica mejor la pirámide invertida?',
        opciones: [
          'Un párrafo de 10 líneas describiendo el algoritmo de compresión Lossy de WebP antes de decir que ya está listo.',
          '"Tu página ya carga 3 veces más rápido en celular (de 5.4s a 1.7s). Puedes revisarla en este enlace; si todo se ve bien, hoy mismo publicamos."',
          '"Hola, hice varios cambios técnicos en el repositorio, me avisas."',
          'Enviar 15 capturas de código sin explicación escrita.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Comienza con el resultado de negocio entendible, incluye el enlace directo y deja clara la siguiente acción.',
        explicacionesOpciones: [
          'El cliente pierde el hilo en jerga técnica y no sabe qué acción debe tomar.',
          'Correcto: claro, medible, orientado al beneficio y con llamado a la acción inmediato.',
          'No indica qué cambió, ni dónde verlo, ni qué esperas del cliente.',
          'Las capturas de código no comunican valor a un cliente no técnico.',
        ],
      },
      {
        pregunta:
          'Un cliente insiste en poner un video de 45 MB en reproducción automática como fondo del inicio. ¿Cuál respuesta demuestra mejor argumentación profesional?',
        opciones: [
          '"Eso está mal hecho y nadie usa eso ya."',
          '"Como tú eres el cliente, lo pongo así aunque se trabe."',
          '"Un video de 45 MB tarda más de 12 segundos en datos móviles y hace que la mitad de visitantes cierre la página. Podemos usar un loop comprimido de 2.5 MB en WebM/MP4 con imagen poster inmediata para mantener el impacto visual sin perder velocidad."',
          'Ignorar su pedido y subir una imagen estática sin avisarle.',
        ],
        correcta: 2,
        explicacionCorrecta:
          'Combina evidencia concreta (impacto en carga móvil) con una alternativa viable que respeta la intención visual del cliente.',
        explicacionesOpciones: [
          'Es confrontativa y no aporta evidencia ni alternativa.',
          'Renunciar a tu criterio técnico perjudica el resultado del propio cliente.',
          'Correcto: respalda la objeción con datos y resuelve la necesidad visual de forma profesional.',
          'Omitir comunicación rompe la confianza del proyecto.',
        ],
      },
      {
        pregunta:
          'Trabajas en remoto y te bloqueaste hace 40 minutos con un bug en una librería. ¿Cuál mensaje en el chat del equipo es más asertivo y efectivo?',
        opciones: [
          'Escribir solo "Hola" y esperar 2 horas a que alguien conteste.',
          'Quedarte callado 2 días para que no piensen que no sabes.',
          'Enviar en un solo mensaje: qué funcionalidad estás haciendo, el error exacto, 2 cosas que ya probaste y la pregunta puntual.',
          'Escribir "esto no sirve, la librería está rota, ayúdenme urgente".',
        ],
        correcta: 2,
        explicacionCorrecta:
          'Un mensaje autosuficiente permite que cualquier compañero te ayude de forma asíncrona en minutos.',
        explicacionesOpciones: [
          'Rompe el flujo asíncrono y obliga a múltiples idas y vueltas innecesarias.',
          'Ocultar bloqueos retrasa a todo el equipo y se percibe peor que pedir ayuda a tiempo.',
          'Correcto: demuestra proactividad, respeto por el tiempo del equipo y claridad técnica.',
          'No da contexto ni diagnóstico, obligando a los demás a adivinar qué pasó.',
        ],
      },
      {
        pregunta:
          'El cliente pide agregar 3 secciones nuevas que no estaban en la cotización inicial a dos días de la entrega. ¿Cuál es la respuesta asertiva adecuada?',
        opciones: [
          'Aceptar gratis y trasnochar para evitar incomodidad.',
          'Decir "No, eso no se puede" sin más explicación.',
          'Validar el valor de la idea, aclarar que está fuera del alcance actual y ofrecer dos opciones: entregar la fase 1 en la fecha pactada y cotizar estas 3 secciones como fase 2, o ajustar fecha y presupuesto.',
          'Dejar de responder hasta terminar la fase 1.',
        ],
        correcta: 2,
        explicacionCorrecta:
          'La asertividad protege acuerdos y presupuesto ofreciendo opciones constructivas sin confrontación.',
        explicacionesOpciones: [
          'Es comunicación pasiva: genera sobrecarga, mala calidad y mal precedente.',
          'Es brusca y cierra la puerta a futuras ventas adicionales.',
          'Correcto: cuida el alcance, mantiene buena relación y convierte el cambio en una decisión clara.',
          'El silencio genera incertidumbre y daña tu reputación profesional.',
        ],
      },
    ],
    microReto: {
      titulo: 'Kit de comunicación profesional (Reporte + Defensa técnica)',
      tiempoEstimado: '25–30 min',
      objetivo:
        'Redactar dos plantillas reutilizables de alta calidad que usarás con clientes o equipos remotos: un reporte de avance y una respuesta argumentada ante un cambio de alcance o diseño.',
      entregable:
        'Documento Markdown/Notion/Docs con ambas plantillas listas para copiar y usar.',
      pasos: [
        'Redacta un "Reporte semanal de avance" usando pirámide invertida (Logros con enlace, Bloqueos/Aprobaciones requeridas, Próximos pasos).',
        'Redacta una respuesta asertiva defendiendo una mejora de accesibilidad o rendimiento frente a un pedido riesgoso de un cliente (Afirmación → Evidencia → Alternativa).',
        'Léelo en voz alta y recorta al menos un 20% de palabras innecesarias para hacerlo aún más directo.',
        'Pega tu enlace o resumen abajo.',
      ],
      criteriosCalidad: [
        'El reporte se entiende en menos de 30 segundos de lectura rápida.',
        'No usa jerga técnica sin traducirla a beneficio concreto.',
        'La defensa técnica incluye evidencia medible y una alternativa práctica.',
        'Tono profesional, cordial y asertivo (ni pasivo ni confrontativo).',
      ],
    },
  },
}
