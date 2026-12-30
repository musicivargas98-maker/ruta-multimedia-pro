// Cargador modular de contenido de aprendizaje por nivel.
// Une los 51 mini-proyectos específicos (projectsMap.js) + 5 Proyectos Integradores Estrella
// con las lecciones detalladas y quizzes (Nivel 0 y Nivel 1), y ofrece guía honesta para N2–N4.

import { NIVEL_0_LEARNING } from './nivel0.js'
import { NIVEL_1_CONTENT } from '../nivel1.js'
import { NIVEL_2_CONTENT } from '../nivel2.js'
import { NIVEL_3_CONTENT } from '../nivel3.js'
import { NIVEL_4_CONTENT } from '../nivel4.js'
import {
  INTEGRATOR_PROJECTS,
  MODULE_PROJECTS_MAP,
  getIntegratorProject,
  getModuleProject,
} from './projectsMap.js'

export { INTEGRATOR_PROJECTS, MODULE_PROJECTS_MAP, getIntegratorProject, getModuleProject }

function adaptAuthored(moduleId, raw) {
  if (!raw) return null
  const mappedProject = getModuleProject(moduleId)
  const fallbackReto = raw.miniProyecto || raw.microReto || {}

  const miniProyecto = mappedProject || {
    titulo: fallbackReto.titulo || 'Mini-Proyecto práctico del módulo',
    objetivo: fallbackReto.objetivo || '',
    escenario: fallbackReto.escenario || fallbackReto.objetivo || '',
    retoBase: fallbackReto.retoBase || fallbackReto.objetivo || '',
    plusIndustria: fallbackReto.plusIndustria || 'Documenta tus decisiones técnicas y versiona tu entrega en GitHub.',
    aporteAlPortafolio: fallbackReto.aporteAlPortafolio || 'Suma evidencia práctica directa al Proyecto Integrador de este nivel.',
    entregable: fallbackReto.entregable || 'Enlace público, código o capturas de tu solución.',
    tiempoEstimado: fallbackReto.tiempoEstimado || '1–2 h',
    herramientas: fallbackReto.herramientas || ['Figma / VS Code / GitHub'],
    pasos: fallbackReto.pasos || [],
    rubrica: (fallbackReto.rubrica || fallbackReto.criteriosCalidad || []).slice(0, 3),
  }

  return {
    hasFullContent: true,
    resumen: raw.resumen || '',
    subtemas: raw.subtemas || [],
    quiz: raw.quiz || [],
    miniProyecto,
  }
}

function adaptMap(source) {
  return Object.fromEntries(
    Object.entries(source || {}).map(([id, mod]) => [id, adaptAuthored(id, mod)])
  )
}

export const LEARNING_CATALOG = {
  ...adaptMap(NIVEL_0_LEARNING),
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
 * devuelve una estructura honesta ("Guía extendida en preparación") acompañada
 * de su mini-proyecto específico del mapa completo (N0–N4) listo para evaluar con Gemini.
 */
export function getLearningModule(modulo, nivel) {
  if (!modulo) return null
  const authored = LEARNING_CATALOG[modulo.id] || LEARNING_CATALOG[modulo.codigo]
  if (authored) return authored

  const mappedProject = getModuleProject(modulo.id)
  const integrator = getIntegratorProject(nivel?.id)
  const subtemasList = modulo.subtemas || []

  return {
    hasFullContent: false,
    resumen: `Guía extendida en preparación para ${modulo.nombre}. Ya tienes su Mini-Proyecto específico diseñado para aportar al Proyecto Integrador del Nivel ${nivel?.id ?? ''}, evaluable directamente con Gemini.`,
    subtemas: [],
    quiz: [],
    miniProyecto: mappedProject || {
      titulo: `Mini-Proyecto práctico: ${modulo.nombre}`,
      objetivo: `Aplicar ${modulo.nombre} en un entregable concreto y evaluable.`,
      escenario: `Demuestra dominio práctico de "${modulo.nombre}" (${modulo.origen} ${modulo.codigo}).`,
      retoBase: `Construye una pieza corta aplicando: ${subtemasList.join(', ')}.`,
      plusIndustria: 'Versiona en GitHub o documenta decisiones técnicas, accesibilidad y rendimiento.',
      aporteAlPortafolio: `Aporta evidencia práctica directa hacia "${integrator?.titulo || 'el Proyecto Integrador del nivel'}".`,
      entregable: 'Enlace público, explicación técnica y/o hasta 2 capturas.',
      tiempoEstimado: '1.5–2.5 h',
      herramientas: ['GitHub / Figma / VS Code'],
      pasos: [
        `Elige un caso real aplicando al menos 2 subtemas: ${subtemasList.slice(0, 3).join(' · ')}.`,
        'Construye un entregable concreto cumpliendo el Reto Base y el Plus de Industria.',
        'Adjunta enlace, texto/código y capturas para evaluación con Gemini.',
      ],
      rubrica: [
        `Cumple el reto base de ${modulo.nombre} con rigor técnico.`,
        'Integra estándar profesional de industria (orden, accesibilidad, rendimiento o documentación).',
        'Aporta evidencia clara y reutilizable hacia el Proyecto Integrador del nivel.',
      ],
    },
  }
}
