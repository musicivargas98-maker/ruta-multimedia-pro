// Cargador modular de contenido de aprendizaje por nivel.
// Une los módulos de curriculum.json con su contenido didáctico detallado (Nivel 0 y Nivel 1)
// y ofrece un laboratorio de mini-proyecto limpio y honesto para N2–N4 aún en preparación.

import { NIVEL_0_LEARNING } from './nivel0.js'
import { NIVEL_1_CONTENT } from '../nivel1.js'
import { NIVEL_2_CONTENT } from '../nivel2.js'
import { NIVEL_3_CONTENT } from '../nivel3.js'
import { NIVEL_4_CONTENT } from '../nivel4.js'

function adaptLegacyModule(raw) {
  if (!raw) return null
  if (raw.miniProyecto) return { hasFullContent: true, ...raw }
  const reto = raw.microReto || {}
  return {
    hasFullContent: true,
    resumen: raw.resumen || '',
    subtemas: raw.subtemas || [],
    quiz: raw.quiz || [],
    miniProyecto: {
      titulo: reto.titulo || 'Mini-Proyecto práctico del módulo',
      escenario: reto.objetivo || 'Aplica los conceptos clave de este módulo en un entregable real.',
      entregable: reto.entregable || 'Enlace público, código o capturas de tu solución.',
      tiempoEstimado: reto.tiempoEstimado || '1–2 h',
      herramientas: ['Figma / VS Code / DaVinci / GitHub'],
      pasos: reto.pasos || [],
      rubrica: (reto.criteriosCalidad || []).slice(0, 3),
    },
  }
}

function adaptMap(source) {
  return Object.fromEntries(
    Object.entries(source || {}).map(([id, mod]) => [id, adaptLegacyModule(mod)])
  )
}

export const LEARNING_CATALOG = {
  ...NIVEL_0_LEARNING,
  ...adaptMap(NIVEL_1_CONTENT),
  ...adaptMap(NIVEL_2_CONTENT),
  ...adaptMap(NIVEL_3_CONTENT),
  ...adaptMap(NIVEL_4_CONTENT),
}

export function hasAuthoredContent(moduleId) {
  return Boolean(LEARNING_CATALOG[moduleId])
}

/**
 * Devuelve el contenido completo si existe para el módulo; de lo contrario,
 * devuelve una estructura honesta ("Guía extendida en preparación") que habilita
 * igualmente el Mini-Proyecto libre + Evaluador Gemini + Nota Feynman + RAPs.
 */
export function getLearningModule(modulo, nivel) {
  if (!modulo) return null
  const authored = LEARNING_CATALOG[modulo.id] || LEARNING_CATALOG[modulo.codigo]
  if (authored) return authored

  const deliverableTitle = nivel?.entregable_portafolio?.titulo || `Entregable de ${nivel?.nombre || 'este nivel'}`
  const subtemasList = modulo.subtemas || []

  return {
    hasFullContent: false,
    resumen: `Guía extendida en preparación para ${modulo.nombre}. Ya puedes estudiar los subtemas con la guía básica, construir tu mini-proyecto libre, evaluarlo con Gemini y consolidar tu Nota Feynman.`,
    subtemas: [],
    quiz: [],
    miniProyecto: {
      titulo: `Mini-Proyecto práctico: ${modulo.nombre}`,
      escenario: `Demuestra dominio práctico de "${modulo.nombre}" (${modulo.origen} ${modulo.codigo}) construyendo una pieza corta aplicable a "${deliverableTitle}".`,
      entregable: `Enlace público (GitHub, Vercel, Figma, Drive o Behance), explicación de decisiones técnicas y/o hasta 2 capturas cubriendo: ${subtemasList.join(', ')}.`,
      tiempoEstimado: '1–3 h',
      herramientas: ['GitHub / CodePen', 'Figma / Editor multimedia', 'Notion / Markdown'],
      pasos: [
        `Elige un caso práctico real que aplique al menos 2 subtemas clave: ${subtemasList.slice(0, 3).join(' · ')}.`,
        'Construye un prototipo, script, diseño o pieza funcional breve y verificable.',
        'Documenta el problema, tus decisiones técnicas y adjunta enlace y/o capturas abajo.',
        'Evalúa tu entrega con Gemini para recibir puntaje, rúbrica detallada y plan de mejora.',
      ],
      rubrica: [
        `Aplica correctamente los fundamentos prácticos de ${modulo.nombre} en un escenario real.`,
        'Muestra orden técnico, claridad visual/estructural y criterio de ingeniería multimedia.',
        'Incluye evidencia verificable (código, capturas o enlace explicado) lista para evolucionar a portafolio.',
      ],
    },
  }
}
