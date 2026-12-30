// Contenido didáctico detallado — Nivel 1 (Producción Multimedia Comercial), Módulos 1 a 4
// Claves indexadas por el id oficial del módulo en src/data/curriculum.json

export const NIVEL_1_BLOQUE_A = {
  'UNAD-202446763': {
    resumen:
      'Aterriza límites, derivadas e integrales al mundo multimedia: controla curvas de aceleración en animación, transiciones suaves sin saltos y física acumulativa en gráficos interactivos.',
    subtemas: [
      {
        titulo: 'Límites y continuidad',
        duracion: '13 min',
        explicacion:
          'Un **límite** describe a qué valor se acerca una función cuando su entrada se aproxima a un punto específico, aunque justo en ese punto haya una restricción (como una división entre cero). Una función es **continua** cuando su trazo no tiene saltos bruscos ni huecos: si mueves el valor de entrada un poco, la salida también cambia suavemente.\n\nEn animación, audio y gráficos por computador, la continuidad determina si una transición se siente orgánica o "rota". Un salto discontinuo en posición hace que un objeto teletransporte un frame; una discontinuidad en una onda de audio produce un molesto *clic* o *pop* audible al hacer un corte sin fade.',
        porQueImporta:
          'Mientras en el SENA aplicas transiciones y fundidos de forma visual en línea de tiempo, el Cálculo de la UNAD te explica matemáticamente por qué ocurren artefactos visuales o clics de audio y cómo diseñar curvas continuas (C0, C1, C2) en CSS, After Effects, DaVinci Fusion o motores 3D.',
        ejemploReal: {
          titulo: 'Caso aplicado: Eliminar "clics" de audio y saltos en un bucle de animación',
          descripcion:
            'Al cortar un clip de voz en DaVinci Resolve justo cuando la onda está lejos de `0 dB`, creas una discontinuidad vertical que suena como un chasquido. Aplicar un micro-crossfade de 3 frames fuerza continuidad en el punto de unión; lo mismo pasa en un loop de animación cuando igualas el primer y el último keyframe.',
        },
        puntosClave: [
          'Continuidad significa cero saltos repentinos: cambios pequeños en entrada producen cambios pequeños en salida.',
          'El límite permite analizar comportamientos extremos (ej. cuando la distancia tiende a 0 en iluminación o física) sin colapsar el cálculo.',
          'En multimedia, cuidar continuidad evita chasquidos en audio, parpadeos en color y saltos mecánicos en loops.',
        ],
        recursos: [
          {
            titulo: 'Khan Academy — Límites y continuidad explicados visualmente',
            tipo: 'Guía',
            url: 'https://es.khanacademy.org/math/differential-calculus/dc-limits',
          },
          {
            titulo: '3Blue1Brown — La esencia del cálculo (visualización intuitiva)',
            tipo: 'Video',
            url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr',
          },
        ],
      },
      {
        titulo: 'Derivadas (razón de cambio y curvas de animación)',
        duracion: '14 min',
        explicacion:
          'La **derivada** mide la razón de cambio instantánea de una variable respecto a otra: gráficamente, es la **pendiente** de la curva en cada instante. Si tienes la posición de un elemento en función del tiempo `p(t)`, su primera derivada es la **velocidad** `v(t)` y su segunda derivada es la **aceleración** `a(t)`.\n\nEn el editor de curvas (*Graph Editor* / *Spline Editor*) de DaVinci Resolve, After Effects o en CSS `cubic-bezier(...)`, estás manipulando derivadas directamente: una curva plana al inicio y al final (`ease-in-out`) significa pendiente cercana a 0 (velocidad inicial y final suaves), mientras que una pendiente empinada en el centro produce un movimiento rápido y enérgico.',
        porQueImporta:
          'La diferencia entre un motion graphics amateur (movimiento lineal robótico con derivada constante) y una pieza comercial de agencia está en el dominio del Graph Editor. Entender derivadas te da control preciso sobre el *easing*, la sensibilidad de scroll y el ajuste fino de keyframes.',
        ejemploReal: {
          titulo: 'Caso aplicado: Leer una curva ease-out en CSS y DaVinci Fusion',
          descripcion:
            'Una tarjeta entra en pantalla con `cubic-bezier(0.16, 1, 0.3, 1)`. Al inicio la pendiente es muy pronunciada (derivada alta → arranque ágil y responsivo); hacia el final la curva se aplana (derivada → 0 → frenado suave sin golpe brusco). Si la curva sobrepasa 1 y baja, la derivada cambia de signo produciendo un rebote (*overshoot*).',
        },
        puntosClave: [
          'Derivada = pendiente instantánea = velocidad de cambio en un instante exacto.',
          'Movimiento lineal tiene derivada constante (se siente rígido); *ease-in-out* arranca y frena con derivada 0 (se siente orgánico).',
          'Cuando la derivada pasa por cero y cambia de signo, encuentras máximos, mínimos o puntos de rebote en una trayectoria.',
        ],
        recursos: [
          {
            titulo: 'easings.net — Catálogo visual de curvas de aceleración y sus funciones',
            tipo: 'Referencia',
            url: 'https://easings.net/es',
          },
          {
            titulo: 'MDN — Funciones de temporización CSS (cubic-bezier)',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/CSS/easing-function',
          },
        ],
      },
      {
        titulo: 'Integrales básicas',
        duracion: '13 min',
        explicacion:
          'Si la derivada divide un movimiento para medir su velocidad instantánea, la **integral** hace el proceso inverso: **acumula** cambios pequeños a lo largo de un intervalo (gráficamente, el área bajo la curva). Si conoces la velocidad de una partícula o de una cámara en cada frame `v(t)`, integrar esa velocidad a lo largo del tiempo te da el desplazamiento total recorrido.\n\nEn programación de videojuegos y simulaciones en tiempo real, el computador aproxima integrales paso a paso en cada frame usando el tiempo transcurrido `dt` (*delta time*): `velocidad += aceleracion * dt` y `posicion += velocidad * dt` (integración de Euler).',
        porQueImporta:
          'En producción comercial y desarrollo interactivo, entender acumulación te sirve tanto para programar físicas independientes de los FPS (que un juego vaya igual a 60 Hz y a 144 Hz) como para entender métricas acumuladas de energía de audio (LUFS) y curvas de respuesta en renderizado.',
        ejemploReal: {
          titulo: 'Caso aplicado: Movimiento suave independiente de los FPS con delta time',
          descripcion:
            'Si mueves un objeto sumando `x += 5` en cada frame, en un monitor de 120 FPS correrá al doble de velocidad que en uno de 60 FPS. Al integrar usando `dt` (segundos entre frames): `x += velocidadPxPorSeg * dt`, la suma acumulada al cabo de 1 segundo es exactamente la misma sin importar los FPS.',
        },
        puntosClave: [
          'La integral acumula tasas de cambio a lo largo de un intervalo y equivale al área bajo la curva.',
          'Derivación e integración son operaciones inversas (Teorema Fundamental del Cálculo).',
          'Multiplicar por `deltaTime` en cada frame es la aplicación numérica directa de la integral en animaciones y videojuegos.',
        ],
        recursos: [
          {
            titulo: 'Khan Academy — Introducción a integrales y área bajo la curva',
            tipo: 'Guía',
            url: 'https://es.khanacademy.org/math/integral-calculus',
          },
          {
            titulo: 'Desmos — Visualizador interactivo de derivadas e integrales',
            tipo: 'Referencia',
            url: 'https://www.desmos.com/calculator?lang=es',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'En el editor de curvas (*Spline/Graph Editor*) de un título animado, la línea que conecta dos keyframes de posición es completamente recta e inclinada. ¿Qué indica su derivada y cómo se verá la animación?',
        opciones: [
          'Derivada igual a cero; el texto no se moverá.',
          'Derivada constante; el texto se moverá a velocidad fija con arranque y frenado bruscos (aspecto mecánico/robótico).',
          'Derivada infinita; el texto desaparecerá del lienzo.',
          'Derivada oscilante; el texto rebotará 3 veces.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Una línea recta tiene pendiente (derivada) constante, es decir, velocidad fija sin aceleración ni desaceleración progresiva.',
        explicacionesOpciones: [
          'Derivada cero corresponde a una línea horizontal (sin cambio de posición).',
          'Correcto: sin suavizado de curva (*easing*), el cambio de velocidad en el primer y último frame es abrupto.',
          'Una línea inclinada finita tiene derivada finita y bien definida.',
          'El rebote requiere que la curva cambie de pendiente e incluso cambie de signo.',
        ],
      },
      {
        pregunta:
          'Al editar una entrevista en video haces un corte seco en medio de un ambiente con sonido y aparece un chasquido ("pop") exacto en el punto de edición. ¿Qué concepto matemático explica ese artefacto y cómo se evita?',
        opciones: [
          'Una discontinuidad brusca en la amplitud de la señal de audio; se corrige aplicando un micro-fade/crossfade que suavice la transición.',
          'Un exceso de integrales en el archivo MP4; se corrige subiendo el volumen.',
          'Una falta de resolución 4K en el video.',
          'Es inevitable en todos los editores digitales.',
        ],
        correcta: 0,
        explicacionCorrecta:
          'Un salto vertical instantáneo en la onda de audio rompe la continuidad y el altavoz lo reproduce como un clic; un fundido corto restaura continuidad.',
        explicacionesOpciones: [
          'Correcto: restaurar continuidad en el empalme elimina los clics audibles al instante.',
          'Subir el volumen amplifica el chasquido en lugar de eliminarlo.',
          'La resolución de video no causa clics en la forma de onda de audio.',
          'Los micro-crossfades (2–4 frames) eliminan el chasquido de forma limpia.',
        ],
      },
      {
        pregunta:
          'Un menú deslizable en tu web usa una curva `ease-out` (pendiente muy alta al principio que se aplana hasta 0 al final). ¿Por qué se siente más ágil y agradable para el usuario?',
        opciones: [
          'Porque tarda 4 segundos en empezar a moverse.',
          'Porque responde con alta velocidad inicial (sensación inmediata al clic) y desacelera suavemente hasta detenerse sin golpe visual.',
          'Porque elimina todos los frames intermedios.',
          'Porque consume 10 veces más GPU.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Una derivada alta en `t = 0` da feedback instantáneo y tender a derivada `0` al final aporta naturalidad física.',
        explicacionesOpciones: [
          'Eso sería un `ease-in` largo, que hace sentir la interfaz lenta y pesada.',
          'Correcto: `ease-out` es la curva preferida para entradas de elementos UI.',
          'El navegador interpola todos los frames suavemente.',
          'El costo de cómputo de una curva Bézier en CSS es prácticamente nulo.',
        ],
      },
      {
        pregunta:
          'Programas un banner animado en Canvas sumando `x = x + 3` en cada `requestAnimationFrame`. En tu PC de 60 Hz se ve bien, pero en el monitor de 144 Hz del cliente pasa volando. ¿Cómo lo resuelves aplicando integración numérica?',
        opciones: [
          'Cambiando el `3` por `1` hasta que se vea bien solo en 144 Hz.',
          'Definiendo una velocidad en píxeles por segundo y acumulando `x += velocidad * deltaTime` en cada frame.',
          'Pausando el navegador cada medio segundo.',
          'Exportando la página como imagen estática.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Integrar la velocidad multiplicándola por `deltaTime` (duración real de cada frame) garantiza el mismo desplazamiento total por segundo en cualquier tasa de refresco.',
        explicacionesOpciones: [
          'Ajustarlo solo para 144 Hz lo dejaría lentísimo en monitores de 60 Hz.',
          'Correcto: es el estándar de animación y motores de juegos para independencia de FPS.',
          'Pausar el render genera tirones visibles.',
          'Perderías completamente la interactividad.',
        ],
      },
    ],
    microReto: {
      titulo: 'Comparador visual de curvas de aceleración (Easing Lab)',
      tiempoEstimado: '35 min',
      objetivo:
        'Demostrar de forma visual cómo la derivada (pendiente de la curva) transforma la sensación de calidad de un componente UI o motion graphics.',
      entregable:
        'Pen en CodePen, prototipo en Figma o gráfica en Desmos comparando 3 curvas (`linear`, `ease-out`, `ease-in-out`) sobre la misma tarjeta animada.',
      pasos: [
        'Crea 3 tarjetas o barras idénticas que recorran la misma distancia en exactamente `600ms`.',
        'Asigna `linear` a la 1ª, `cubic-bezier(0.16, 1, 0.3, 1)` (`ease-out`) a la 2ª y `cubic-bezier(0.65, 0, 0.35, 1)` (`ease-in-out`) a la 3ª.',
        'Grafica brevemente en Desmos o anota dónde es máxima la pendiente (velocidad) y dónde tiende a cero en cada curva.',
        'Documenta en 3 líneas cuándo usarías cada curva en un proyecto comercial y guarda el enlace abajo.',
      ],
      criteriosCalidad: [
        'Las 3 animaciones comparten exactamente la misma duración y distancia para comparación justa.',
        'Identifica correctamente dónde ocurre la mayor velocidad (pendiente máxima).',
        'Explica en lenguaje claro por qué `ease-out` funciona mejor para entradas de interfaz.',
        'Enlace reproducible o notas claras listas para portafolio.',
      ],
    },
  },

  'UNAD-100413': {
    resumen:
      'Aplica leyes de movimiento, peso, inercia, impulsos y acústica básica para que tus animaciones 2D/3D, videojuegos y mezclas de audio se sientan creíbles y profesionales.',
    subtemas: [
      {
        titulo: 'Cinemática y dinámica (movimiento realista)',
        duracion: '13 min',
        explicacion:
          'La **cinemática** describe cómo se mueve un objeto (posición, velocidad, aceleración y trayectorias parabólicas bajo gravedad `g ≈ 9.8 m/s²`), mientras que la **dinámica** explica *por qué* se mueve a partir de fuerzas y masa (`F = m · a`, leyes de Newton).\n\nUn objeto pesado tiene mayor **inercia**: tarda más en arrancar y cuesta más frenarlo; un objeto liviano acelera rápido y la fricción del aire lo frena pronto. En animación 2D/3D y UI (*spring physics*), respetar masa, gravedad y fricción es lo que convence al ojo humano en una fracción de segundo.',
        porQueImporta:
          'Incluso si animas a mano (sin motor físico), el espectador detecta de inmediato cuando un salto o caída "flota raro". Conectar la física de la UNAD con la animación práctica del SENA te permite dirigir movimientos creíbles tanto en DaVinci/After Effects como en motores como Unity o Framer Motion.',
        ejemploReal: {
          titulo: 'Caso aplicado: Diferenciar una bola de boliche de un globo en 2 segundos',
          descripcion:
            'Ambas caen desde la misma altura en pantalla. La bola de boliche acelera con gravedad fuerte, cae en pocos frames y rebota apenas un 10% con golpe seco; el globo cae lento por la resistencia del aire, deriva lateralmente y se desacelera suavemente al tocar el suelo.',
        },
        puntosClave: [
          'La gravedad produce aceleración constante hacia abajo (trayectoria parabólica en saltos y lanzamientos).',
          'La masa y la inercia comunican peso visual: objetos pesados arrancan y frenan más lento que objetos ligeros.',
          'La fricción/amortiguamiento (*damping*) evita que los movimientos oscilen eternamente y los hace naturales.',
        ],
        recursos: [
          {
            titulo: 'Khan Academy — Cinemática y leyes de Newton en español',
            tipo: 'Guía',
            url: 'https://es.khanacademy.org/science/physics/one-dimensional-motion',
          },
          {
            titulo: 'Josh Comeau — Guía interactiva de física de resortes (Springs) para UI',
            tipo: 'Guía',
            url: 'https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/',
          },
        ],
      },
      {
        titulo: 'Energía e impulsos',
        duracion: '12 min',
        explicacion:
          'La **energía cinética** (asociada al movimiento) y la **energía potencial** (asociada a la altura o a un resorte comprimido) se transforman constantemente entre sí. En cada rebote contra el suelo, parte de esa energía se disipa en calor y sonido según el **coeficiente de restitución**: por eso cada rebote alcanza menor altura que el anterior hasta quedar en reposo.\n\nUn **impulso** (`J = F · Δt`) es una fuerza aplicada durante un tiempo muy breve, como un salto, un golpe o el toque del dedo sobre una tarjeta deslizable (*swipe*).',
        porQueImporta:
          'Entender conservación y pérdida de energía evita animaciones "infinitas" o artificiales, y te prepara para configurar materiales físicos (rebotes, colisiones, impulsos de salto) en juegos 2D/3D y microinteracciones táctiles en móvil.',
        ejemploReal: {
          titulo: 'Caso aplicado: Scroll con inercia y rebote en móvil',
          descripcion:
            'Al deslizar el dedo rápido en un carrusel móvil aplicas un impulso inicial (energía cinética proporcional a la velocidad del gesto). Al soltar, la fricción disipa esa energía progresivamente hasta detenerse con suavidad en la tarjeta más cercana.',
        },
        puntosClave: [
          'En un rebote real, la energía disminuye en cada impacto: cada arco es más bajo y dura menos que el anterior.',
          'Impulso = cambio brusco de momento en un instante corto (saltos, impactos, gestos *swipe*).',
          'Ajustar elasticidad (restitución) y amortiguamiento define la "personalidad" táctil de un producto digital.',
        ],
        recursos: [
          {
            titulo: 'Khan Academy — Trabajo, energía e impulso',
            tipo: 'Guía',
            url: 'https://es.khanacademy.org/science/physics/work-and-energy',
          },
          {
            titulo: 'Buscar guías: Física del rebote y conservación de energía en animación',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=fisica+rebote+pelota+animacion+energia+arcos',
          },
        ],
      },
      {
        titulo: 'Ondas y acústica básica',
        duracion: '13 min',
        explicacion:
          'El sonido es una onda mecánica de presión que viaja por el aire. Sus tres propiedades clave para producción audiovisual son: **frecuencia** (medida en Hercios `Hz`, define graves 20–250 Hz, medios 250–4000 Hz donde vive la claridad de la voz humana, y agudos 4–20 kHz), **amplitud** (volumen/energía medida en decibelios `dBFS` en digital, donde `0 dBFS` es el techo máximo antes de distorsionar por *clipping*), y **reflexiones/reverberación** (rebotes de la onda contra paredes duras que generan eco).\n\nAdemás, los humanos toleran un video con resolución media, pero abandonan en segundos un video con audio saturado, eco molesto o ruido de fondo.',
        porQueImporta:
          'Conecta directamente con **Producción Audiovisual** y **DaVinci Resolve (SENA-C08)**. Entender frecuencias te permite ecualizar una voz limpiando retumbes graves (< 80 Hz) y bajar la música en las frecuencias medias donde habla el locutor para que todo suene de estudio.',
        ejemploReal: {
          titulo: 'Caso aplicado: Limpiar una grabación casera sin cabina profesional',
          descripcion:
            'Grabas tu voz cerca del micrófono (15 cm) rodeado de superficies blandas (cortinas, ropa o cama que absorben reflexiones en vez de paredes vacías). En postproducción aplicas filtro pasa-altos a `80 Hz` (elimina vibración del escritorio/ventilador) y ajustas picos de voz entre `-12` y `-6 dBFS` para cero distorsión.',
        },
        puntosClave: [
          'En audio digital, pasar de `0 dBFS` recorta la onda (*clipping*) y produce distorsión irreversible.',
          'La inteligibilidad de la voz vive en los medios (1–4 kHz); un filtro pasa-altos (~80 Hz) limpia ruidos graves sin afectar la voz.',
          'Controlar reflexiones acústicas en la habitación al grabar siempre supera a intentar "arreglar el eco" en edición.',
        ],
        recursos: [
          {
            titulo: 'Adobe / Guías de audio — Fundamentos de frecuencia, decibelios y acústica',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=acustica+basica+frecuencias+voz+decibelios+dbfs+produccion+audiovisual',
          },
          {
            titulo: 'MDN — Web Audio API: conceptos de ondas y frecuencias en web',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/API/Web_Audio_API',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'En una animación 2D de una pelota de tenis cayendo al suelo, el animador hace que todos los rebotes alcancen exactamente la misma altura y duren lo mismo. ¿Qué ley física está rompiendo y por qué se siente artificial?',
        opciones: [
          'Está rompiendo la pérdida progresiva de energía (disipación/restitución < 1): sin una fuerza externa nueva, cada rebote debe ser más bajo y corto.',
          'Está rompiendo la velocidad de la luz.',
          'No rompe nada; todas las pelotas reales rebotan infinitamente igual.',
          'El único problema es el color de la pelota.',
        ],
        correcta: 0,
        explicacionCorrecta:
          'En cada choque contra el suelo se pierde parte de la energía mecánica en deformación y sonido, reduciendo la altura y duración de cada arco sucesivo.',
        explicacionesOpciones: [
          'Correcto: reducir altura y tiempo en cada rebote transmite gravedad y realismo inmediato.',
          'No tiene relación con física relativista.',
          'Ningún objeto real conserva el 100% de energía al rebotar sin impulso adicional.',
          'El problema es puramente de física del movimiento.',
        ],
      },
      {
        pregunta:
          'Durante la grabación de una locución para un video comercial, el medidor digital golpea repetidamente `0 dBFS` (zona roja) y el audio suena rasposo. ¿Qué ocurrió?',
        opciones: [
          'El archivo se grabó en estéreo en vez de mono.',
          'Ocurrió *clipping* digital: la amplitud de la onda superó el límite `0 dBFS` y sus crestas fueron recortadas generando distorsión.',
          'Faltó activar la corrección de color.',
          'La frecuencia de la voz bajó a 20 Hz.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'En audio digital `0 dBFS` es el máximo absoluto; grabar con margen (*headroom*, picos entre `-12` y `-6 dBFS`) evita el recorte irreversible.',
        explicacionesOpciones: [
          'El formato estéreo/mono no provoca saturación roja por sí mismo.',
          'Correcto: bajar la ganancia del micrófono antes de grabar es la única solución limpia contra el *clipping*.',
          'La corrección de color no afecta los niveles de audio.',
          '20 Hz es subgrave inaudible para voz humana normal, no la causa del recorte.',
        ],
      },
      {
        pregunta:
          'Grabaste un tutorial en una habitación vacía con piso de baldosa y paredes lisas, y la voz suena "como dentro de un baño". ¿Qué fenómeno acústico lo causa y cuál es la mejor medida práctica antes de volver a grabar?',
        opciones: [
          'Reverberación por reflexiones múltiples en superficies duras; se reduce acercando el micrófono y rodeándote de superficies blandas (cortinas, mantas, ropa).',
          'Falta de volumen; se resuelve subiendo la ganancia al máximo.',
          'Exceso de FPS en la cámara.',
          'Interferencia del color de la pared.',
        ],
        correcta: 0,
        explicacionCorrecta:
          'Las ondas sonoras rebotan en superficies rígidas; materiales porosos/blandos absorben energía acústica y acercar el micrófono mejora la relación señal directa vs eco.',
        explicacionesOpciones: [
          'Correcto: absorber reflexiones y acercar el micro es el truco más efectivo y económico en home studio.',
          'Subir la ganancia amplifica tanto la voz como el eco por igual.',
          'Los cuadros por segundo de video no causan reverberación.',
          'El color de la pintura no afecta la propagación de ondas sonoras.',
        ],
      },
      {
        pregunta:
          'Quieres que un modal pesado y elegante en tu interfaz se sienta sólido al entrar, en lugar de temblar nervioso como un juguete liviano. ¿Qué ajuste de física de resorte (*spring*) corresponde?',
        opciones: [
          'Bajar la amortiguación (*damping*) casi a cero para que oscile 10 veces.',
          'Aumentar ligeramente la masa y usar amortiguación suficiente (*high damping*) para que llegue con peso y sin rebotes excesivos.',
          'Usar aceleración infinita en 1 milisegundo.',
          'Hacer que caiga por gravedad fuera de la pantalla.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Mayor masa aporta inercia y mayor amortiguación absorbe la oscilación, produciendo un movimiento firme y profesional.',
        explicacionesOpciones: [
          'Poca amortiguación genera muchos rebotes nerviosos, justo lo contrario a un modal sobrio.',
          'Correcto: controlar masa y amortiguamiento define la sensación física de tu UI.',
          'En 1 ms el ojo ni siquiera percibe transición.',
          'Un modal debe asentarse legible en el centro, no salir de la pantalla.',
        ],
      },
    ],
    microReto: {
      titulo: 'Prueba A/B de acústica casera + diagnóstico físico de movimiento',
      tiempoEstimado: '30 min',
      objetivo:
        'Comprobar con tus propios oídos el impacto del tratamiento acústico básico y analizar un movimiento real (rebote o interfaz) con criterios físicos.',
      entregable:
        'Clip corto o nota documentada (Drive/Notion/GitHub) comparando 10s de voz sin tratamiento vs con absorción casera + niveles dBFS medidos.',
      pasos: [
        'Graba 10 segundos hablando a 1 metro de tu micrófono en una esquina vacía (Toma A) y observa los picos en dBFS.',
        'Graba los mismos 10 segundos a 15 cm del micrófono frente a un clóset abierto o cobija gruesa, ajustando ganancia para picos entre `-12` y `-6 dBFS` (Toma B).',
        'Escucha ambas tomas con audífonos y anota 3 diferencias claras (eco, ruido de fondo, cuerpo de voz).',
        'Añade una breve nota analizando una animación comercial que te guste (qué comunica su peso, velocidad y frenado) y guarda tu enlace/notas abajo.',
      ],
      criteriosCalidad: [
        'La Toma B mantiene picos limpios sin tocar `0 dBFS` (cero clipping).',
        'Documenta reducción observable de reverberación sin depender de plugins agresivos.',
        'Aplica vocabulario técnico preciso (frecuencia, dBFS, inercia, amortiguación).',
        'Concluye con una receta replicable para tus futuras grabaciones de portafolio.',
      ],
    },
  },

  'UNAD-213018': {
    resumen:
      'Domina el guion literario, el guion técnico, el storyboard y los ganchos visuales para planificar cualquier pieza audiovisual o interactiva antes de abrir el editor.',
    subtemas: [
      {
        titulo: 'Guión literario y técnico',
        duracion: '13 min',
        explicacion:
          'Antes de grabar o animar necesitas dos planos complementarios: el **guion literario** cuenta *qué pasa y qué se dice* (historia, diálogos/voz en off, tono emocional y estructura narrativa: planteamiento → conflicto/problema → resolución/CTA), mientras que el **guion técnico** traduce esa historia en instrucciones de producción en columnas: **Escena | Duración | Plano/Encuadre | Movimiento/Visual | Audio/Voz/SFX | Texto en pantalla**.\n\nSaltar directo a grabar o editar sin guion técnico multiplica por tres el tiempo de postproducción porque terminas improvisando planos que no conectan entre sí.',
        porQueImporta:
          'Conecta directamente con **SENA-C01** y **SENA-C03**: en agencias comerciales y proyectos freelance, el cliente aprueba el guion ANTES de producir. Un buen guion te protege de cambios eternos cuando el video ya está renderizado.',
        ejemploReal: {
          titulo: 'Caso aplicado: Guion técnico de video comercial de 30 segundos',
          descripcion:
            'Escena 1 (`0:00–0:03`): Plano detalle de pantalla con error rojo + SFX alerta + Voz: "¿Pierdes clientes porque tu web tarda 10 segundos en abrir?". Escena 2 (`0:03–0:18`): Pantalla dividida Antes/Después mostrando carga instantánea + texto clave en pantalla. Escena 3 (`0:18–0:30`): Demostración móvil real + CTA claro con URL.',
        },
        puntosClave: [
          'Guion literario = narrativa y mensaje; guion técnico = planos, tiempos, audio y gráficos listos para producir.',
          'Lee siempre tu locución en voz alta con cronómetro (~130–150 palabras por minuto en español claro).',
          'Aprobar el guion por escrito con el cliente antes de grabar/animar evita el 80% de los retrabajos.',
        ],
        recursos: [
          {
            titulo: 'StudioBinder — Guía práctica de guion técnico y tabla AV (two-column script)',
            tipo: 'Guía',
            url: 'https://www.studiobinder.com/blog/av-script-template/',
          },
          {
            titulo: 'Buscar guías: Diferencia entre guion literario y guion técnico multimedia',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=guion+literario+y+guion+tecnico+multimedia+ejemplos+tabla',
          },
        ],
      },
      {
        titulo: 'Storyboard y arquitectura narrativa',
        duracion: '13 min',
        explicacion:
          'El **storyboard** es la traducción visual viñeta por viñeta del guion técnico: no exige dibujos de cómic premiados (bastan bocetos claros, figuras geométricas, flechas de movimiento de cámara y notas de texto), pero sí debe validar **encuadre, composición, continuidad visual y ubicación de textos**.\n\nEn proyectos interactivos (web, OVA, videojuegos), esto se complementa con la **arquitectura narrativa** (mapa de flujo): si la historia es lineal (video comercial) o ramificada (el usuario decide qué ruta explorar según sus clics o respuestas).',
        porQueImporta:
          'En SENA-C03 el storyboard es el puente entre el análisis y la producción. Mostrar un storyboard limpio o un *animatic* (viñetas montadas al ritmo de la voz de prueba) convence a clientes en minutos y alinea a ilustradores, editores y desarrolladores.',
        ejemploReal: {
          titulo: 'Caso aplicado: Animatic de 20 segundos antes de animar en 2D',
          descripcion:
            'Dibujas 8 viñetas simples en Figma/iPad, grabas una voz guía con el celular y montas las imágenes estáticas en la línea de tiempo con la música. Al reproducirlo notas que la viñeta 4 sobra y la 6 pasa demasiado rápido; ajustas el guion en 10 minutos antes de invertir 12 horas animando.',
        },
        puntosClave: [
          'Un storyboard funcional prioriza claridad de planos, flechas de movimiento y legibilidad, no virtuosismo de dibujo.',
          'Montar un *animatic* con voz guía valida el ritmo real antes de invertir horas en producción final.',
          'Define explícitamente si tu arquitectura es lineal (audiovisual) o ramificada/modular (interactiva).',
        ],
        recursos: [
          {
            titulo: 'StudioBinder — Qué es un storyboard y cómo crearlo paso a paso',
            tipo: 'Guía',
            url: 'https://www.studiobinder.com/blog/what-is-a-storyboard/',
          },
          {
            titulo: 'Excalidraw — Pizarra rápida y gratuita para bocetar storyboards y flujos',
            tipo: 'Referencia',
            url: 'https://excalidraw.com/',
          },
        ],
      },
      {
        titulo: 'Hooks visuales y ritmo',
        duracion: '12 min',
        explicacion:
          'En redes sociales, YouTube y landings comerciales, la atención se decide en los **primeros 2 a 3 segundos**. Un **hook** (gancho) efectivo combina tres capas: gancho visual (movimiento claro, contraste o resultado final mostrado primero), gancho verbal (pregunta directa a un dolor real o promesa específica, sin saludos eternos de "Hola chicos bienvenidos") y gancho de texto en pantalla.\n\nDespués del gancho, el **ritmo** sostiene la atención alternando estímulos con propósito: cambios de plano, gráficos explicativos (*B-roll*), silencios intencionales y micro-cierres que preparan la siguiente idea (*open loops*) sin saturar al espectador.',
        porQueImporta:
          'Los clientes comerciales no pagan por "videos bonitos que nadie termina de ver"; pagan por retención y conversión. Dominar ganchos y ritmo desde el guion te prepara directamente para el módulo de DaVinci Resolve y para ofrecer servicios de alto valor.',
        ejemploReal: {
          titulo: 'Caso aplicado: Reescribir la apertura de un reel de portafolio',
          descripcion:
            'Antes (aburrido): 4 segundos de logo girando + "Hola, soy Juan y hoy te muestro mi proyecto...". Después (con hook): En el segundo 0 muestras la app funcionando en celular + texto grande "Así convertí un PDF de 60 páginas en una app interactiva" + corte ágil al problema real en el segundo 3.',
        },
        puntosClave: [
          'Elimina introducciones genéricas y logos largos al inicio: abre mostrando el resultado, el conflicto o una pregunta aguda.',
          'Combina hook visual + frase corta + texto legible en los primeros 3 segundos.',
          'El ritmo no es editar frenético sin sentido: es cambiar de estímulo justo cuando una idea termina de entenderse.',
        ],
        recursos: [
          {
            titulo: 'Buscar guías: Estructura de hooks visuales y retención en guiones digitales',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=hooks+visuales+primeros+3+segundos+guion+retencion+video',
          },
          {
            titulo: 'YouTube Creators — Fundamentos de narrativa y retención de audiencia',
            tipo: 'Referencia',
            url: 'https://www.youtube.com/creators/',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Un cliente aprueba una idea general por WhatsApp ("haz un video dinámico de 45s de nuestra app"). Empiezas a animar sin guion técnico ni storyboard y, tras 15 horas de trabajo, el cliente dice "yo imaginaba otra historia y otros textos". ¿Qué fallo de proceso causó esto?',
        opciones: [
          'Usar una computadora lenta.',
          'Omitir la aprobación previa del guion técnico y storyboard/animatic antes de entrar a producción.',
          'No poner suficientes transiciones de destello.',
          'No grabar en resolución 8K.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'El guion técnico y el storyboard existen precisamente para alinear expectativas de historia, planos y textos cuando cambiar cuesta minutos.',
        explicacionesOpciones: [
          'El problema fue de comunicación y preproducción, no de hardware.',
          'Correcto: sin preproducción aprobada, el cliente y el productor tienen películas distintas en la cabeza.',
          'Más efectos nunca resuelven un desacuerdo de historia o mensaje.',
          'La resolución no corrige un guion no validado.',
        ],
      },
      {
        pregunta:
          'Necesitas redactar un guion de voz en off de 30 segundos para un anuncio vertical. Hablando claro y natural (~140 palabras/minuto), ¿aproximadamente cuántas palabras debe tener el texto?',
        opciones: [
          'Unas 65–75 palabras.',
          'Unas 220 palabras.',
          'Exactamente 5 palabras.',
          'Más de 300 palabras para sonar profesional.',
        ],
        correcta: 0,
        explicacionCorrecta:
          'A ~140 palabras/minuto, 30 segundos admiten ~70 palabras dejando aire para pausas y ritmo natural.',
        explicacionesOpciones: [
          'Correcto: 65–75 palabras permiten entonación natural y espacio para que el espectador asimile el visual.',
          '220 palabras en 30 segundos exigirían hablar a 440 palabras/minuto, totalmente incomprensible.',
          '5 palabras no alcanzan para hook, propuesta de valor y CTA.',
          '300 palabras requerirían más de 2 minutos de locución.',
        ],
      },
      {
        pregunta:
          '¿Cuál apertura funciona mejor como hook en los primeros 3 segundos para un video demostrativo de tu portafolio?',
        opciones: [
          'Una cortinilla de 5 segundos con tu logo girando en silencio.',
          '"Hola a todos, ¿cómo están? Bienvenidos de nuevo, hoy les voy a contar un poquito sobre..."',
          'Mostrar de inmediato el Antes/Después de la interfaz rediseñada con el titular: "Reduje el abandono en móvil un 40% con 3 cambios".',
          'Una pantalla negra con créditos largos de bienvenida.',
        ],
        correcta: 2,
        explicacionCorrecta:
          'Muestra valor tangible desde el fotograma 1 combinando prueba visual, texto conciso y curiosidad genuina.',
        explicacionesOpciones: [
          'Las cortinillas largas de logo provocan que la mayoría de usuarios deslice hacia otro contenido.',
          'Los saludos largos desperdician los segundos más valiosos de atención.',
          'Correcto: entra directo en el impacto visual y la promesa concreta.',
          'Una pantalla negra con créditos hace perder casi toda la retención inicial.',
        ],
      },
      {
        pregunta:
          '¿Por qué montar un *animatic* (viñetas del storyboard en línea de tiempo con voz guía) antes de animar en 2D o grabar suele ahorrar días de trabajo?',
        opciones: [
          'Porque reemplaza por completo la exportación final del video.',
          'Porque permite comprobar la duración real de cada escena, detectar escenas sobrantes y validar el ritmo antes de producir los assets finales.',
          'Porque evita tener que escribir un guion.',
          'Porque mejora automáticamente la iluminación de la cámara.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'El *animatic* prueba el tiempo real y la fluidez narrativa con costo mínimo antes de invertir horas en animación o rodaje.',
        explicacionesOpciones: [
          'El animatic es una maqueta temporal de validación, no el entregable final.',
          'Correcto: valida pacing, pausas y estructura antes del trabajo pesado.',
          'El animatic nace precisamente del guion técnico.',
          'No influye en la iluminación física del rodaje.',
        ],
      },
    ],
    microReto: {
      titulo: 'Guion técnico + Storyboard de 6 viñetas para tu video de presentación',
      tiempoEstimado: '40 min',
      objetivo:
        'Planificar profesionalmente un reel/video comercial de 30–45 segundos presentando un proyecto de tu portafolio (que podrás editar después en el módulo de DaVinci Resolve).',
      entregable:
        'Documento/tablero en Notion, Figma o Excalidraw con tabla de guion técnico (6 escenas) + storyboard de 6 viñetas con notas de audio y texto.',
      pasos: [
        'Escribe el guion literario de 70–95 palabras con estructura: Hook (0–3s) → Problema → Demostración real → Resultado/CTA.',
        'Pásalo a una tabla de guion técnico de 6 escenas (`Escena | Tiempo | Plano/Visual | Voz/SFX | Texto en pantalla`).',
        'Boceta las 6 viñetas del storyboard (en papel fotografiado, Excalidraw o Figma) marcando encuadres, flechas de movimiento y zonas seguras para texto.',
        'Léelo en voz alta con cronómetro verificando que dure entre 30 y 45 segundos, y guarda el enlace abajo.',
      ],
      criteriosCalidad: [
        'Los primeros 3 segundos tienen hook visual + texto + promesa concreta sin saludos largos.',
        'La tabla de guion técnico separa claramente imagen, audio/voz y texto en pantalla.',
        'Las 6 viñetas del storyboard son legibles y muestran continuidad visual.',
        'La duración cronometrada en voz alta coincide con el tiempo planeado.',
      ],
    },
  },

  'UNAD-213023': {
    resumen:
      'Da el salto a programación orientada a objetos (POO), estructuras de datos prácticas y manejo robusto de archivos y errores para construir aplicaciones multimedia mantenibles.',
    subtemas: [
      {
        titulo: 'Programación orientada a objetos (POO)',
        duracion: '14 min',
        explicacion:
          'La **Programación Orientada a Objetos (POO)** organiza el software alrededor de entidades del mundo real llamadas **objetos**, definidos mediante plantillas llamadas **clases**. Cada clase agrupa **datos (propiedades/estado)** y **comportamientos (métodos)** en una sola unidad coherente.\n\nSus cuatro pilares prácticos son: **Encapsulamiento** (proteger el estado interno exponiendo solo métodos seguros), **Abstracción** (ocultar detalles complejos detrás de una interfaz simple), **Herencia / Composición** (reutilizar comportamiento; en proyectos modernos suele preferirse *composición* sobre herencias profundas) y **Polimorfismo** (tratar distintos tipos —como `VideoAsset`, `AudioAsset`, `ImageAsset`— bajo un método común `.render()` o `.getDuration()`).',
        porQueImporta:
          'Conecta directamente con **SENA-C05** (integrar elementos multimediales) y es indispensable tanto en **C# para Unity** (cada componente `MonoBehaviour` es una clase) como en TypeScript/JavaScript y backend. Saber modelar entidades limpias evita código espagueti cuando un proyecto crece.',
        ejemploReal: {
          titulo: 'Caso aplicado: Modelar assets multimedia en un gestor de escenas',
          descripcion:
            'Creas una clase `MediaClip` con propiedades `nombre`, `duracionSeg`, `volumen` y métodos `reproducir()` y `validarNivel()` (que impide asignar volumen fuera de `0..1`). Así ninguna parte externa del programa puede corromper el volumen por accidente.',
        },
        puntosClave: [
          'Una clase empaqueta estado (propiedades) y comportamiento coherente (métodos) de una entidad real.',
          'El encapsulamiento protege invariantes (ej. un porcentaje nunca puede ser negativo ni mayor a 100).',
          'Prefiere composición (combinar piezas pequeñas) antes que cadenas largas de 5 niveles de herencia.',
        ],
        recursos: [
          {
            titulo: 'MDN — Introducción a la Programación Orientada a Objetos en JS',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming',
          },
          {
            titulo: 'Microsoft Learn — Fundamentos de POO en C# (útil para Unity)',
            tipo: 'Documentación',
            url: 'https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/tutorials/oop',
          },
        ],
      },
      {
        titulo: 'Estructuras de datos básicas',
        duracion: '14 min',
        explicacion:
          'Elegir la estructura de datos correcta hace que tu código sea simultáneamente más simple y cientos de veces más rápido. Las cuatro estructuras esenciales que usarás a diario son:\n\n- **Arreglos / Listas (`Array`)**: colecciones ordenadas por índice (ej. pasos de una lección, lista de frames).\n- **Diccionarios / Mapas (`Object` / `Map`)**: acceso instantáneo `O(1)` por clave única (ej. buscar un módulo por su `id` sin recorrer toda la lista cada vez).\n- **Conjuntos (`Set`)**: elementos únicos sin duplicados (ej. etiquetas seleccionadas, estados válidos).\n- **Pilas (`Stack`, LIFO) y Colas (`Queue`, FIFO)**: las pilas implementan *Deshacer/Rehacer (Ctrl+Z)* en cualquier editor; las colas gestionan descargas, notificaciones o eventos en orden de llegada.',
        porQueImporta:
          'Cuando tu app tiene cientos de assets, 60 RAPs o miles de eventos en un juego, usar un `Map` en vez de buscar con `.find()` dentro de un bucle anidado marca la diferencia entre una interfaz instantánea y una que se congela.',
        ejemploReal: {
          titulo: 'Caso aplicado: Historial Ctrl+Z y búsqueda instantánea por código',
          descripcion:
            'En `SenaBaseView` de esta misma app se construye un `new Map()` indexado por código de curso UNAD para resolver enlaces en tiempo constante `O(1)`. En un editor de diseño, cada acción del usuario se empuja (`push`) a una Pila (`undoStack`) y al pulsar `Ctrl+Z` se saca el último elemento (`pop`).',
        },
        puntosClave: [
          'Usa `Array` para orden/secuencias, `Map` para búsquedas rápidas por clave y `Set` para valores únicos.',
          'Una Pila (LIFO: último en entrar, primero en salir) es la base de *Ctrl+Z* y del historial de navegación.',
          'Una Cola (FIFO: primero en entrar, primero en salir) ordena tareas en espera como cola de renderizado o notificaciones.',
        ],
        recursos: [
          {
            titulo: 'MDN — Colecciones con clave (Map y Set) en JavaScript',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Keyed_collections',
          },
          {
            titulo: 'VisuAlgo — Visualizador interactivo de listas, pilas y colas',
            tipo: 'Referencia',
            url: 'https://visualgo.net/en/list',
          },
        ],
      },
      {
        titulo: 'Manejo de archivos y errores',
        duracion: '12 min',
        explicacion:
          'En aplicaciones reales el mundo exterior falla: un archivo JSON que sube el usuario está corrupto, falta una propiedad esperada, se cae internet o el almacenamiento local está lleno. Si no capturas esos fallos, toda la aplicación se queda en pantalla blanca.\n\nEl manejo defensivo combina: validación de formato antes de procesar, bloques `try / catch / finally` alrededor de operaciones riesgosas (`JSON.parse`, lectura de archivos, `fetch`, `localStorage`) y mensajes claros y accionables para el usuario en lugar de fallos silenciosos.',
        porQueImporta:
          'Piensa en la función `Importar respaldo` de Ruta Multimedia: un usuario podría elegir por error una foto o un JSON mal editado. Manejar archivos con `FileReader` + `try/catch` + validación estructural garantiza que nunca se pierda el progreso guardado.',
        ejemploReal: {
          titulo: 'Caso aplicado: Importar un archivo de configuración JSON de forma segura',
          descripcion:
            'Al leer el archivo subido con `FileReader`, envuelves `JSON.parse(texto)` en `try/catch`, compruebas que existan las claves esperadas (`parsed.modules`) y aplicas una función `mergeWithDefaults(parsed)` que conserva valores válidos y rellena cualquier campo faltante sin romper la app.',
        },
        puntosClave: [
          'Nunca confíes a ciegas en archivos externos ni en `JSON.parse`: valida siempre estructura y tipos.',
          'Envuelve operaciones de I/O (`fetch`, archivos, `localStorage`) en `try/catch` y devuelve errores entendibles al usuario.',
          'Fallar de forma segura (*graceful degradation*) protege los datos previos del usuario cuando algo sale mal.',
        ],
        recursos: [
          {
            titulo: 'MDN — Control de flujo y manejo de errores (try...catch)',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Control_flow_and_error_handling',
          },
          {
            titulo: 'MDN — Uso de archivos desde aplicaciones web (File API / FileReader)',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/API/File_API/Using_files_from_web_applications',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Estás creando un mini editor gráfico web y necesitas implementar la función "Deshacer" (`Ctrl + Z`) para revertir siempre la última acción realizada. ¿Qué estructura de datos encaja naturalmente?',
        opciones: [
          'Una Cola (FIFO — primero en entrar, primero en salir).',
          'Una Pila (LIFO — último en entrar, primero en salir).',
          'Un número booleano simple.',
          'Un `Set` desordenado.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Deshacer necesita recuperar exactamente la acción más reciente (`pop`), que es el comportamiento LIFO de una Pila.',
        explicacionesOpciones: [
          'Una Cola desharía la primera acción que hiciste hace una hora, no la última.',
          'Correcto: `push` al realizar una acción y `pop` al presionar `Ctrl+Z`.',
          'Un booleano no puede almacenar un historial de estados.',
          'Un `Set` no está diseñado para desapilar estados secuenciales repetibles.',
        ],
      },
      {
        pregunta:
          'Tienes una lista de 5,000 assets multimedia y en cada render necesitas consultar los metadatos de un asset por su `id`. Usar `.find()` repetidamente dentro de otro bucle vuelve lenta la pantalla. ¿Qué estructura mejora el rendimiento a acceso casi instantáneo `O(1)`?',
        opciones: [
          'Duplicar el arreglo en dos variables distintas.',
          'Indexar los assets una sola vez en un `Map` (`id → asset`) y consultar con `map.get(id)`.',
          'Convertir todos los assets a texto plano separado por comas.',
          'Ordenar alfabéticamente el arreglo en cada clic.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Un `Map` (tabla hash) resuelve búsquedas por clave en tiempo constante `O(1)` en vez de recorrer miles de elementos cada vez.',
        explicacionesOpciones: [
          'Duplicar el arreglo mantiene la misma búsqueda lineal `O(n)` y duplica memoria.',
          'Correcto: preindexar en un `Map` elimina cuellos de botella en listas grandes.',
          'Parsear texto plano en cada consulta sería aún más lento.',
          'Ordenar repetidamente en cada clic agrega costo `O(n log n)` innecesario.',
        ],
      },
      {
        pregunta:
          'En una clase `ReproductorAudio`, la propiedad `volumen` solo puede estar entre `0` y `1`. ¿Cómo aplicas correctamente el encapsulamiento?',
        opciones: [
          'Dejando que cualquier parte del código escriba `reproductor.volumen = 999` directamente.',
          'Exponiendo un método `setVolumen(valor)` que limite/valide el rango `[0, 1]` antes de actualizar el estado interno.',
          'Creando 10 clases vacías que hereden entre sí.',
          'Guardando el volumen en una variable global sin nombre.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Encapsular protege las reglas de validez del objeto mediante métodos controlados, evitando estados corruptos.',
        explicacionesOpciones: [
          'Permitir escrituras sin control rompe las invariantes del reproductor.',
          'Correcto: `Math.min(1, Math.max(0, valor))` dentro del método asegura un estado siempre válido.',
          'La herencia innecesaria no resuelve la validación de datos.',
          'Las variables globales rompen el aislamiento y provocan colisiones.',
        ],
      },
      {
        pregunta:
          'El usuario importa un archivo `.json` dañado en tu aplicación. Sin `try/catch` alrededor de `JSON.parse()`, ¿qué ocurre y cómo debes prevenirlo?',
        opciones: [
          'JavaScript repara automáticamente el JSON roto sin avisar.',
          'Se lanza un `SyntaxError` no capturado que puede romper la vista; debes envolver `JSON.parse` en `try/catch`, validar la estructura y mostrar un aviso claro conservando los datos previos.',
          'El navegador borra el disco duro del usuario.',
          'Solo falla si el archivo pesa menos de 1 KB.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Capturar la excepción y validar el esquema garantiza estabilidad y protege el progreso previo del usuario.',
        explicacionesOpciones: [
          '`JSON.parse` es estricto y lanza `SyntaxError` ante cualquier coma o llave inválida.',
          'Correcto: manejo defensivo + feedback claro = software confiable.',
          'Los navegadores están aislados en sandbox y no borran el disco.',
          'Un JSON de 10 bytes mal cerrado lanza el mismo `SyntaxError`.',
        ],
      },
    ],
    microReto: {
      titulo: 'Mini gestor de Cola de Render + Deshacer (POO + Estructuras de datos)',
      tiempoEstimado: '45 min',
      objetivo:
        'Implementar en JavaScript (o C#/Python) una clase limpia que combine una Cola de tareas de render multimedia, una Pila de historial (`undo`) y carga segura de JSON con `try/catch`.',
      entregable:
        'Repositorio o Gist de GitHub ejecutable con la clase `GestorProyectos`, pruebas de cola/pila y prueba de importación de un JSON inválido.',
      pasos: [
        'Crea la clase `AssetMultimedia` con validación encapsulada (`nombre`, `tipo`, `pesoMB > 0`).',
        'Crea `GestorProyectos` usando un `Map` para buscar assets por `id`, una Pila (`historial`) para deshacer la última acción y una Cola (`colaRender`) para procesar renders en orden FIFO.',
        'Agrega un método `importarJSON(texto)` protegido con `try/catch` que devuelva `{ ok: true/false, mensaje }` sin romper los datos existentes si el JSON está corrupto.',
        'Ejecuta pruebas en Node o consola del navegador y pega tu enlace abajo.',
      ],
      criteriosCalidad: [
        'Usa `Map`, comportamiento de Pila (LIFO) y de Cola (FIFO) correctamente.',
        'Encapsula validaciones para impedir datos inválidos (ej. peso negativo).',
        'Maneja JSON corrupto con `try/catch` sin lanzar excepciones no controladas.',
        'Código legible, modular y probado con casos normales y de error.',
      ],
    },
  },
}
