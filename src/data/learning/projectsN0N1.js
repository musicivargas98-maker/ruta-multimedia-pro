// Escalera de Mini-Proyectos — Nivel 0 (13 módulos) y Nivel 1 (11 módulos)
// Cada módulo define: retoBase (UNAD), plusIndustria (estándar profesional),
// aporteAlPortafolio (hilo conductor hacia el Proyecto Integrador del nivel) y 3 criterios de rúbrica.

export const PROJECTS_N0_N1 = {
  // ======================== NIVEL 0: CIMIENTOS (13) ========================
  'UNAD-202456784': {
    titulo: 'Brief técnico-creativo y arquitectura inicial de producto multimedia',
    objetivo: 'Definir la tipología digital óptima y el ciclo de vida de un producto real antes de producir.',
    escenario:
      'Un emprendimiento local te pide "hacer una app" sin tener claridad de alcance. Debes entregar una propuesta ejecutiva de 1 página que defina la solución correcta y evite sobreingeniería.',
    retoBase:
      'Redacta un brief de 1 página definiendo el problema, el usuario objetivo, la tipología multimedia elegida (web/PWA, audiovisual, e-learning o 3D) y las 5 fases del ciclo de vida con 1 entregable por fase.',
    plusIndustria:
      'Versiona el brief en Markdown limpio (listo para GitHub/Notion), añade 1 métrica cuantitativa de éxito (ej. carga < 2.5s o tasa de registro) y justifica por qué descartas alternativas más costosas.',
    aporteAlPortafolio:
      'Establece la visión, el alcance y el documento fundacional de tu Proyecto Integrador N0 (Kit de Fundamentos + Repositorio Base).',
    entregable: 'Brief de 1 página en Markdown/Notion/GitHub o pegado en el laboratorio.',
    tiempoEstimado: '1–1.5 h',
    herramientas: ['Markdown / GitHub', 'Notion / Google Docs', 'Excalidraw'],
    pasos: [
      'Define el cliente real o caso elegido, el perfil de usuario y la fricción concreta a resolver.',
      'Elige la tipología multimedia adecuada y justifica por qué descartas opciones más caras.',
      'Traza las 5 fases del ciclo de vida con entregables verificables y una métrica medible.',
      'Envía el texto o enlace a evaluación con Gemini.',
    ],
    rubrica: [
      'Define usuario objetivo, problema concreto y tipología multimedia justificada con criterio técnico.',
      'Estructura las 5 fases del ciclo de vida con entregables verificables y al menos una métrica medible.',
      'Redacción ejecutiva clara en formato profesional lista para presentar a un cliente real.',
    ],
  },
  'UNAD-200611': {
    titulo: 'Motor de reglas de negocio y tablas de verdad para una app multimedia',
    objetivo: 'Validar lógica booleana y conjuntos antes de escribir condicionales en producción.',
    escenario:
      'Debes especificar sin ambigüedades las reglas de filtrado, descarga y desbloqueo de insignias de una biblioteca multimedia antes de que el equipo programe.',
    retoBase:
      'Formula 3 reglas de negocio en lógica proposicional, construye 1 tabla de verdad completa (3 variables = 8 filas), simplifica una expresión con De Morgan y aplica 1 operación de conjuntos (intersección o diferencia).',
    plusIndustria:
      'Traduce las reglas a expresiones JavaScript limpias y documenta 3 casos borde reales (vacío, nulo, valor cero) como especificación técnica lista para QA.',
    aporteAlPortafolio:
      'Construye la documentación de reglas lógicas y criterios de validación de tu Repositorio Base del Nivel 0.',
    entregable: 'Especificación lógica en Markdown/Gist o texto estructurado con tabla y expresiones.',
    tiempoEstimado: '1–1.5 h',
    herramientas: ['Markdown / GitHub Gist', 'VS Code', 'Consola JS'],
    pasos: [
      'Define 3 reglas concretas (acceso, filtro combinado y desbloqueo de logro).',
      'Arma la tabla de verdad de 8 filas para la regla principal verificando cero contradicciones.',
      'Traduce a código booleano limpio, aplica De Morgan y describe una operación de conjuntos.',
      'Documenta 3 casos borde y evalúa tu especificación con Gemini.',
    ],
    rubrica: [
      'Tabla de verdad completa y matemáticamente exacta para todas las combinaciones.',
      'Expresiones booleanas sin ambigüedad y uso correcto de De Morgan y teoría de conjuntos.',
      'Casos borde reales claramente prevenidos con formato técnico legible.',
    ],
  },
  'UNAD-200610': {
    titulo: 'Protocolo de entorno en la nube, nomenclatura y respaldo 3-2-1',
    objetivo: 'Estandarizar carpetas, permisos colaborativos y seguridad básica para trabajo remoto.',
    escenario:
      'Un estudio creativo pierde horas entre archivos "final_v3_OK" y sufrió un borrado accidental en Drive. Debes crear su protocolo operativo.',
    retoBase:
      'Diseña una estructura maestra de carpetas numeradas, convención de nombres sin espacios/tildes, matriz de permisos (interno vs cliente) y una curación de 6 fuentes técnicas oficiales.',
    plusIndustria:
      'Implementa un plan real de respaldo 3-2-1, audita 2FA en tus cuentas clave y redacta un `.gitignore` base que bloquee archivos `.env` y temporales pesados.',
    aporteAlPortafolio:
      'Organiza el espacio de trabajo en la nube y el esquema de seguridad/carpetas sobre el que crecerá todo tu portafolio.',
    entregable: 'Documento de protocolo operativo + captura de tu estructura de carpetas creada.',
    tiempoEstimado: '1 h',
    herramientas: ['Google Drive / Notion', 'GitHub', 'Autenticador 2FA'],
    pasos: [
      'Crea tu árbol maestro (`01_Brief`, `02_Diseno`, `03_Codigo`, `04_Assets`, `05_Entregables`).',
      'Documenta convenciones de nombres, permisos de mínimo privilegio y curación de 6 fuentes oficiales.',
      'Define tu protocolo 3-2-1 real y valida tu `.gitignore` contra fugas de credenciales.',
      'Sube captura o protocolo completo para evaluación.',
    ],
    rubrica: [
      'Árbol de carpetas y nomenclatura estandarizada, clara y libre de ambigüedades.',
      'Matriz de permisos con mínimo privilegio y medidas reales de seguridad (2FA y `.gitignore`).',
      'Protocolo de respaldo 3-2-1 viable y fuentes técnicas oficiales vigentes.',
    ],
  },
  'UNAD-80017': {
    titulo: 'Sistema semanal de estudio activo y hoja de ruta a 90 días',
    objetivo: 'Construir un sistema sostenible de aprendizaje autónomo alineado a vacantes reales.',
    escenario:
      'Debes compatibilizar tus responsabilidades actuales con el avance de la ruta hacia empleo remoto sin caer en maratones pasivos ni agotamiento.',
    retoBase:
      'Diseña tu horario semanal por bloques (*time-blocking*) con mínimo viable para días difíciles y 3 metas medibles a 30, 60 y 90 días basadas en entregables.',
    plusIndustria:
      'Analiza 3 ofertas reales de empleo remoto del rol objetivo, extrae las 5 habilidades más demandadas y alinea cada meta a una pieza concreta de portafolio.',
    aporteAlPortafolio:
      'Define el roadmap público y el ritmo de ejecución semanal que asegura que completes tu Kit del Nivel 0 y avances a Nivel 1.',
    entregable: 'Plan de 90 días y tabla de bloques semanales (Notion/Markdown o captura de calendario).',
    tiempoEstimado: '1 h',
    herramientas: ['Google Calendar / Notion', 'LinkedIn / Portales remotos', 'Markdown'],
    pasos: [
      'Revisa 3 vacantes reales y lista las 5 competencias técnicas más repetidas.',
      'Construye tu semana realista con bloques fijos, 1 día libre y plan mínimo de 25 min.',
      'Redacta 3 hitos verificables a 30/60/90 días medidos en proyectos publicados.',
      'Envía tu plan para feedback de viabilidad con Gemini.',
    ],
    rubrica: [
      'Horario semanal realista que respeta descanso e incluye plan mínimo para semanas difíciles.',
      'Metas a 90 días expresadas en entregables concretos y fechas claras, no solo horas.',
      'Vínculo explícito con habilidades extraídas de ofertas laborales reales.',
    ],
  },
  'UNAD-40003': {
    titulo: 'Kit de comunicación remota: Reporte ejecutivo y defensa técnica',
    objetivo: 'Redactar mensajes claros orientados a negocio y sustentar decisiones técnicas con datos.',
    escenario:
      'Un cliente remoto pide incrustar un video de 40 MB y 2 secciones extra fuera de alcance a dos días del lanzamiento. Debes reportar avance y negociar con asertividad.',
    retoBase:
      'Redacta dos piezas: (1) un reporte semanal de avance usando pirámide invertida y (2) una argumentación técnica (Afirmación → Evidencia → Impacto → Alternativa).',
    plusIndustria:
      'Aplica estándar de comunicación asíncrona remota (autosuficiente en menos de 150 palabras, sin jerga innecesaria y con opción clara de Fase 1 vs Fase 2 para proteger el alcance).',
    aporteAlPortafolio:
      'Integra las plantillas profesionales de comunicación y reportes que respaldan tu perfil en el Kit de Fundamentos N0.',
    entregable: 'Dos mensajes completos listos para enviar (texto o enlace a plantilla en Notion/Docs).',
    tiempoEstimado: '1 h',
    herramientas: ['Notion / Google Docs', 'Markdown'],
    pasos: [
      'Redacta el reporte semanal poniendo resultado, enlace y acción requerida en las 2 primeras líneas.',
      'Argumenta con métricas de carga por qué reemplazar el video pesado por una alternativa optimizada.',
      'Plantea una salida asertiva para las secciones fuera de alcance sin dañar la relación.',
      'Envía ambos mensajes a Gemini para evaluar claridad y tono profesional.',
    ],
    rubrica: [
      'Reporte escaneable en < 30s con pirámide invertida y beneficios claros de negocio.',
      'Defensa técnica sustentada en evidencia objetiva acompañada de una alternativa viable.',
      'Tono cordial, firme y asertivo en la protección de fechas y alcance.',
    ],
  },
  'UNAD-208046': {
    titulo: 'Laboratorio visual de vectores normalizados y transformaciones 2D',
    objetivo: 'Aplicar vectores y orden de matrices a animaciones CSS/Canvas y movimiento 2D.',
    escenario:
      'En una interfaz y un minijuego 2D, un personaje corre más rápido en diagonal y una animación CSS cae en otra posición al cambiar el orden de rotación y traslación.',
    retoBase:
      'Construye una demostración comparando `translateX(100px) rotate(45deg)` vs `rotate(45deg) translateX(100px)` y calcula la normalización de `(6, 8)` y `(1, 1)`.',
    plusIndustria:
      'Implementa una función JS reutilizable `normalizarVector(vx, vy)` protegida contra el vector nulo `(0, 0)` y adjunta captura visual limpia en CodePen o Desmos.',
    aporteAlPortafolio:
      'Aporta el primer laboratorio visual interactivo de matemáticas aplicadas dentro de tu Repositorio Base del Nivel 0.',
    entregable: 'Enlace CodePen/Desmos + código JS + captura comparativa.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['CodePen / VS Code', 'Desmos', 'HTML + CSS + JS'],
    pasos: [
      'Crea dos figuras con el mismo origen aplicando los dos órdenes de transformación.',
      'Implementa `normalizarVector(vx, vy)` manejando magnitud 0 sin devolver `NaN`.',
      'Comprueba los resultados con `(6, 8)`, `(1, 1)` y `(0, 0)` y captura la vista visual.',
      'Explica en 3 líneas su uso en UI/videojuegos y evalúa con Gemini.',
    ],
    rubrica: [
      'Demuestra visual y conceptualmente la no conmutatividad (`T×R ≠ R×T`).',
      'Normalización vectorial correcta incluyendo protección del caso borde `(0, 0)`.',
      'Presentación limpia (código/captura) con explicación clara de su aplicación multimedia.',
    ],
  },
  'UNAD-204041': {
    titulo: 'Grafo de navegación y árbol de componentes sin estados imposibles',
    objetivo: 'Modelar la arquitectura de pantallas, jerarquía DOM/React y relaciones de datos.',
    escenario:
      'Antes de programar una app de portafolio o cursos debes diagramar su flujo de pantallas, su árbol de componentes y las relaciones entre entidades.',
    retoBase:
      'Dibuja un árbol de componentes (mín. 3 niveles desde `App` sin ciclos), un grafo de navegación completo y define 1 relación `1:N` y 1 relación `N:M`.',
    plusIndustria:
      'Documenta el diagrama en sintaxis Mermaid (versionable en GitHub) y reemplaza booleanos sueltos contradictorios por una máquina de estados discreta (`status`).',
    aporteAlPortafolio:
      'Define el mapa arquitectónico de componentes y datos que documentará la carpeta `/docs` de tu Repositorio Base N0.',
    entregable: 'Código Mermaid/Markdown y/o captura de Excalidraw/FigJam.',
    tiempoEstimado: '1.5 h',
    herramientas: ['Mermaid Live', 'Excalidraw / FigJam', 'GitHub'],
    pasos: [
      'Traza el árbol de componentes desde `App` verificando raíz única y cero ciclos.',
      'Dibuja el grafo de navegación asegurando caminos de regreso desde cada vista.',
      'Modela 1 relación `1:N`, 1 relación `N:M` y un estado finito sin combinaciones imposibles.',
      'Envía diagrama y explicación a evaluación.',
    ],
    rubrica: [
      'Árbol jerárquico válido sin ciclos y grafo de navegación sin callejones sin salida.',
      'Modelado correcto de relaciones `1:N` y `N:M` aplicadas a un caso multimedia real.',
      'Uso de estados discretos y documentación limpia (Mermaid o diagrama claro).',
    ],
  },
  'UNAD-150001': {
    titulo: 'Mini investigación UX express: Problema raíz y 3 entrevistas reales',
    objetivo: 'Formular problemas basados en evidencia real y recolectar datos de usuario sin sesgos.',
    escenario:
      'Un sitio educativo/comercial sufre abandono en móvil y alguien propone solo cambiar colores. Debes investigar rápido con usuarios reales antes de rediseñar.',
    retoBase:
      'Redacta un guion de 4 preguntas abiertas sin sesgo, aplícalo a 3 personas sobre una web real y sintetiza el Enunciado de Problema estructurado.',
    plusIndustria:
      'Entrega un mini informe estilo UX Research de 1 página con patrones observados, 2 mejoras priorizadas por impacto/esfuerzo y fuentes contrastadas.',
    aporteAlPortafolio:
      'Aporta la sección de "Problema e Investigación con Usuarios" que convierte tu Kit N0 en un caso de estudio serio.',
    entregable: 'Informe UX de 1 página en Markdown/Notion o texto pegado en el laboratorio.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Notion / Google Docs', 'Sitio real o prototipo', 'Markdown'],
    pasos: [
      'Elige una web/app real y redacta 4 preguntas basadas en comportamientos pasados concretos.',
      'Observa o entrevista a 3 personas durante 5 minutos cada una anotando fricciones exactas.',
      'Redacta el Enunciado de Problema (Usuario + Fricción + Contexto + Evidencia).',
      'Propón 2 mejoras priorizadas y evalúa el informe con Gemini.',
    ],
    rubrica: [
      'Enunciado centrado en el problema real del usuario y no en una solución disfrazada.',
      'Guion de preguntas abierto, basado en hechos reales y libre de sesgo de cortesía.',
      'Hallazgos sintetizados de usuarios traducidos en acciones concretas priorizadas.',
    ],
  },
  'UNAD-213022': {
    titulo: 'Módulo utilitario en JavaScript con funciones puras y pruebas',
    objetivo: 'Programar lógica modular limpia, sin mutaciones ocultas y resistente a casos borde.',
    escenario:
      'Necesitas implementar el núcleo lógico de estadísticas de avance para una app de aprendizaje sin errores `NaN` ni acoplamiento.',
    retoBase:
      'Escribe 3 funciones puras en JS (`filtrarPorOrigen`, `calcularProgresoGlobal`, `obtenerSiguienteModulo`) operando sobre un arreglo de 5+ módulos.',
    plusIndustria:
      'Incluye cláusulas de guarda contra listas vacías `[]` y propiedades faltantes, código modular ES6 (`export`) y un mini bloque de pruebas ejecutado con resultados verificados.',
    aporteAlPortafolio:
      'Suma tu primer módulo real de código JavaScript probado y limpio dentro del Repositorio Base del Nivel 0.',
    entregable: 'Código JS + salida de pruebas (Gist, CodePen o pegado abajo).',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['VS Code / Node.js', 'CodePen', 'Chrome DevTools'],
    pasos: [
      'Define un dataset realista de 5–6 módulos con origen, estado y subtemas.',
      'Implementa las 3 funciones puras con nombres autoexplicativos y responsabilidad única.',
      'Ejecuta pruebas con datos normales y casos límite (`[]`, todos dominados) verificando cero `NaN`.',
      'Envía código y pruebas a revisión senior de Gemini.',
    ],
    rubrica: [
      'Funciones puras, modulares, legibles y con una sola responsabilidad cada una.',
      'Manejo defensivo correcto de casos borde (lista vacía, división por cero, nulos).',
      'Evidencia clara de pruebas ejecutadas validando entradas y salidas esperadas.',
    ],
  },
  'UNAD-213017': {
    titulo: 'Sistema visual base (Mini Style Guide accesible) para portafolio',
    objetivo: 'Diseñar paleta accesible, escala tipográfica, retícula y assets vector/bitmap óptimos.',
    escenario:
      'Tu portafolio necesita una identidad visual coherente en modo oscuro cómoda para lectura prolongada y lista para pasar a código.',
    retoBase:
      'Diseña una hoja de identidad con paleta 60-30-10, escala tipográfica (máx. 2 familias), 1 tarjeta muestra sobre retícula y 1 icono/monograma SVG.',
    plusIndustria:
      'Documenta ratios de contraste WCAG AA (≥ 4.5:1) verificados en WebAIM, evita blanco puro `#FFFFFF` en textos oscuros y optimiza una imagen de portada en WebP (< 150 KB).',
    aporteAlPortafolio:
      'Define el sistema visual oficial (colores, tipografía y marca) de tu Kit de Fundamentos y de tu futuro portafolio web.',
    entregable: '1–2 capturas del Style Guide + enlace Figma/CodePen (opcional) + notas de contraste.',
    tiempoEstimado: '2 h',
    herramientas: ['Figma', 'WebAIM Contrast Checker', 'Squoosh (WebP)'],
    pasos: [
      'Construye paleta 60-30-10 en tema oscuro y mide contraste WCAG AA de cada par texto/fondo.',
      'Define escala tipográfica y diseña una tarjeta con espaciado múltiplo de 4/8px.',
      'Crea un monograma SVG limpio y comprime una portada a WebP.',
      'Adjunta 1–2 capturas al laboratorio multimodal de Gemini para feedback visual.',
    ],
    rubrica: [
      'Paleta equilibrada (60-30-10) con contraste WCAG AA verificado y jerarquía clara.',
      'Tipografía coherente (máx. 2 familias) y alineación estricta sobre retícula 4/8px.',
      'Uso profesional de formatos (SVG vectorial para marca/iconos + bitmap WebP optimizado).',
    ],
  },
  'UNAD-40002': {
    titulo: 'Auditoría ética, de licencias y accesibilidad para tu proyecto base',
    objetivo: 'Garantizar cumplimiento legal de licencias, privacidad y diseño libre de patrones oscuros.',
    escenario:
      'Antes de publicar tu repositorio y portafolio al público debes certificar que ningún recurso viole derechos de autor ni exponga malas prácticas.',
    retoBase:
      'Inventaria fuentes, iconos, imágenes y librerías de tu proyecto, clasificando sus licencias (`MIT`, `OFL`, `CC BY` vs `CC BY-NC`) y eligiendo el archivo `LICENSE` adecuado.',
    plusIndustria:
      'Redacta un `CREDITS_AND_LICENSES.md` listo para producción e incluye un checklist auditado de 4 puntos (cero dark patterns, privacidad mínima, NDA y accesibilidad por teclado/contraste).',
    aporteAlPortafolio:
      'Blindaje legal y profesional (`LICENSE` + `CREDITS.md`) obligatorio para tu Repositorio Base del Nivel 0.',
    entregable: 'Archivo `CREDITS_AND_LICENSES.md` + auditoría ética (texto o URL de GitHub).',
    tiempoEstimado: '1 h',
    herramientas: ['GitHub / Markdown', 'ChooseALicense.com', 'Creative Commons'],
    pasos: [
      'Lista todos los assets y librerías de tu proyecto con enlace y licencia exacta.',
      'Sustituye cualquier recurso `NC` o de origen dudoso por alternativas comerciales seguras.',
      'Añade archivo `LICENSE` y auditoría de 4 puntos de ética y accesibilidad.',
      'Envía a Gemini para verificar posibles vacíos legales o éticos.',
    ],
    rubrica: [
      'Diferencia correctamente licencias de código (MIT/Apache/GPL) y creativas (CC/OFL) sin conflictos.',
      'Atribución completa, ordenada y verificable de todos los recursos usados.',
      'Evaluación concreta de privacidad, NDA, patrones oscuros y accesibilidad básica.',
    ],
  },
  'EXTRA-01': {
    titulo: 'Flujo completo de GitHub: Rama + Commits semánticos + PR + README pro',
    objetivo: 'Dominar el ciclo profesional de control de versiones y presentación de repositorios.',
    escenario:
      'Un reclutador remoto revisará tu GitHub en 45 segundos: necesitas demostrar orden profesional, flujo con ramas/PR y un README convincente.',
    retoBase:
      'Crea o mejora un repositorio público con rama dedicada, al menos 2 commits atómicos, un Pull Request fusionado a `main` y un `README.md` completo.',
    plusIndustria:
      'Aplica Conventional Commits (`feat:`, `docs:`), añade `.gitignore` limpio sin secretos, captura visual/diagrama en el README y pasos exactos de ejecución local.',
    aporteAlPortafolio:
      'Empaqueta y publica oficialmente el **Repositorio Base** del Proyecto Integrador del Nivel 0 en tu GitHub.',
    entregable: 'URL de GitHub + README / captura del Pull Request fusionado.',
    tiempoEstimado: '1.5 h',
    herramientas: ['Git', 'GitHub', 'VS Code'],
    pasos: [
      'Crea rama `docs/readme-profesional` en tu repositorio base.',
      'Redacta un `README.md` con propuesta en 2 líneas, vista previa, stack, decisiones y comandos.',
      'Confirma con commits semánticos, abre un Pull Request documentado y haz merge a `main`.',
      'Comparte URL + texto/captura del PR para evaluación con Gemini.',
    ],
    rubrica: [
      'README persuasivo con contexto, vista previa, stack y pasos reproducibles.',
      'Flujo Git limpio (rama, commits atómicos semánticos y Pull Request revisado).',
      'Repositorio higiénico con `.gitignore` correcto y cero secretos expuestos.',
    ],
  },
  'EXTRA-02': {
    titulo: 'Pieza multimedia híbrida: Dirección de prompts + Acabado manual',
    objetivo: 'Combinar generación visual con IA y postproducción manual manteniendo coherencia y toque humano.',
    escenario:
      'Necesitas una cabecera visual coherente y un micro-guion de 30s para presentar tu perfil/proyecto sin caer en el aspecto genérico de "IA cruda".',
    retoBase:
      'Redacta un guion corto en tabla (30s) y un bloque maestro de estilo visual para generar 2 imágenes consistentes entre sí sin texto incrustado.',
    plusIndustria:
      'Edita manualmente la mejor base en Figma/Photoshop corrigiendo artefactos, aplicando tipografía real con contraste WCAG AA y documentando el "Antes (IA) vs Después (edición humana)".',
    aporteAlPortafolio:
      'Aporta los visuales hero y la portada profesional de alta calidad para tu Repositorio Base y Kit del Nivel 0.',
    entregable: 'Hasta 2 capturas (antes vs después / serie consistente) + bloque maestro de prompt.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Generador IA visual', 'Figma / Photoshop', 'WebAIM Contrast'],
    pasos: [
      'Crea guion de 30s en tabla y bloque maestro de estilo (lente, luz, paleta, espacio negativo).',
      'Genera 2 visuales coherentes usando ese mismo bloque de dirección de arte.',
      'Monta tipografía real accesible y marca SVG manualmente en Figma/editor.',
      'Adjunta las capturas y tu prompt maestro para evaluación multimodal con Gemini.',
    ],
    rubrica: [
      'Prompt maestro estructurado con vocabulario real de fotografía/diseño y consistencia entre piezas.',
      'Edición manual limpia con tipografía real accesible (WCAG AA) y cero deformaciones de IA.',
      'Explicación clara de las decisiones manuales que elevaron el resultado final.',
    ],
  },

  // ======================== NIVEL 1: PRODUCCIÓN COMERCIAL (11) ========================
  'UNAD-202446763': {
    titulo: 'Laboratorio de curvas de aceleración (Easing & Derivadas en UI/Motion)',
    objetivo: 'Controlar velocidad y suavizado de animaciones a partir de pendientes (derivadas) e integración `deltaTime`.',
    escenario:
      'Las transiciones de una campaña digital se ven robóticas porque usan movimiento lineal. Debes diseñar y documentar un set de curvas orgánicas.',
    retoBase:
      'Compara en un prototipo (`CodePen`, `Figma` o `Desmos`) 3 curvas (`linear`, `ease-out`, `ease-in-out`) sobre la misma duración y analiza dónde la pendiente es máxima o cero.',
    plusIndustria:
      'Documenta valores `cubic-bezier(...)` reutilizables y una guía breve de cuándo aplicar cada curva (entradas, salidas, microinteracciones) + uso de `deltaTime` independiente de FPS.',
    aporteAlPortafolio:
      'Establece la librería de curvas de movimiento suaves que dará acabado de agencia a tu Showreel Comercial del Nivel 1.',
    entregable: 'Enlace a CodePen/Desmos/Figma + captura de curvas + guía de uso.',
    tiempoEstimado: '1.5 h',
    herramientas: ['CodePen / CSS', 'Desmos', 'cubic-bezier.com'],
    pasos: [
      'Crea 3 elementos idénticos recorriendo la misma distancia en `600ms` con las 3 curvas.',
      'Mide/grafica la pendiente inicial y final de cada curva.',
      'Redacta una mini guía de selección de curvas y muestra un ejemplo de actualización con `dt`.',
      'Envía enlace/código y captura a evaluación con Gemini.',
    ],
    rubrica: [
      'Comparación justa (misma distancia y tiempo) mostrando claramente la diferencia de suavizado.',
      'Interpretación matemática correcta de derivada (velocidad) y continuidad en la curva.',
      'Guía práctica reutilizable en CSS/DaVinci/After Effects lista para producción.',
    ],
  },
  'UNAD-100413': {
    titulo: 'Prueba A/B de acústica controlada + análisis físico de movimiento',
    objetivo: 'Aplicar acústica básica (reflexiones, dBFS) y física de inercia/rebote a producción audiovisual.',
    escenario:
      'Grabas voces en casa sin cabina y tus animaciones flotan sin peso. Debes estandarizar tu receta de captura limpia y peso físico.',
    retoBase:
      'Realiza una prueba A/B de voz (sin tratamiento vs con absorción casera y micro a 15 cm) midiendo picos en dBFS, y analiza 1 animación real según gravedad, inercia y restitución.',
    plusIndustria:
      'Incluye cadena reproducible de captura (picos `-12` a `-6 dBFS`, cero clipping, `room tone` de 10s) documentada como checklist técnico de estudio casero.',
    aporteAlPortafolio:
      'Asegura calidad de audio profesional y credibilidad física para las locuciones y piezas de tu Showreel Comercial N1.',
    entregable: 'Enlace a comparativa de audio/video o documento técnico con mediciones dBFS + capturas de forma de onda.',
    tiempoEstimado: '1–1.5 h',
    herramientas: ['DaVinci Fairlight / Audacity', 'Micrófono / Celular', 'Drive'],
    pasos: [
      'Graba 10s sin tratamiento (Toma A) y 10s con absorción blanda a 15 cm (Toma B).',
      'Verifica en medidor digital que la Toma B mantenga picos entre `-12` y `-6 dBFS` sin clipping.',
      'Analiza un movimiento/rebote comercial explicando masa, gravedad y amortiguación.',
      'Adjunta captura de onda/medidor + notas técnicas para evaluación.',
    ],
    rubrica: [
      'Medición técnica correcta de niveles (sin clipping `0 dBFS`) y mejora verificable de reverberación.',
      'Uso preciso de conceptos físicos (frecuencia, dBFS, inercia, restitución/amortiguación).',
      'Checklist replicable listo para aplicar en rodajes y locuciones de clientes.',
    ],
  },
  'UNAD-213018': {
    titulo: 'Guion técnico + Storyboard de 6 viñetas para pieza comercial (30–45s)',
    objetivo: 'Planificar historia, encuadres, ganchos de 3s y audio antes de abrir el editor.',
    escenario:
      'Antes de producir tu pieza estrella comercial, debes entregar la preproducción lista para aprobación de un cliente exigente.',
    retoBase:
      'Redacta un guion literario (70–95 palabras), su tabla de guion técnico de 6 escenas (`Tiempo | Visual | Audio/SFX | Texto`) y un storyboard de 6 viñetas legibles.',
    plusIndustria:
      'Diseña un hook visual + verbal contundente en los primeros 3 segundos, respeta zonas seguras `9:16` o `16:9` y cronometra la locución en voz alta.',
    aporteAlPortafolio:
      'Es el plano maestro de preproducción del primer Caso de Estudio audiovisual de tu Showreel Comercial N1.',
    entregable: 'Tabla de guion técnico + 1–2 capturas del storyboard (Excalidraw/Figma/papel).',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Notion / Docs', 'Excalidraw / Figma'],
    pasos: [
      'Define objetivo comercial y escribe el guion cronometrado entre 30 y 45 segundos.',
      'Tradúcelo a tabla técnica de 6 escenas detallando planos, SFX y titulares.',
      'Dibuja las 6 viñetas marcando encuadres, flechas de cámara y ubicación de texto.',
      'Sube capturas del storyboard + tabla técnica para evaluación multimodal.',
    ],
    rubrica: [
      'Hook sólido en los primeros 3 segundos sin saludos ni intros muertas.',
      'Coherencia exacta entre guion técnico (audio/visual/texto) y duración real cronometrada.',
      'Storyboard claro, legible y respetuoso de composición y zonas seguras.',
    ],
  },
  'UNAD-213023': {
    titulo: 'Gestor modular de Cola de Render + Deshacer (POO y Estructuras de datos)',
    objetivo: 'Aplicar clases encapsuladas, `Map`, Pila (LIFO), Cola (FIFO) y manejo seguro de errores/JSON.',
    escenario:
      'Debes construir el motor interno de una herramienta de gestión de proyectos multimedia con búsqueda rápida, historial `Ctrl+Z` y respaldo tolerante a fallos.',
    retoBase:
      'Implementa las clases `AssetMultimedia` (con validación encapsulada) y `GestorProyectos` integrando `Map` por `id`, Pila `undo` (LIFO) y Cola de render (FIFO).',
    plusIndustria:
      'Agrega método `importarJSON(texto)` protegido con `try/catch` que valide esquema sin perder estado previo ante JSON corrupto, con pruebas ejecutadas en Node/consola.',
    aporteAlPortafolio:
      'Demuestra rigor de ingeniería de software (POO + estructuras) junto a tu perfil creativo en tu GitHub profesional.',
    entregable: 'Código fuente (JS/C#/Python) en GitHub Gist o pegado abajo + resultados de pruebas.',
    tiempoEstimado: '2 h',
    herramientas: ['VS Code', 'Node.js / C#', 'GitHub Gist'],
    pasos: [
      'Modela `AssetMultimedia` protegiendo invariantes (ej. `pesoMB > 0`, formato válido).',
      'Implementa `Map`, Pila (`undo`) y Cola (`procesarSiguienteRender`) en `GestorProyectos`.',
      'Protege `importarJSON` con `try/catch` y prueba con un JSON válido y uno corrupto.',
      'Pega tu código y salida de pruebas para evaluación de Gemini.',
    ],
    rubrica: [
      'Encapsulamiento limpio y uso correcto de `Map`, Pila (LIFO) y Cola (FIFO).',
      'Manejo defensivo de archivos/JSON corruptos con `try/catch` sin corromper datos previos.',
      'Código estructurado, legible y respaldado por pruebas verificables.',
    ],
  },
  'UNAD-213020': {
    titulo: 'Pack de 2 micro-animaciones comerciales 2D (Lower Third + Icono)',
    objetivo: 'Aplicar principios de animación, punto de anclaje, curvas suaves y capas vectoriales limpias.',
    escenario:
      'Un creador o marca te encarga un paquete gráfico reutilizable (cintillo de nombre + icono animado) con acabado profesional.',
    retoBase:
      'Diseña en capas vectoriales separadas y anima 1 Lower Third (entrada/salida con máscara y desfase) y 1 icono aplicando anticipación y *easing* suave.',
    plusIndustria:
      'Organiza capas con nombres limpios en minúsculas, garantiza contraste WCAG AA y exporta en formato ligero (MP4/WebM o animación SVG/CSS/Lottie) reutilizable.',
    aporteAlPortafolio:
      'Se integra directamente como identidad gráfica animada dentro de tu Showreel Comercial del Nivel 1.',
    entregable: 'Enlace al video/demo (Drive/YouTube/CodePen/Lottie) + capturas de capas/curvas.',
    tiempoEstimado: '2 h',
    herramientas: ['Figma / Illustrator', 'DaVinci Fusion / After Effects / CSS'],
    pasos: [
      'Diseña ambos assets en capas vectoriales independientes bien nombradas.',
      'Configura puntos de anclaje y anima usando curvas suavizadas (cero movimiento lineal).',
      'Aplica desfase (*overlapping*) de 3–4 frames entre elementos principales y secundarios.',
      'Exporta la muestra y envía enlace + capturas a evaluación.',
    ],
    rubrica: [
      'Aplica claramente principios de animación (*easing*, *overlapping*, punto de anclaje y *staging*).',
      'Diseño limpio, legible y con contraste profesional listo para uso comercial.',
      'Assets organizados en capas reutilizables y exportación optimizada.',
    ],
  },
  'UNAD-900001': {
    titulo: 'Perfil técnico bilingüe A1 y glosario multimedia operativo',
    objetivo: 'Presentar tu perfil en inglés claro y dominar vocabulario e instrucciones técnicas básicas.',
    escenario:
      'Vas a abrir tu perfil internacional en GitHub y LinkedIn y configurar tus herramientas en inglés para trabajar con documentación real.',
    retoBase:
      'Redacta tu bio profesional en inglés A1 (4–5 frases sin errores básicos de sujeto/verbo) y construye un glosario de 15 términos técnicos en contexto (Diseño, Video, Código).',
    plusIndustria:
      'Incluye 3 respuestas breves confirmando instrucciones reales de clientes en inglés (*crop*, *replace*, *deadline*, *first draft*) revisadas con corrector técnico.',
    aporteAlPortafolio:
      'Activa la versión inicial en inglés de tu perfil GitHub/LinkedIn que acompañará tu Showreel y portafolio.',
    entregable: 'Bio en inglés + glosario contextual + 3 respuestas cortas (texto o enlace a perfil).',
    tiempoEstimado: '1 h',
    herramientas: ['GitHub / LinkedIn', 'Cambridge Dictionary', 'LanguageTool'],
    pasos: [
      'Redacta tu bio de 4–5 frases cortas en presente simple y practica su lectura en voz alta.',
      'Arma la tabla de 15 términos técnicos con frase de ejemplo real cada uno.',
      'Redacta 3 respuestas cortas confirmando tickets/feedback típicos en inglés.',
      'Envía todo a evaluación para corrección fina de estilo con Gemini.',
    ],
    rubrica: [
      'Bio natural y gramaticalmente correcta (sujeto explícito, verbos y vocabulario técnico preciso).',
      'Glosario de 15 términos útiles aplicados en frases reales de trabajo, no traducciones aisladas.',
      'Respuestas a instrucciones técnicas claras, corteses y listas para clientes reales.',
    ],
  },
  'UNAD-213019': {
    titulo: 'Cápsula audiovisual comercial (30s) grabada, mezclada y exportada',
    objetivo: 'Ejecutar producción completa: luz controlada, audio limpio, montaje, color y exportación.',
    escenario:
      'Debes entregar una cápsula comercial de 30 segundos demostrando dominio de cámara/encuadre, iluminación, audio y postproducción ordenada.',
    retoBase:
      'Graba A-roll con luz lateral suave y 3 planos B-roll, captura voz sin clipping (`-12` a `-6 dBFS`), edita, corrige color básico y exporta en MP4 H.264.',
    plusIndustria:
      'Aplica flujo ordenado (A-roll → B-roll → mezcla `-14 LUFS` con música debajo → balance de color consistente) y respeta estrictamente zonas seguras de plataforma.',
    aporteAlPortafolio:
      'Aporta metraje original propio de alta calidad para el montaje central de tu Showreel Comercial N1.',
    entregable: 'Enlace al video MP4 (Drive/YouTube oculto/Behance) + captura de línea de tiempo/color.',
    tiempoEstimado: '2–3 h',
    herramientas: ['Cámara / Celular', 'Micrófono lavalier/USB', 'DaVinci Resolve'],
    pasos: [
      'Monta iluminación lateral suave con separación de fondo y encuadre por regla de tercios.',
      'Graba voz limpia + 10s de *room tone* + 3 planos de apoyo.',
      'Edita en orden narrativo, equilibra mezcla de audio y unifica exposición/balance de color.',
      'Exporta en `1080p` H.264 Rec.709 y envía enlace + capturas para evaluación.',
    ],
    rubrica: [
      'Composición cuidada, iluminación modelada y separación clara respecto al fondo.',
      'Audio inteligible sin clipping ni eco molesto, con mezcla equilibrada frente a música.',
      'Montaje limpio, color uniforme y exportación correcta respetando zonas seguras.',
    ],
  },
  'UNAD-900002': {
    titulo: 'Mini caso de estudio en inglés A2 + correo de entrega a cliente',
    objetivo: 'Describir procesos técnicos en pasado y redactar correos profesionales breves en inglés.',
    escenario:
      'Un cliente internacional te pide un resumen de cómo construiste un proyecto y un correo formal enviando el primer borrador (*Draft v1*).',
    retoBase:
      'Redacta un resumen de proceso en pasado (`First → Then → After that → Finally`) de 1 proyecto tuyo y 1 correo breve de entrega solicitando feedback con fecha límite.',
    plusIndustria:
      'Añade una nota técnica extrayendo 3 datos reales (parámetros requeridos, opcionales y avisos) directamente desde documentación oficial en inglés (MDN o GitHub Docs).',
    aporteAlPortafolio:
      'Genera el texto en inglés para publicar tu primer Caso de Estudio del Nivel 1 en GitHub, Behance o LinkedIn.',
    entregable: 'Resumen de proyecto + correo profesional + nota de lectura técnica en inglés.',
    tiempoEstimado: '1–1.5 h',
    herramientas: ['MDN / GitHub Docs (EN)', 'LanguageTool', 'Markdown'],
    pasos: [
      'Describe el flujo de tu proyecto en 4–6 frases usando pasado simple y conectores claros.',
      'Redacta el correo de entrega con asunto descriptivo, resumen de cambios y deadline de feedback.',
      'Consulta una API oficial en inglés y documenta 3 reglas técnicas reales sin traducir literal.',
      'Envía a Gemini para revisión de claridad, naturalidad y gramática profesional.',
    ],
    rubrica: [
      'Descripción cronológica clara con verbos en pasado y vocabulario técnico correcto.',
      'Correo conciso, cordial y accionable (asunto, contexto, enlace y fecha de revisión).',
      'Evidencia real de comprensión de documentación técnica oficial en inglés.',
    ],
  },
  'EXTRA-03': {
    titulo: 'Reel de retención (30–45s) en DaVinci Resolve con Fusion y Color',
    objetivo: 'Editar video comercial orientado a retención con subtítulos dinámicos, Fusion y Scopes.',
    escenario:
      'Una marca digital busca un editor capaz de mejorar la retención de sus videos cortos desde los primeros 3 segundos sin sacrificar estética.',
    retoBase:
      'Edita un Reel/Short de 30–45s eliminando pausas muertas, abriendo con hook en 0–3s, subtítulos dinámicos legibles (2–5 palabras) y 1 gráfico animado en Fusion.',
    plusIndustria:
      'Suaviza curvas en panel `Spline`, corrige color en 2–3 nodos validando con `Waveform/Vectorscope` y entrega mezcla normalizada a `-14 LUFS` en zona segura.',
    aporteAlPortafolio:
      'Es la pieza estrella de edición moderna y retención que protagoniza tu Showreel Comercial del Nivel 1.',
    entregable: 'Enlace al Reel exportado (MP4 H.264) + 1–2 capturas de tu línea de tiempo/nodos/Scopes.',
    tiempoEstimado: '2–3 h',
    herramientas: ['DaVinci Resolve (Edit, Fusion, Color, Fairlight)'],
    pasos: [
      'Corta respiraciones muertas y construye un gancho visual+verbal+SFX en los primeros 3s.',
      'Agrega subtítulos cortos de alto contraste en zona segura y B-roll/punch-ins con ritmo.',
      'Anima 1 elemento en Fusion con suavizado en Spline y ajusta color mirando Scopes.',
      'Exporta en `1080×1920` (o `1920×1080`) y sube enlace + capturas para evaluación.',
    ],
    rubrica: [
      'Gancho efectivo en los primeros 3 segundos y ritmo sostenido con cortes/B-roll con intención.',
      'Subtítulos limpios, legibles, de alto contraste y 100% dentro de zona segura.',
      'Uso técnico correcto de Fusion/Spline, corrección con Scopes y mezcla de audio limpia.',
    ],
  },
  'EXTRA-04': {
    titulo: 'Prototipo de Micro-OVA interactivo listo para LMS (Moodle/SCORM/H5P)',
    objetivo: 'Diseñar una micro-cápsula e-learning interactiva sin sobrecarga cognitiva y lista para LMS.',
    escenario:
      'Una academia o empresa necesita transformar un tema técnico en un recurso interactivo de 5 minutos incrustable en Moodle con comprobación activa.',
    retoBase:
      'Construye un Micro-OVA de 4–5 pantallas (objetivo medible, infografía interactiva, 2 preguntas con feedback inmediato y síntesis) en Genially, Canva, H5P o HTML5.',
    plusIndustria:
      'Verifica legibilidad móvil y contraste WCAG AA, y adjunta una ficha técnica de entrega LMS de 1 página (peso, formato SCORM/H5P/iframe y pasos de carga en Moodle).',
    aporteAlPortafolio:
      'Aporta tu segundo Caso de Estudio especializado (EdTech / E-learning) al portafolio comercial del Nivel 1.',
    entregable: 'Enlace interactivo público + ficha técnica LMS + capturas de pantalla.',
    tiempoEstimado: '2 h',
    herramientas: ['Genially / H5P / Canva / HTML5', 'Moodle / SCORM Cloud'],
    pasos: [
      'Define un micro-tema y redacta 1 objetivo de aprendizaje verificable.',
      'Diseña 4–5 pantallas limpias (máx. 50 palabras por vista) con interactividad y feedback real.',
      'Prueba visualización en escritorio y móvil verificando navegación clara.',
      'Redacta ficha técnica de integración LMS y evalúa tu OVA con Gemini.',
    ],
    rubrica: [
      'Secuencia instruccional sólida (objetivo, contenido dosificado, interacción activa y cierre).',
      'Diseño limpio sin sobrecarga de texto, contraste accesible y buena experiencia móvil.',
      'Ficha técnica profesional de empaquetado/integración lista para administrador de Moodle.',
    ],
  },
  'EXTRA-05': {
    titulo: 'Tarifario de 3 paquetes + Propuesta comercial freelance de 1 página',
    objetivo: 'Empaquetar habilidades en ofertas rentables y listas para cerrar clientes.',
    escenario:
      'Ya tienes muestras de video, animación y e-learning; necesitas dejar de improvisar precios y contar con una oferta comercial clara.',
    retoBase:
      'Calcula tu tarifa base real (costos fijos + sueldo objetivo ÷ 80–100h facturables + 20% colchón) y define 3 paquetes escalonados (Esencial, Pro, Retainer).',
    plusIndustria:
      'Maqueta una Propuesta Comercial de 1 página lista para enviar en PDF (< 5 MB) con entregables cerrados, límite de 2 rondas de cambios, pago 50/50 y vigencia.',
    aporteAlPortafolio:
      'Cierra el Nivel 1 convirtiendo tu Showreel y Casos de Estudio en un sistema comercial listo para facturar a clientes.',
    entregable: 'Enlace o captura de tu propuesta de 1 página + cálculo de costos y tabla de 3 paquetes.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Canva / Figma / Notion', 'Hoja de cálculo'],
    pasos: [
      'Calcula tu estructura de costos mensual y tarifa hora real sobre horas facturables.',
      'Diseña 3 paquetes con alcance cerrado (qué incluye y qué no incluye).',
      'Maqueta la propuesta de 1 página enfocada en resultados del cliente y condiciones claras.',
      'Envía cálculo + captura/texto de propuesta a revisión comercial con Gemini.',
    ],
    rubrica: [
      'Tarifas respaldadas por cálculo financiero realista (horas facturables, costos y margen).',
      'Paquetes bien diferenciados con alcance cerrado y cláusula clara de rondas de revisión.',
      'Propuesta de 1 página persuasiva, escaneable en < 60s y con llamado a la acción claro.',
    ],
  },
}
