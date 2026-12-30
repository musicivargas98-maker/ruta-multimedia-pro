// Contenido didáctico detallado — Nivel 0 (Cimientos), Módulos 9 a 13
// Claves indexadas por el id oficial del módulo en src/data/curriculum.json

export const NIVEL_0_BLOQUE_C = {
  'UNAD-213017': {
    resumen:
      'Aplica teoría del color accesible, jerarquía tipográfica, retículas y formatos vector/bitmap con criterio profesional para interfaces y piezas comerciales.',
    subtemas: [
      {
        titulo: 'Teoría del color y contraste',
        duracion: '12 min',
        explicacion:
          'En diseño digital el color no es decoración arbitraria: comunica jerarquía, estado y emoción. Una paleta sólida se construye con la regla **60-30-10**: 60% color neutro dominante (fondos que dejan descansar la vista), 30% superficies/contenedores secundarios y 10% color de acento para acciones principales, además de colores semánticos consistentes (verde éxito, ámbar advertencia, rojo error).\n\nEn modo oscuro real, evita el contraste extremo de blanco puro `#FFFFFF` sobre negro absoluto `#000000` (produce fatiga visual por halación); usa grises muy oscuros (`#09090B` / `#18181B`) con textos claros suaves (`#E7E7EA`) garantizando siempre un ratio de contraste mínimo **WCAG AA de 4.5:1** para texto normal.',
        porQueImporta:
          'Conecta directamente con SENA-C03 (diseñar la solución multimedial) y con tu perfil UI/UX. Un portafolio que domina contraste accesible y paletas sobrias inmediatamente se ve profesional y no "de plantilla principiante".',
        ejemploReal: {
          titulo: 'Caso aplicado: Auditar el tema oscuro de una plataforma educativa',
          descripcion:
            'Sobre fondo `#09090B`, el texto principal `#E7E7EA` alcanza un contraste superior a 15:1 (comodísimo y sin brillo agresivo), el texto secundario `#A1A1AA` supera 7:1 (WCAG AAA) y los acentos índigo/esmeralda se reservan para el botón principal y barras de avance.',
        },
        puntosClave: [
          'Usa la proporción 60-30-10 y reserva el color de acento para las acciones realmente importantes.',
          'Verifica siempre contraste WCAG AA: mínimo 4.5:1 para texto normal y 3:1 para títulos grandes o iconos.',
          'Nunca comuniques un estado SOLO con color (combina color + icono o texto para personas con daltonismo).',
        ],
        recursos: [
          {
            titulo: 'WebAIM — Verificador oficial de contraste WCAG AA / AAA',
            tipo: 'Referencia',
            url: 'https://webaim.org/resources/contrastchecker/',
          },
          {
            titulo: 'Material Design — Sistema de color y accesibilidad en temas oscuros',
            tipo: 'Guía',
            url: 'https://m3.material.io/styles/color/roles',
          },
        ],
      },
      {
        titulo: 'Tipografía y retículas',
        duracion: '12 min',
        explicacion:
          'El 85% de una interfaz web es texto. Una buena jerarquía tipográfica combina máximo **2 familias** (por ejemplo, una sans-serif limpia como Inter para lectura y una monoespaciada como JetBrains Mono para códigos/métricas) con una escala clara de tamaños, pesos y alturas de línea (`line-height` de `1.5` a `1.65` para párrafos; `1.2` para títulos) y ancho de lectura cómodo de **55 a 75 caracteres por línea**.\n\nLas **retículas (grids)** —como 12 columnas en escritorio y 4 en móvil con múltiplos de `4px/8px` para espaciado— alinean todos los elementos creando ritmo visual y eliminando la sensación de "elementos flotando al azar".',
        porQueImporta:
          'Cuando un diseñador o desarrollador domina tipografía y sistema de espaciado de 8px, sus pantallas lucen limpias incluso sin ilustraciones ni efectos complejos. Es una habilidad crítica tanto en Figma como en CSS Grid/Tailwind.',
        ejemploReal: {
          titulo: 'Caso aplicado: Rediseñar una tarjeta de curso saturada',
          descripcion:
            'Antes: 5 tamaños de letra distintos, bordes pegados al texto y párrafos estirados a 1200px de ancho. Después: escala de 3 niveles (etiqueta 11px uppercase, título 16px semibold, cuerpo 14px con `max-w-prose`), padding uniforme de `16px` (`p-4`) y separación vertical constante de `12px` (`gap-3`).',
        },
        puntosClave: [
          'Limita tus fuentes a 1 o 2 familias y crea jerarquía con tamaño, peso y opacidad/color, no con 6 tipografías distintas.',
          'Mantén líneas de lectura entre 55 y 75 caracteres para lectura larga cómoda.',
          'Aplica sistema espacial base 4px/8px y alineación estricta sobre retícula.',
        ],
        recursos: [
          {
            titulo: 'Practical Typography — Fundamentos esenciales de tipografía digital',
            tipo: 'Guía',
            url: 'https://practicaltypography.com/summary-of-key-rules.html',
          },
          {
            titulo: 'MDN — Conceptos básicos de CSS Grid Layout',
            tipo: 'Documentación',
            url: 'https://developer.mozilla.org/es/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout',
          },
        ],
      },
      {
        titulo: 'Identidad visual y piezas vectoriales/bitmap',
        duracion: '12 min',
        explicacion:
          'Elegir el formato gráfico correcto impacta directamente calidad visual y velocidad de carga. Los **vectores** (`SVG`, `AI`, trazados en Figma) se describen con ecuaciones matemáticas: pesan pocos kilobytes y escalan infinitamente sin pixelarse, ideales para logotipos, iconos, diagramas e ilustraciones planas.\n\nLos **mapas de bits / bitmap** (`WebP`, `AVIF`, `PNG`, `JPEG`) guardan píxeles: son ideales para fotografías, renders 3D y texturas complejas. Para web moderna, exporta fotos en **WebP o AVIF** (hasta 60% más livianos que PNG/JPEG) y usa PNG solo cuando requieras transparencia compleja sin pérdida que SVG no cubra.',
        porQueImporta:
          'Exportar un logo como PNG de 3000px (2 MB) cuando un SVG pesaría 3 KB es uno de los errores más visibles en portafolios junior. Dominar identidad consistente + formatos óptimos une tu formación visual del SENA con rendimiento web de ingeniería.',
        ejemploReal: {
          titulo: 'Caso aplicado: Paquete de assets para una landing page',
          descripcion:
            'Logo e iconos del menú → `SVG` inline o archivo único (< 4 KB). Fotografía hero de 1600px → `WebP` calidad 82 (< 120 KB) con versión móvil de 800px. Miniaturas de portafolio → `WebP` con relación de aspecto fija `16:9` para evitar saltos de layout (CLS).',
        },
        puntosClave: [
          'SVG para logos, iconos e ilustraciones geométricas; WebP/AVIF para fotos y renders.',
          'Define una mini guía de identidad (paleta, tipografía, radios de borde y estilo de iconos) para mantener coherencia en todo el producto.',
          'Exporta siempre al tamaño necesario (máx. 2x para pantallas retina), nunca fotos crudas de 5000px directo a la web.',
        ],
        recursos: [
          {
            titulo: 'web.dev — Guía moderna de optimización de imágenes (WebP, AVIF, SVG)',
            tipo: 'Documentación',
            url: 'https://web.dev/learn/images',
          },
          {
            titulo: 'Squoosh — Herramienta gratuita de Google para comparar y comprimir formatos',
            tipo: 'Referencia',
            url: 'https://squoosh.app/',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'En un dashboard en modo oscuro, el texto secundario gris oscuro sobre fondo negro tiene un ratio de contraste de 2.4:1. ¿Cumple con accesibilidad WCAG AA para texto normal?',
        opciones: [
          'Sí, porque en modo oscuro el mínimo es 2:1.',
          'No: el mínimo WCAG AA para texto normal es 4.5:1; debes aclarar el tono del texto para hacerlo legible sin fatiga.',
          'Sí, siempre que la letra sea en negrita.',
          'No importa el contraste si el diseño se ve minimalista.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'WCAG AA exige al menos 4.5:1 para texto normal (y 3:1 para texto grande ≥ 18pt o 14pt negrita), tanto en modo claro como oscuro.',
        explicacionesOpciones: [
          'El estándar WCAG AA no baja el mínimo en modo oscuro.',
          'Correcto: un ratio de 2.4:1 falla gravemente la legibilidad en pantallas con brillo medio o luz ambiente.',
          'Solo texto grande en negrita (≥ 18.66px) baja el mínimo a 3:1, aún por encima de 2.4:1.',
          'El minimalismo nunca justifica texto ilegible.',
        ],
      },
      {
        pregunta:
          'Debes exportar el logotipo minimalista de una marca y 6 iconos de navegación para una aplicación web responsive. ¿Qué formato es el más adecuado?',
        opciones: [
          'BMP sin compresión.',
          'JPEG a calidad 100%.',
          'SVG vectorial (ligero, nítido en cualquier pantalla y estilizable con CSS).',
          'GIF animado.',
        ],
        correcta: 2,
        explicacionCorrecta:
          'SVG ofrece nitidez infinita en pantallas 4K/Retina, pesa apenas unos kilobytes y permite adaptar colores al tema oscuro/claro.',
        explicacionesOpciones: [
          'BMP genera archivos enormes y no se usa en web.',
          'JPEG no soporta transparencia y genera artefactos alrededor de bordes planos.',
          'Correcto: es el estándar de la industria para logos e iconos web.',
          'GIF limita a 256 colores y se pixela al escalar.',
        ],
      },
      {
        pregunta:
          'Un blog técnico muestra sus artículos ocupando el 100% del ancho en un monitor de 1920px (más de 160 caracteres por línea), y los usuarios se quejan de cansarse al leer. ¿Qué principio tipográfico lo corrige?',
        opciones: [
          'Poner todo el texto en mayúsculas sostenidas.',
          'Limitar el contenedor de lectura a ~60–75 caracteres por línea (`max-w-prose`) con altura de línea cómoda (~1.6).',
          'Cambiar cada párrafo a una fuente distinta para variar.',
          'Reducir el tamaño de letra a 10px.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Cuando la línea es demasiado larga, el ojo pierde el renglón al volver al margen izquierdo; 60–75 caracteres optimizan la velocidad y comodidad de lectura.',
        explicacionesOpciones: [
          'Las mayúsculas sostenidas reducen significativamente la velocidad de lectura.',
          'Correcto: controlar la medida de línea y el interlineado transforma la legibilidad.',
          'Mezclar muchas tipografías genera ruido visual y rompe la jerarquía.',
          '10px es demasiado pequeño e inaccesible en casi cualquier dispositivo.',
        ],
      },
      {
        pregunta:
          'En un formulario, un campo con error solo cambia el borde de gris a rojo, sin icono ni mensaje de texto. ¿Por qué falla en accesibilidad?',
        opciones: [
          'Porque los bordes rojos no existen en CSS.',
          'Porque depende únicamente del color para comunicar información, afectando a personas con daltonismo o baja visión.',
          'Porque los formularios no deben validar errores.',
          'Porque debería reproducir una alarma de audio obligatoria.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'La regla de oro de accesibilidad visual es combinar color con un segundo indicador (icono + texto descriptivo del error).',
        explicacionesOpciones: [
          'CSS soporta cualquier color de borde.',
          'Correcto: un icono de alerta y un mensaje claro indican qué pasó y cómo corregirlo a todos los usuarios.',
          'Validar claramente es clave para una buena experiencia de usuario.',
          'El audio automático resulta intrusivo y poco accesible.',
        ],
      },
    ],
    microReto: {
      titulo: 'Mini Style Guide (Sistema visual base) para tu marca o portafolio',
      tiempoEstimado: '40 min',
      objetivo:
        'Crear una hoja de identidad visual de 1 pantalla (Figma o HTML/CSS) lista para reutilizar en tu portafolio personal.',
      entregable:
        'Enlace a archivo Figma público o página/captura en repositorio con paleta accesible, escala tipográfica y 1 logo/icono en SVG.',
      pasos: [
        'Define tu paleta 60-30-10 en modo oscuro (fondo, superficie, texto principal, texto secundario y 1 color de acento) y verifica cada par en WebAIM Contrast Checker (≥ 4.5:1).',
        'Define tu escala tipográfica (H1, H2, cuerpo, etiqueta) usando máx. 2 familias (ej. Inter + JetBrains Mono) y espaciado múltiplo de 4/8px.',
        'Diseña un isotipo o monograma limpio en formato SVG y optimiza una foto de portada en WebP usando Squoosh (< 150 KB).',
        'Pega el enlace de tu Style Guide o notas abajo.',
      ],
      criteriosCalidad: [
        'Todos los pares de texto/fondo cumplen WCAG AA (≥ 4.5:1) verificado.',
        'Usa máximo 2 familias tipográficas con jerarquía visual clara.',
        'Incluye al menos 1 asset vectorial (SVG) y 1 imagen optimizada (WebP).',
        'Consistencia en radios de borde, espaciado y estilo visual.',
      ],
    },
  },

  'UNAD-40002': {
    resumen:
      'Toma decisiones responsables sobre propiedad intelectual, licencias de código y assets, privacidad de usuarios y uso transparente de tecnología e IA.',
    subtemas: [
      {
        titulo: 'Ética profesional digital',
        duracion: '10 min',
        explicacion:
          'Diseñar y programar productos que usan cientos o miles de personas conlleva responsabilidad directa. La ética profesional digital abarca: rechazar **patrones oscuros (dark patterns)** que engañan al usuario (botones falsos de cancelar, suscripciones ocultas), proteger la privacidad recopilando solo datos necesarios, ser honesto sobre tus alcances con clientes y declarar de forma transparente cuando un contenido ha sido generado o editado sustancialmente con IA.',
        porQueImporta:
          'En la industria remota, tu reputación es tu activo más valioso. Los equipos y clientes serios confían proyectos estratégicos a profesionales íntegros que cuidan al usuario, cumplen acuerdos de confidencialidad (NDA) y no entregan trabajo plagiado.',
        ejemploReal: {
          titulo: 'Caso aplicado: Evitar un patrón oscuro en una landing',
          descripcion:
            'Un cliente pide poner un contador falso que siempre reinicia en "04:59 minutos restantes" y premarcar una casilla oculta de cobro recurrente. Explicas que esas prácticas destruyen la confianza, generan contracargos bancarios y problemas legales, y propones una oferta real con fecha verificable y precio transparente.',
        },
        puntosClave: [
          'Evita patrones oscuros: la buena UX convence por valor real, no por confusión o engaño.',
          'Respeta la privacidad por diseño (mínimo de datos necesarios y consentimiento claro).',
          'Cumple confidencialidad (NDA) y nunca publiques proyectos privados de clientes en tu portafolio sin permiso escrito.',
        ],
        recursos: [
          {
            titulo: 'Deceptive Design — Catálogo de patrones oscuros que debes evitar en UX',
            tipo: 'Referencia',
            url: 'https://www.deceptive.design/types',
          },
          {
            titulo: 'ACM — Código de Ética y Conducta Profesional en Computación',
            tipo: 'Referencia',
            url: 'https://www.acm.org/about-acm/code-of-ethics-in-spanish',
          },
        ],
      },
      {
        titulo: 'Derechos de autor y licencias',
        duracion: '12 min',
        explicacion:
          'Que una foto, música, fuente o código aparezca en Google no significa que sea "gratis para usar". En producción multimedia trabajas con tres mundos de licencias: (1) **Copyright tradicional** (todos los derechos reservados: requiere permiso o compra), (2) **Creative Commons (CC)** para contenido creativo (revisa las siglas: `BY` atribución, `NC` no comercial, `ND` sin derivadas, `SA` compartir igual, `CC0` dominio público), y (3) **Licencias Open Source** para código (`MIT` y `Apache 2.0` muy permisivas para proyectos comerciales; `GPL` exige liberar derivados bajo GPL).',
        porQueImporta:
          'Usar una tipografía comercial sin licencia en una campaña o música con copyright en el video de un cliente puede provocar desmonetización, demandas o la pérdida inmediata del cliente. Conocer licencias te permite construir con tranquilidad legal.',
        ejemploReal: {
          titulo: 'Caso aplicado: Elegir música e iconos para un proyecto comercial',
          descripcion:
            'Necesitas iconos y música de fondo para el sitio de un cliente. Eliges iconos `Lucide` (licencia ISC/MIT — libre para uso comercial) y una pista con licencia `CC BY 4.0` dando crédito en los créditos finales (descartando pistas `CC BY-NC` porque el sitio es comercial).',
        },
        puntosClave: [
          'En Creative Commons, `NC` (No Comercial) prohíbe usar el recurso en proyectos pagados o de clientes.',
          'En software, `MIT` y `Apache 2.0` permiten uso comercial respetando el aviso de copyright original.',
          'Lleva siempre un registro de licencias (fuentes, fotos, música, modelos 3D) por cada proyecto que entregues.',
        ],
        recursos: [
          {
            titulo: 'Creative Commons — Guía clara de tipos de licencias',
            tipo: 'Documentación',
            url: 'https://creativecommons.org/share-your-work/cclicenses/',
          },
          {
            titulo: 'Choose a License — Guía de GitHub para licencias de código abierto',
            tipo: 'Referencia',
            url: 'https://choosealicense.com/',
          },
        ],
      },
      {
        titulo: 'Ciudadanía responsable',
        duracion: '10 min',
        explicacion:
          'Como creador multimedia tienes poder de amplificación: tus piezas gráficas, videos, interfaces y algoritmos moldean cómo otras personas acceden a información y servicios. Ejercer ciudadanía digital responsable significa verificar antes de difundir desinformación, construir productos inclusivos y accesibles para personas con distintas capacidades o conexiones lentas, y aportar constructivamente a comunidades técnicas.',
        porQueImporta:
          'La accesibilidad digital (subtítulos en videos, navegación por teclado, contraste adecuado) y la participación respetuosa en comunidades (GitHub, foros, redes) no solo son éticas: amplían tu audiencia y abren oportunidades profesionales globales.',
        ejemploReal: {
          titulo: 'Caso aplicado: Accesibilidad como ciudadanía digital práctica',
          descripcion:
            'Al publicar un tutorial o demo de tu portafolio, incluyes subtítulos revisados en español, texto alternativo descriptivo (`alt`) en imágenes clave y navegación completa por teclado (`Tab` y `Escape`), permitiendo que cualquier persona pueda aprovecharlo.',
        },
        puntosClave: [
          'La accesibilidad web y audiovisual es un derecho de uso, no un adorno opcional.',
          'Verifica datos antes de diseñar infografías o piezas informativas para no amplificar desinformación.',
          'Tu huella digital en GitHub y LinkedIn construye comunidad y credibilidad a largo plazo.',
        ],
        recursos: [
          {
            titulo: 'W3C WAI — Introducción a la accesibilidad web',
            tipo: 'Documentación',
            url: 'https://www.w3.org/WAI/fundamentals/accessibility-intro/es',
          },
          {
            titulo: 'Buscar guías: Ciudadanía digital responsable y huella profesional',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=ciudadania+digital+responsable+creadores+contenido+etica',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Encuentras una pista musical espectacular con licencia `CC BY-NC 4.0` y quieres usarla en el video comercial pagado de una empresa cliente. ¿Puedes usarla solo dando crédito al autor?',
        opciones: [
          'Sí, porque Creative Commons siempre permite uso comercial si das crédito.',
          'No, porque la cláusula `NC` (No Comercial) prohíbe usarla en proyectos con fines comerciales sin permiso expreso del autor.',
          'Sí, siempre que el video dure menos de 30 segundos.',
          'Sí, si aceleras la canción un 5%.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'La sigla `NC` restringe estrictamente el uso a fines no comerciales; para un cliente comercial debes elegir `CC0`, `CC BY`, comprar licencia o pedir autorización escrita.',
        explicacionesOpciones: [
          'Solo las licencias CC sin la sigla `NC` permiten uso comercial.',
          'Correcto: respetar las cláusulas `BY`, `NC`, `ND` y `SA` evita reclamos legales y bloqueos.',
          'No existe una regla legal universal de "30 segundos libres" para uso comercial.',
          'Alterar levemente una obra no elimina los derechos de autor.',
        ],
      },
      {
        pregunta:
          'Construiste un dashboard privado para una empresa bajo acuerdo de confidencialidad (NDA) y te quedó increíble. ¿Cómo puedes mostrar tu experiencia en tu portafolio de forma ética?',
        opciones: [
          'Publicar capturas con los datos reales de clientes y el código completo en un repositorio público.',
          'Pedir autorización escrita o crear una versión anonimizada/reconstruida con datos ficticios que muestre el proceso técnico sin revelar secretos ni marca del cliente.',
          'Subirlo a un repositorio público pero con un nombre raro para que no lo encuentren.',
          'Compartir la contraseña de acceso del cliente en tu hoja de vida.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Respetar el NDA y demostrar tu capacidad mediante permiso explícito o casos anonimizados protege legalmente a tu cliente y demuestra profesionalismo.',
        explicacionesOpciones: [
          'Viola el NDA y expone información sensible, lo que puede acarrear acciones legales.',
          'Correcto: es el estándar ético de la industria para documentar experiencia sin filtrar datos privados.',
          'Los repositorios públicos son indexados y accesibles para cualquiera.',
          'Exponer credenciales es una falta grave de seguridad y ética.',
        ],
      },
      {
        pregunta:
          '¿Cuál de las siguientes prácticas de interfaz es un "patrón oscuro" (dark pattern) que debes evitar?',
        opciones: [
          'Pedir confirmación clara antes de borrar el progreso guardado.',
          'Permitir activar suscripción con 1 clic pero esconder la cancelación tras 6 pantallas confusas o llamada telefónica obligatoria.',
          'Mostrar el precio total con impuestos antes de pagar.',
          'Ofrecer modo oscuro y modo claro en Ajustes.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Dificultar intencionalmente la cancelación ("Roach Motel") es un patrón engañoso clásico que daña la confianza y ya es sancionado en varias jurisdicciones.',
        explicacionesOpciones: [
          'Confirmar acciones destructivas protege al usuario; es buena UX, no un patrón oscuro.',
          'Correcto: crear asimetría deliberada para atrapar al usuario es un patrón engañoso.',
          'La transparencia de precios es una buena práctica ética.',
          'Dar control sobre la apariencia mejora la accesibilidad y comodidad.',
        ],
      },
      {
        pregunta:
          'Vas a incluir una librería open source con licencia `MIT` en una aplicación web comercial. ¿Qué requisito principal debes cumplir?',
        opciones: [
          'Pagar regalías mensuales al autor.',
          'Mantener el aviso de copyright y el texto de la licencia MIT en las copias/distribución correspondiente.',
          'Liberar obligatoriamente todo tu código propietario bajo licencia pública.',
          'No puedes usar librerías MIT en proyectos comerciales.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'MIT es una licencia permisiva: autoriza uso comercial, modificación y distribución manteniendo el aviso de copyright y la licencia.',
        explicacionesOpciones: [
          'MIT no exige regalías.',
          'Correcto: esa es la única obligación central de MIT.',
          'Ese requisito corresponde a licencias copyleft fuertes como GPL, no a MIT.',
          'Gran parte del software comercial del mundo usa librerías MIT (como React).',
        ],
      },
    ],
    microReto: {
      titulo: 'Auditoría de licencias y ética de tu proyecto de portafolio',
      tiempoEstimado: '25 min',
      objetivo:
        'Crear un archivo `CREDITS_AND_LICENSES.md` real para tu portafolio y auditar que no existan recursos sin licencia comercial ni patrones confusos.',
      entregable:
        'Archivo `LICENSE` (MIT) + `CREDITS.md` en tu repositorio de portafolio con el listado de fuentes, iconos, librerías e imágenes y sus licencias verificadas.',
      pasos: [
        'Lista todas las tipografías, iconos, librerías y fotos que planeas usar en tu portafolio.',
        'Verifica la licencia exacta de cada recurso (ej. Google Fonts OFL, Lucide ISC, Unsplash, MIT) y reemplaza cualquiera que sea `NC` o de origen desconocido.',
        'Agrega un archivo `LICENSE` (MIT si quieres código abierto) y un `CREDITS.md` claro en tu repo.',
        'Revisa tu proyecto contra 3 puntos éticos: accesibilidad básica, cero datos privados expuestos y atribución correcta.',
      ],
      criteriosCalidad: [
        'El 100% de recursos listados tiene licencia verificada y compatible con tu uso.',
        'Diferencia correctamente licencias de código (MIT/Apache) y de contenido creativo (CC/OFL).',
        'Incluye revisión explícita de privacidad y accesibilidad básica.',
        'Formato limpio listo para acompañar cualquier proyecto real.',
      ],
    },
  },

  'EXTRA-01': {
    resumen:
      'Domina el flujo real de Git y GitHub que exigen todos los equipos remotos: commits atómicos, ramas seguras, Pull Requests y un README que venda tu trabajo.',
    subtemas: [
      {
        titulo: 'Repositorios, commits y ramas',
        duracion: '14 min',
        explicacion:
          'Git es una máquina del tiempo para tu código. Un **repositorio** almacena todo el historial del proyecto; un **commit** es una fotografía con mensaje descriptivo de un cambio lógico concreto (no "cambios varios" con 40 archivos mezclados); y una **rama (`branch`)** es una línea paralela segura donde desarrollas una mejora sin romper `main` (la versión estable en producción).\n\nEl ciclo diario que repetirás miles de veces es: `git status` → `git checkout -b feat/mi-mejora` → editar → `git add <archivos>` → `git commit -m "feat: ..."` → `git push -u origin feat/mi-mejora`.',
        porQueImporta:
          'Ningún equipo de software ni estudio interactivo serio trabaja enviando `.zip` por WhatsApp. Dominar commits limpios y ramas te permite experimentar sin miedo, revertir errores en segundos y desplegar automáticamente en Vercel/Netlify.',
        ejemploReal: {
          titulo: 'Caso aplicado: Desarrollar una nueva sección sin dañar producción',
          descripcion:
            'Tu portafolio ya está en vivo en `main`. Quieres añadir modo claro, así que creas `git checkout -b feat/modo-claro`. Haces 2 commits atómicos (`feat: agregar tokens de tema claro`, `feat: agregar selector en ajustes`), pruebas el build y solo cuando todo pasa sin errores integras a `main`.',
        },
        puntosClave: [
          'Haz commits pequeños y atómicos con mensajes claros (ej. `feat:`, `fix:`, `style:`, `docs:`).',
          'Revisa siempre `git status` y `git diff` antes de confirmar para evitar subir archivos basura o `.env`.',
          'Usa ramas para cambios medianos o grandes; mantén `main` siempre compilable y desplegable.',
        ],
        recursos: [
          {
            titulo: 'GitHub Docs — Guía de inicio rápido con Git y GitHub',
            tipo: 'Documentación',
            url: 'https://docs.github.com/es/get-started/start-your-journey/hello-world',
          },
          {
            titulo: 'Learn Git Branching — Simulador visual interactivo de ramas',
            tipo: 'Referencia',
            url: 'https://learngitbranching.js.org/?locale=es_ES',
          },
        ],
      },
      {
        titulo: 'README profesional para portafolio',
        duracion: '10 min',
        explicacion:
          'El `README.md` es la portada de tu repositorio y, muchas veces, lo único que un reclutador o cliente lee antes de decidir si abre tu código o te llama a entrevista. Un README profesional no dice solo "proyecto final": incluye (1) **Qué resuelve** en 2 líneas, (2) **Enlace al demo en vivo** y capturas/GIF claros, (3) **Stack y decisiones técnicas**, (4) **Cómo ejecutarlo localmente** (`npm install && npm run dev`), y (5) **Aprendizajes o próximos pasos**.',
        porQueImporta:
          'Un buen código con un README vacío pasa desapercibido. Un proyecto sólido con demo desplegada en Vercel, capturas limpias y explicación de tus decisiones de ingeniería te posiciona por encima del 90% de candidatos junior.',
        ejemploReal: {
          titulo: 'Caso aplicado: README de Ruta Multimedia',
          descripcion:
            'Cabecera con título, badge de demo en vivo (`ruta-multimedia-pro.vercel.app`) y captura en modo oscuro; lista concisa de funcionalidades (flujo guiado, PWA offline, respaldo JSON); comandos de instalación; y breve explicación de la arquitectura modular en React + Vite + Tailwind.',
        },
        puntosClave: [
          'Coloca el enlace a la demo en vivo y una captura real en los primeros segundos de lectura.',
          'Explica el problema que resuelve y 2 o 3 decisiones técnicas clave, no solo una lista de librerías.',
          'Incluye instrucciones exactas para correrlo localmente sin errores.',
        ],
        recursos: [
          {
            titulo: 'GitHub Docs — Sintaxis básica de escritura y formato Markdown',
            tipo: 'Documentación',
            url: 'https://docs.github.com/es/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax',
          },
          {
            titulo: 'Make a README — Plantilla y principios para READMEs claros',
            tipo: 'Guía',
            url: 'https://www.makeareadme.com/',
          },
        ],
      },
      {
        titulo: 'Pull requests y flujo básico',
        duracion: '12 min',
        explicacion:
          'Un **Pull Request (PR)** es una propuesta formal en GitHub para fusionar tu rama hacia `main` (o `develop`). Permite que tú mismo o tus compañeros revisen el diff línea por línea, corran verificaciones automáticas (preview de Vercel, tests, build) y dejen comentarios constructivos antes de integrar el código.\n\nIncluso trabajando solo, abrir PRs pequeños te entrena en el flujo real de empresas remotas: descripción clara ("Qué cambia / Cómo se probó / Captura"), revisión propia del diff y *merge* limpio.',
        porQueImporta:
          'En tu primer día en un equipo remoto te pedirán clonar el repo, crear una rama, abrir un PR y responder a un Code Review. Practicar este flujo desde el Nivel 0 hace que llegues con experiencia real.',
        ejemploReal: {
          titulo: 'Caso aplicado: PR con preview automático en Vercel',
          descripcion:
            'Subes la rama `fix/filtros-movil` y abres un PR en GitHub. Vercel genera automáticamente una URL temporal de vista previa solo para esa rama. La pruebas desde tu celular real, confirmas que no hay overflow horizontal y haces Merge a `main`.',
        },
        puntosClave: [
          'Un buen PR explica QUÉ cambió, POR QUÉ y CÓMO verificarlo (con captura si toca interfaz).',
          'Mantén los PRs enfocados en un solo tema para facilitar la revisión y evitar conflictos de merge.',
          'Al resolver conflictos de merge, lee ambos lados con calma y ejecuta el build antes de confirmar.',
        ],
        recursos: [
          {
            titulo: 'GitHub Docs — Acerca de las solicitudes de cambios (Pull Requests)',
            tipo: 'Documentación',
            url: 'https://docs.github.com/es/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests',
          },
          {
            titulo: 'Conventional Commits — Estándar de mensajes de commit profesionales',
            tipo: 'Referencia',
            url: 'https://www.conventionalcommits.org/es/',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Tu sitio de portafolio está desplegado en Vercel conectado a la rama `main`. Quieres rediseñar por completo la barra de navegación sin arriesgar el sitio en producción. ¿Qué comando ejecutas primero?',
        opciones: [
          'Editar directamente en `main` y hacer push cada 5 minutos aunque esté roto.',
          '`git checkout -b feat/nueva-navegacion` (o `git switch -c feat/nueva-navegacion`) para trabajar en una rama aislada.',
          'Borrar la carpeta `.git` y empezar de nuevo.',
          'Copiar la carpeta del proyecto al Escritorio como `portafolio_nuevo2`.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Crear una rama dedicada te permite iterar, probar e incluso previsualizar cambios sin afectar `main` hasta que todo funcione.',
        explicacionesOpciones: [
          'Subir código roto a `main` rompe inmediatamente tu sitio público en Vercel.',
          'Correcto: es el flujo estándar de trabajo con ramas en Git.',
          'Borrar `.git` destruye todo el historial de versiones del proyecto.',
          'Duplicar carpetas manuales te hace perder historial y genera conflictos.',
        ],
      },
      {
        pregunta:
          '¿Cuál de estos mensajes de commit es realmente útil cuando dentro de 2 meses necesites encontrar qué cambio introdujo un ajuste en el filtro móvil?',
        opciones: [
          '`cambios`',
          '`asdfgh arreglado final 2`',
          '`fix(filtros): ajustar envoltura de botones de estado en móvil 390px`',
          '`actualizacion`',
        ],
        correcta: 2,
        explicacionCorrecta:
          'Sigue Conventional Commits: indica tipo (`fix`), ámbito (`filtros`) y el cambio concreto de forma concisa.',
        explicacionesOpciones: [
          'No dice qué cambió ni en qué módulo.',
          'Imposible saber qué contiene al revisar `git log`.',
          'Correcto: permite entender el historial de un vistazo y localizar cambios rápido.',
          'Demasiado genérico; no aporta trazabilidad.',
        ],
      },
      {
        pregunta:
          'Un reclutador técnico abre tu repositorio de portafolio en GitHub y solo tiene 45 segundos. ¿Qué combinación en el `README.md` maximiza tu impacto?',
        opciones: [
          'Dejar el README por defecto de Vite (`React + Vite template`).',
          'Resumen claro en 2 líneas, enlace al demo en vivo, 1–2 capturas reales, decisiones técnicas clave y comandos para correrlo.',
          'Pegar 300 líneas de código fuente dentro del README.',
          'Escribir solo tu nombre y correo sin explicar el proyecto.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Muestra valor inmediato (demo + visual), criterio técnico y facilidad para evaluar el proyecto.',
        explicacionesOpciones: [
          'El README genérico da la impresión de proyecto sin terminar.',
          'Correcto: responde en segundos qué construiste, cómo se ve y cómo piensas técnicamente.',
          'El código ya está en los archivos; el README explica contexto, arquitectura y uso.',
          'Sin contexto ni demo, el reclutador rara vez explorará los archivos internos.',
        ],
      },
      {
        pregunta:
          '¿Para qué sirve abrir un Pull Request en GitHub antes de fusionar tu rama a `main`?',
        opciones: [
          'Para eliminar todas las ramas del repositorio automáticamente.',
          'Para revisar el diff de cambios, validar previews/builds automáticos y documentar/discutir la integración antes de mezclarla en `main`.',
          'Solo sirve si trabajas en una empresa de más de 100 programadores.',
          'Para comprimir las imágenes del proyecto.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'El PR funciona como compuerta de calidad, revisión y registro histórico tanto en equipos como en proyectos individuales.',
        explicacionesOpciones: [
          'Un PR revisa e integra cambios; borrar la rama es opcional después del merge.',
          'Correcto: garantiza calidad, trazabilidad y aprendizaje mediante revisiones.',
          'Incluso equipos de 1 o 2 personas se benefician de auto-revisar sus PRs y previews.',
          'GitHub PR no comprime imágenes automáticamente.',
        ],
      },
    ],
    microReto: {
      titulo: 'Flujo completo de rama + Pull Request + README profesional en GitHub',
      tiempoEstimado: '35 min',
      objetivo:
        'Practicar el ciclo real de GitHub creando o mejorando un repositorio público con una rama, commits semánticos, Pull Request y README completo.',
      entregable:
        'Enlace HTTPS a tu repositorio (o Pull Request fusionado) en GitHub con README profesional.',
      pasos: [
        'Crea un repositorio nuevo (ej. `mi-portafolio-v1` o `notas-ruta-multimedia`) o usa uno existente tuyo.',
        'Crea una rama `docs/readme-profesional`, redacta un `README.md` con descripción, captura o diagrama, stack y pasos de ejecución.',
        'Haz al menos 2 commits atómicos siguiendo formato `docs:` / `feat:`, súbelos con `git push` y abre un Pull Request en GitHub con descripción clara.',
        'Revisa tu propio diff en la pestaña "Files changed", fusiona el PR a `main` y pega la URL del repositorio abajo.',
      ],
      criteriosCalidad: [
        'Existe un PR real revisado y fusionado en el historial del repositorio.',
        'Los mensajes de commit son claros y descriptivos (nada de "final2").',
        'El README tiene título, propósito, vista previa/estructura y cómo ejecutarlo.',
        'Incluye `.gitignore` limpio sin archivos temporales ni secretos.',
      ],
    },
  },

  'EXTRA-02': {
    resumen:
      'Aprende a usar IA generativa como acelerador profesional —con prompts estructurados, consistencia visual y refinamiento manual— sin perder identidad ni criterio humano.',
    subtemas: [
      {
        titulo: 'Prompting visual y guiones con precisión',
        duracion: '12 min',
        explicacion:
          'Pedirle a una IA "hazme una imagen cool de tecnología" produce resultados genéricos que se notan al instante. Un **prompt visual profesional** actúa como dirección de arte estructurada con 6 bloques claros: (1) **Sujeto y acción**, (2) **Encuadre y lente** (plano medio, 50mm, ángulo bajo), (3) **Iluminación** (luz suave lateral, rim light cálida), (4) **Estilo y textura** (editorial fotográfico, 3D estilizado mate), (5) **Paleta cromática**, y (6) **Restricciones / relación de aspecto** (sin texto incrustado, 16:9).\n\nEn guiones multimedia aplica el mismo principio: define **rol, audiencia exacta, duración en segundos, tono, estructura (gancho → desarrollo → CTA) y formato de salida en tabla** (Escena | Visual | Audio/Voz | Texto en pantalla).',
        porQueImporta:
          'Los estudios y agencias ya no pagan por "generar imágenes aleatorias", sino por profesionales multimedia que dirigen la IA con lenguaje cinematográfico, fotográfico y narrativo (lo que aprendes en SENA + UNAD) para producir bocetos, storyboards y conceptos 5 veces más rápido.',
        ejemploReal: {
          titulo: 'Caso aplicado: Prompt estructurado para hero visual de producto',
          descripcion:
            'En vez de "diseñador trabajando en computador futurista", escribes: "Fotografía editorial en estudio minimalista oscuro, vista tres cuartos de un escritorio de madera nogal con monitor ultrawide mostrando interfaz limpia, luz lateral suave fría con acento cálido de lámpara de escritorio, lente 50mm f/2.8, grano sutil, paleta grafito e índigo, espacio negativo a la izquierda para titular web, sin texto ni marcas de agua, 16:9".',
        },
        puntosClave: [
          'Usa vocabulario real de fotografía, diseño y guion (plano, lente, luz, composición, ritmo) en vez de adjetivos vacíos ("épico", "increíble").',
          'Deja espacio negativo explícito cuando la imagen vaya a llevar títulos o botones encima en una interfaz.',
          'Itera cambiando una sola variable por vez para entender qué controló el resultado.',
        ],
        recursos: [
          {
            titulo: 'Anthropic / OpenAI — Guías oficiales de ingeniería de prompts claros',
            tipo: 'Documentación',
            url: 'https://platform.openai.com/docs/guides/prompt-engineering',
          },
          {
            titulo: 'Buscar guías: Dirección de arte y vocabulario fotográfico para prompts visuales',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=vocabulario+fotografico+iluminacion+planos+prompts+ia+visual',
          },
        ],
      },
      {
        titulo: 'Consistencia de estilo e iluminación',
        duracion: '12 min',
        explicacion:
          'El mayor delator de un proyecto amateur hecho con IA es que la imagen 1 parece anime, la imagen 2 parece foto con flash y la imagen 3 parece render plástico. Para lograr **consistencia de serie** en una campaña, storyboard o sitio web necesitas fijar una **biblia de estilo**: misma descripción de iluminación, misma paleta hex/tonal, mismo tipo de lente/trazo, uso de imágenes de referencia de estilo (*style reference*), referencia de personaje y semillas (*seeds*) controladas.\n\nAun así, nunca confíes en que el primer intento salga idéntico: genera lotes pequeños, selecciona la imagen ancla y úsala como referencia visual para el resto de piezas.',
        porQueImporta:
          'Una marca o videojuego exige coherencia visual total entre todas sus pantallas y escenas. Quien sabe mantener un mismo lenguaje visual a través de 10 piezas generadas puede producir storyboards, campañas y conceptos de nivel agencia.',
        ejemploReal: {
          titulo: 'Caso aplicado: Serie de 4 ilustraciones coherentes para una landing',
          descripcion:
            'Defines un bloque fijo de estilo reutilizable ("ilustración editorial isométrica mate, trazos finos #27272A, paleta zinc oscuro + acentos índigo y esmeralda, iluminación cenital suave") y solo cambias el objeto central en cada uno de los 4 prompts, usando la primera ilustración aprobada como referencia de estilo.',
        },
        puntosClave: [
          'Crea un "bloque maestro de estilo" fijo y reutilízalo intacto en todas las piezas de una misma serie.',
          'Mantén coherentes la dirección de luz, el nivel de detalle y la saturación cromática.',
          'Usa la mejor imagen inicial como referencia visual ancla para las siguientes escenas.',
        ],
        recursos: [
          {
            titulo: 'Buscar guías: Consistencia de personaje y estilo en IA generativa visual',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=consistencia+estilo+personajes+ia+generativa+storyboards+referencia',
          },
          {
            titulo: 'Google DeepMind — Principios de creación visual responsable con IA',
            tipo: 'Referencia',
            url: 'https://deepmind.google/technologies/',
          },
        ],
      },
      {
        titulo: 'Integración con edición manual para conservar toque humano',
        duracion: '12 min',
        explicacion:
          'La IA generativa brilla en ideación rápida, bocetos, fondos y variaciones, pero falla con frecuencia en detalles críticos: tipografía deformada, manos/anatomía incoherente, perspectivas torcidas, reflejos imposibles o textos con tono robótico. El flujo profesional es **híbrido (IA → Curación → Edición manual)**:\n\nGeneras la base limpia sin texto incrustado, luego pasas a **Figma / Photoshop / Illustrator / DaVinci Resolve** para corregir artefactos, igualar color (color grading), añadir tipografía real nítida, integrar la retícula de marca y afinar el ritmo humano en edición.',
        porQueImporta:
          'Este flujo híbrido es la ventaja definitiva del ingeniero multimedia moderno: tienes la velocidad de la IA más el control técnico y el criterio estético manual que distingue un producto profesional de contenido genérico descartable.',
        ejemploReal: {
          titulo: 'Caso aplicado: Pieza promocional híbrida (IA + Figma)',
          descripcion:
            'Generas una fotografía base de textura y ambiente oscuro con espacio negativo limpio (sin texto). La importas a Figma, aplicas un degradado sutil para garantizar contraste WCAG AA, colocas tipografía real en Inter, tu logo SVG nítido y un botón CTA alineado a retícula, y exportas a WebP optimizado.',
        },
        puntosClave: [
          'Nunca dejes que la IA renderice el texto final de un diseño UI o pieza comercial: pon siempre tipografía real en Figma/edición.',
          'Audita siempre artefactos (bordes, manos, ojos, simetría, sombras) y corrígelos manualmente antes de entregar.',
          'La IA propone borradores rápidos; tu criterio humano decide qué comunica, qué se elimina y cómo se integra.',
        ],
        recursos: [
          {
            titulo: 'Figma — Guías oficiales de composición, máscaras y exportación web',
            tipo: 'Documentación',
            url: 'https://help.figma.com/hc/es-es',
          },
          {
            titulo: 'Buscar guías: Flujo híbrido IA generativa con Photoshop, Figma y DaVinci',
            tipo: 'Guía',
            url: 'https://www.google.com/search?q=flujo+hibrido+ia+generativa+figma+photoshop+davinci+produccion',
          },
        ],
      },
    ],
    quiz: [
      {
        pregunta:
          'Necesitas una imagen generada con IA para el banner principal de una web donde irá un titular y un botón al lado izquierdo. ¿Qué instrucción hace la mayor diferencia en el prompt?',
        opciones: [
          'Agregar al final "ultra mega realista 8K increíble obra maestra".',
          'Indicar composición con espacio negativo limpio a la izquierda, dirección de luz, paleta de la marca y "sin texto incrustado".',
          'Pedirle a la IA que dibuje también el botón y todo el texto del sitio dentro de la imagen.',
          'Escribir una sola palabra: "tecnología".',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Definir espacio negativo y excluir texto permite montar tipografía real accesible y responsive en HTML/CSS encima de la imagen.',
        explicacionesOpciones: [
          'Las palabras de relleno no controlan composición ni legibilidad para la interfaz.',
          'Correcto: dirige la composición pensando en cómo la imagen convivirá con la UI real.',
          'El texto incrustado en imagen no es responsive, no es accesible y suele presentar errores tipográficos.',
          'Un prompt de una palabra devuelve imágenes genéricas inutilizables en un layout real.',
        ],
      },
      {
        pregunta:
          'Estás creando un storyboard de 6 escenas para un video explicativo usando IA, pero cada escena sale con un estilo visual distinto. ¿Cómo aseguras consistencia?',
        opciones: [
          'Cambiar completamente de herramienta en cada escena.',
          'Fijar un bloque maestro de estilo (iluminación, lente, paleta, técnica) idéntico en todos los prompts y usar la escena 1 aprobada como referencia de estilo.',
          'Dejar que cada escena tenga estilo distinto para que parezca más variado.',
          'Usar prompts de menos de 4 palabras.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Un bloque de estilo constante + referencia visual ancla mantiene coherencia cromática, de iluminación y acabado en toda la serie.',
        explicacionesOpciones: [
          'Cambiar de herramienta aumenta aún más la inconsistencia visual.',
          'Correcto: separar lo constante (estilo/luz) de lo variable (acción/escena) es la clave de producción profesional.',
          'La inconsistencia involuntaria hace que la pieza se vea amateur y desconectada.',
          'Los prompts demasiado breves dejan todo el estilo al azar del modelo.',
        ],
      },
      {
        pregunta:
          'Una imagen generada con IA se ve atractiva a primera vista, pero tiene el texto del cartel deformado y una sombra que apunta hacia el lado contrario de la luz. ¿Qué debe hacer un profesional multimedia?',
        opciones: [
          'Publicarla tal cual porque casi nadie se fija.',
          'Llevarla a edición manual (Photoshop/Figma) para limpiar artefactos, corregir luz/color y añadir tipografía real antes de exportar.',
          'Bajar la resolución hasta que quede borrosa y no se note.',
          'Descartar el uso de IA para siempre.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'El flujo híbrido aprovecha la velocidad de generación y garantiza acabado profesional mediante curación y retoque manual.',
        explicacionesOpciones: [
          'Los errores de texto y luz son lo primero que delata falta de cuidado profesional.',
          'Correcto: el toque humano en postproducción eleva la pieza a nivel comercial.',
          'Empeorar la calidad visual daña toda la presentación.',
          'El problema no es usar IA, sino saltar la etapa de control de calidad y edición manual.',
        ],
      },
      {
        pregunta:
          'Al usar IA para redactar el borrador de un guion comercial de 45 segundos para un cliente, ¿qué formato de prompt entrega el resultado más accionable para producción audiovisual?',
        opciones: [
          '"Escribe algo chévere sobre café."',
          'Especificar público objetivo, duración (45s), tono, objetivo del CTA y pedir tabla con columnas: Tiempo | Plano/Visual | Voz en off | Texto en pantalla, para luego editarlo con criterio propio.',
          'Pedir un ensayo académico de 10 páginas sin estructura visual.',
          'Copiar y grabar el primer párrafo que devuelva sin leerlo en voz alta.',
        ],
        correcta: 1,
        explicacionCorrecta:
          'Un guion técnico en tabla conecta imagen, ritmo, voz y texto desde el primer borrador, facilitando la revisión humana y la grabación.',
        explicacionesOpciones: [
          'Sin público, tono ni duración el resultado será genérico e inservible para grabar.',
          'Correcto: la estructura de guion técnico acelera producción y deja el control editorial en tus manos.',
          'Un ensayo no sirve como guía de planos ni tiempos de locución.',
          'Todo guion debe leerse en voz alta y ajustarse al ritmo natural y voz real de marca.',
        ],
      },
    ],
    microReto: {
      titulo: 'Pieza híbrida de portafolio (Guion + Serie visual consistente + Acabado manual)',
      tiempoEstimado: '45 min',
      objetivo:
        'Producir una mini campaña o cabecera de producto combinando dirección de prompts con edición manual limpia en Figma/Photoshop/Canva Pro.',
      entregable:
        'Enlace a Figma, Behance, Drive o carpeta de GitHub mostrando: (1) tu bloque maestro de prompt, (2) 2 imágenes consistentes base, y (3) la pieza final editada con tipografía real y contraste verificado.',
      pasos: [
        'Escribe un guion corto de 30 segundos en tabla (Tiempo | Visual | Audio | Texto) para presentar tu perfil o un proyecto de portafolio.',
        'Crea un bloque maestro de estilo (iluminación, lente, paleta y espacio negativo sin texto) y genera 2 visuales coherentes entre sí.',
        'Importa la mejor imagen a Figma o editor gráfico, corrige encuadre/color, añade tipografía real legible (WCAG AA) y tu marca/SVG.',
        'Documenta brevemente el "antes (IA cruda) vs después (acabado manual)" y pega el enlace abajo.',
      ],
      criteriosCalidad: [
        'Las 2 imágenes comparten claramente la misma paleta, técnica y dirección de luz.',
        'La tipografía final fue añadida manualmente en edición (cero texto deformado por IA).',
        'El contraste entre el texto superpuesto y la imagen cumple legibilidad WCAG AA.',
        'Incluye comparación o notas claras de qué corregiste manualmente.',
      ],
    },
  },
}
