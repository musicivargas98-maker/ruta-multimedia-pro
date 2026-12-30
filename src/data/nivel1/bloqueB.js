// Contenido didáctico detallado — Nivel 1 (Producción Multimedia Comercial), Módulos 5 a 8
// Claves indexadas por el id oficial del módulo en src/data/curriculum.json

export const NIVEL_1_BLOQUE_B = {
  'UNAD-213020': {
    resumen:
      'Aplica los 12 principios de animación, domina keyframes con curvas de velocidad y produce motion graphics vectoriales limpios listos para campañas y productos digitales.',
    subtemas: [
      {
        titulo: '12 principios de animación',
        duracion: '14 min',
        explicacion:
          'Definidos por los animadores de Disney, los **12 principios** no son exclusivos de dibujos animados: son el lenguaje universal del movimiento en cine, UI y motion graphics. Entre los más decisivos para producción comercial están: **Anticipación** (preparar el ojo antes de la acción principal), **Estirar y encoger** (*squash & stretch* manteniendo volumen), **Aceleración y desaceleración** (*slow in / slow out*), **Arcos** (trayectorias curvas orgánicas en vez de líneas rígidas), **Acción secundaria / seguimiento** (*follow-through & overlapping*: las partes secundarias llegan unos frames después), **Puesta en escena** (*staging*: dirigir la mirada a un solo foco a la vez) y **Timing** (cuántos frames dura una acción define su peso y emoción).',
        porQueImporta:
          'Conecta directamente con **SENA-C03** y eleva tus piezas de "texto que aparece con fade" a animaciones memorables. Los mismos principios rigen microinteracciones en Figma/CSS, banners publicitarios y animaciones de personajes.',
        ejemploReal: {
          titulo: 'Caso aplicado: Animar un icono de notificación comercial',
          descripcion:
            'En vez de que una campana simplemente aparezca, aplicas **anticipación** (se encoge un 5% hacia atrás en 3 frames), **acción principal** (salta y rota en arco), **overlapping** (el badajo interno se mueve 2 frames después que el cuerpo) y **slow out** (frena suavemente en reposo). Todo dura menos de 0.6 segundos y se siente de estudio profesional.',
        },
        puntosClave: [
          'El *timing* comunica peso y emoción: acciones rápidas se sienten ligeras o enérgicas; lentas se sienten pesadas o solemnes.',
          '*Overlapping* (desfasar 2–4 frames los elementos secundarios) elimina la sensación rígida de que todo se mueve en bloque.',
          'En motion graphics comercial, *staging* manda: si 5 elementos se animan fuerte al mismo tiempo, el espectador no lee ninguno.',
        ],
        recursos: [
          {
            titulo: 'Alan Becker — Los 12 principios de animación explicados visualmente',
            tipo: 'Video',
            url: 'https://www.youtube.com/watch?v=uDqjIdI4bF4',
          },
          {
            titulo: 'Buscar guías: Los 12 principios de animación aplicados a UI y Motion Graphics',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=12+principios+animacion+aplicados+motion+graphics+ui',
          },
        ],
      },
      {
        titulo: 'Keyframes y curvas de aceleración',
        duracion: '13 min',
        explicacion:
          'Un **keyframe** (fotograma clave) fija el valor de una propiedad (posición, escala, rotación, opacidad) en un momento exacto, y el software interpola los fotogramas intermedios (*tweening*). El secreto no está en llenar la línea de tiempo con 20 keyframes peleando entre sí, sino en usar **el mínimo número de keyframes** y esculpir el movimiento en el **Editor de Curvas (Graph / Spline Editor)**.\n\nAl trabajar con **curvas de velocidad** (*Speed Graph*) controlas en un vistazo cuándo ocurre el pico de energía: por ejemplo, una entrada rápida con freno largo y sedoso (`80%` de influencia en la llegada) hace que los títulos de marca se sientan premium.',
        porQueImporta:
          'Saber leer el Graph Editor funciona igual en DaVinci Resolve Fusion, After Effects, Blender, Rive y CSS. Es la habilidad técnica que separa animadores principiantes de motion designers cobrando tarifas profesionales.',
        ejemploReal: {
          titulo: 'Caso aplicado: Transición de texto con máscara limpia',
          descripcion:
            'Colocas solo 2 keyframes de posición Y en `18 frames` (a 30 fps) haciendo salir el titular desde detrás de una máscara invisible. En el editor de curvas arrastras el manejador derecho hacia la izquierda para lograr un `ease-out` pronunciado: entrada enérgica y asentamiento ultra limpio.',
        },
        puntosClave: [
          'Menos keyframes + mejores curvas siempre producen animaciones más fluidas y fáciles de editar.',
          'Ajusta siempre el punto de anclaje (*Anchor Point / Pivot*) antes de animar escala o rotación.',
          'Aplica un ligero desenfoque de movimiento (*motion blur*) en desplazamientos rápidos para dar fluidez cinematográfica.',
        ],
        recursos: [
          {
            titulo: 'School of Motion — Fundamentos del Graph Editor y curvas de velocidad',
            tipo: 'Guía',
            url: 'https://www.schoolofmotion.com/blog/graph-editor-after-effects',
          },
          {
            titulo: 'Cubic-Bezier.com — Laboratorio interactivo para probar curvas de aceleración',
            tipo: 'Referencia',
            url: 'https://cubic-bezier.com/',
          },
        ],
      },
      {
        titulo: 'Motion graphics y assets vectoriales',
        duracion: '13 min',
        explicacion:
          'Los **motion graphics** combinan diseño gráfico, tipografía cinética, iconos e infografías en movimiento para explicar ideas rápido. Preparar bien tus **assets vectoriales** antes de animar es la mitad del éxito: diseña en **Figma o Illustrator** separando cada pieza móvil en su propia capa nombrada limpiamente (`icono_brazo`, `tarjeta_fondo`, `titulo_principal`), evita efectos rasterizados pesados innecesarios y exporta en **SVG** o capas limpias.\n\nPara la web moderna, herramientas como **Lottie / Rive** permiten exportar animaciones vectoriales interactivas que pesan apenas 20–50 KB (frente a varios megabytes de un video MP4) y se ven nítidas en cualquier pantalla.',
        porQueImporta:
          'Empresas SaaS, creadores de contenido y agencias demandan constantemente paquetes de motion graphics (lower thirds, intros limpias, explicadores de producto y animaciones Lottie para web). Es una de las vías más rápidas para monetizar tu Nivel 1.',
        ejemploReal: {
          titulo: 'Caso aplicado: Preparar una ilustración en Figma para animar en capas',
          descripcion:
            'Tienes un icono de cohete con humo y estrellas. En Figma separas `cohete_cuerpo`, `cohete_llama`, `humo_izq`, `humo_der` y `estrellas` en capas independientes, exportas en SVG limpio y animas cada capa con desfase de 3 frames: el cohete vibra sutilmente mientras la llama pulsa y el humo escala con opacidad.',
        },
        puntosClave: [
          'Un buen motion graphic empieza siendo un buen diseño estático (jerarquía tipográfica, contraste y retícula).',
          'Nombra y separa en capas independientes únicamente los elementos que realmente se van a mover.',
          'Para web e interfaces, prefiere animaciones vectoriales ligeras (CSS/SVG/Lottie/Rive) antes que GIFs pesados.',
        ],
        recursos: [
          {
            titulo: 'LottieFiles — Estándar de animaciones vectoriales ligeras para web y apps',
            tipo: 'Referencia',
            url: 'https://lottiefiles.com/',
          },
          {
            titulo: 'Rive — Animaciones vectoriales interactivas en tiempo real',
            tipo: 'Referencia',
            url: 'https://rive.app/',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'En un video explicativo, un icono, un titular, un subtítulo y un botón entran todos en el mismo fotograma con exactamente la misma velocidad y trayectoria, y el resultado se siente rígido y confuso. ¿Qué principio de animación resuelve esto de inmediato?',
        opciones: [
          'Aumentar la resolución a 4K.',
          'Aplicar *staging* y *overlapping/desfase* (escalonar las entradas 3–5 frames entre sí dirigiendo la mirada primero al foco principal).',
          'Poner 15 keyframes aleatorios en cada elemento.',
          'Quitar todas las curvas de aceleración y dejarlo lineal.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Escalonar las entradas unos frames dirige la vista con claridad (*staging*) y aporta fluidez orgánica (*overlapping*).',
        explicacionesOpciones: [
          'La resolución no corrige una coreografía rígida ni la sobrecarga visual.',
          'Correcto: un desfase sutil de 3–5 frames crea jerarquía visual y ritmo natural.',
          'Más keyframes desordenados empeoran la fluidez.',
          'El movimiento lineal hace el bloque aún más mecánico.',
        ],
      },
      {
        pregunta:
          'Vas a escalar una tarjeta desde su esquina inferior izquierda para que "nazca" desde un botón, pero al animar `Scale` la tarjeta crece desde el centro. ¿Qué olvidaste configurar antes de animar?',
        opciones: [
          'El punto de anclaje (*Anchor Point / Transform Origin*).',
          'El códec de audio.',
          'El formato de color CMYK.',
          'La frecuencia de muestreo en Hz.',
        ],
        correcta: 0,
        explicacionCorrecta:
          'Toda transformación de escala o rotación ocurre alrededor del punto de anclaje; ubicarlo primero en la esquina inferior izquierda resuelve el origen del crecimiento.',
        explicacionesOpciones: [
          'Correcto: definir el pivote antes de poner keyframes ahorra correcciones manuales de posición.',
          'El audio no afecta transformaciones geométricas.',
          'CMYK es para impresión, no define el origen de escala.',
          'La frecuencia de muestreo corresponde al audio digital.',
        ],
      },
      {
        pregunta:
          'Necesitas incluir una animación vectorial de 4 segundos (icono de éxito en check) dentro de una aplicación web sin sacrificar velocidad de carga ni nitidez en pantallas Retina. ¿Cuál opción es mejor?',
        opciones: [
          'Exportar un GIF de 4 MB.',
          'Exportar un video AVI sin compresión de 80 MB.',
          'Usar animación SVG/CSS o formato vectorial ligero (Lottie / Rive) de ~20 KB.',
          'Subir 120 imágenes PNG separadas y cambiarlas con `setInterval`.',
        ],
        correcta: 2,
        explicacionCorrecta:
          'Las animaciones vectoriales (SVG/CSS/Lottie/Rive) pesan pocos kilobytes y mantienen bordes perfectos en cualquier densidad de pantalla.',
        explicacionesOpciones: [
          'GIF pesa demasiado, limita colores a 256 y se pixela en Retina.',
          'AVI sin compresión no es apto para web.',
          'Correcto: máximo rendimiento y nitidez infinita.',
          'Cargar 120 PNG dispara cientos de peticiones HTTP y consume mucha memoria.',
        ],
      },
      {
        pregunta:
          '¿Cuál es una buena práctica fundamental al preparar un archivo de Illustrator o Figma que luego se animará en DaVinci Fusion o After Effects?',
        opciones: [
          'Acoplar todo en una sola imagen plana JPG.',
          'Separar cada pieza que se moverá de forma independiente en su propia capa con nombres descriptivos en minúsculas.',
          'Dejar todas las capas llamadas `Rectangle 1`, `Vector 48`, `Group 99`.',
          'Convertir todos los iconos vectoriales a mapas de bits de 72x72px.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Capas separadas y bien nombradas permiten animar directamente cada parte con precisión y colaborar sin confusión.',
        explicacionesOpciones: [
          'Un JPG plano impide animar elementos por separado.',
          'Correcto: organización previa ahorra horas en la línea de tiempo.',
          'Capas sin nombre vuelven un infierno encontrar qué estás animando.',
          'Rasterizar a baja resolución destruye la escalabilidad vectorial.',
        ],
      },
    ],
    microReto: {
      titulo: 'Pack de 2 micro-animaciones comerciales (Lower Third + Logo/Icono)',
      tiempoEstimado: '45 min',
      objetivo:
        'Diseñar y animar un paquete reutilizable en 2D aplicando desfase (*overlapping*), punto de anclaje correcto y curvas suaves en el editor de velocidad.',
      entregable:
        'Video corto en MP4/WebM (Drive/YouTube/Behance) o animación interactiva en CodePen/Lottie mostrando ambas piezas en 1080p.',
      pasos: [
        'Diseña en Figma/Illustrator un *Lower Third* (cintillo de nombre + cargo) y un icono/logo sencillo en capas vectoriales separadas.',
        'Anima la entrada y salida del Lower Third en `0.5s` usando máscara + curva `ease-out` pronunciada y desfase de `3 frames` entre barra, nombre y cargo.',
        'Anima el icono aplicando anticipación + arco/rebote sutil respetando el punto de anclaje.',
        'Exporta una muestra limpia de 6–10 segundos (o embed interactivo) y pega el enlace abajo.',
      ],
      criteriosCalidad: [
        'Cero movimiento lineal robótico: las curvas muestran aceleración y frenado suaves.',
        'Hay desfase visible (*overlapping*) entre elementos principales y secundarios.',
        'Tipografía nítida con contraste WCAG AA y alineación limpia.',
        'Capas y archivo fuente organizados para reutilizarse en futuros videos.',
      ],
    },
  },

  'UNAD-900001': {
    resumen:
      'Construye tu presentación profesional básica en inglés, domina el vocabulario técnico real de software y diseño y comprende instrucciones esenciales sin depender 100% del traductor.',
    subtemas: [
      {
        titulo: 'Presentación profesional básica',
        duracion: '10 min',
        explicacion:
          'En el mercado remoto, tu primera impresión en LinkedIn, GitHub, Discord o una entrevista inicial ocurre en inglés sencillo y directo. No necesitas gramática literaria avanzada para comunicarte con claridad en nivel A1: domina la estructura base de presentación con el verbo *to be* y presente simple: **Quién eres + Qué haces + Qué herramientas usas + Qué buscas o construyes**.\n\nPor ejemplo: *"Hi, I am [Name]. I am a Multimedia Engineering student and digital creator from Colombia. I design interfaces in Figma, edit videos in DaVinci Resolve, and build web apps with React."* Corto, claro y 100% profesional.',
        porQueImporta:
          'Conecta con **SENA-C02** (comprender inglés escrito y auditivo). Tener desde Nivel 1 una bio profesional en inglés en GitHub y LinkedIn abre tu perfil a clientes y equipos internacionales desde el inicio de tu carrera.',
        ejemploReal: {
          titulo: 'Caso aplicado: Bio corta en GitHub / LinkedIn en inglés A1 limpio',
          descripcion:
            '"Hi! I’m [Tu Nombre], a Multimedia Technologist and Multimedia Engineering student. I work with Figma, DaVinci Resolve, and JavaScript. Currently building interactive web projects and video portfolios. Open to remote opportunities."',
        },
        puntosClave: [
          'Usa frases cortas (Sujeto + Verbo + Complemento): la claridad siempre vence a intentar traducir frases larguísimas del español.',
          'Recuerda que en inglés el sujeto nunca se omite: siempre *"I am a designer"*, nunca *"Am a designer"*.',
          'Practica leer tu presentación de 30 segundos en voz alta 5 veces hasta decirla con naturalidad.',
        ],
        recursos: [
          {
            titulo: 'BBC Learning English — Curso estructurado nivel principiante (A1)',
            tipo: 'Guía',
            url: 'https://www.bbc.co.uk/learningenglish/english/course/lower-intermediate',
          },
          {
            titulo: 'Cambridge Dictionary — Pronunciación oficial (UK/US) y ejemplos',
            tipo: 'Referencia',
            url: 'https://dictionary.cambridge.org/es/',
          },
        ],
      },
      {
        titulo: 'Vocabulario de software y diseño',
        duracion: '12 min',
        explicacion:
          'El 95% de las herramientas multimedia (Figma, DaVinci Resolve, Blender, Unity, VS Code, GitHub) se documentan primero en inglés. Usar tus programas en **inglés** desde hoy es el truco más rápido para absorber vocabulario técnico real sin memorizar listas aburridas.\n\nAprende en contexto los términos que aparecen cada día: *layer* (capa), *frame* (fotograma), *asset* (recurso), *export / render*, *crop* (recortar), *align* (alinear), *padding / margin*, *branch / commit / merge*, *responsive*, *bug / fix*, *deadline* (fecha límite) y *feedback* (retroalimentación).',
        porQueImporta:
          'Cuando sigues un tutorial avanzado o buscas un error en Google, conocer los nombres exactos en inglés de los menús (`Keyframes`, `Timeline`, `Mask`, `Inspector`, `Build`) multiplica por diez los recursos de calidad a los que tienes acceso.',
        ejemploReal: {
          titulo: 'Caso aplicado: Leer la interfaz de Figma y DaVinci en inglés',
          descripcion:
            'Si un cliente dice *"Please adjust the padding on the card and export the logo as SVG with a transparent background"*, entiendes de inmediato las 4 palabras clave (`padding`, `card`, `export`, `transparent background`) y ejecutas sin confusiones.',
        },
        puntosClave: [
          'Configura tus herramientas clave (VS Code, Figma, DaVinci) en inglés para aprender vocabulario por inmersión diaria.',
          'Agrupa términos por familias: Diseño (*layer, grid, contrast*), Video (*cut, timeline, render*) y Código (*variable, array, deploy*).',
          'Aprende la pronunciación de palabras frecuentes en entrevistas (*archive, cache, suite, height, width, queue*).',
        ],
        recursos: [
          {
            titulo: 'MDN Glossary — Glosario técnico web en inglés y español',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/en-US/docs/Glossary',
          },
          {
            titulo: 'Buscar guías: Vocabulario esencial en inglés para diseñadores y desarrolladores',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=english+vocabulary+for+ui+ux+designers+and+developers+glossary',
          },
        ],
      },
      {
        titulo: 'Comprensión de instrucciones simples',
        duracion: '10 min',
        explicacion:
          'Las instrucciones técnicas en inglés (READMEs, tickets de tareas, mensajes de clientes o menús) casi siempre usan el **modo imperativo** (verbo directo al principio sin sujeto): *"Open the file"*, *"Install the dependencies"*, *"Click Save"*, *"Check the contrast"*, *"Upload the final MP4 to Drive"*.\n\nPara comprender instrucciones rápido sin traducir palabra por palabra, identifica tres piezas: (1) **Verbo de acción** (*create, replace, remove, update, export*), (2) **Objeto** (*the header, the font size, the video*), y (3) **Condición/detalle** (*on mobile, before Friday, in 1080p*).',
        porQueImporta:
          'En SENA-C02 y en cualquier tarea técnica remota (issues de GitHub, comentarios en Figma), malinterpretar un verbo como *replace* vs *remove* o *resize* vs *crop* puede hacerte repetir trabajo. Entender imperativos técnicos te da autonomía inmediata.',
        ejemploReal: {
          titulo: 'Caso aplicado: Decodificar un comentario real en Figma',
          descripcion:
            'Comentario: *"1. Center the title. 2. Change the background to dark gray. 3. Remove the old logo and upload the new SVG."* Identificas 4 acciones directas: centrar título, cambiar fondo a gris oscuro, eliminar logo viejo y subir el SVG nuevo.',
        },
        puntosClave: [
          'Las instrucciones técnicas empiezan por el verbo en imperativo (*Add, Remove, Replace, Resize, Export, Run*).',
          'Distingue pares clave: *crop* (recortar área) ≠ *resize* (cambiar tamaño total); *hide* (ocultar) ≠ *delete* (borrar).',
          'Cuando una instrucción no sea clara, confirma con una frase breve: *"Just to confirm, should I replace X with Y?"*.',
        ],
        recursos: [
          {
            titulo: 'British Council LearnEnglish — Comprensión lectora nivel A1',
            tipo: 'Guía',
            url: 'https://learnenglish.britishcouncil.org/skills/reading/a1-reading',
          },
          {
            titulo: 'DeepL — Referencia para contrastar traducciones técnicas naturales',
            tipo: 'Referencia',
            url: 'https://www.deepl.com/es/translator',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Un cliente internacional te deja este comentario en Figma: *"Please crop the hero image to 16:9 and hide the old banner, do not delete it."* ¿Qué debes hacer exactamente?',
        opciones: [
          'Borrar el banner viejo y estirar la imagen sin recortarla.',
          'Recortar la imagen principal a proporción 16:9 y ocultar (sin borrar) la capa del banner anterior.',
          'Cambiar los colores del banner viejo y exportarlo en MP3.',
          'Eliminar ambas imágenes del archivo.',
        ],
        correcta: 1,
        explicacionCorrecta:
          '*Crop* = recortar encuadre a 16:9; *hide, do not delete* = ocultar la visibilidad de la capa conservándola en el archivo.',
        explicacionesOpciones: [
          'Confunde *hide* con *delete* y omite el recorte *crop*.',
          'Correcto: interpreta con precisión los tres verbos técnicos clave.',
          'No corresponde a ninguna de las instrucciones dadas.',
          'El cliente pidió explícitamente `do not delete it`.',
        ],
      },
      {
        pregunta:
          '¿Cuál de estas frases de presentación profesional en inglés A1 está escrita correctamente para tu perfil de GitHub?',
        opciones: [
          '"Hello, am designer multimedia from Colombia and I makes videos."',
          '"Hi, I am a Multimedia Engineering student from Colombia. I design interfaces in Figma and edit videos."',
          '"Hi, I have 25 years and I working in design."',
          '"Good day, me like program web."',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Incluye sujeto obligatorio (`I am`), artículo correcto (`a`), presente simple bien conjugado (`I design... and edit...`) y vocabulario claro.',
        explicacionesOpciones: [
          'Omite el sujeto `I` y conjuga mal `I makes` (debe ser `I make`).',
          'Correcto: natural, clara y profesional.',
          'En inglés la edad usa `I am 25` (no `have`), y falta `am` en `I am working`.',
          'Estructura gramatical incorrecta (`me like`).',
        ],
      },
      {
        pregunta:
          'En un archivo de instrucciones de un repositorio lees: *"1. Clone the repo. 2. Run `npm install`. 3. Replace the sample logo with your SVG."* ¿Qué indica el paso 3?',
        opciones: [
          'Duplicar el logo de muestra tres veces.',
          'Sustituir el logotipo de ejemplo por tu propio archivo SVG.',
          'Borrar toda la carpeta `node_modules`.',
          'Convertir tu SVG a texto plano.',
        ],
        correcta: 1,
        explicacionCorrecta:
          '*Replace A with B* significa sustituir A (logo de ejemplo) por B (tu SVG).',
        explicacionesOpciones: [
          '*Replace* no significa duplicar.',
          'Correcto: es una de las instrucciones imperativas más frecuentes en documentación técnica.',
          'No menciona borrar dependencias.',
          'Solo pide sustituir el archivo del logo.',
        ],
      },
      {
        pregunta:
          'Un líder de proyecto te escribe: *"The deadline is Friday. Please send the first draft tomorrow for feedback."* ¿Qué espera recibir mañana?',
        opciones: [
          'El archivo final definitivo sin posibilidad de cambios.',
          'El primer borrador (*first draft*) para revisarlo y darte retroalimentación (*feedback*) antes de la fecha límite del viernes.',
          'La factura de cobro únicamente.',
          'Un mensaje cancelando el proyecto.',
        ],
        correcta: 1,
        explicacionCorrecta:
          '*Deadline* = fecha límite (viernes); *first draft* = primer borrador (mañana); *feedback* = comentarios de revisión.',
        explicacionesOpciones: [
          'La entrega final es el viernes (`deadline`), mañana pide un borrador.',
          'Correcto: entender *draft*, *feedback* y *deadline* evita entregas a destiempo.',
          'No menciona facturación.',
          'Es una coordinación estándar de revisión de avance.',
        ],
      },
    ],
    microReto: {
      titulo: 'Perfil técnico bilingüe (Bio + Glosario visual de 15 términos)',
      tiempoEstimado: '25 min',
      objetivo:
        'Redactar tu presentación profesional en inglés A1 limpio para GitHub/LinkedIn y construir un glosario práctico de los 15 términos que más ves en tus herramientas.',
      entregable:
        'Bio actualizada en tu perfil de GitHub/LinkedIn o documento Markdown con tu presentación (4–5 frases) + tabla de 15 términos técnicos en contexto.',
      pasos: [
        'Redacta tu presentación profesional en inglés en 4 frases cortas (quién eres, qué estudias, qué herramientas manejas, qué construyes) y léela en voz alta verificando pronunciación en Cambridge Dictionary.',
        'Cambia al menos una de tus herramientas (VS Code, Figma o DaVinci) al idioma inglés.',
        'Crea una tabla de 15 términos técnicos frecuentes (`Término | Significado | Ejemplo real en frase corta`) divididos entre Diseño, Video y Código.',
        'Publica tu bio en GitHub/LinkedIn o guarda tu enlace/notas abajo.',
      ],
      criteriosCalidad: [
        'La bio usa sujeto correcto (`I am`, `I build`, `I design`) sin errores básicos de conjugación.',
        'Incluye al menos 3 herramientas reales de tu perfil multimedia.',
        'El glosario contiene 15 términos con ejemplo de uso real, no solo traducciones sueltas.',
        'Pronunciación practicada en voz alta al menos 3 veces.',
      ],
    },
  },

  'UNAD-213019': {
    resumen:
      'Produce piezas audiovisuales con nivel comercial dominando encuadres, iluminación de tres puntos, captura de audio limpio, corrección de color y exportación óptima para cada plataforma.',
    subtemas: [
      {
        titulo: 'Composición, planos e iluminación',
        duracion: '14 min',
        explicacion:
          'Una imagen profesional depende mucho más de la **luz y la composición** que de tener una cámara costosa. En composición domina la **regla de tercios** (ubica ojos del sujeto en el tercio superior), el **aire o headroom** (no dejes medio cuadro vacío arriba de la cabeza ni la cortes accidentalmente), el **aire de mirada** y la **profundidad** (separa al sujeto del fondo 1.5–2 metros para lograr desenfoque natural).\n\nEn iluminación, el esquema clásico de **tres puntos** te resuelve el 90% de entrevistas y videos de estudio: **Luz clave (Key Light)** suave a 45° (con difusor o ventana lateral), **Luz de relleno (Fill Light)** más tenue al lado opuesto para controlar sombras, y **Luz de contra/recorte (Back/Rim Light)** detrás del sujeto para separarlo del fondo oscuro.',
        porQueImporta:
          'Conecta directamente con **SENA-C08** (postproducción y calidad audiovisual). Grabar bien iluminado y encuadrado desde el celular o cámara ahorra horas de corrección en DaVinci Resolve y entrega una estética comercial inmediata.',
        ejemploReal: {
          titulo: 'Caso aplicado: Grabar un video profesional en casa con 1 ventana y 1 lámpara',
          descripcion:
            'Te sientas a 45° frente a una ventana con cortina blanca (luz clave suave y gratuita), te alejas 2 metros de la pared trasera, colocas una lámpara cálida discreta al fondo (luz práctica/profundidad) y pones una cartulina blanca al lado opuesto del rostro como rebote suave de relleno.',
        },
        puntosClave: [
          'Luz grande y cercana al sujeto = sombras suaves y favorecedoras; luz pequeña y directa = sombras duras.',
          'Separa al sujeto del fondo para crear profundidad tridimensional y evitar sombras pegadas a la pared.',
          'Varía tamaños de plano con intención: plano general (contexto), plano medio (narración/entrevista), plano detalle (demostración de producto).',
        ],
        recursos: [
          {
            titulo: 'StudioBinder — Guía completa de tipos de planos cinematográficos',
            tipo: 'Guía',
            url: 'https://www.studiobinder.com/blog/ultimate-guide-to-camera-shots/',
          },
          {
            titulo: 'Buscar guías: Esquema de iluminación de 3 puntos para video con bajo presupuesto',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=iluminacion+tres+puntos+video+bajo+presupuesto+ejemplos',
          },
        ],
      },
      {
        titulo: 'Captura de audio limpio',
        duracion: '12 min',
        explicacion:
          'La regla número uno de producción audiovisual es simple: **la distancia del micrófono manda**. Un micrófono económico de solapa (*lavalier*) o USB a 15 cm de la boca suena infinitamente mejor que un micrófono costoso de cámara a 2 metros de distancia.\n\nAntes de grabar sigue un checklist de 60 segundos: (1) apaga ventiladores/aire acondicionado o fuentes de zumbido constante, (2) haz una prueba de 5 segundos con audífonos monitoreando que los picos de voz estén entre **`-12` y `-6 dBFS`** (nunca en rojo `0 dBFS`), (3) graba **10 segundos de silencio del lugar (*room tone*)** para facilitar ediciones y reducción de ruido en postproducción.',
        porQueImporta:
          'Un cliente perdona una cámara sencilla, pero nunca perdona un audio incomprensible. Capturar audio limpio reduce drásticamente el tiempo de edición y eleva la percepción profesional de cualquier reel, entrevista o curso online.',
        ejemploReal: {
          titulo: 'Caso aplicado: Grabar entrevista con celular + micrófono lavalier',
          descripcion:
            'Colocas el micrófono lavalier en el pecho del entrevistado (a un palmo de la boca, evitando roces con chaquetas), activas modo avión en el celular para evitar interferencias, grabas 10s de *room tone* y haces una palmada inicial si grabas audio separado para sincronizar en 1 clic en DaVinci.',
        },
        puntosClave: [
          'Acerca el micrófono a la fuente de voz (15–20 cm) antes de subir la ganancia digital.',
          'Monitorea siempre con audífonos antes de grabar la toma definitiva y apunta a picos entre `-12` y `-6 dBFS`.',
          'Graba 10 segundos de *room tone* (silencio ambiental) en cada locación para parches de edición invisibles.',
        ],
        recursos: [
          {
            titulo: 'RØDE — Guías oficiales de captura de audio y microfonía para video',
            tipo: 'Guía',
            url: 'https://rode.com/en/about/news-info',
          },
          {
            titulo: 'Buscar guías: Cómo grabar audio profesional con micrófono lavalier y evitar clipping',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=como+grabar+audio+limpio+lavalier+niveles+dbfs+room+tone',
          },
        ],
      },
      {
        titulo: 'Edición, color y exportación por plataforma',
        duracion: '14 min',
        explicacion:
          'Un flujo profesional de postproducción sigue un orden estricto para no rehacer trabajo: (1) **Organización y selección** (*ingesta y proxies* si el material es pesado), (2) **Corte narrativo (*A-roll*)** eliminando silencios y muletillas, (3) **Imágenes de apoyo (*B-roll*) y gráficos**, (4) **Mezcla de audio** (voz principal cerca de `-14 LUFS` para YouTube/redes, música de fondo `-22` a `-28 dB` debajo de la voz), (5) **Corrección de color** (balance de blancos, exposición y contraste uniforme entre planos) y *color grading* creativo, y (6) **Exportación específica por plataforma**.\n\nParámetros seguros de exportación actual: contenedor **MP4**, códec **H.264** (o **H.265** para 4K), espacio de color **Rec.709**, audio **AAC 48 kHz / 192–320 kbps**, relación **16:9 (1920×1080)** para YouTube/Web y **9:16 (1080×1920)** para Reels/TikTok/Shorts respetando márgenes seguros donde van los iconos de la app.',
        porQueImporta:
          'Es el núcleo exacto de **SENA-C08**. Entregar archivos con bitrate adecuado, volumen normalizado y sin textos tapados por la interfaz de Instagram o TikTok distingue inmediatamente a un editor comercial confiable.',
        ejemploReal: {
          titulo: 'Caso aplicado: Exportar un mismo comercial para YouTube y Reels',
          descripcion:
            'Versión YouTube: `1920×1080`, `30 fps`, MP4 H.264, `12–16 Mbps`, audio `-14 LUFS`. Versión Reels/Shorts: `1080×1920`, `30 fps`, MP4 H.264, `10–12 Mbps`, manteniendo subtítulos y CTA dentro de la zona segura central (evitando el 20% inferior y la columna derecha de botones).',
        },
        puntosClave: [
          'Edita siempre en orden: narrativa (A-roll) → apoyo (B-roll/gráficos) → mezcla de audio → color → exportación.',
          'Normaliza la mezcla final alrededor de `-14 LUFS` para plataformas web y mantén la música claramente debajo de la voz.',
          'Respeta las zonas seguras de cada plataforma vertical (Reels/TikTok/Shorts) para que ningún texto quede tapado.',
        ],
        recursos: [
          {
            titulo: 'YouTube Help — Configuración oficial recomendada de codificación y bitrate',
            tipo: 'Documentación',
            url: 'https://support.google.com/youtube/answer/1722171?hl=es',
          },
          {
            titulo: 'Blackmagic Design — Entrenamiento oficial gratuito de DaVinci Resolve',
            tipo: 'Documentación',
            url: 'https://www.blackmagicdesign.com/products/davinciresolve/training',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Tienes que grabar una entrevista en una oficina con una sola ventana lateral y una pared blanca atrás. ¿Qué disposición logra mejor imagen sin comprar luces adicionales?',
        opciones: [
          'Sentar a la persona de espaldas a la ventana pegada a la pared.',
          'Ubicar a la persona a ~45° respecto a la ventana (luz clave lateral suave), separarla 1.5–2 m de la pared y usar una superficie blanca al lado opuesto para rellenar sombras.',
          'Apagar todas las luces y subir el ISO de la cámara al máximo.',
          'Poner la cámara mirando directo al techo fluorescente.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'La luz lateral a 45° modela el rostro con volumen natural, la separación del fondo crea profundidad y el rebote suaviza sombras sin ruido de ISO alto.',
        explicacionesOpciones: [
          'De espaldas a la ventana la persona queda en silueta oscura y pegada a la pared pierde profundidad.',
          'Correcto: aplica el principio de tres puntos y profundidad con luz natural controlada.',
          'ISO extremo destruye la imagen con grano digital y pérdida de color.',
          'La luz cenital fluorescente genera sombras duras bajo los ojos ("ojos de mapache").',
        ],
      },
      {
        pregunta:
          'Terminas de editar un Reel vertical (`9:16`) con subtítulos grandes pegados al borde inferior y tu logotipo en la esquina inferior derecha. Al publicarlo en Instagram/TikTok, el cliente se queja de que no se lee nada. ¿Qué falló?',
        opciones: [
          'El códec de audio AAC.',
          'No respetar las zonas seguras (*safe zones*) de las plataformas verticales, donde la descripción y los botones de like/comentarios tapan el tercio inferior y borde derecho.',
          'Exportar a 30 cuadros por segundo.',
          'Usar el espacio de color Rec.709.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'En formatos `9:16`, los textos y elementos gráficos clave deben mantenerse en la zona segura central para no quedar cubiertos por la UI de la app.',
        explicacionesOpciones: [
          'El audio no tapa subtítulos visuales.',
          'Correcto: usar una plantilla de zonas seguras en edición previene este error al 100%.',
          '30 fps es totalmente estándar para redes sociales.',
          'Rec.709 es el espacio de color estándar correcto para web.',
        ],
      },
      {
        pregunta:
          'En un flujo ordenado de postproducción, ¿por qué conviene hacer el corte narrativo (*A-roll*) ANTES de dedicar horas a corregir color y añadir motion graphics?',
        opciones: [
          'Porque DaVinci Resolve no permite corregir color al principio.',
          'Porque así no pierdes tiempo coloreando ni animando planos que luego vas a recortar o eliminar del montaje final.',
          'Porque el color borra los cortes del video.',
          'Solo aplica para películas de cine de 2 horas.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Cerrar primero la historia y el ritmo (*picture lock*) asegura que cada minuto invertido en audio, gráficos y color vaya únicamente a los planos definitivos.',
        explicacionesOpciones: [
          'El software técnicamente lo permite, pero destruye tu productividad.',
          'Correcto: es el orden estándar de la industria para evitar retrabajo.',
          'El color no borra cortes; simplemente desperdicias esfuerzo en descartes.',
          'Aplica incluso más en videos cortos comerciales con tiempos ajustados.',
        ],
      },
      {
        pregunta:
          '¿Para qué sirve grabar 10 segundos de silencio ambiental (*room tone*) en la misma habitación donde grabas una entrevista?',
        opciones: [
          'Para llenar el final del video con pantalla negra.',
          'Para cubrir huecos entre cortes de voz sin saltos bruscos de silencio digital y entrenar filtros de reducción de ruido.',
          'Para aumentar el peso del archivo MP4.',
          'No tiene ninguna utilidad en edición moderna.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'El silencio absoluto digital (`-∞ dB`) en medio de una entrevista se nota como un corte roto; el *room tone* mantiene una cama sonora natural y sirve de perfil para limpieza de ruido.',
        explicacionesOpciones: [
          'No se usa para alargar el video en negro.',
          'Correcto: es un hábito clave de producción audiovisual profesional.',
          'El objetivo es limpieza sonora, no peso de archivo.',
          'Sigue siendo indispensable incluso con herramientas modernas de limpieza de audio.',
        ],
      },
    ],
    microReto: {
      titulo: 'Cápsula audiovisual comercial de 30s grabada, mezclada y exportada',
      tiempoEstimado: '45–60 min',
      objetivo:
        'Producir una pieza real de 30 segundos (puede ser el guion que diseñaste en el módulo anterior) aplicando iluminación controlada, audio limpio y exportación correcta.',
      entregable:
        'Enlace a video MP4 en Google Drive, YouTube oculto o Behance (`1080p`, H.264, Rec.709, audio nivelado).',
      pasos: [
        'Prepara tu set con luz lateral suave (ventana o lámpara difusa), separación del fondo y encuadre por regla de tercios.',
        'Graba la voz con micrófono cercano (picos entre `-12` y `-6 dBFS`) + 10 segundos de *room tone* + 3 planos de apoyo (*B-roll*).',
        'Edita en orden: corte limpio de A-roll → B-roll → mezcla (voz protagonista y música suave debajo) → corrección básica de exposición y balance de blancos.',
        'Exporta en MP4 H.264 respetando zonas seguras (16:9 o 9:16), súbelo y pega el enlace abajo.',
      ],
      criteriosCalidad: [
        'Rostro/sujeto bien expuesto, encuadrado con aire adecuado y separado del fondo.',
        'Voz clara, sin clipping (`< 0 dBFS`) y música sin competir con la locución.',
        'Balance de color consistente entre planos sin cambios bruscos de tono.',
        'Exportación limpia en MP4 H.264 con textos dentro de la zona segura.',
      ],
    },
  },

  'UNAD-900002': {
    resumen:
      'Comunica procesos de trabajo en pasado y presente, redacta mensajes y correos breves a clientes internacionales y lee documentación técnica real con seguridad.',
    subtemas: [
      {
        titulo: 'Descripción de procesos de trabajo',
        duracion: '12 min',
        explicacion:
          'En nivel A2 pasas de presentarte a **explicar cómo trabajas y qué hiciste**. Para describir un proceso multimedia en una entrevista, un README o un *daily stand-up* remoto, usa conectores de secuencia claros: **First → Next / Then → After that → Finally**.\n\nPara reportar avances ya realizados usa pasado simple con verbos frecuentes en tecnología: *designed, created, updated, fixed, tested, exported, deployed*. Por ejemplo: *"First, I designed the wireframe in Figma. Then, I built the responsive layout. Finally, I tested it on mobile and deployed it to Vercel."*',
        porQueImporta:
          'En equipos remotos (y en entrevistas junior internacionales), te preguntarán constantemente *"Walk me through your project"* o *"What did you work on yesterday?"*. Dominar esta secuencia en 4–5 frases te permite defender tu portafolio en inglés con claridad.',
        ejemploReal: {
          titulo: 'Caso aplicado: Explicar tu flujo en un stand-up remoto de 30 segundos',
          descripcion:
            '"Yesterday, I finished the dark mode styles and fixed the mobile filter bar. Today, I am building the interactive quiz step. No blockers right now." (3 frases concretas: ayer, hoy, bloqueos).',
        },
        puntosClave: [
          'Usa conectores de secuencia (*First, Next, Then, After that, Finally*) para explicar cualquier flujo técnico.',
          'Domina los verbos de acción en pasado más usados en portafolio (*built, designed, edited, fixed, tested, deployed*).',
          'En reuniones diarias remotas sigue siempre el patrón: *Yesterday I... / Today I am... / Blockers...*.',
        ],
        recursos: [
          {
            titulo: 'British Council LearnEnglish — Nivel A2 (pre-intermedio)',
            tipo: 'Guía',
            url: 'https://learnenglish.britishcouncil.org/skills/reading/a2-reading',
          },
          {
            titulo: 'Buscar guías: Frases útiles en inglés para daily stand-up y explicar proyectos',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=english+phrases+for+daily+standup+and+presenting+projects+developers',
          },
        ],
      },
      {
        titulo: 'Mensajes y correos breves a clientes',
        duracion: '12 min',
        explicacion:
          'Escribir correos y mensajes profesionales en inglés A2 no requiere vocabulario rebuscado: el inglés de negocios moderno valora la brevedad y la cortesía directa. Usa una plantilla fija de 4 bloques:\n\n1. **Saludo**: *"Hi [Name], hope you’re doing well."*\n2. **Propósito inmediato**: *"Here is the updated version of the video / landing page: [link]."*\n3. **Resumen corto + acción solicitada**: *"I updated the colors and fixed the mobile menu. Please let me know if you have any feedback by Thursday."*\n4. **Cierre**: *"Best regards, [Tu Nombre]."*',
        porQueImporta:
          'Conecta directamente con **SENA-C02** y el trabajo freelance internacional (Upwork, clientes directos en EE. UU./Europa). Un correo claro, sin errores graves y con llamado a la acción proyecta confianza inmediata.',
        ejemploReal: {
          titulo: 'Caso aplicado: Enviar entrega y confirmar cambios en inglés',
          descripcion:
            'Subject: `Updated Video Draft v2 — Brand Campaign`\n\n"Hi Sarah,\n\nHere is the second draft with the new subtitles and cleaner audio: [Link].\n\nPlease review it and let me know if everything looks good to export the final version.\n\nBest regards,\n[Tu Nombre]"',
        },
        puntosClave: [
          'Usa asuntos descriptivos (`Project Name — Draft v2 / Question about X`) en vez de `"Hello"` o `"Update"`.',
          'Aprende fórmulas corteses clave: *"Could you please confirm...?"*, *"Please let me know..."*, *"Thanks for the feedback!"*.',
          'Revisa siempre tus correos antes de enviar (ortografía, enlace funcionando y tono cordial).',
        ],
        recursos: [
          {
            titulo: 'British Council — Cómo escribir correos profesionales breves en inglés',
            tipo: 'Guía',
            url: 'https://learnenglish.britishcouncil.org/business-english/english-for-emails',
          },
          {
            titulo: 'LanguageTool — Corrector gratuito de gramática y estilo en inglés y español',
            tipo: 'Referencia',
            url: 'https://languagetool.org/',
          },
        ],
      },
      {
        titulo: 'Lectura de documentación básica',
        duracion: '12 min',
        explicacion:
          'Leer documentación oficial en inglés (MDN, React, Tailwind, DaVinci manual, Unity docs) es una habilidad de escaneo (*skimming & scanning*), no de lectura de novela. No necesitas traducir cada palabra: busca primero los subtítulos clave (**Syntax**, **Parameters**, **Return value**, **Example**, **Warning / Note**), lee el bloque de código de ejemplo y luego confirma las notas de advertencia (*Deprecated*, *Required*, *Optional*, *Default*).\n\nEn pocas semanas notarás que los mismos 80 términos estructurales se repiten en toda la documentación de la industria.',
        porQueImporta:
          'Las versiones nuevas de librerías y motores salen siempre documentadas primero en inglés. Leer docs directamente te libera de esperar traducciones o tutoriales desactualizados y acelera tu avance en los Niveles 2, 3 y 4.',
        ejemploReal: {
          titulo: 'Caso aplicado: Leer una advertencia clave en documentación',
          descripcion:
            'Al consultar una API ves: *"Warning: This feature is deprecated. Use `fetch()` instead. Optional parameter: `signal` (defaults to `undefined`)."* Sin diccionario ya sabes 3 hechos críticos: está obsoleta, debes usar `fetch()` en su lugar y `signal` es opcional.',
        },
        puntosClave: [
          'Aplica lectura por escaneo: primero *Example* y *Parameters*, luego *Notes/Warnings*.',
          'Memoriza palabras clave de docs: *deprecated* (obsoleto), *required* (obligatorio), *optional*, *default* (por defecto), *returns* (devuelve), *throws* (lanza error).',
          'Consulta la documentación original en inglés antes de traducir la página completa para entrenar tu ojo técnico.',
        ],
        recursos: [
          {
            titulo: 'MDN Web Docs (English) — Referencia estándar para practicar lectura técnica',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/en-US/',
          },
          {
            titulo: 'GitHub Docs (English) — Documentación técnica clara y bien estructurada',
            tipo: 'Documentación',
            url: 'https://docs.github.com/en',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Al leer la documentación en inglés de una librería web encuentras este aviso: *"Note: The `oldMethod()` function is deprecated and will be removed in v5. Use `newMethod()` instead."* ¿Qué debes hacer?',
        opciones: [
          'Usar `oldMethod()` porque significa "recomendado".',
          'Usar `newMethod()`, ya que `oldMethod()` está obsoleto (*deprecated*) y será eliminado en la versión 5.',
          'Instalar la versión 1 de la librería.',
          'Ignorar el aviso porque "removed" significa mejorado.',
        ],
        correcta: 1,
        explicacionCorrecta:
          '*Deprecated* indica que una función está en desuso/obsoleta y *instead* señala el reemplazo recomendado (`newMethod()`).',
        explicacionesOpciones: [
          '*Deprecated* significa obsoleto, justo lo contrario a recomendado.',
          'Correcto: leer bien estos avisos evita construir sobre funciones que dejarán de existir.',
          'Retroceder a v1 introduce vulnerabilidades y pierde soporte.',
          '*Removed* significa eliminado.',
        ],
      },
      {
        pregunta:
          'Necesitas enviar a un cliente extranjero la segunda versión de un diseño y pedirle confirmación antes del jueves. ¿Cuál mensaje suena más claro y profesional en inglés A2?',
        opciones: [
          '"Hi, look link, tell me yes or no fast."',
          '"Hi Alex, here is v2 of the landing page with the updated colors: [link]. Please let me know if you have any feedback by Thursday. Best regards."',
          '"Dear Sir, I write you for to send the thing of yesterday."',
          'Enviar únicamente la URL sin saludo ni explicación.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Es breve, cordial, dice exactamente qué cambió, incluye el enlace y define una fecha clara de revisión.',
        explicacionesOpciones: [
          'Suena brusco y descuidado.',
          'Correcto: tono natural de negocios remotos con acción clara.',
          'Contiene calcos literales del español (`for to send`, `the thing`).',
          'Un enlace sin contexto confunde al cliente sobre qué debe revisar.',
        ],
      },
      {
        pregunta:
          'En una entrevista técnica te piden describir cómo construiste tu último proyecto. ¿Cuál secuencia de conectores y verbos en pasado está mejor formulada?',
        opciones: [
          '"First, I designed the layout in Figma. Then, I built the site with React. Finally, I tested it on mobile and deployed it on Vercel."',
          '"First, I design yesterday. After, I building. Final, I put internet."',
          '"Before, I will deployed the Figma."',
          '"I did nothing, only code."',
        ],
        correcta: 0,
        explicacionCorrecta:
          'Combina conectores lógicos (`First → Then → Finally`) con verbos en pasado simple correctos (`designed, built, tested, deployed`).',
        explicacionesOpciones: [
          'Correcto: clara, cronológica y con vocabulario real de la industria.',
          'Mezcla tiempos verbales incorrectos y frases incompletas.',
          '`will deployed` es gramaticalmente inválido.',
          'No describe tu proceso de trabajo ni tu valor.',
        ],
      },
      {
        pregunta:
          'En la referencia de una función lees: *"Parameters: `url` (string, required), `timeout` (number, optional, default: 5000)."* ¿Qué ocurre si llamas la función pasando únicamente `url`?',
        opciones: [
          'Falla obligatoriamente porque faltó `timeout`.',
          'Funciona normalmente y `timeout` toma automáticamente el valor por defecto `5000`.',
          '`url` se convierte automáticamente en el número `5000`.',
          'Borra la URL enviada.',
        ],
        correcta: 1,
        explicacionCorrecta:
          '*Required* indica obligatorio (`url`); *optional* con *default: 5000* significa que puedes omitir `timeout` y usará `5000` automáticamente.',
        explicacionesOpciones: [
          '`timeout` está marcado explícitamente como *optional*.',
          'Correcto: interpretar *required / optional / default* te permite usar cualquier API o librería con seguridad.',
          'Cada parámetro mantiene su propio tipo y valor.',
          'No altera el valor de `url`.',
        ],
      },
    ],
    microReto: {
      titulo: 'Mini caso de estudio + correo de entrega en inglés A2',
      tiempoEstimado: '30 min',
      objetivo:
        'Escribir un párrafo describiendo el proceso real de un proyecto tuyo en pasado (`First / Then / Finally`) y un correo modelo de entrega en inglés listos para usar con clientes.',
      entregable:
        'Documento en Notion/Docs o sección `English Summary` en el README de uno de tus repositorios de GitHub.',
      pasos: [
        'Describe en 4–5 frases en inglés cómo realizaste un proyecto (o un micro-reto del Nivel 0/1) usando `First, Then, After that, Finally` y verbos en pasado.',
        'Redacta 1 correo breve de entrega de borrador (*Draft v1*) pidiendo *feedback* con fecha límite clara.',
        'Abre una página de documentación oficial en inglés (ej. MDN `fetch` o `Array.prototype.filter`) y anota 3 datos extraídos sin usar traductor completo (ej. parámetros requeridos, opcionales y valor de retorno).',
        'Revisa tu texto con LanguageTool para pulir detalles y guarda el enlace abajo.',
      ],
      criteriosCalidad: [
        'Usa correctamente conectores de secuencia y pasado simple en la descripción del proceso.',
        'El correo tiene asunto claro, saludo, enlace/contexto, fecha de feedback y despedida.',
        'Demuestra extracción real de parámetros/notas desde documentación en inglés.',
        'Sin calcos literales confusos del español.',
      ],
    },
  },
}
