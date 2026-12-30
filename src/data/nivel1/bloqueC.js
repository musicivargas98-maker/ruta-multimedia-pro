// Contenido didáctico detallado — Nivel 1 (Producción Multimedia Comercial), Módulos 9 a 11
// Claves indexadas por el id oficial del módulo en src/data/curriculum.json

export const NIVEL_1_BLOQUE_C = {
  'EXTRA-03': {
    resumen:
      'Edita videos orientados a retención real en DaVinci Resolve: diseña ganchos en los primeros 3 segundos, subtítulos dinámicos legibles, animaciones en Fusion y color consistente.',
    subtemas: [
      {
        titulo: 'Hooks de los primeros 3 segundos',
        duracion: '13 min',
        explicacion:
          'En edición comercial para YouTube, Reels, Shorts y anuncios pagos, los **primeros 3 segundos** determinan si el algoritmo distribuye tu video o lo entierra. La edición del hook debe eliminar cualquier "respiro muerto" antes de la primera palabra (corta exactamente donde empieza la onda de voz), abrir con un **cambio visual inmediato** (zoom sutil, pantalla dividida, B-roll del resultado o movimiento en pantalla) y acompañarlo con un **efecto de sonido sutil (*riser / whoosh / pop*)** a volumen moderado (`-18` a `-22 dB`) que refuerce la entrada sin saturar.\n\nEvita dejar 2 segundos de cámara quieta acomodándote el micrófono o mirando al lente antes de hablar: cada segundo muerto en el inicio cuesta un 20–30% de audiencia.',
        porQueImporta:
          'Conecta con **SENA-C08** y es una de las habilidades freelance mejor pagadas del Nivel 1: creadores, coaches, marcas personales y empresas SaaS buscan editores en DaVinci Resolve que entiendan de **retención**, no solo de pegar clips.',
        ejemploReal: {
          titulo: 'Caso aplicado: Editar el segundo 0–3 de un video vertical comercial',
          descripcion:
            'Frame 0: corte exacto al inicio de la frase gancho + *punch-in* de escala `100% → 112%` suave + titular grande de 4 palabras en zona segura + sonido sutil de acento. Segundo 2.5: corte a B-roll demostrando el producto mientras continúa la voz (*J-cut / L-cut*) manteniendo inercia visual.',
        },
        puntosClave: [
          'Recorta todos los silencios y respiraciones iniciales para arrancar en acción desde el primer fotograma.',
          'Usa *L-cuts* y *J-cuts* (que el audio continúe o se adelante sobre el siguiente plano) para dar fluidez invisible.',
          'Combina hook visual + titular breve + acento sonoro sutil en los primeros 3 segundos.',
        ],
        recursos: [
          {
            titulo: 'Blackmagic Design — Guía oficial de edición en DaVinci Resolve (gratis)',
            tipo: 'Documentación',
            url: 'https://www.blackmagicdesign.com/products/davinciresolve/training',
          },
          {
            titulo: 'Buscar guías: Edición de retención, J-cuts y hooks en DaVinci Resolve',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=davinci+resolve+edicion+retencion+hooks+j-cut+l-cut',
          },
        ],
      },
      {
        titulo: 'Subtítulos dinámicos y ritmo de cortes',
        duracion: '13 min',
        explicacion:
          'Más de la mitad de los videos en redes móviles se ven inicialmente sin sonido o en entornos ruidosos. Unos **subtítulos dinámicos profesionales** muestran bloques cortos de **2 a 5 palabras por golpe** (nunca párrafos de 4 líneas), usan una tipografía sans-serif gruesa y limpia, contraste alto (texto claro con sombra suave o fondo semitransparente oscuro), resaltan **solo la palabra clave** con el color de acento de marca y permanecen estrictamente dentro de la **zona segura**.\n\nEn cuanto al **ritmo de cortes**, aplica la regla de variación inteligente: cada 3 a 6 segundos aporta un cambio con sentido (reencuadre 105–115%, B-roll relevante, gráfico en pantalla o cambio de ángulo) para resetear la atención sin marear con efectos innecesarios.',
        porQueImporta:
          'La edición para retención bien hecha aumenta el tiempo promedio de visualización y el retorno de inversión del cliente, permitiéndote cobrar por **paquetes mensuales de reels/videos** en lugar de competir por precio bajo.',
        ejemploReal: {
          titulo: 'Caso aplicado: Ritmo limpio en DaVinci Resolve',
          descripcion:
            'Primero limpias silencios en el A-roll usando la forma de onda de audio; luego marcas con marcadores (`M`) los puntos clave donde conviene insertar B-roll o un gráfico explicativo; finalmente agregas subtítulos con `Text+` o pista de subtítulos estilizada en bloques de 3–4 palabras con animación suave de entrada (`pop` de 3 frames).',
        },
        puntosClave: [
          'Subtítulos en bloques cortos (2–5 palabras), tipografía legible, alto contraste y siempre en zona segura.',
          'Edita mirando la forma de onda del audio: cortar pausas muertas acelera el ritmo sin acelerar artificialmente la voz.',
          'Cada corte, zoom o B-roll debe reforzar lo que dice la voz; los efectos sin propósito distraen y cansan.',
        ],
        recursos: [
          {
            titulo: 'Buscar guías: Subtítulos dinámicos y Text+ en DaVinci Resolve paso a paso',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=subtitulos+dinamicos+text+plus+davinci+resolve+tutorial',
          },
          {
            titulo: 'Freesound — Biblioteca de efectos de sonido (SFX) con licencias claras',
            tipo: 'Referencia',
            url: 'https://freesound.org/',
          },
        ],
      },
      {
        titulo: 'Fusion básico, keyframes y corrección de color',
        duracion: '15 min',
        explicacion:
          'Dos grandes ventajas de **DaVinci Resolve** (incluso en su versión gratuita) son **Fusion** y la pestaña **Color**. En **Fusion**, en vez de capas apiladas, trabajas con **nodos** que conectan izquierda → derecha: por ejemplo, `Text+` → `Transform` → `DropShadow` → `Merge` → `MediaOut`. Puedes animar cualquier parámetro con keyframes y pulir la suavidad en el panel **Spline** (`F9` / *Ease*).\n\nEn la pestaña **Color**, trabaja siempre en dos pasos ordenados con nodos separados: (1) **Corrección primaria** (balance de blancos, exposición usando *Lift / Gamma / Gain* y guiándote por los **Scopes / Waveform**, nunca solo "al ojo" en una pantalla mal calibrada), y (2) **Look / Color Grading** sutil (contraste, saturación equilibrada y tonos de piel naturales en la línea de piel del *Vectorscope*).',
        porQueImporta:
          'Dominar nodos básicos de Fusion + corrección de color con *Scopes* en DaVinci te convierte en un editor todo-en-uno capaz de entregar piezas pulidas sin pagar múltiples suscripciones mensuales ni perder calidad entre programas.',
        ejemploReal: {
          titulo: 'Caso aplicado: Árbol básico de 3 nodos de color en DaVinci',
          descripcion:
            'Nodo 1 (`Exposición/Contraste`): ajustas negros sin aplastar (`Lift`) y altas luces sin quemar (`Gain`) mirando el Waveform entre `0` y `1023`. Nodo 2 (`Balance`): corriges tinte verdoso/anaranjado de la luz casera. Nodo 3 (`Look`): aplicas un toque ligero de contraste y saturación verificando que la piel se mantenga natural.',
        },
        puntosClave: [
          'En Fusion, los nodos fluyen de fuente → transformaciones/efectos → `Merge` → `MediaOut`, y el panel `Spline` controla las curvas.',
          'Corrige color siempre mirando los **Scopes** (Waveform y Vectorscope) para no depender del brillo de tu monitor.',
          'Separa corrección técnica (exposición y balance) del estilo creativo (look) en nodos distintos.',
        ],
        recursos: [
          {
            titulo: 'Blackmagic Design — Guías oficiales de Color y Fusion en DaVinci Resolve',
            tipo: 'Documentación',
            url: 'https://www.blackmagicdesign.com/products/davinciresolve/training',
          },
          {
            titulo: 'Buscar guías: Leer Scopes (Waveform y Vectorscope) en DaVinci Resolve',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=como+leer+waveform+vectorscope+correccion+color+davinci+resolve',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Al revisar las métricas de un Reel que editaste, ves que el 55% de las personas abandona antes del segundo 3. Al abrir la línea de tiempo notas que los primeros 2.5 segundos son un silencio con tu logo desvaneciéndose antes de que empiece a hablar el presentador. ¿Qué corrección tiene mayor impacto inmediato?',
        opciones: [
          'Subir el bitrate de exportación a 60 Mbps.',
          'Eliminar la intro muerta, cortar directo al inicio de la frase gancho con un cambio visual inmediato y titular breve en zona segura.',
          'Cambiar la música por una canción 20% más fuerte que la voz.',
          'Alargar el video 3 minutos más.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Atacar los primeros 3 segundos eliminando tiempos muertos y abriendo con valor visual/verbal inmediato eleva drásticamente la retención inicial.',
        explicacionesOpciones: [
          'El bitrate no soluciona una apertura lenta.',
          'Correcto: la retención temprana se gana entrando directo en la historia y la promesa.',
          'Música demasiado fuerte ahoga la voz y hace que la gente abandone aún más rápido.',
          'Hacerlo más largo no arregla la fuga en los primeros 3 segundos.',
        ],
      },
      {
        pregunta:
          'Estás corrigiendo el color de una entrevista en un portátil con el brillo muy alto y te confías solo de cómo se ve tu pantalla; luego en celulares el video se ve oscuro y azulado. ¿Qué herramienta de DaVinci Resolve evita este error?',
        opciones: [
          'El zoom de la línea de tiempo.',
          'Los *Scopes* (Waveform para exposición/contraste y Parade/Vectorscope para balance de blancos y tonos de piel).',
          'Subir el volumen de la pista de música.',
          'Cambiar los FPS de 30 a 24.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Los *Scopes* miden objetivamente luminancia y balance RGB sin dejarse engañar por el brillo o temperatura de color de tu monitor.',
        explicacionesOpciones: [
          'El zoom solo acerca la línea de tiempo, no mide color ni exposición.',
          'Correcto: trabajar con *Scopes* garantiza consistencia entre pantallas y dispositivos.',
          'El audio no tiene relación con la corrección de color.',
          'La tasa de cuadros no corrige exposición ni temperatura de color.',
        ],
      },
      {
        pregunta:
          'En DaVinci Fusion creas un gráfico animado con `Text+` y un nodo `Transform` con 2 keyframes, pero el movimiento se ve rígido. ¿Dónde debes suavizar la curva de velocidad?',
        opciones: [
          'En la pestaña Fairlight (mezclador de audio).',
          'En el panel **Spline** de Fusion, seleccionando los keyframes y aplicando suavizado (*Ease / F9*) y ajustando sus manejadores.',
          'Borrando el nodo `MediaOut`.',
          'Cambiando el formato de exportación a WAV.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'El panel `Spline` es el Graph Editor de Fusion donde controlas las curvas de aceleración de cualquier keyframe.',
        explicacionesOpciones: [
          'Fairlight es exclusivamente para postproducción de audio.',
          'Correcto: `Spline` transforma movimientos lineales en motion graphics fluidos.',
          'Sin `MediaOut`, la composición de Fusion no entrega salida a la línea de tiempo.',
          'WAV es un formato solo de audio.',
        ],
      },
      {
        pregunta:
          '¿Cuál práctica produce los subtítulos dinámicos MÁS legibles y profesionales para videos verticales?',
        opciones: [
          'Poner párrafos completos de 25 palabras en fuente delgada gris sobre el fondo sin sombra.',
          'Bloques cortos de 2–5 palabras en tipografía gruesa de alto contraste dentro de la zona segura, destacando solo palabras clave.',
          'Colocarlos en el 10% inferior del video donde van los botones de la app.',
          'Cambiar de tipografía distinta en cada palabra.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Bloques cortos + contraste alto + zona segura permiten leer sin esfuerzo incluso sin sonido.',
        explicacionesOpciones: [
          'Bloques largos y sin contraste cansan la vista y nadie los lee en móvil.',
          'Correcto: máxima legibilidad y ritmo alineado con la locución.',
          'Quedan tapados por la descripción y controles de Reels/TikTok/Shorts.',
          'Mezclar tipografías genera desorden visual y resta credibilidad.',
        ],
      },
    ],
    microReto: {
      titulo: 'Reel de retención (30–45s) editado en DaVinci Resolve con Fusion y Color',
      tiempoEstimado: '60 min',
      objetivo:
        'Crear una pieza de portafolio vertical (`9:16`) o horizontal (`16:9`) lista para mostrar a clientes de edición comercial.',
      entregable:
        'Video final exportado en MP4 H.264 (Drive/YouTube/Behance) + breve nota de qué aplicaste en Hook, Fusion y Color.',
      pasos: [
        'Edita un clip de 30–45 segundos (tuyo o de metraje libre de Pexels/Pixabay) cortando silencios muertos y abriendo con un hook claro en los primeros 3 segundos.',
        'Añade subtítulos dinámicos limpios (2–5 palabras por bloque) dentro de la zona segura y al menos 2 inserciones de B-roll o *punch-in* rítmicos.',
        'Crea al menos 1 gráfico o titular animado en **Fusion** con suavizado en el panel **Spline**.',
        'Realiza corrección de color en 2–3 nodos revisando el **Waveform**, nivela la mezcla de audio (`-14 LUFS`), exporta y pega el enlace abajo.',
      ],
      criteriosCalidad: [
        'Los primeros 3 segundos enganchan sin tiempos muertos ni intros lentas.',
        'Subtítulos limpios, con contraste alto y 100% dentro de la zona segura.',
        'Al menos 1 animación hecha en Fusion con curva suavizada en Spline.',
        'Color equilibrado (verificado con Scopes) y voz claramente por encima de la música.',
      ],
    },
  },

  'EXTRA-04': {
    resumen:
      'Diseña y empaqueta Objetos Virtuales de Aprendizaje (OVA) y recursos e-learning interactivos listos para plataformas LMS como Moodle, combinando pedagogía clara y multimedia ligera.',
    subtemas: [
      {
        titulo: 'Estructuración didáctica digital',
        duracion: '12 min',
        explicacion:
          'Digitalizar un curso NO es subir un PDF de 80 páginas escaneado a una plataforma. Un **Objeto Virtual de Aprendizaje (OVA)** bien diseñado fragmenta el conocimiento en **micro-unidades autocontenidas** (5 a 12 minutos cada una) siguiendo una secuencia instruccional probada: (1) **Objetivo claro** (qué sabrá hacer el estudiante al terminar), (2) **Activación / contexto** (por qué le sirve), (3) **Contenido multimedia dosificado** (texto escaneable + esquema visual o cápsula corta evitando sobrecarga cognitiva), (4) **Interacción / comprobación** (actividad o quiz con feedback), y (5) **Síntesis y transferencia práctica**.\n\nLos principios de aprendizaje multimedia de Mayer son tu brújula: elimina texto redundante que repite palabra por palabra la locución y mantén texto e imagen relacionados siempre cerca entre sí.',
        porQueImporta:
          'Conecta con **SENA-C03** y **SENA-C04** (entregar la aplicación multimedia y evaluar satisfacción). El sector EdTech, universidades, empresas de capacitación corporativa y el propio ecosistema SENA/UNAD contratan constantemente diseñadores instruccionales multimedia y desarrolladores de OVAs.',
        ejemploReal: {
          titulo: 'Caso aplicado: Convertir un manual aburrido de seguridad laboral en un OVA',
          descripcion:
            'En lugar de 40 diapositivas llenas de texto plano, lo conviertes en 3 micro-lecciones interactivas de 6 minutos: 1 infografía interactiva con zonas clicables para equipos de protección, 1 simulación de 4 decisiones reales con feedback inmediato y 1 checklist descargable de verificación.',
        },
        puntosClave: [
          'Un buen OVA tiene objetivo medible, contenido dosificado en cápsulas cortas, interacción activa y cierre claro.',
          'Combate la sobrecarga cognitiva: combina visuales claros con texto conciso en lugar de muros de párrafos.',
          'La retroalimentación inmediata en actividades convierte una lectura pasiva en aprendizaje real.',
        ],
        recursos: [
          {
            titulo: 'Buscar guías: Principios de aprendizaje multimedia de Richard Mayer aplicados a e-learning',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=principios+aprendizaje+multimedia+mayer+dise%C3%B1o+instruccional+ova',
          },
          {
            titulo: 'Moodle Docs — Guía de diseño de cursos y actividades efectivas',
            tipo: 'Documentación',
            url: 'https://docs.moodle.org/all/es/P%C3%A1gina_Principal',
          },
        ],
      },
      {
        titulo: 'Genially / Canva / Moodle básico',
        duracion: '13 min',
        explicacion:
          'En producción e-learning comercial combinas herramientas ágiles según el alcance del cliente: **Genially** destaca para presentaciones interactivas, infografías con tooltips/ventanas emergentes, líneas de tiempo y gamificación rápida; **Canva** agiliza piezas gráficas, guías descargables PDF y plantillas visuales consistentes; y **Moodle** es el LMS (*Learning Management System*) open source más usado por universidades, colegios y empresas en Latinoamérica.\n\nEn Moodle conviene dominar la estructura de secciones/módulos, insertar recursos embebidos (`iframe` responsive o enlaces), configurar actividades (Cuestionarios, Tareas, H5P) y reglas de finalización de actividad para rastrear progreso real.',
        porQueImporta:
          'Muchos clientes educativos ya tienen Moodle montado, pero sus cursos lucen desordenados y planos. Saber diseñar recursos interactivos en Genially/H5P/Canva e integrarlos limpiamente en Moodle te permite ofrecer un servicio muy concreto y demandado.',
        ejemploReal: {
          titulo: 'Caso aplicado: Integrar una infografía interactiva en Moodle',
          descripcion:
            'Diseñas en Genially un mapa interactivo de 5 etapas con ventanas emergentes limpias y botones accesibles. Copias el código `iframe` responsive (manteniendo proporción 16:9), lo incrustas en una Página de Moodle junto a una actividad de comprobación H5P y activas el seguimiento de finalización.',
        },
        puntosClave: [
          'Elige la herramienta según el objetivo: Genially/H5P para interactividad rápida, Canva para material gráfico/PDF, Moodle para gestión y seguimiento.',
          'Verifica siempre que tus recursos embebidos (`iframe`) se adapten bien a móvil y mantengan tipografía legible.',
          'Mantén coherencia visual (misma paleta, iconos y jerarquía) entre todas las pantallas del curso.',
        ],
        recursos: [
          {
            titulo: 'H5P — Estándar gratuito de contenido interactivo nativo para Moodle y web',
            tipo: 'Referencia',
            url: 'https://h5p.org/content-types-and-applications',
          },
          {
            titulo: 'Genially Academy — Guías prácticas para crear recursos interactivos',
            tipo: 'Guía',
            url: 'https://genially.com/es/',
          },
        ],
      },
      {
        titulo: 'Empaquetado y entregables listos para LMS',
        duracion: '12 min',
        explicacion:
          'Cuando entregas un OVA profesional a una universidad o empresa corporativa, rara vez basta con un enlace suelto: suelen pedir un **paquete estándar** capaz de comunicarse con su LMS para registrar si el estudiante completó el módulo y qué nota obtuvo.\n\nLos estándares principales son **SCORM 1.2 / 2004** (archivo `.zip` con un manifiesto `imsmanifest.xml` que reporta estado y calificación al LMS), **xAPI (Tin Can)** (estándar moderno más flexible), **H5P** (archivo `.h5p` ligero y editable) y **Web HTML5 autocontenido** (`.zip` sin dependencias rotas). Antes de entregar al cliente, prueba SIEMPRE el paquete en un entorno real (como **SCORM Cloud** gratuito o un Moodle de prueba) verificando enlaces, peso total y visualización móvil.',
        porQueImporta:
          'Saber entregar un paquete SCORM/H5P/HTML5 verificado (con guía de instalación de 1 página para el administrador del LMS) resuelve **SENA-C04** y te posiciona muy por encima de diseñadores que solo entregan diapositivas estáticas.',
        ejemploReal: {
          titulo: 'Caso aplicado: Checklist de entrega de OVA a una empresa',
          descripcion:
            'Entregas una carpeta ordenada con: (1) `OVA_Seguridad_v1_SCORM12.zip` probado en SCORM Cloud verificando registro de puntaje `>= 80%`, (2) versión web de vista previa, (3) versión PDF accesible de respaldo y (4) ficha técnica de 1 página indicando peso, compatibilidad y pasos de carga en Moodle.',
        },
        puntosClave: [
          'SCORM (`.zip` con `imsmanifest.xml`) y H5P (`.h5p`) son los formatos más solicitados por plataformas LMS.',
          'Prueba siempre el paquete antes de enviarlo (en SCORM Cloud o Moodle sandbox) para confirmar que reporta finalización y puntaje.',
          'Optimiza imágenes y videos dentro del paquete: un OVA ligero carga rápido incluso en conexiones escolares o rurales.',
        ],
        recursos: [
          {
            titulo: 'SCORM.com — Explicación clara de cómo funciona SCORM y pruebas en SCORM Cloud',
            tipo: 'Documentación',
            url: 'https://scorm.com/scorm-explained/',
          },
          {
            titulo: 'Moodle Docs — Cómo subir y configurar paquetes SCORM en Moodle',
            tipo: 'Documentación',
            url: 'https://docs.moodle.org/all/es/Actividad_de_paquete_SCORM',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Una institución te pasa un PDF de 50 páginas de texto corrido para "convertirlo en un curso virtual interactivo". ¿Cuál enfoque aplica mejor los principios de diseño didáctico digital?',
        opciones: [
          'Subir el mismo PDF tal cual con una portada de color nuevo.',
          'Dividir el contenido en micro-unidades de 5–10 minutos con objetivo claro, esquemas visuales, actividad interactiva con feedback inmediato y síntesis práctica.',
          'Copiar las 50 páginas completas dentro de 1 sola diapositiva gigante.',
          'Quitar todas las explicaciones y dejar solo 100 preguntas sin contexto.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Fragmentar en micro-unidades con objetivo, apoyo visual y práctica activa reduce la sobrecarga cognitiva y multiplica la retención.',
        explicacionesOpciones: [
          'Subir un PDF estático no aprovecha la interactividad ni facilita el aprendizaje activo.',
          'Correcto: es la base de un Objeto Virtual de Aprendizaje (OVA) efectivo.',
          'Satura por completo al estudiante y rompe la legibilidad.',
          'Evaluar sin construir primero comprensión frustra al aprendiz.',
        ],
      },
      {
        pregunta:
          'Un cliente corporativo necesita que el curso interactivo que diseñaste registre automáticamente en su Moodle si cada empleado completó el módulo y si sacó al menos 80% en la evaluación. ¿Qué formato de empaquetado debes entregar?',
        opciones: [
          'Un archivo de imagen PNG.',
          'Un paquete estándar compatible con LMS como **SCORM** (`.zip` con manifiesto) o actividad **H5P**.',
          'Un documento de Word `.docx`.',
          'Un enlace a una carpeta de fotos.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'SCORM y H5P se comunican directamente con el libro de calificaciones y seguimiento de finalización del LMS (Moodle).',
        explicacionesOpciones: [
          'Un PNG es estático y no puede reportar interacción ni puntaje.',
          'Correcto: garantiza trazabilidad automática dentro del LMS del cliente.',
          'Word no reporta avance ni calificación automática a Moodle.',
          'Una carpeta de fotos no tiene lógica de seguimiento LMS.',
        ],
      },
      {
        pregunta:
          'Antes de enviar un paquete SCORM/HTML5 final al administrador de Moodle de un cliente, ¿qué paso de control de calidad es indispensable?',
        opciones: [
          'Cambiar la extensión `.zip` a `.mp4`.',
          'Probar el paquete en un entorno LMS de pruebas (como SCORM Cloud o Moodle sandbox) verificando carga, botones, responsive móvil y registro de nota.',
          'Confiar en que si se ve bien en el editor, funcionará igual en Moodle.',
          'Incluir videos de 500 MB sin comprimir dentro del `.zip`.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Probar en un LMS real detecta rutas rotas, problemas de `imsmanifest.xml` o fallos de reporte de estado antes de que el cliente los vea.',
        explicacionesOpciones: [
          'Cambiar la extensión corrompe el paquete.',
          'Correcto: es el estándar QA profesional en entregas e-learning.',
          'Muchas rutas relativas o reportes de progreso solo muestran fallos al ejecutarse dentro de un LMS.',
          'Paquetes pesados exceden límites de subida de Moodle y fallan en conexiones lentas.',
        ],
      },
      {
        pregunta:
          'Según los principios de aprendizaje multimedia (Mayer), si creas una cápsula narrada con voz en off explicando un diagrama, ¿qué conviene mostrar en pantalla?',
        opciones: [
          'Un diagrama claro con etiquetas cortas resaltando cada parte mientras la voz explica.',
          'La transcripción completa palabra por palabra de toda la locución encima del diagrama.',
          'Imágenes decorativas que no tienen relación con el tema.',
          'Texto parpadeando en 5 colores diferentes.',
        ],
        correcta: 0,
        explicacionCorrecta:
          'Leer un muro de texto idéntico mientras escuchas la voz genera redundancia y sobrecarga el canal visual; el diagrama con etiquetas breves potencia la comprensión.',
        explicacionesOpciones: [
          'Correcto: combina canal auditivo (narración) y visual (diagrama + palabras clave) de forma complementaria.',
          'Rompe el principio de redundancia y satura la memoria de trabajo.',
          'Rompe el principio de coherencia distrayendo al estudiante.',
          'Reduce accesibilidad y fatiga la vista.',
        ],
      },
    ],
    microReto: {
      titulo: 'Prototipo de Micro-OVA interactivo (1 cápsula completa lista para LMS)',
      tiempoEstimado: '45 min',
      objetivo:
        'Diseñar un recurso educativo interactivo autocontenido (5 minutos de duración) sobre un tema multimedia que ya domines, listo para incrustar en Moodle o mostrar en portafolio.',
      entregable:
        'Enlace público a recurso interactivo en Genially, Canva interactivo, H5P o micro-web HTML5 + ficha técnica de 1 página para LMS.',
      pasos: [
        'Elige un micro-tema concreto (ej. "Cómo elegir entre SVG, PNG y WebP" o "Iluminación de 3 puntos") y redacta 1 objetivo de aprendizaje medible.',
        'Crea una experiencia interactiva de 4–5 pantallas en Genially/Canva/HTML5: Portada con objetivo → Infografía clicable (3 puntos) → 2 preguntas rápidas con feedback → Resumen descargable.',
        'Revisa contraste WCAG AA, navegación clara (botones Atrás/Siguiente) y visualización en celular.',
        'Redacta una mini ficha técnica indicando peso, formato de entrega (iframe/SCORM/H5P) y pega el enlace abajo.',
      ],
      criteriosCalidad: [
        'Define un objetivo de aprendizaje claro desde la primera pantalla.',
        'Tiene interacción real con feedback inmediato (no son diapositivas pasivas).',
        'Visuales limpios sin sobrecarga de texto (máx. 40–60 palabras por pantalla).',
        'Verificado en escritorio y móvil, listo para incrustar en un LMS.',
      ],
    },
  },

  'EXTRA-05': {
    resumen:
      'Empaqueta tus habilidades multimedia en ofertas claras, calcula tarifas rentables sin malbaratar tu tiempo y cierra clientes con un portafolio conciso y una propuesta de una página.',
    subtemas: [
      {
        titulo: 'Tarifas por paquete y retainer mensual',
        duracion: '12 min',
        explicacion:
          'Vender "horas sueltas" te castiga cuando mejoras: entre más rápido y experto te vuelves, menos ganas. La alternativa profesional son los **paquetes de alcance cerrado** (precio fijo por un entregable claramente definido: ej. *"Paquete Lanzamiento: 4 Reels con subtítulos + 1 landing page + 2 rondas de cambios"*) y los **retainers mensuales** (suscripción mensual fija donde garantizas capacidad recurrente al cliente: ej. *"8 videos cortos/mes + soporte visual por $X USD/mes"*).\n\nOfrecer **3 niveles de paquete** (Esencial, Recomendado y Completo) permite que el cliente elija *cómo* trabajar contigo en lugar de decidir solo "sí o no".',
        porQueImporta:
          'Conecta directamente con **SENA-C09** (negociación con clientes y proveedores). Dominar paquetes y retainers convierte tus habilidades del Nivel 1 en ingresos predecibles desde antes de graduarte.',
        ejemploReal: {
          titulo: 'Caso aplicado: Escala de 3 paquetes de edición para creadores',
          descripcion:
            'Paquete Base: 4 Reels editados con subtítulos dinámicos + 1 ronda de revisión. Paquete Pro (Recomendado): 8 Reels + diseño de portadas + guionización de hooks + 2 rondas. Paquete Retainer Crecimiento: 12 Reels + 2 videos YouTube/mes + entrega prioritaria en 48h.',
        },
        puntosClave: [
          'Cobra por resultado y entregable definido (paquetes), no solo por horas sueltas.',
          'Define siempre qué incluye y qué NO incluye el paquete (número de rondas de revisión, formatos y plazos).',
          'Los retainers mensuales estabilizan tus ingresos y reducen el tiempo buscando clientes nuevos cada semana.',
        ],
        recursos: [
          {
            titulo: 'The Futur — Estrategias de pricing por valor y paquetes creativos',
            tipo: 'Guía',
            url: 'https://thefutur.com/content/value-based-pricing',
          },
          {
            titulo: 'Buscar guías: Cómo estructurar paquetes freelance y retainers mensuales',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=como+crear+paquetes+servicios+freelance+retainer+mensual+dise%C3%B1o+video',
          },
        ],
      },
      {
        titulo: 'Cálculo de horas, costos fijos y margen',
        duracion: '13 min',
        explicacion:
          'Poner un precio "a ojo" casi siempre termina en trabajar a pérdida. Para calcular tu **tarifa base real** suma: (1) tus **gastos fijos mensuales** (internet, luz, suscripciones de software/IA, amortización del PC, impuestos/seguridad social), (2) tu **sueldo objetivo mensual**, y divídelo entre tus **horas realmente facturables al mes** (ojo: un freelance no factura 160 horas; entre ventas, administración y reuniones suele facturar 80–100 horas/mes).\n\nSobre las horas estimadas del proyecto, suma siempre un **colchón de imprevistos (15–25%)** y un **margen de ganancia** que permita reinvertir en equipo y formación. Además, trabaja siempre con **anticipo (50% para iniciar, 50% contra entrega final)**.',
        porQueImporta:
          'Saber justificar tus números con claridad evita que cedas por nervios cuando un cliente pide rebaja. Si el presupuesto del cliente es menor, reduces el **alcance** (menos entregables), nunca regalas tu tarifa hora.',
        ejemploReal: {
          titulo: 'Caso aplicado: Cotizar un proyecto sin quedar en pérdida',
          descripcion:
            'Tu costo + sueldo objetivo = `$1,600 USD/mes` ÷ `80 horas facturables` = `$20 USD/hora` base. Un paquete requiere 12h estimadas + 20% imprevistos (`14.4h` ≈ `$288`) + margen/valor (`25%` ≈ `$72`) → precio del paquete: **`$360 USD`** (`50%` al aprobar, `50%` al entregar).',
        },
        puntosClave: [
          'Calcula tu tarifa sobre horas *facturables reales* (~80–100h/mes), nunca sobre 160–200 horas teóricas.',
          'Incluye costos ocultos (impuestos, comisiones de pago internacional, software, desgaste de equipo y 20% de colchón).',
          'Si un cliente pide menor precio, ajusta el alcance del paquete —nunca hagas el mismo trabajo por la mitad.',
        ],
        recursos: [
          {
            titulo: 'Bonsai / Calculadoras freelance — Cómo calcular tarifa hora y margen real',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=calculadora+tarifa+hora+freelance+horas+facturables+costos+fijos+margen',
          },
          {
            titulo: 'Notion — Plantillas gratuitas para control financiero y cotizaciones freelance',
            tipo: 'Referencia',
            url: 'https://www.notion.so/templates/category/freelance',
          },
        ],
      },
      {
        titulo: 'Portafolio PDF y propuesta de una página',
        duracion: '12 min',
        explicacion:
          'Un cliente ocupado rara vez lee propuestas de 18 páginas llenas de historia personal. Una **propuesta de una página** cierra mucho más rápido porque responde en 60 segundos lo único que le importa al comprador: (1) **Entendimiento del problema y meta del cliente**, (2) **Solución propuesta y entregables exactos** (con 2 o 3 opciones de paquete), (3) **Cronograma breve** (hitos y fecha de entrega), (4) **Condiciones claras** (50/50, 2 rondas de cambios incluidas, vigencia de 15 días), y (5) **Siguiente paso en 1 clic** (aprobar y agendar inicio).\n\nCombínala con un **Portafolio PDF ligero (< 5 MB)** o enlace web curado con **3 a 5 mejores piezas** —cada una mostrando Problema → Proceso → Resultado— en lugar de 30 trabajos mediocres.',
        porQueImporta:
          'Es el cierre comercial perfecto del Nivel 1: te permite salir al mercado hoy mismo con tu portafolio, tus paquetes y tu propuesta lista para enviar a clientes locales o remotos.',
        ejemploReal: {
          titulo: 'Caso aplicado: Estructura ganadora de propuesta de 1 página',
          descripcion:
            'Cabecera limpia con logo y nombre del cliente → Bloque 1: "Objetivo: aumentar retención en Reels y lanzar landing rápida en 3 semanas" → Bloque 2: Tabla comparativa de 2 opciones (Esencial vs Pro) → Bloque 3: Cronograma de 3 semanas + condiciones (50% inicio / 2 rondas) → Botón/correo de aprobación directa.',
        },
        puntosClave: [
          'En portafolio manda la curaduría: 3–5 proyectos excelentes con contexto superan a 25 capturas sin explicación.',
          'Una propuesta de 1 página habla 70% del problema y resultados del cliente, y solo 30% de ti.',
          'Incluye siempre fecha de validez, rondas de revisión incluidas y esquema de pagos (ej. 50% anticipo / 50% entrega).',
        ],
        recursos: [
          {
            titulo: 'Canva — Plantillas limpias para portafolio PDF y propuestas de 1 página',
            tipo: 'Referencia',
            url: 'https://www.canva.com/',
          },
          {
            titulo: 'Buscar guías: Estructura de propuesta comercial freelance de una página',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=propuesta+comercial+freelance+una+pagina+plantilla+ejemplos',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Calculas tu tarifa freelance dividiendo tus gastos mensuales entre 200 horas de trabajo al mes, pero a fin de mes descubres que te falta dinero porque dedicaste muchas horas a cotizar, reuniones, contabilidad y estudio. ¿Qué error cometiste?',
        opciones: [
          'Usar una calculadora digital.',
          'Dividir entre horas totales trabajadas en vez de horas realmente *facturables* (~80–100h/mes) y omitir colchón de imprevistos.',
          'Cobrar un anticipo del 50%.',
          'Ofrecer paquetes en lugar de horas sueltas.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Solo las horas facturables pagan tus costos y sueldo; el tiempo comercial y administrativo debe quedar cubierto por la tarifa de esas horas.',
        explicacionesOpciones: [
          'El error es conceptual en la fórmula, no de la herramienta.',
          'Correcto: calcular sobre horas facturables reales hace tu negocio sostenible.',
          'El anticipo del 50% protege tu flujo de caja, es una buena práctica.',
          'Los paquetes suelen mejorar la rentabilidad, no empeorarla.',
        ],
      },
      {
        pregunta:
          'Cotizas un paquete de 8 videos + landing en `$500 USD`. El cliente responde: *"Me encanta tu trabajo, pero solo tengo $300 USD"*. ¿Cuál es la respuesta de negociación más profesional?',
        opciones: [
          'Aceptar hacer exactamente lo mismo por `$300 USD` trabajando a pérdida.',
          'Ofenderte y bloquear al cliente.',
          'Mantener el valor de tu trabajo ajustando el alcance a su presupuesto: proponer un paquete fase 1 por `$300 USD` (ej. 4 videos + versión inicial) y dejar el resto para fase 2.',
          'Entregarle los 8 videos sin revisar calidad ni audio.',
        ],
        correcta: 2,
        explicacionCorrecta:
          'Ajustar alcance (no tarifa unitaria ni calidad) respeta el presupuesto del cliente y protege tu rentabilidad y reputación.',
        explicacionesOpciones: [
          'Bajar el precio por el mismo trabajo devalúa tu tarifa y genera resentimiento.',
          'El cliente simplemente expresó su restricción presupuestal; hay espacio para negociar alcance.',
          'Correcto: convertir una objeción de precio en un ajuste de alcance cierra ventas saludables.',
          'Bajar la calidad daña tu portafolio y te cierra futuras recomendaciones.',
        ],
      },
      {
        pregunta:
          '¿Por qué incluir en tu propuesta *"Incluye hasta 2 rondas de revisiones consolidadas; cambios adicionales se cotizan aparte"* protege tanto al cliente como a ti?',
        opciones: [
          'Porque impide que el cliente opine sobre su proyecto.',
          'Porque evita ciclos infinitos de cambios improvisados (*scope creep*), mantiene la fecha de entrega y hace que el cliente revise con orden.',
          'Porque obliga a entregar tarde.',
          'Solo sirve para empresas de más de 50 empleados.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Las rondas consolidadas dan espacio justo para feedback real mientras protegen tu calendario y margen de cambios interminables.',
        explicacionesOpciones: [
          'Dos rondas bien gestionadas garantizan que el cliente participe y afine detalles.',
          'Correcto: reglas claras desde el inicio evitan conflictos al final del proyecto.',
          'Al contrario, acelera la aprobación final.',
          'Para un freelance individual estas cláusulas son aún más vitales.',
        ],
      },
      {
        pregunta:
          'Vas a armar tu Portafolio PDF para enviar junto a tu propuesta a una marca comercial. Tienes 20 trabajos antiguos escolares y 4 proyectos recientes muy sólidos. ¿Qué debes incluir?',
        opciones: [
          'Los 24 proyectos sin descripción en un PDF de 45 MB.',
          'Únicamente los 4 proyectos más sólidos (o 3–5 curados), cada uno con breve contexto (problema, rol, solución y enlace), en un PDF ligero (< 5 MB).',
          'Solo una lista de programas que conoces con barras de "90% Photoshop".',
          'Ningún proyecto hasta tener 5 años de experiencia.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Tu portafolio se juzga por tu pieza más débil: pocos casos excelentes con contexto claro y peso ligero generan máxima credibilidad.',
        explicacionesOpciones: [
          'Un PDF de 45 MB falla en correos y los trabajos débiles diluyen tu nivel actual.',
          'Correcto: calidad curada + contexto de negocio + formato ligero.',
          'Las barras arbitrarias de porcentaje no prueban habilidad real.',
          '3–5 buenos proyectos (incluyendo casos propios o micro-retos pulidos) son suficientes para empezar a facturar.',
        ],
      },
    ],
    microReto: {
      titulo: 'Tarifario de 3 paquetes + Propuesta comercial de 1 página lista para enviar',
      tiempoEstimado: '45 min',
      objetivo:
        'Crear tus activos comerciales reales del Nivel 1: hoja de costos/tarifas, 3 paquetes empaquetados y una plantilla de propuesta de 1 página lista para cerrar clientes.',
      entregable:
        'Enlace público a tu propuesta de 1 página (Canva/Figma/Notion/PDF en Drive) + tabla de 3 paquetes con alcance y condiciones claras.',
      pasos: [
        'Calcula en una mini hoja de cálculo tu costo mensual real, horas facturables (80–100h) y tarifa base por hora + 20% de colchón.',
        'Diseña 3 paquetes concretos de tu servicio más fuerte hoy (ej. Edición Reels/Video, OVA/E-learning o Landing + Diseño) especificando entregables, tiempos y 2 rondas de cambios.',
        'Maqueta tu **Propuesta de 1 página** (Problema del cliente → Opciones de paquete → Cronograma → Condiciones 50/50 → Siguiente paso).',
        'Exporta una versión PDF ligera (< 5 MB) y pega el enlace abajo (puedes vincularla a tu Portafolio del Nivel 1).',
      ],
      criteriosCalidad: [
        'Tarifa respaldada por cálculo real de costos fijos y horas facturables.',
        'Los 3 paquetes dejan explícito qué incluye, qué no incluye y límite de revisiones.',
        'La propuesta cabe en 1 página limpia, escaneable en menos de 60 segundos.',
        'Incluye esquema de pago claro (ej. 50% inicio / 50% entrega) y vigencia.',
      ],
    },
  },
}
