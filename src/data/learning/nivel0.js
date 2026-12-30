// Capa modular de aprendizaje — Nivel 0 (Cimientos): 13 módulos completos
// Une lecciones prácticas, quizzes de escenarios reales y mini-proyectos con rúbrica de 3 criterios evaluables por Gemini.

import { NIVEL_0_CONTENT } from '../nivel0.js'

const NIVEL_0_PROJECTS = {
  'UNAD-202456784': {
    titulo: 'Brief técnico-creativo y arquitectura inicial de un producto multimedia',
    escenario:
      'Un emprendimiento local (clínica, restaurante, academia o marca personal) te pide "hacer una app" sin tener claridad de alcance. Debes entregarle una propuesta de 1 página que defina la tipología correcta y el plan de ejecución.',
    entregable:
      'Brief de 1 página (texto/Markdown o enlace público a Notion/Docs/GitHub) con problema, tipología justificada, ciclo de vida en 5 fases y métrica de éxito.',
    tiempoEstimado: '1–1.5 h',
    herramientas: ['Notion / Google Docs', 'Markdown / GitHub', 'Excalidraw (opcional)'],
    pasos: [
      'Define el cliente real o caso elegido, su usuario final y el problema medible que resolverá.',
      'Selecciona la tipología multimedia óptima (PWA, web interactiva, audiovisual, e-learning) y justifica por qué descartas opciones más costosas.',
      'Traza las 5 fases del ciclo de vida con 1 entregable verificable y 1 métrica de calidad (ej. carga < 2.5s, tasa de contacto).',
      'Sube el enlace o pega el brief completo en la caja de entrega para que Gemini lo evalúe.',
    ],
    rubrica: [
      'Define claramente usuario objetivo, problema real y tipología multimedia justificada frente a alternativas.',
      'Estructura las 5 fases del ciclo de vida con entregables verificables y al menos una métrica medible.',
      'Redacción ejecutiva clara, sin jerga innecesaria y lista para presentar a un cliente real.',
    ],
  },
  'UNAD-200611': {
    titulo: 'Motor de reglas de negocio y tablas de verdad para una app multimedia',
    escenario:
      'Tu equipo está por programar los permisos y filtros de una biblioteca multimedia (descargas HD, licencias comerciales y alertas de estado). Antes de codificar, debes validar la lógica para evitar bugs silenciosos.',
    entregable:
      'Documento técnico o Gist/texto con 3 reglas booleanas, 1 tabla de verdad completa (8 filas), simplificación por De Morgan y 1 operación de conjuntos aplicada.',
    tiempoEstimado: '1–1.5 h',
    herramientas: ['Markdown / GitHub Gist', 'VS Code', 'Consola JS'],
    pasos: [
      'Redacta 3 reglas reales de negocio (ej. acceso a descarga, insignia de portafolio y filtro combinado).',
      'Construye la tabla de verdad completa (3 variables = 8 filas) para la regla más crítica verificando consistencia.',
      'Traduce cada regla a expresiones booleanas válidas, simplifica al menos una aplicando De Morgan y describe 1 operación de conjuntos (`intersección` o `diferencia`).',
      'Documenta 3 casos borde (vacío, nulo, valor cero) y envía tu solución a evaluación.',
    ],
    rubrica: [
      'Tabla de verdad completa y matemáticamente correcta para todas las combinaciones posibles.',
      'Expresiones booleanas sin ambigüedad de paréntesis y aplicación correcta de De Morgan o conjuntos.',
      'Identificación concreta de casos borde reales que evitan fallos en producción.',
    ],
  },
  'UNAD-200610': {
    titulo: 'Protocolo de entorno en la nube, nomenclatura y respaldo 3-2-1',
    escenario:
      'Te incorporas a un estudio remoto que pierde horas buscando versiones finales de archivos y ya sufrió un borrado accidental en Drive. Debes diseñar el estándar operativo del equipo.',
    entregable:
      'Plantilla de árbol de carpetas + convención de nombres + protocolo de permisos y respaldo 3-2-1 (texto/Markdown o captura de tu espacio real).',
    tiempoEstimado: '1 h',
    herramientas: ['Google Drive / Notion', 'GitHub', 'Gestor 2FA'],
    pasos: [
      'Diseña un árbol maestro numerado (`01_Brief`, `02_Diseno`, `03_Codigo`, `04_Assets`, `05_Entregables_Finales`) y su regla de nomenclatura sin espacios ni tildes.',
      'Define matriz de permisos por rol (Equipo interno vs Cliente externo con mínimo privilegio).',
      'Documenta tu protocolo 3-2-1 real, verificación de `.gitignore` para secretos y curación de 6 fuentes oficiales de consulta.',
      'Adjunta captura de tu estructura creada o pega el protocolo completo para evaluarlo.',
    ],
    rubrica: [
      'Estructura de carpetas y nomenclatura consistente, escalable y libre de ambigüedades ("final_v2").',
      'Política clara de mínimo privilegio en permisos y protección de secretos/cuentas (2FA y `.gitignore`).',
      'Plan de respaldo 3-2-1 realista y curación de documentación oficial vigente.',
    ],
  },
  'UNAD-80017': {
    titulo: 'Sistema semanal de estudio activo y mapa de metas a 90 días',
    escenario:
      'Tienes trabajo/responsabilidades y 51 módulos por delante. Necesitas un sistema realista que puedas sostener sin quemarte y que conecte tus estudios con ofertas reales del mercado remoto.',
    entregable:
      'Plan de 90 días con horario semanal por bloques (*time-blocking*), mínimo viable para días difíciles y 3 hitos medibles basados en vacantes reales.',
    tiempoEstimado: '1 h',
    herramientas: ['Google Calendar / Notion', 'LinkedIn / Portales remotos', 'Markdown'],
    pasos: [
      'Analiza 3 vacantes reales del primer rol al que apuntas y extrae las 5 habilidades más repetidas.',
      'Diseña tu semana tipo en bloques concretos (respetando sueño, trabajo y 1 día de descanso) + mínimo viable de 25 min.',
      'Define 3 hitos verificables a 30, 60 y 90 días expresados en entregables de portafolio (no solo horas vistas).',
      'Comparte tu plan o captura de calendario para recibir feedback de viabilidad.',
    ],
    rubrica: [
      'Horario realista y sostenible con bloques fijos, descanso y plan B para semanas pesadas.',
      'Metas a 90 días medibles por entregables concretos (proyectos/módulos), no por horas pasivas.',
      'Alineación explícita con al menos 5 habilidades extraídas de ofertas laborales reales.',
    ],
  },
  'UNAD-40003': {
    titulo: 'Kit de comunicación remota: Reporte ejecutivo + Defensa técnica con datos',
    escenario:
      'Trabajas en remoto para un cliente no técnico que pide agregar un video pesado de 40 MB y 2 secciones fuera de alcance a dos días de la entrega. Debes enviarle el reporte semanal y responder con asertividad.',
    entregable:
      'Dos mensajes listos para enviar: (1) Reporte de avance con pirámide invertida y (2) Respuesta argumentada defendiendo rendimiento y alcance.',
    tiempoEstimado: '1 h',
    herramientas: ['Docs / Notion', 'Correo / Slack', 'Markdown'],
    pasos: [
      'Redacta un reporte semanal de máx. 150 palabras con conclusión primero, logros traducidos a valor de negocio y solicitud clara de aprobación.',
      'Redacta una defensa técnica (Afirmación → Evidencia → Impacto → Alternativa viable) ante un requerimiento que perjudica velocidad o accesibilidad.',
      'Incluye una respuesta asertiva negociando el cambio de alcance (Fase 1 vs Fase 2) sin tono defensivo.',
      'Pega ambos textos abajo y evalúa claridad, tono y poder de persuasión con Gemini.',
    ],
    rubrica: [
      'El reporte aplica pirámide invertida, traduce lo técnico a negocio y es escaneable en < 30 segundos.',
      'La defensa técnica usa evidencia objetiva y propone una alternativa práctica equivalente.',
      'Tono asertivo, empático y firme en el cuidado del alcance y fechas acordadas.',
    ],
  },
  'UNAD-208046': {
    titulo: 'Laboratorio visual de vectores normalizados y orden de transformaciones 2D',
    escenario:
      'En una interfaz interactiva y un minijuego 2D notas que un personaje corre más rápido en diagonal y una animación CSS termina en un lugar inesperado al combinar traslación y rotación.',
    entregable:
      'Demo o código breve (CodePen, HTML/CSS/JS o Desmos + captura) comparando `T×R` vs `R×T` y una función que normaliza vectores de movimiento.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['CodePen / VS Code', 'Desmos', 'HTML + CSS + JS'],
    pasos: [
      'Crea dos figuras idénticas aplicando `translateX(100px) rotate(45deg)` a una y `rotate(45deg) translateX(100px)` a la otra.',
      'Escribe el cálculo o script JS que normaliza un vector `(vx, vy)` cualquiera (protegiendo el vector nulo `(0, 0)`) y pruébalo con `(6, 8)` y `(1, 1)`.',
      'Adjunta una captura visual del resultado y explica en 3 líneas su aplicación directa a animaciones UI o juegos.',
    ],
    rubrica: [
      'Demuestra visual y conceptualmente la no conmutatividad de matrices (`T×R ≠ R×T`).',
      'Calcula e implementa correctamente la normalización de vectores incluyendo el caso borde `(0, 0)`.',
      'Conecta con claridad las matemáticas con un caso real de gráficos 2D/3D o CSS.',
    ],
  },
  'UNAD-204041': {
    titulo: 'Arquitectura de navegación (grafo) y árbol de componentes sin estados imposibles',
    escenario:
      'Vas a diseñar una aplicación web multimedia (portafolio o plataforma de cursos). Antes de abrir React, debes modelar su estructura de pantallas, árbol de componentes y relaciones de datos.',
    entregable:
      'Diagrama (Mermaid, Excalidraw o captura) con árbol de componentes + grafo de navegación + modelo de relaciones 1:N / N:M y estados discretos.',
    tiempoEstimado: '1.5 h',
    herramientas: ['Mermaid Live / Excalidraw', 'FigJam', 'Markdown / GitHub'],
    pasos: [
      'Dibuja el árbol jerárquico de componentes (mín. 3 niveles desde `App`, raíz única, cero ciclos).',
      'Dibuja el grafo de navegación entre vistas verificando que no existan callejones sin salida.',
      'Define el esquema de datos indicando al menos 1 relación `1:N` y 1 relación `N:M`, y reemplaza booleanos contradictorios por una máquina de estados limpia.',
      'Pega tu diagrama Mermaid/explicación o sube captura del esquema para evaluarlo.',
    ],
    rubrica: [
      'Árbol de componentes jerárquico válido (sin ciclos) y grafo de navegación completo sin pantallas huérfanas.',
      'Identifica y modela correctamente relaciones `1:N` y `N:M` en datos reales.',
      'Aplica lógica booleana limpia evitando combinaciones imposibles de estado.',
    ],
  },
  'UNAD-150001': {
    titulo: 'Mini investigación UX express: Problema raíz + 3 entrevistas sin sesgo',
    escenario:
      'Un sitio educativo o comercial tiene alto abandono en móvil y el equipo quiere "cambiar los colores". Tu misión es investigar antes de diseñar para descubrir el problema real con evidencia.',
    entregable:
      'Informe de 1 página con enunciado de problema estructurado, guion de 4 preguntas no sesgadas, hallazgos de 3 usuarios reales y 2 mejoras priorizadas.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Notion / Google Docs', 'Grabadora / Notas', 'Sitio real o prototipo'],
    pasos: [
      'Elige un sitio o app real y redacta 4 preguntas abiertas sobre comportamientos pasados concretos (sin inducir "sí").',
      'Realiza 3 entrevistas o pruebas breves (5 min c/u) observando dónde dudan o se frustran las personas.',
      'Sintetiza los patrones en un Enunciado de Problema (Usuario + Fricción + Contexto + Evidencia) y 2 cambios priorizados por impacto.',
      'Sube tu informe o pégalo en el laboratorio para evaluación con Gemini.',
    ],
    rubrica: [
      'Enunciado enfocado en el problema del usuario y no en una solución disfrazada.',
      'Guion de preguntas abiertas basado en hechos reales, libre de sesgo de confirmación.',
      'Hallazgos concretos de usuarios traducidos en recomendaciones accionables y priorizadas.',
    ],
  },
  'UNAD-213022': {
    titulo: 'Módulo utilitario en JavaScript con funciones puras y pruebas de casos borde',
    escenario:
      'Debes programar la lógica central de estadísticas para una app de estudio (filtrado, porcentaje real de avance y recomendación del siguiente tema) sin errores `NaN` ni mutaciones ocultas.',
    entregable:
      'Código JavaScript (CodePen, GitHub Gist o pegado abajo) con 3 funciones puras, manejo de casos borde y capturas/salidas de pruebas.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['VS Code / Node.js', 'CodePen', 'Chrome DevTools'],
    pasos: [
      'Define un arreglo de prueba con 5–6 módulos (`{ id, nombre, origen, estado, subtemasHechos, subtemasTotal }`).',
      'Escribe 3 funciones puras y modulares: `filtrarPorOrigen`, `calcularProgresoGlobal` (protegida contra `[]`) y `obtenerSiguienteModulo`.',
      'Agrega un bloque de pruebas que verifique tanto datos normales como lista vacía `[]` y valores extremos.',
      'Pega tu código y resultado de pruebas (o enlace + captura) para recibir revisión de código de Gemini.',
    ],
    rubrica: [
      'Las 3 funciones son puras, legibles, bien nombradas y con responsabilidad única.',
      'Maneja defensivamente casos borde (lista vacía, división por cero, propiedades faltantes) sin `NaN` ni crash.',
      'Incluye evidencia de pruebas ejecutadas verificando resultados esperados.',
    ],
  },
  'UNAD-213017': {
    titulo: 'Sistema visual base (Mini Style Guide accesible) para tu portafolio',
    escenario:
      'Antes de maquetar tu portafolio personal necesitas un sistema visual coherente en modo oscuro que supere los estándares de contraste WCAG AA y combine vectores limpios con imágenes optimizadas.',
    entregable:
      'Captura (1–2 imágenes) y/o enlace público de Figma/CodePen con paleta 60-30-10 verificada, escala tipográfica, 1 componente tarjeta y 1 icono/logo SVG.',
    tiempoEstimado: '2 h',
    herramientas: ['Figma', 'WebAIM Contrast Checker', 'Squoosh (WebP)'],
    pasos: [
      'Define tu paleta 60-30-10 en modo oscuro (sin blancos puros agresivos) y documenta el ratio de contraste WCAG AA (≥ 4.5:1) de tus pares texto/fondo.',
      'Establece tu escala tipográfica (máx. 2 familias) y diseña una tarjeta muestra sobre retícula múltiplo de 4/8px.',
      'Incluye tu monograma/icono en SVG limpio y una portada optimizada en WebP (< 150 KB).',
      'Adjunta hasta 2 capturas de tu Style Guide (y enlace de Figma si aplica) para evaluación visual multimodal con Gemini.',
    ],
    rubrica: [
      'Paleta equilibrada (60-30-10) con contraste WCAG AA verificado y jerarquía clara en modo oscuro.',
      'Tipografía consistente (máx. 2 familias), interlineado cómodo y alineación limpia sobre retícula.',
      'Uso correcto de formatos (SVG vectorial para marca/iconos y bitmap optimizado) listo para portafolio.',
    ],
  },
  'UNAD-40002': {
    titulo: 'Auditoría ética, de licencias y accesibilidad para un proyecto real',
    escenario:
      'Estás a punto de publicar tu portafolio y entregar una web a un cliente. Debes auditar que ninguna fuente, icono, imagen o librería viole licencias ni exponga datos o patrones oscuros.',
    entregable:
      'Archivo `CREDITS_AND_LICENSES.md` + checklist de auditoría ética/accesibilidad (texto o enlace a repositorio GitHub).',
    tiempoEstimado: '1 h',
    herramientas: ['GitHub / Markdown', 'ChooseALicense.com', 'Creative Commons'],
    pasos: [
      'Inventaria todos los recursos externos de un proyecto tuyo (librerías, fuentes, iconos, fotos/audio) y verifica su licencia exacta (`MIT`, `OFL`, `CC BY`, descartando `CC BY-NC` en uso comercial).',
      'Redacta `CREDITS_AND_LICENSES.md` y selecciona el archivo `LICENSE` apropiado para tu código.',
      'Documenta una revisión de 4 puntos éticos: cero patrones oscuros, privacidad mínima, cumplimiento NDA y accesibilidad básica (teclado/contraste/subtítulos).',
      'Envía tu auditoría a Gemini para validar si falta algún riesgo legal o ético.',
    ],
    rubrica: [
      'Clasifica correctamente licencias de código (MIT/Apache/GPL) y de contenido creativo (CC/OFL) sin conflictos comerciales.',
      'Incluye atribución ordenada y completa de cada recurso listado.',
      'Evalúa riesgos reales de privacidad, NDA, patrones oscuros y accesibilidad con acciones concretas.',
    ],
  },
  'EXTRA-01': {
    titulo: 'Flujo completo de GitHub: Rama + Commits semánticos + PR + README pro',
    escenario:
      'Un reclutador remoto revisará tu GitHub durante 45 segundos. Debes demostrar manejo real de ramas, commits legibles, Pull Request revisado y un `README.md` que venda tu proyecto.',
    entregable:
      'Enlace HTTPS a repositorio público en GitHub (con PR fusionado) + texto/captura de tu `README.md` y tu historial de commits.',
    tiempoEstimado: '1.5 h',
    herramientas: ['Git', 'GitHub', 'VS Code', 'Vercel (opcional)'],
    pasos: [
      'Crea o mejora un repositorio público con `.gitignore` limpio y crea una rama `docs/readme-profesional` (o `feat/...`).',
      'Redacta un `README.md` completo: propósito en 2 líneas, demo en vivo/captura, stack, decisiones técnicas y pasos de instalación.',
      'Haz mínimo 2 commits atómicos siguiendo Conventional Commits (`feat:`, `docs:`), abre un Pull Request describiendo qué cambia y cómo probarlo, y haz merge a `main`.',
      'Pega la URL del repo + tu README (y captura del PR/historial) para evaluación con Gemini.',
    ],
    rubrica: [
      'README claro y persuasivo con propósito, vista previa/demo, stack y comandos exactos de ejecución.',
      'Flujo real de Git profesional (rama dedicada, commits semánticos atómicos y Pull Request documentado).',
      'Repositorio higiénico con `.gitignore` adecuado y cero secretos o archivos temporales subidos.',
    ],
  },
  'EXTRA-02': {
    titulo: 'Pieza multimedia híbrida: Dirección de prompts + Consistencia + Acabado manual',
    escenario:
      'Una marca digital necesita 2 visuales consistentes para su cabecera web y guion corto de 30s. Debes dirigir la IA con lenguaje fotográfico y luego terminar la pieza manualmente en Figma/editor.',
    entregable:
      'Captura(s) comparando IA cruda vs pieza final editada manualmente + tu bloque maestro de prompt y guion técnico corto.',
    tiempoEstimado: '1.5–2 h',
    herramientas: ['Generador de imagen IA', 'Figma / Photoshop', 'WebAIM Contrast'],
    pasos: [
      'Redacta un guion corto de 30s en tabla (`Tiempo | Visual | Audio | Texto`) y un bloque maestro de estilo fijo (lente, luz, paleta, espacio negativo, sin texto incrustado).',
      'Genera 2 imágenes coherentes entre sí usando tu bloque maestro de estilo.',
      'Lleva la mejor imagen a Figma/Photoshop, limpia artefactos, ajusta contraste y monta tipografía real + logo/CTA alineados a retícula.',
      'Adjunta hasta 2 capturas (antes vs después o serie consistente) junto con tu prompt maestro para evaluación multimodal de Gemini.',
    ],
    rubrica: [
      'Prompt maestro estructurado con vocabulario real de dirección de arte y consistencia visual clara entre piezas.',
      'Integración manual limpia: tipografía real legible (WCAG AA), composición cuidada y cero texto deformado por IA.',
      'Documentación clara de las correcciones manuales que aportaron criterio y toque humano.',
    ],
  },
}

// Exporta los 13 módulos completos del Nivel 0 con el esquema unificado (subtemas, quiz, miniProyecto)
export const NIVEL_0_LEARNING = Object.fromEntries(
  Object.entries(NIVEL_0_CONTENT).map(([moduleId, base]) => {
    const proj = NIVEL_0_PROJECTS[moduleId]
    return [
      moduleId,
      {
        hasFullContent: true,
        resumen: base.resumen,
        subtemas: base.subtemas,
        quiz: base.quiz,
        miniProyecto: proj || {
          titulo: base.microReto?.titulo || 'Mini-Proyecto práctico',
          escenario: base.microReto?.objetivo || '',
          entregable: base.microReto?.entregable || '',
          tiempoEstimado: base.microReto?.tiempoEstimado || '1–2 h',
          herramientas: ['GitHub / Figma / Notion'],
          pasos: base.microReto?.pasos || [],
          rubrica: (base.microReto?.criteriosCalidad || []).slice(0, 3),
        },
      },
    ]
  })
)
