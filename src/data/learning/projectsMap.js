// Mapa completo de la Escalera de Proyectos (N0 a N4):
// - 5 Proyectos Integradores Estrella (uno por nivel, vinculados a Portafolio y Empleo)
// - 51 Mini-Proyectos específicos por módulo (retoBase + plusIndustria + aporteAlPortafolio + 3 criterios)

import { PROJECTS_N0_N1 } from './projectsN0N1.js'
import { PROJECTS_N2_N4 } from './projectsN2N4.js'

export const INTEGRATOR_PROJECTS = {
  0: {
    nivelId: 0,
    titulo: 'Kit de Fundamentos Multimedia + Repositorio Base Profesional',
    subtitulo: 'Tu cimiento técnico, visual y operativo listo para mostrar en GitHub',
    descripcion:
      'Integra tu brief técnico-creativo, reglas lógicas, sistema visual accesible (WCAG AA), utilidades en JavaScript puro, auditoría de licencias, flujo GitHub con Pull Request y cabecera visual híbrida con IA.',
    entregableFinal:
      'Repositorio público en GitHub con README profesional, documentación de arquitectura/UX, Style Guide accesible y código base limpio.',
    habilidadesClave: ['Arquitectura inicial', 'Lógica & JS puro', 'Color WCAG AA', 'Git/GitHub', 'IA híbrida'],
    impactoPortafolio:
      'Demuestra orden de ingeniería, criterio visual y manejo real de GitHub desde el primer nivel.',
  },
  1: {
    nivelId: 1,
    titulo: 'Showreel Comercial (45–60s) + 2 Casos de Estudio + Propuesta Freelance',
    subtitulo: 'Tu primer paquete comercial listo para facturar video, motion y e-learning',
    descripcion:
      'Consolida tu guion y storyboard, captura audiovisual limpia, motion graphics 2D con curvas suaves, edición de retención en DaVinci Resolve, micro-OVA interactivo para Moodle y tu tarifario/propuesta de 1 página.',
    entregableFinal:
      'Showreel comercial en 1080p + 2 casos de estudio (Video/Motion + E-learning OVA) + propuesta comercial PDF y perfil bilingüe A1–A2.',
    habilidadesClave: ['Guion & Storyboard', 'Animación 2D', 'DaVinci Resolve', 'Audio limpio', 'E-learning & Pricing'],
    impactoPortafolio:
      'Te habilita para empezar a facturar servicios reales de producción multimedia y edición comercial.',
  },
  2: {
    nivelId: 2,
    titulo: 'Sistema UX/UI en Figma + Web App Interactiva Full-Stack en Vercel',
    subtitulo: 'Tu activo estrella para empleo remoto en Frontend y Producto Digital',
    descripcion:
      'Une investigación y rediseño UX/UI, Design System con Variables y Auto Layout, arquitectura multimedia optimizada, diseño sonoro sutil, React/Next.js + Tailwind + Supabase y documentación/sustentación en inglés B1+.',
    entregableFinal:
      'Prototipo y Design System en Figma + Landing Page con API REST + Web App full-stack desplegada en Vercel con métricas Lighthouse.',
    habilidadesClave: ['UX Research & Figma', 'Design Systems', 'React + Tailwind', 'APIs & Supabase', 'Inglés B1+'],
    impactoPortafolio:
      'Desbloquea postulaciones sólidas a vacantes remotas de Frontend Developer, UI/UX Designer y Creative Technologist.',
  },
  3: {
    nivelId: 3,
    titulo: 'Reel 3D Optimizado + Demo Interactiva Web 3D (Three.js/GLB) o XR Segura',
    subtitulo: 'Diferenciación de alto valor en gráficos en tiempo real, 3D y experiencias inmersivas',
    descripcion:
      'Combina prop 3D game-ready (UV/baking), animación PBR, mecánicas de juego y FSM, audio espacial 3D, endurecimiento OWASP y experiencia interactiva Web 3D / WebAR / VR accesible desde el navegador.',
    entregableFinal:
      'Reel 3D optimizado + escena interactiva Web 3D (Three.js/R3F) o WebAR desplegada en HTTPS con auditoría de rendimiento y seguridad.',
    habilidadesClave: ['Blender Game-Ready', 'PBR & Animación 3D', 'Three.js / Unity', 'Audio Espacial', 'Seguridad OWASP'],
    impactoPortafolio:
      'Te diferencia frente a perfiles web genéricos al combinar desarrollo moderno con 3D interactivo y XR.',
  },
  4: {
    nivelId: 4,
    titulo: 'Producto Multimedia Integrador Real + Portafolio Bilingüe con Métricas en USD',
    subtitulo: 'Consolidación Senior: liderazgo de producto, impacto medible y mercado internacional',
    descripcion:
      'Cierra la carrera integrando tu MVP validado (Lean Canvas), gestión ágil Scrum/Kanban, Tech Radar de innovación, impacto medible de Práctica Profesional, Trabajo de Grado desplegado, entrevista B2+ y sistema de contratos/pricing en USD.',
    entregableFinal:
      'Producto integrador real en producción + Portafolio bilingüe con métricas de impacto + kit de contratación internacional en USD.',
    habilidadesClave: ['Estrategia & MVP', 'Gestión Ágil', 'Impacto medible', 'Inglés B2+ Pitch', 'Pricing USD'],
    impactoPortafolio:
      'Te posiciona para roles Lead/Senior remotos, consultoría internacional o lanzamiento de producto propio.',
  },
}

export const MODULE_PROJECTS_MAP = {
  ...PROJECTS_N0_N1,
  ...PROJECTS_N2_N4,
}

export function getModuleProject(moduleId) {
  return MODULE_PROJECTS_MAP[moduleId] || null
}

export function getIntegratorProject(nivelId) {
  return INTEGRATOR_PROJECTS[Number(nivelId)] || null
}
