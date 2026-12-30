// Escalera de Mini-Proyectos — Nivel 2 (11), Nivel 3 (9) y Nivel 4 (7) = 27 módulos
// Todos con retoBase (UNAD), plusIndustria, aporteAlPortafolio y rúbrica de 3 criterios.

export const PROJECTS_N2_N4 = {
  // ======================== NIVEL 2: WEB INTERACTIVA Y UI/UX (11) ========================
  'UNAD-203057': {
    titulo: 'Visualizador interactivo de gradiente, iluminación y superficies 3D',
    objetivo: 'Conectar funciones multivariables y gradientes con shaders, mapas de altura y optimización.',
    escenario:
      'Para diseñar efectos de iluminación interactiva o mapas de relieve en web debes entender cómo cambia una superficie según dos variables `(x, y)`.',
    retoBase:
      'Modela una superficie `z = f(x, y)` (ej. onda o colina suave), calcula sus derivadas parciales y vector gradiente en 2 puntos y visualízala en Desmos 3D o Canvas/JS.',
    plusIndustria:
      'Documenta en 1 ficha breve cómo el vector normal/gradiente controla sombreado e iluminación dinámica en CSS/WebGL o mapas de normales (*normal maps*).',
    aporteAlPortafolio:
      'Aporta base matemática de gráficos interactivos para micro-efectos avanzados de tu Web App del Nivel 2 y puente directo al Nivel 3.',
    entregable: 'Enlace Desmos 3D/CodePen + cálculos verificados + captura visual.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Desmos 3D / GeoGebra 3D', 'CodePen', 'Markdown'],
    pasos: [
      'Elige una superficie multivariable simple y calcula `∂f/∂x`, `∂f/∂y` y el gradiente.',
      'Visualiza la superficie y marca un punto crítico (máximo/mínimo) y dirección de mayor ascenso.',
      'Explica en 4 líneas su conexión práctica con iluminación o shaders interactivos.',
      'Adjunta captura y cálculos para evaluación.',
    ],
    rubrica: [
      'Derivadas parciales y vector gradiente calculados correctamente.',
      'Visualización clara de la superficie y sus puntos relevantes.',
      'Conexión técnica precisa con gráficos digitales, optimización o iluminación 3D.',
    ],
  },
  'UNAD-202456921': {
    titulo: 'PRD y especificación funcional de tu Web App Interactiva (Proyecto TIC I)',
    objetivo: 'Diagnosticar un problema real y traducirlo en requerimientos funcionales, alcance y plan de prototipado.',
    escenario:
      'Arrancas la fase de ingeniería de tu Web App estrella del Nivel 2: necesitas un PRD (Product Requirements Document) de estándar remoto antes de diseñar pantallas.',
    retoBase:
      'Redacta diagnóstico del problema, objetivos, requerimientos funcionales/no funcionales, historias de usuario prioritarias (MVP) y cronograma de prototipado.',
    plusIndustria:
      'Estructura el documento como PRD ágil en Markdown con criterios de aceptación verificables (*Given / When / Then*) y matriz de riesgos técnicos.',
    aporteAlPortafolio:
      'Es la especificación oficial que abre el Caso de Estudio de ingeniería de tu Web App desplegada del Nivel 2.',
    entregable: 'PRD completo en GitHub/Notion o pegado en el laboratorio.',
    tiempoEstimado: '2 h',
    herramientas: ['Notion / GitHub Markdown', 'Excalidraw'],
    pasos: [
      'Define el problema real de la web app que construirás en este nivel.',
      'Redacta 5 historias de usuario MVP con criterios de aceptación claros y 3 requerimientos no funcionales (rendimiento, responsive, accesibilidad).',
      'Define qué queda fuera del MVP (anti-alcance) para asegurar entrega a tiempo.',
      'Envía el PRD a evaluación con Gemini.',
    ],
    rubrica: [
      'Diagnóstico claro del problema respaldado por contexto real y alcance MVP bien acotado.',
      'Historias de usuario y requerimientos no funcionales medibles y verificables.',
      'Formato PRD profesional listo para alinear diseño y desarrollo remoto.',
    ],
  },
  'UNAD-213031': {
    titulo: 'Pack de micro-interacciones sonoras y mezcla normalizada (LUFS)',
    objetivo: 'Limpiar, ecualizar y normalizar audio multimedia y crear SFX sutiles para interfaces.',
    escenario:
      'Una web app o producto interactivo necesita 4 sonidos breves y elegantes (clic, éxito, alerta, transición) más una pista de voz limpia normalizada.',
    retoBase:
      'Produce o edita 4 micro-SFX breves (< 0.5s) y 1 locución limpia con ecualización (pasa-altos ~80 Hz) y normalización estándar (`-14 LUFS` web).',
    plusIndustria:
      'Exporta los SFX en formatos web ligeros (`MP3/OGG/WebM` < 30 KB c/u), documenta los niveles LUFS/True Peak (`≤ -1 dBTP`) y define regla UX de silencio/opt-in.',
    aporteAlPortafolio:
      'Añade diseño sonoro pulido y accesible opcional a tus prototipos interactivos y demos de producto del Nivel 2.',
    entregable: 'Enlace a carpeta de audios/demo + capturas de EQ y medidor LUFS + notas técnicas.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['DaVinci Fairlight / Audacity / Reaper', 'Freesound'],
    pasos: [
      'Limpia y ecualiza una voz base eliminando ruido grave y controlando picos.',
      'Crea/edita 4 micro-SFX coherentes en tono y corta silencios exactos.',
      'Mide y ajusta sonoridad integrada a `-14 LUFS` y True Peak `≤ -1 dBTP`.',
      'Documenta pesos finales y reglas de accesibilidad sonora para evaluación.',
    ],
    rubrica: [
      'Mezcla limpia con ecualización adecuada y normalización verificada (`-14 LUFS`).',
      'Coherencia estética de los micro-SFX y archivos optimizados para carga web.',
      'Criterio UX claro evitando reproducción intrusiva sin consentimiento del usuario.',
    ],
  },
  'UNAD-900003': {
    titulo: 'Actualización de sprint y demo técnica hablada/escrita en Inglés B1',
    objetivo: 'Conducir un seguimiento corto de proyecto y explicar cambios técnicos con fluidez B1.',
    escenario:
      'Trabajas en un equipo remoto angloparlante: debes presentar el avance de tu semana, explicar un cambio de diseño/código y responder 2 preguntas de seguimiento.',
    retoBase:
      'Prepara un guion de demo de 90 segundos en inglés B1 explicando qué entregaste, por qué hiciste un cambio específico y cuáles son los siguientes pasos.',
    plusIndustria:
      'Incluye un mensaje real de Pull Request o update de Slack en inglés B1 (`What changed / Why / How to test`) + resumen de 1 tutorial técnico avanzado leído en inglés.',
    aporteAlPortafolio:
      'Prepara la narrativa en inglés para presentar tus demos de Figma y Web App a reclutadores remotos.',
    entregable: 'Guion de demo 90s + descripción de PR en inglés B1 (y enlace de Loom opcional).',
    tiempoEstimado: '1–1.5 h',
    herramientas: ['Loom (opcional)', 'GitHub', 'LanguageTool'],
    pasos: [
      'Redacta tu presentación de demo de 90s conectando problema, solución y resultado visible.',
      'Escribe una descripción realista de PR en inglés B1 con lista de pruebas.',
      'Resume 3 aprendizajes concretos de un artículo o video técnico en inglés.',
      'Envía a Gemini para recibir feedback de naturalidad, precisión y vocabulario B1.',
    ],
    rubrica: [
      'Fluidez y estructura lógica clara en inglés B1 explicando causas, cambios y próximos pasos.',
      'Descripción de PR concisa, técnica y útil para revisores remotos.',
      'Vocabulario técnico apropiado de UI/UX y desarrollo web sin errores que impidan comprensión.',
    ],
  },
  'UNAD-202456922': {
    titulo: 'Plan de pruebas funcionales, validación con usuarios y docs (Proyecto TIC II)',
    objetivo: 'Validar técnicamente y con usuarios reales la solución interactiva implementada.',
    escenario:
      'Tu Web App ya tiene versión funcional: antes de lanzarla a producción debes ejecutar pruebas sistemáticas, documentar su arquitectura y validar usabilidad.',
    retoBase:
      'Crea una matriz de 8 casos de prueba funcionales (escritorio y móvil), registra una sesión de validación con 3 usuarios y redacta la documentación técnica de uso.',
    plusIndustria:
      'Incluye auditoría Lighthouse (Performance, Accessibility, Best Practices ≥ 90) y registro de bugs encontrados + cómo se corrigieron antes de publicar.',
    aporteAlPortafolio:
      'Respalda con evidencia real de QA y usuarios el Caso de Estudio de tu Web App desplegada del Nivel 2.',
    entregable: 'Matriz de QA + reporte de validación + captura de Lighthouse (Markdown/GitHub).',
    tiempoEstimado: '2 h',
    herramientas: ['Chrome DevTools / Lighthouse', 'GitHub Markdown', 'Notion'],
    pasos: [
      'Ejecuta 8 pruebas funcionales cubriendo flujos principales, responsive y casos borde.',
      'Aplica 1 prueba breve de tareas a 3 usuarios anotando fricciones y mejoras aplicadas.',
      'Corre Lighthouse en tu despliegue y documenta métricas y correcciones.',
      'Envía evidencia y capturas a evaluación con Gemini.',
    ],
    rubrica: [
      'Matriz de pruebas completa cubriendo casos normales, móvil y errores esperados.',
      'Evidencia concreta de validación con usuarios y ajustes derivados de sus hallazgos.',
      'Documentación técnica clara acompañada de métricas reales de rendimiento/accesibilidad.',
    ],
  },
  'UNAD-203919636': {
    titulo: 'Diagrama de arquitectura multimedia y presupuesto de rendimiento web',
    objetivo: 'Estructurar módulos front/back/medios y optimizar formatos pesados para máxima velocidad.',
    escenario:
      'Una web multimedia rica en imágenes, video e interactividad tarda 8 segundos en abrir. Debes rediseñar su arquitectura de assets y módulos.',
    retoBase:
      'Diseña la arquitectura modular (UI, estado, APIs, medios) de tu Web App y define una tabla de formatos óptimos (AVIF/WebP, SVG, MP4/WebM, lazy loading).',
    plusIndustria:
      'Establece un *Performance Budget* medible (LCP < 2.5s, CLS < 0.1, peso inicial < 500 KB) y aplica code-splitting/optimización real sobre un proyecto propio.',
    aporteAlPortafolio:
      'Demuestra pensamiento de arquitectura frontend y rendimiento real en tu Caso de Estudio del Nivel 2.',
    entregable: 'Diagrama de arquitectura (Mermaid/imagen) + tabla de optimización + captura de pesos.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Mermaid / Excalidraw', 'Chrome Network / Lighthouse', 'Squoosh'],
    pasos: [
      'Diagrama cómo fluyen datos, componentes y assets multimedia en tu aplicación.',
      'Define presupuesto de rendimiento y estrategia de carga diferida (*lazy loading* / chunks).',
      'Compara pesos Antes vs Después optimizando al menos 3 assets reales.',
      'Envía diagrama y métricas a evaluación con Gemini.',
    ],
    rubrica: [
      'Arquitectura modular clara separando interfaz, lógica/estado, servicios y medios.',
      'Estrategia acertada de formatos modernos y carga progresiva justificada técnicamente.',
      'Presupuesto de rendimiento concreto con métricas reales comparables.',
    ],
  },
  'UNAD-203919637': {
    titulo: 'Rediseño UX/UI completo de un flujo crítico (Wireframe → Prototipo)',
    objetivo: 'Aplicar arquitectura de información, heurísticas de Nielsen, prototipado y accesibilidad.',
    escenario:
      'Una landing o flujo de reserva/registro existente tiene fricción visual y poca claridad. Debes auditarlo heurísticamente y rediseñarlo en Figma.',
    retoBase:
      'Realiza una auditoría con 5 heurísticas de Nielsen, dibuja wireframes de baja fidelidad y construye un prototipo navegable de 3–4 pantallas (escritorio + móvil).',
    plusIndustria:
      'Valida accesibilidad WCAG AA (contraste, tamaño táctil ≥ 44px, estados focus/error claros) y documenta el "Antes vs Después" con el porqué de cada decisión.',
    aporteAlPortafolio:
      'Constituye la pieza central de **Rediseño UX/UI en Figma** del Proyecto Integrador del Nivel 2.',
    entregable: 'Enlace público a prototipo Figma + 1–2 capturas Antes/Después + notas heurísticas.',
    tiempoEstimado: '2.5–3 h',
    herramientas: ['Figma', 'WebAIM Contrast', 'Heurísticas de Nielsen'],
    pasos: [
      'Audita un flujo real señalando 5 problemas concretos de usabilidad.',
      'Boceta la nueva arquitectura y wireframes priorizando claridad de tarea.',
      'Crea el prototipo interactivo en alta fidelidad (desktop + mobile) verificando accesibilidad.',
      'Adjunta enlace Figma y capturas Antes/Después para evaluación visual con Gemini.',
    ],
    rubrica: [
      'Diagnóstico heurístico preciso que ataca fricciones reales de usuario.',
      'Jerarquía visual limpia, flujo intuitivo y consistencia en versión escritorio y móvil.',
      'Cumplimiento verificable de accesibilidad (contraste, targets táctiles y estados de error).',
    ],
  },
  'UNAD-900004': {
    titulo: 'Sustentación de decisiones UX/Frontend y negociación escrita en Inglés B1+',
    objetivo: 'Defender criterios técnicos ante stakeholders y negociar alcance/plazos por escrito en inglés.',
    escenario:
      'Un cliente en EE. UU. cuestiona tu rediseño UX y pide agregar una función compleja sin mover la fecha de lanzamiento.',
    retoBase:
      'Redacta en inglés B1+ una sustentación estructurada defendiendo 2 decisiones de diseño/arquitectura y 1 correo negociando alcance y plazo con alternativas.',
    plusIndustria:
      'Usa tono consultivo de nivel mid/senior (*trade-offs*, *user impact*, *phased rollout*) sin sonar defensivo ni traducir literal del español.',
    aporteAlPortafolio:
      'Fortalece tu capacidad real de entrevistarte y trabajar directamente con clientes remotos en inglés.',
    entregable: 'Sustentación técnica + correo de negociación en inglés B1+.',
    tiempoEstimado: '1–1.5 h',
    herramientas: ['LanguageTool', 'Notion / Markdown'],
    pasos: [
      'Justifica 2 decisiones reales de tu proyecto UX/Web citando impacto en usuario y rendimiento.',
      'Redacta una respuesta de negociación ofreciendo 2 opciones claras (mantener fecha vs ampliar alcance).',
      'Revisa conectores de contraste y cortesía profesional (*However, That said, I recommend...*).',
      'Envía a Gemini para evaluación de tono, claridad y nivel B1+.',
    ],
    rubrica: [
      'Argumentación técnica convincente enfocada en impacto al usuario y *trade-offs* reales.',
      'Negociación profesional, diplomática y orientada a soluciones con opciones claras.',
      'Inglés B1+ natural, preciso y sin errores frecuentes de estructura.',
    ],
  },
  'UNAD-213025': {
    titulo: 'Landing Page Interactiva Responsive con consumo de API REST',
    objetivo: 'Dominar HTML5 semántico, CSS moderno responsive, manipulación del DOM y `fetch` a APIs.',
    escenario:
      'Necesitas demostrar dominio puro de los fundamentos web (sin depender de magia oculta) construyendo una página interactiva real desplegada en línea.',
    retoBase:
      'Construye una landing/mini-app con HTML5 semántico, diseño responsive móvil-primero y consumo real de una API pública REST (`fetch` + `async/await` + búsqueda/filtro).',
    plusIndustria:
      'Maneja los 3 estados de red (cargando, vacío y error amigable), garantiza accesibilidad semántica (`main`, `nav`, `aria-live`) y despliégala en GitHub Pages o Vercel.',
    aporteAlPortafolio:
      'Entrega la primera de las **Landing Pages desplegadas** que integran tu Portafolio Web del Nivel 2.',
    entregable: 'URL desplegada + repositorio GitHub + capturas desktop/móvil.',
    tiempoEstimado: '2.5–3 h',
    herramientas: ['HTML5 / CSS3 / JS ES6', 'GitHub', 'Vercel / GitHub Pages'],
    pasos: [
      'Maqueta la estructura con etiquetas semánticas y CSS Grid/Flexbox responsive.',
      'Conecta una API REST pública (ej. PokeAPI, GitHub API, Rick & Morty o API abierta) con filtro en vivo.',
      'Implementa estados de carga, sin resultados y error de red.',
      'Despliega el sitio y envía URL, código clave y capturas a Gemini.',
    ],
    rubrica: [
      'HTML5 semántico y diseño responsive limpio sin desbordamiento en móvil ni escritorio.',
      'Consumo limpio de API REST con `async/await` y manejo completo de estados (loading/error/empty).',
      'Despliegue funcional en producción con repositorio limpio y documentado.',
    ],
  },
  'EXTRA-06': {
    titulo: 'Design System escalable en Figma con Variables, Auto Layout y Handoff',
    objetivo: 'Construir componentes con variantes, tokens de color/espaciado y entrega lista para código.',
    escenario:
      'Un equipo de desarrollo necesita implementar tus pantallas sin adivinar medidas, colores ni estados hover/error.',
    retoBase:
      'Crea en Figma un mini Design System con Variables (modo oscuro y claro), 5 componentes con Auto Layout y variantes (Botón, Input, Card, Badge, Modal/Navbar).',
    plusIndustria:
      'Estructura tokens semánticos (`surface/primary`, `text/muted`, `accent/default`) y prepara una página de Handoff lista para inspección con especificaciones responsive.',
    aporteAlPortafolio:
      'Aporta el sistema de diseño profesional que respalda el **Rediseño UX/UI en Figma** del Nivel 2.',
    entregable: 'Enlace público de Figma + 1–2 capturas de tu librería de variables y componentes.',
    tiempoEstimado: '2–3 h',
    herramientas: ['Figma (Auto Layout, Variables, Components)'],
    pasos: [
      'Configura colecciones de Variables (primitivos + tokens semánticos dark/light).',
      'Construye 5 componentes clave usando Auto Layout real y variantes de estado.',
      'Arma una pantalla muestra demostrando cómo el cambio de modo actualiza todo automáticamente.',
      'Envía enlace Figma y capturas para evaluación multimodal.',
    ],
    rubrica: [
      'Uso sólido de Auto Layout y restricciones responsive sin elementos sueltos.',
      'Tokens/Variables semánticas organizadas y componentes con variantes consistentes.',
      'Página de Handoff clara y directamente traducible a CSS/Tailwind por desarrolladores.',
    ],
  },
  'EXTRA-07': {
    titulo: 'Web App Full-Stack Moderna (React + Tailwind + Supabase + Vercel)',
    objetivo: 'Construir y desplegar una aplicación real con estado, persistencia en nube y autenticación.',
    escenario:
      'Es tu proyecto clave para entrevistas de Frontend/UI Engineer remoto: una aplicación interactiva en producción que resuelve un problema real.',
    retoBase:
      'Desarrolla una mini Web App en React/Next.js + Tailwind CSS con rutas o vistas claras, CRUD real conectado a Supabase (o persistencia híbrida) y despliegue en Vercel.',
    plusIndustria:
      'Configura variables de entorno seguras en Vercel (cero secretos en repo), RLS básico en Supabase, responsive impecable y README con arquitectura y demo en vivo.',
    aporteAlPortafolio:
      'Es la **Web App desplegada** protagonista del Proyecto Integrador Estrella del Nivel 2.',
    entregable: 'URL en producción (Vercel) + repo GitHub + capturas desktop/móvil + explicación de arquitectura.',
    tiempoEstimado: '3 h',
    herramientas: ['React / Next.js', 'Tailwind CSS', 'Supabase', 'Vercel'],
    pasos: [
      'Construye componentes limpios y responsivos aplicando tu Design System en Tailwind.',
      'Conecta lectura/escritura real con Supabase (y auth básica si aplica) manejando errores.',
      'Despliega en Vercel con variables de entorno protegidas y verifica en móvil real.',
      'Envía URL en vivo, capturas y decisiones técnicas a Gemini.',
    ],
    rubrica: [
      'Aplicación funcional en producción con interfaz cuidada, responsive y cero errores de consola.',
      'Arquitectura limpia de componentes, manejo de estado y persistencia segura (sin secretos filtrados).',
      'Repositorio profesional con README completo listo para evaluación técnica remota.',
    ],
  },

  // ======================== NIVEL 3: 3D, VIDEOJUEGOS E INMERSIÓN (9) ========================
  'UNAD-213027': {
    titulo: 'Prototipo jugable 2D/3D: Game Loop, físicas, colisiones y HUD',
    objetivo: 'Implementar un ciclo jugable completo (inicio, mecánicas, colisiones, puntaje y reinicio).',
    escenario:
      'Debes demostrar que puedes programar mecánicas responsivas con físicas limpias y retroalimentación visual/UI clara.',
    retoBase:
      'Crea un minijuego jugable (Unity, Godot o HTML5 Canvas/JS) con movimiento basado en `deltaTime`, colisiones con respuesta física, sistema de puntaje y pantalla de Game Over/Reinicio.',
    plusIndustria:
      'Añade *game feel* básico (feedback visual/sonoro en impacto, controles responsivos y HUD legible) y despliégalo jugable en navegador (WebGL/itch.io/Vercel).',
    aporteAlPortafolio:
      'Sienta la base de interactividad en tiempo real para tu Demo Interactiva del Proyecto Integrador N3.',
    entregable: 'URL jugable (itch.io/Vercel/CodePen) + repo/código clave + captura en acción.',
    tiempoEstimado: '2.5–3 h',
    herramientas: ['Unity / Godot / HTML5 Canvas', 'GitHub', 'itch.io / Vercel'],
    pasos: [
      'Implementa el Game Loop con movimiento independiente de FPS (`deltaTime`).',
      'Programa colisiones confiables, condición de victoria/derrota y reinicio limpio.',
      'Diseña un HUD claro y publica una build web jugable.',
      'Comparte enlace jugable, código y captura para evaluación.',
    ],
    rubrica: [
      'Ciclo jugable completo sin bloqueos (inicio → juego → fin → reinicio limpio).',
      'Física, colisiones e inputs responsivos implementados con `deltaTime`.',
      'HUD legible y despliegue accesible en web o repositorio reproducible.',
    ],
  },
  'UNAD-213028': {
    titulo: 'Hero Prop 3D Game-Ready (Topología limpia + UVs + Baking PBR)',
    objetivo: 'Modelar un activo 3D optimizado listo para motores en tiempo real sin artefactos.',
    escenario:
      'Un estudio de videojuegos/Web3D te encarga un prop protagonista que debe verse detallado con un presupuesto ajustado de polígonos.',
    retoBase:
      'Modela 1 prop 3D en Blender (high-poly + low-poly con topología limpia en quads), despliega UVs sin estiramientos y haz *baking* de Normal/AO maps.',
    plusIndustria:
      'Documenta el conteo de triángulos (*polycount*), presenta vista wireframe + clay + texturizado y exporta en formato `.GLB` optimizado (< 5 MB).',
    aporteAlPortafolio:
      'Aporta tu primer activo 3D optimizado de calidad comercial al **Reel 3D y Demo Web 3D** del Nivel 3.',
    entregable: 'Capturas (wireframe + UV layout + render PBR) y enlace al `.GLB`/Sketchfab/Drive.',
    tiempoEstimado: '2.5–3 h',
    herramientas: ['Blender', 'Substance / Blender Baking', 'Sketchfab / glTF Viewer'],
    pasos: [
      'Modela el prop cuidando flujo de aristas y silueta reconocible.',
      'Genera versión low-poly optimizada, despliega UVs ordenadas y realiza *bake* de normales.',
      'Exporta `.GLB` verificando escala real y pivote en la base.',
      'Adjunta capturas de wireframe y render final para evaluación multimodal con Gemini.',
    ],
    rubrica: [
      'Topología limpia y presupuesto poligonal optimizado apto para tiempo real.',
      'UVs bien aprovechadas sin distorsión evidente y *baking* limpio sin costuras rotas.',
      'Presentación profesional (wireframe + render + exportación `.GLB` verificada).',
    ],
  },
  'UNAD-203919640': {
    titulo: 'Arquitectura de FSM (Máquina de Estados), IA básica y profiling',
    objetivo: 'Estructurar lógica compleja de personajes y optimizar memoria/FPS con patrones de diseño.',
    escenario:
      'Un enemigo o entidad interactiva tiene un script gigante lleno de `if/else` rotos y provoca caídas de FPS al generar objetos.',
    retoBase:
      'Implementa una Máquina de Estados Finitos (`Idle → Patrol → Chase → Attack`) limpia usando patrón State y aplica *Object Pooling* para evitar creación/destrucción constante.',
    plusIndustria:
      'Documenta el diagrama de estados, mide rendimiento Antes vs Después en Profiler/DevTools y mantén código desacoplado con eventos/Observer.',
    aporteAlPortafolio:
      'Demuestra arquitectura avanzada de software interactivo y optimización en tu repositorio del Nivel 3.',
    entregable: 'Código modular (C#/TS/JS) + diagrama FSM + notas de optimización/profiling.',
    tiempoEstimado: '2–3 h',
    herramientas: ['Unity C# / Godot / TypeScript', 'Mermaid', 'Profiler / DevTools'],
    pasos: [
      'Diagrama estados y transiciones válidas de la IA antes de programar.',
      'Implementa el patrón State desacoplando cada comportamiento.',
      'Aplica Object Pooling en proyectiles/partículas y verifica estabilidad de memoria/FPS.',
      'Envía código, diagrama y métricas a evaluación con Gemini.',
    ],
    rubrica: [
      'Máquina de estados bien desacoplada sin condicionales monolíticos frágiles.',
      'Uso efectivo de al menos 1 patrón de optimización/arquitectura (Object Pool, Observer, Command).',
      'Evidencia clara de pruebas y análisis de rendimiento/memoria.',
    ],
  },
  'UNAD-213029': {
    titulo: 'Turntable / Micro-animación 3D con Rigging, PBR e Iluminación',
    objetivo: 'Dar vida a un producto o personaje 3D con materiales PBR creíbles e iluminación cinematográfica.',
    escenario:
      'Una marca tecnológica quiere un clip 3D corto (6–10s) mostrando su producto o mascota en movimiento con look comercial.',
    retoBase:
      'Configura materiales PBR (Base Color, Roughness, Metallic, Normal), ilumina con esquema 3 puntos/HDRI y anima un ciclo corto o presentación de producto (6–10s).',
    plusIndustria:
      'Aplica curvas suaves en Graph Editor, cuida limpieza de render (*denoising* sin ruido excesivo) y entrega el clip montado en 1080p listo para reel.',
    aporteAlPortafolio:
      'Se integra como secuencia estrella dentro de tu **Reel 3D Optimizado** del Proyecto Integrador N3.',
    entregable: 'Enlace al clip renderizado (MP4) + 1–2 capturas de escena/iluminación/nodos PBR.',
    tiempoEstimado: '2.5–3 h',
    herramientas: ['Blender (EEVEE / Cycles)', 'DaVinci Resolve'],
    pasos: [
      'Prepara rig sencillo o jerarquía animable con pivotes limpios.',
      'Configura materiales PBR realistas y luz de estudio (Key, Rim, HDRI controlado).',
      'Anima 6–10s con curvas pulidas, renderiza en 1080p y revisa contraste/color.',
      'Comparte enlace del clip y capturas para evaluación visual.',
    ],
    rubrica: [
      'Materiales PBR convincentes (variación de *roughness*, reflejos y detalle real).',
      'Iluminación que esculpe volumen y separa claramente el sujeto del fondo.',
      'Animación fluida sin saltos y acabado limpio listo para showreel.',
    ],
  },
  'UNAD-203338645': {
    titulo: 'Escena sonora espacial 3D interactiva (Audio Inmersivo)',
    objetivo: 'Diseñar paisajes sonoros espacializados que reaccionen a posición y distancia del usuario.',
    escenario:
      'Una escena 3D/VR se siente plana y vacía porque el sonido suena estático. Debes construir un entorno sonoro 3D inmersivo.',
    retoBase:
      'Configura al menos 3 fuentes de audio espacializado (ambiente, foco direccional y evento interactivo) con atenuación por distancia en Web Audio API (`PannerNode`), Unity o FMOD.',
    plusIndustria:
      'Documenta el mapa espacial de fuentes, evita saturación al superponer capas y optimiza archivos de audio para carga ligera en tiempo real.',
    aporteAlPortafolio:
      'Eleva el nivel sensorial de tu **Demo Interactiva 3D/XR** del Nivel 3 con audio espacial real.',
    entregable: 'Enlace a demo interactiva o video con audio binaural + mapa espacial de fuentes.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Web Audio API / Three.js Audio', 'Unity Audio / FMOD'],
    pasos: [
      'Diseña el mapa espacial indicando posición, radio de atenuación y rol de cada fuente.',
      'Implementa las 3 fuentes espacializadas verificando cambio izquierda/derecha y distancia con audífonos.',
      'Equilibra volúmenes para cero clipping al activar eventos simultáneos.',
      'Envía demo/video y documentación técnica para evaluación.',
    ],
    rubrica: [
      'Espacialización direccional y atenuación por distancia perceptibles y coherentes.',
      'Integración reactiva de al menos un evento sonoro disparado por interacción del usuario.',
      'Mezcla limpia, optimizada y bien documentada.',
    ],
  },
  'UNAD-213034': {
    titulo: 'Auditoría OWASP y endurecimiento de seguridad de tu Web App + APIs',
    objetivo: 'Prevenir vulnerabilidades web comunes, proteger credenciales y asegurar endpoints.',
    escenario:
      'Antes de escalar tu aplicación web y endpoints serverless a usuarios reales debes auditarla bajo criterios OWASP Top 10.',
    retoBase:
      'Audita una app propia revisando 5 vectores clave: XSS/sanitización, secretos/env, validación de entradas en servidor, control de acceso/CORS y límites de carga/rate.',
    plusIndustria:
      'Aplica al menos 2 correcciones reales en código (validación estricta en API, headers seguros o políticas RLS) y documenta el reporte de hallazgos y remediación.',
    aporteAlPortafolio:
      'Demuestra madurez de ingeniería segura al respaldar tus apps desplegadas y tu backend serverless.',
    entregable: 'Reporte de auditoría OWASP + evidencia de correcciones aplicadas (Markdown/GitHub).',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['OWASP Top 10', 'Chrome DevTools', 'GitHub / Vercel'],
    pasos: [
      'Revisa almacenamiento de variables de entorno, `.gitignore` y exposición en el bundle cliente.',
      'Audita validación de inputs, manejo de errores (sin filtrar stack traces) y cabeceras HTTP.',
      'Implementa 2 mejoras concretas y documenta riesgo → mitigación → verificación.',
      'Envía tu reporte de seguridad a evaluación con Gemini.',
    ],
    rubrica: [
      'Identificación precisa de riesgos reales alineados a OWASP en una aplicación concreta.',
      'Protección verificada de credenciales, validación del lado servidor y límites de payload.',
      'Plan/evidencia clara de remediación técnica reproducible.',
    ],
  },
  'UNAD-213043': {
    titulo: 'Prototipo de experiencia VR confortable y optimizada (WebXR / Unity)',
    objetivo: 'Diseñar interacción ergonómica en Realidad Virtual evitando mareo y caídas de FPS.',
    escenario:
      'Debes prototipar una sala interactiva VR (museo, showroom o entrenamiento) donde el usuario pueda navegar e inspeccionar objetos con total confort.',
    retoBase:
      'Prototipa una escena VR (WebXR/A-Frame/Three.js o Unity XR Simulator) con locomoción confortable (teletransporte o punto fijo), 2 objetos interactivos y UI legible en espacio 3D.',
    plusIndustria:
      'Documenta decisiones de confort VR (sin aceleraciones bruscas de cámara, escala 1:1, texto diegético legible) y presupuesto de draw calls/FPS estables.',
    aporteAlPortafolio:
      'Aporta prototipo inmersivo evaluable directamente hacia tu **Demo Interactiva XR** del Nivel 3.',
    entregable: 'Enlace WebXR/video de simulador + capturas + ficha de confort y optimización VR.',
    tiempoEstimado: '2.5–3 h',
    herramientas: ['A-Frame / WebXR / Three.js', 'Unity XR Simulator'],
    pasos: [
      'Construye un espacio 3D a escala humana real (1 unidad = 1 metro).',
      'Implementa locomoción cómoda (teletransporte) y 2 interacciones claras con feedback.',
      'Verifica legibilidad de textos 3D y estabilidad de framerate.',
      'Comparte enlace/video y decisiones de ergonomía VR para evaluación.',
    ],
    rubrica: [
      'Interacción clara y diseño consciente de confort VR (escala 1:1 y cero movimientos nauseantes).',
      'Optimización documentada de geometría/luces para mantener fluidez en visor.',
      'Prototipo ejecutable o demostrado en video con arquitectura explicada.',
    ],
  },
  'UNAD-203919641': {
    titulo: 'Experiencia WebAR comercial de producto (Model-Viewer / MindAR)',
    objetivo: 'Publicar una experiencia de Realidad Aumentada accesible desde celular sin instalar apps.',
    escenario:
      'Una marca e-commerce o campaña de marketing quiere que sus clientes vean un producto 3D a escala real en su mesa desde el navegador móvil.',
    retoBase:
      'Implementa una demo WebAR usando `<model-viewer>` (Quick Look + Scene Viewer) o MindAR con un modelo `.GLB` optimizado, controles orbitales y botón "Ver en tu espacio".',
    plusIndustria:
      'Incluye `poster` de carga instantánea, iluminación PBR limpia, instrucciones claras de uso móvil y despliegue HTTPS en Vercel (requisito obligatorio de cámara/AR).',
    aporteAlPortafolio:
      'Pieza comercial de altísimo impacto visual para clientes de marketing e e-commerce dentro de tu Portafolio N3.',
    entregable: 'URL HTTPS desplegada + captura en escritorio/móvil + especificaciones del `.GLB`.',
    tiempoEstimado: '2 h',
    herramientas: ['<model-viewer> / MindAR', 'Blender (GLB)', 'Vercel'],
    pasos: [
      'Optimiza tu modelo `.GLB` (< 5 MB, escala real en metros) y prepara imagen `poster`.',
      'Integra `<model-viewer ar>` con controles suaves y fallback elegante en escritorio.',
      'Despliega en Vercel sobre HTTPS y pruébalo en tu celular real.',
      'Envía URL, capturas y métricas de peso a evaluación con Gemini.',
    ],
    rubrica: [
      'Experiencia WebAR funcional sobre HTTPS con buena usabilidad en móvil y fallback desktop.',
      'Modelo `.GLB` correctamente escalado, bien iluminado y liviano para redes móviles.',
      'Caso de uso comercial claro listo para mostrar a marcas o agencias.',
    ],
  },
  'EXTRA-08': {
    titulo: 'Escena Interactiva Web 3D desplegada (Three.js / React Three Fiber)',
    objetivo: 'Integrar modelos `.GLB`, iluminación, cámara interactiva y optimización web en tiempo real.',
    escenario:
      'Culminas el Nivel 3 llevando tu trabajo 3D directo al navegador para que cualquier reclutador lo explore en 1 clic sin instalar nada.',
    retoBase:
      'Construye y despliega una escena 3D interactiva en Three.js / React Three Fiber cargando tu `.GLB`, controles de cámara, al menos 2 puntos interactivos (*annotations* o cambio de material/luz) y pantalla de carga.',
    plusIndustria:
      'Comprime el modelo (Draco/Meshopt o texturas WebP), limita `dpr` para móviles (`[1, 2]`), añade fallback accesible y mide FPS estables en móvil y escritorio.',
    aporteAlPortafolio:
      'Es la **Demo Interactiva Web 3D** protagonista del Proyecto Integrador Estrella del Nivel 3.',
    entregable: 'URL desplegada en Vercel + repositorio GitHub + 1–2 capturas en navegador.',
    tiempoEstimado: '3 h',
    herramientas: ['Three.js / React Three Fiber', 'Blender (GLB)', 'Vercel'],
    pasos: [
      'Carga tu modelo `.GLB` optimizado con iluminación equilibrada y controles orbitales acotados.',
      'Agrega interactividad real (cambio de vista/color o hotspots informativos con UI limpia).',
      'Optimiza rendimiento (compresión, `dpr`, indicador de carga) y despliega en Vercel.',
      'Envía URL en vivo, capturas y notas técnicas para evaluación.',
    ],
    rubrica: [
      'Escena 3D interactiva fluida y visualmente atractiva funcionando en navegador real.',
      'Interactividad con propósito (no solo un objeto girando) e interfaz integrada limpia.',
      'Optimización web verificable (peso del GLB, carga progresiva y buen rendimiento móvil).',
    ],
  },

  // ======================== NIVEL 4: DIRECCIÓN, GESTIÓN E INGENIERÍA SENIOR (7) ========================
  'UNAD-202016906': {
    titulo: 'Validación de MVP y Modelo de Negocio Digital (Lean Canvas + Pricing)',
    objetivo: 'Diseñar una propuesta de valor viable, canales de adquisición y modelo de monetización real.',
    escenario:
      'Quieres lanzar un producto digital propio (micro-SaaS, estudio boutique o plataforma EdTech) y validar demanda antes de invertir meses.',
    retoBase:
      'Construye un Lean Canvas completo (problema, segmento, propuesta única, canales, ingresos, estructura de costos y métricas clave) más un experimento de validación MVP.',
    plusIndustria:
      'Incluye proyección unitaria realista (CAC vs LTV o punto de equilibrio mensual) y diseño de landing de validación con llamado a la acción medible.',
    aporteAlPortafolio:
      'Define la viabilidad comercial y el enfoque de producto del **Producto Integrador Real** del Nivel 4.',
    entregable: 'Lean Canvas + plan de experimento MVP y economía unitaria (Markdown/Notion/captura).',
    tiempoEstimado: '2 h',
    herramientas: ['Notion / FigJam', 'Hoja de cálculo', 'Markdown'],
    pasos: [
      'Completa los 9 bloques del Lean Canvas enfocado en un problema doloroso y específico.',
      'Diseña un experimento MVP de bajo costo (máx. 1 semana) con criterio claro de éxito/pivote.',
      'Calcula precio, costos fijos y cuántos clientes necesitas para alcanzar punto de equilibrio.',
      'Envía a Gemini para crítica estratégica de negocio.',
    ],
    rubrica: [
      'Propuesta de valor diferenciada y segmento de clientes concreto (no "todo el mundo").',
      'Experimento de validación MVP realista con métrica clara de éxito o descarte.',
      'Modelo de monetización y números base coherentes y sostenibles.',
    ],
  },
  'UNAD-213032': {
    titulo: 'Plan ágil de ejecución remota (Scrum/Kanban + Matriz de riesgos)',
    objetivo: 'Dirigir proyectos multimedia multidisciplinarios gestionando alcance, tiempos y riesgos.',
    escenario:
      'Lideras un equipo remoto de 4 personas (UX, Frontend, Video/3D, QA) para entregar un producto multimedia en 6 semanas sin retrasos.',
    retoBase:
      'Estructura un backlog priorizado (MoSCoW), tablero Kanban/Sprints de 3 ciclos, estimaciones por hitos y una matriz de 5 riesgos con mitigación.',
    plusIndustria:
      'Define rituales asíncronos (Definition of Done, checklist de release, plan de comunicación con stakeholders) evitando reuniones improductivas.',
    aporteAlPortafolio:
      'Demuestra capacidad de liderazgo técnico y gestión remota en tu perfil Senior del Nivel 4.',
    entregable: 'Plan ágil + captura de tablero Kanban/Backlog + matriz de riesgos.',
    tiempoEstimado: '2 h',
    herramientas: ['Linear / GitHub Projects / Notion / Trello'],
    pasos: [
      'Divide el producto integrador en épicas e historias priorizadas (Must/Should/Could).',
      'Organiza 3 sprints con Definition of Done clara y dependencias identificadas.',
      'Crea matriz de 5 riesgos reales (técnicos, alcance, cliente) con plan de contingencia.',
      'Envía tablero/plan a evaluación senior con Gemini.',
    ],
    rubrica: [
      'Backlog bien priorizado con hitos alcanzables y criterios claros de terminado (DoD).',
      'Matriz de riesgos realista con acciones preventivas y de contingencia concretas.',
      'Sistema de coordinación remota asíncrona maduro y aplicable a equipos reales.',
    ],
  },
  'UNAD-203418675': {
    titulo: 'Radar de vigilancia tecnológica y Roadmap de innovación de producto',
    objetivo: 'Evaluar tendencias emergentes con criterio crítico y traducirlas en ventaja competitiva.',
    escenario:
      'Como líder multimedia debes decidir qué tecnologías emergentes (IA multimodal, WebGPU, Spatial Web) adoptar hoy, cuáles probar en piloto y cuáles descartar por hype.',
    retoBase:
      'Elabora un Tech Radar propio (Adoptar / Probar / Evaluar / Evitar) con 8 tecnologías multimedia y un roadmap de innovación a 2 trimestres para tu producto integrador.',
    plusIndustria:
      'Evalúa cada tecnología con criterios objetivos (madurez, costo, impacto UX y curva de adopción) respaldados por fuentes primarias actuales.',
    aporteAlPortafolio:
      'Posiciona tu criterio estratégico de producto e innovación en tu Portafolio Senior del Nivel 4.',
    entregable: 'Tech Radar + roadmap de 2 trimestres con análisis de *trade-offs* (Markdown/visual).',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Notion / Mermaid / Excalidraw', 'Fuentes oficiales'],
    pasos: [
      'Clasifica 8 tecnologías multimedia actuales en los 4 anillos del Tech Radar justificando cada una.',
      'Elige 2 innovaciones de alto impacto para integrar en el roadmap de tu producto.',
      'Documenta riesgos de adopción temprana y métricas para medir si realmente aportan valor.',
      'Envía tu análisis estratégico a evaluación.',
    ],
    rubrica: [
      'Criterio crítico real separando valor práctico de modas pasajeras (*hype*).',
      'Evaluación equilibrada de costos, madurez e impacto en experiencia de usuario.',
      'Roadmap accionable con métricas claras de validación tecnológica.',
    ],
  },
  'UNAD-203919642': {
    titulo: 'Caso de estudio de impacto real (Práctica Profesional / Proyecto Cliente)',
    objetivo: 'Medir y comunicar con rigor el impacto real generado en una empresa o proyecto productivo.',
    escenario:
      'La experiencia práctica vale el doble cuando puedes demostrar con números y narrativa clara qué problema resolviste y qué cambió gracias a tu trabajo.',
    retoBase:
      'Documenta tu práctica profesional o proyecto real bajo estructura STAR/CAR (Contexto, Reto, Acciones técnicas/creativas y Resultados medibles).',
    plusIndustria:
      'Anonimiza datos confidenciales si hay NDA, añade métricas antes/después (tiempo ahorrado, velocidad, conversión o satisfacción) y prepara versión resumida para CV/LinkedIn.',
    aporteAlPortafolio:
      'Se convierte en el caso de experiencia certificable de mayor peso en tu **Portafolio Bilingüe con Métricas**.',
    entregable: 'Caso de estudio completo + 3 viñetas de impacto cuantificado para CV/LinkedIn.',
    tiempoEstimado: '2 h',
    herramientas: ['Notion / GitHub / LinkedIn', 'Markdown'],
    pasos: [
      'Describe el contexto del negocio, tu rol exacto y las restricciones iniciales.',
      'Detalla 3 decisiones técnicas o de diseño clave y por qué las tomaste.',
      'Cuantifica el impacto obtenido (métricas reales o estimación verificable) y redacta 3 bullets para tu CV.',
      'Envía a Gemini para pulir narrativa de impacto de nivel senior.',
    ],
    rubrica: [
      'Narrativa estructurada y clara que evidencia tu contribución personal exacta.',
      'Resultados respaldados por métricas o evidencia verificable (no solo lista de tareas).',
      'Respeto a confidencialidad y bullets de CV listos para reclutadores remotos.',
    ],
  },
  'UNAD-213035': {
    titulo: 'Paquete ejecutivo de Trabajo de Grado (Arquitectura + Validación + Pitch)',
    objetivo: 'Integrar investigación aplicada, desarrollo completo y sustentación ejecutiva profesional.',
    escenario:
      'Tu Trabajo de Grado no debe quedar archivado en una biblioteca: debe ser un producto real desplegado y tu mejor carta de presentación senior.',
    retoBase:
      'Consolida el resumen ejecutivo del proyecto: problema investigado, arquitectura implementada, evidencia de validación final y guion de sustentación de 5 minutos.',
    plusIndustria:
      'Acompaña la sustentación con demo en vivo/video corto, repositorio documentado y conclusiones medibles listas para presentar tanto a jurados como a CTOs/clientes.',
    aporteAlPortafolio:
      'Consolida el **Producto Integrador Real** que corona toda tu Ruta Multimedia Senior.',
    entregable: 'Resumen técnico ejecutivo + URL de demo/repo + guion de sustentación de 5 min.',
    tiempoEstimado: '2.5–3 h',
    herramientas: ['GitHub / Vercel', 'Figma / Slides', 'Notion'],
    pasos: [
      'Sintetiza problema, hipótesis/objetivo, arquitectura y resultados de validación en 1–2 páginas.',
      'Estructura tu pitch de sustentación en 5 bloques (1 min c/u: Problema, Solución, Demo, Resultados, Futuro).',
      'Prepara respuesta sólida a 3 preguntas difíciles típicas de jurado o entrevista técnica.',
      'Envía el paquete a evaluación integral con Gemini.',
    ],
    rubrica: [
      'Rigor técnico y coherencia total entre problema, arquitectura construida y validación.',
      'Evidencia demostrable (demo/métricas/repositorio) con calidad de producción.',
      'Guion de sustentación claro, persuasivo y preparado para preguntas críticas.',
    ],
  },
  'EXTRA-09': {
    titulo: 'Pitch de portafolio en 2 minutos + Mock Interview técnica en Inglés B2+',
    objetivo: 'Superar entrevistas internacionales explicando tu valor, arquitectura y decisiones en inglés B2+.',
    escenario:
      'Tienes entrevista remota en inglés para un rol híbrido Frontend/UX/Multimedia en USD y te piden tu pitch inicial y defender tu mejor proyecto.',
    retoBase:
      'Redacta y practica tu pitch de 2 minutos en inglés B2+ ("Tell me about yourself & your flagship project") y responde 3 preguntas técnicas/conductuales difíciles en formato STAR.',
    plusIndustria:
      'Incluye un guion de 3 preguntas estratégicas que TÚ harías al entrevistador (cultura, métricas de éxito, arquitectura) y verifica fluidez/naturalidad en inglés B2+.',
    aporteAlPortafolio:
      'Activa tu presentación bilingüe senior para entrevistas reales de empleo remoto internacional.',
    entregable: 'Pitch 2 min + 3 respuestas STAR + 3 preguntas al entrevistador en inglés B2+ (y video opcional).',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Loom / Grabadora', 'LanguageTool', 'Notion'],
    pasos: [
      'Escribe tu pitch de 2 min (~260 palabras) conectando tu perfil híbrido, impacto y proyecto estrella.',
      'Responde 3 preguntas difíciles (ej. conflicto con cliente/diseño, bug complejo en producción, *trade-off* de rendimiento) usando STAR.',
      'Formula 3 preguntas inteligentes para cerrar la entrevista demostrando mentalidad senior.',
      'Envía todo a Gemini para feedback como entrevistador técnico internacional.',
    ],
    rubrica: [
      'Pitch claro, memorable y orientado a impacto (sin recitar una biografía cronológica aburrida).',
      'Respuestas STAR concretas con métricas y decisiones técnicas claras en inglés B2+ natural.',
      'Preguntas al entrevistador estratégicas que reflejan madurez profesional.',
    ],
  },
  'EXTRA-10': {
    titulo: 'Sistema de pricing internacional, contrato marco y flujo en USD',
    objetivo: 'Cerrar contratos internacionales con tarifas de valor, protección legal y cobro eficiente en USD.',
    escenario:
      'Un cliente extranjero quiere contratarte por proyecto o retainer en USD. Necesitas propuesta de valor, contrato claro y flujo seguro de facturación/cobro.',
    retoBase:
      'Define tu matriz de pricing internacional (proyecto cerrado vs retainer mensual en USD), redacta un borrador de contrato/SOW (alcance, propiedad intelectual, hitos, pagos) y tu flujo de cobro.',
    plusIndustria:
      'Incorpora cláusula clara de transferencia de derechos solo tras pago completo, gestión de cambios (*Change Orders*) y 1 automatización con IA que reduzca tu tiempo operativo.',
    aporteAlPortafolio:
      'Completa tu infraestructura profesional para cobrar en USD con seguridad legal y rentabilidad sostenible.',
    entregable: 'Matriz de pricing USD + plantilla SOW/contrato + mapa de flujo de cobro/productividad.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Notion / Docs', 'Wise / Payoneer / Deel (referencia)', 'Markdown'],
    pasos: [
      'Establece tarifas internacionales por proyecto y retainer mensual en USD con margen saludable.',
      'Redacta un Statement of Work (SOW) claro con alcance, hitos, propiedad intelectual y cancelación.',
      'Documenta tu flujo de cobro en USD, reserva fiscal y 1 flujo automatizado con IA para propuestas/QA.',
      'Envía tu sistema comercial a evaluación estratégica con Gemini.',
    ],
    rubrica: [
      'Estructura de pricing en USD basada en valor/entregables con condiciones comerciales sólidas.',
      'SOW/contrato completo protegiendo alcance, rondas de cambio y propiedad intelectual.',
      'Flujo operativo realista de cobro internacional y productividad sostenible.',
    ],
  },
}
