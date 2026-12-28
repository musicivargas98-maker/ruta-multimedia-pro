import { useState, useEffect, useMemo, useCallback } from 'react'
import curriculumData from '../data/curriculum.json'
import senaData from '../data/sena_raps.json'
import { isValidHttpsUrl } from '../utils/styles'

const STORAGE_KEY = 'ruta_multimedia_progress_v1'
const VALID_MODULE_STATES = new Set(['pendiente', 'reforzando', 'dominado'])
const VALID_RAP_LEVELS = new Set(['por_reforzar', 'intermedio', 'dominado', 'pendiente'])

function buildDefaultState() {
  const modules = {}
  const portfolioUrls = {}

  for (const nivel of curriculumData.niveles) {
    portfolioUrls[String(nivel.id)] = nivel.entregable_portafolio?.url || ''
    for (const mod of nivel.modulos) {
      modules[mod.id] = {
        estado: VALID_MODULE_STATES.has(mod.estado) ? mod.estado : 'pendiente',
        nota_feynman: mod.nota_feynman || '',
        subtemas_completados: {},
      }
    }
  }

  const senaRaps = {}
  for (const comp of senaData.competencias) {
    for (const rap of comp.raps) {
      senaRaps[rap.id] = VALID_RAP_LEVELS.has(rap.nivel_real) ? rap.nivel_real : 'por_reforzar'
    }
  }

  return {
    version: 1,
    updatedAt: null,
    modules,
    senaRaps,
    portfolioUrls,
    selectedLineaId: null,
    selectedElectivos: {
      interdisciplinar: [],
      complementaria: [],
    },
  }
}

function mergeWithDefaults(raw) {
  const base = buildDefaultState()
  if (!raw || typeof raw !== 'object') return base

  if (raw.modules && typeof raw.modules === 'object') {
    for (const modId of Object.keys(base.modules)) {
      const saved = raw.modules[modId]
      if (saved && typeof saved === 'object') {
        const cleanSubtemas = {}
        if (saved.subtemas_completados && typeof saved.subtemas_completados === 'object') {
          for (const [idx, val] of Object.entries(saved.subtemas_completados)) {
            if (val === true) cleanSubtemas[idx] = true
          }
        }
        base.modules[modId] = {
          estado: VALID_MODULE_STATES.has(saved.estado) ? saved.estado : base.modules[modId].estado,
          nota_feynman:
            typeof saved.nota_feynman === 'string'
              ? saved.nota_feynman
              : base.modules[modId].nota_feynman,
          subtemas_completados: cleanSubtemas,
        }
      }
    }
  }

  if (raw.senaRaps && typeof raw.senaRaps === 'object') {
    for (const rapId of Object.keys(base.senaRaps)) {
      const savedLevel = raw.senaRaps[rapId]
      if (VALID_RAP_LEVELS.has(savedLevel)) {
        base.senaRaps[rapId] = savedLevel
      }
    }
  }

  if (raw.portfolioUrls && typeof raw.portfolioUrls === 'object') {
    for (const nivelId of Object.keys(base.portfolioUrls)) {
      const savedUrl = raw.portfolioUrls[nivelId]
      if (typeof savedUrl === 'string') {
        base.portfolioUrls[nivelId] = savedUrl
      }
    }
  }

  const validLineaIds = new Set(curriculumData.lineas_profundizacion.map((l) => l.id))
  if (typeof raw.selectedLineaId === 'string' && validLineaIds.has(raw.selectedLineaId)) {
    base.selectedLineaId = raw.selectedLineaId
  }

  if (raw.selectedElectivos && typeof raw.selectedElectivos === 'object') {
    const validInter = new Set(
      curriculumData.catalogo_electivos.interdisciplinar_basico_comun.map((c) => c.codigo)
    )
    const validComp = new Set(
      curriculumData.catalogo_electivos.formacion_complementaria.map((c) => c.codigo)
    )
    if (Array.isArray(raw.selectedElectivos.interdisciplinar)) {
      base.selectedElectivos.interdisciplinar = raw.selectedElectivos.interdisciplinar.filter((c) =>
        validInter.has(c)
      )
    }
    if (Array.isArray(raw.selectedElectivos.complementaria)) {
      base.selectedElectivos.complementaria = raw.selectedElectivos.complementaria.filter((c) =>
        validComp.has(c)
      )
    }
  }

  if (typeof raw.updatedAt === 'string') {
    base.updatedAt = raw.updatedAt
  }

  return base
}

function loadFromStorage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return buildDefaultState()
    return mergeWithDefaults(JSON.parse(saved))
  } catch {
    return buildDefaultState()
  }
}

export function useRouteProgress({ onLevelCompleted } = {}) {
  const [progress, setProgress] = useState(loadFromStorage)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Ignore storage quota errors silently
    }
  }, [progress])

  const setModuleEstado = useCallback(
    (moduleId, estado) => {
      if (!VALID_MODULE_STATES.has(estado)) return
      let completedNivel = null

      setProgress((prev) => {
        const prevEstado = prev.modules[moduleId]?.estado || 'pendiente'
        const nextModules = {
          ...prev.modules,
          [moduleId]: {
            ...prev.modules[moduleId],
            estado,
          },
        }

        if (estado === 'dominado' && prevEstado !== 'dominado') {
          const ownerNivel = curriculumData.niveles.find((n) =>
            n.modulos.some((m) => m.id === moduleId)
          )
          if (ownerNivel) {
            const wasComplete = ownerNivel.modulos.every(
              (m) => (prev.modules[m.id]?.estado || 'pendiente') === 'dominado'
            )
            const isNowComplete = ownerNivel.modulos.every(
              (m) => (nextModules[m.id]?.estado || 'pendiente') === 'dominado'
            )
            if (!wasComplete && isNowComplete) {
              completedNivel = ownerNivel
            }
          }
        }

        return {
          ...prev,
          updatedAt: new Date().toISOString(),
          modules: nextModules,
        }
      })

      if (completedNivel && onLevelCompleted) {
        onLevelCompleted(completedNivel)
      }
    },
    [onLevelCompleted]
  )

  const setModuleFeynman = useCallback((moduleId, nota_feynman) => {
    setProgress((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      modules: {
        ...prev.modules,
        [moduleId]: {
          ...prev.modules[moduleId],
          nota_feynman,
        },
      },
    }))
  }, [])

  const toggleSubtema = useCallback((moduleId, subtemaIndex) => {
    setProgress((prev) => {
      const mod = prev.modules[moduleId]
      if (!mod) return prev
      const key = String(subtemaIndex)
      const nextSubtemas = { ...mod.subtemas_completados }
      if (nextSubtemas[key]) {
        delete nextSubtemas[key]
      } else {
        nextSubtemas[key] = true
      }
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        modules: {
          ...prev.modules,
          [moduleId]: {
            ...mod,
            subtemas_completados: nextSubtemas,
          },
        },
      }
    })
  }, [])

  const setRapNivelReal = useCallback((rapId, nivelReal) => {
    if (!VALID_RAP_LEVELS.has(nivelReal)) return
    setProgress((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      senaRaps: {
        ...prev.senaRaps,
        [rapId]: nivelReal,
      },
    }))
  }, [])

  const setPortfolioUrl = useCallback((nivelId, url) => {
    setProgress((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      portfolioUrls: {
        ...prev.portfolioUrls,
        [String(nivelId)]: url,
      },
    }))
  }, [])

  const setSelectedLineaId = useCallback((lineaId) => {
    setProgress((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      selectedLineaId: prev.selectedLineaId === lineaId ? null : lineaId,
    }))
  }, [])

  const toggleElectivo = useCallback((category, codigo, maxSlots = 2) => {
    setProgress((prev) => {
      const list = prev.selectedElectivos[category] || []
      const exists = list.includes(codigo)
      let nextList
      if (exists) {
        nextList = list.filter((c) => c !== codigo)
      } else {
        nextList = list.length >= maxSlots ? [...list.slice(1), codigo] : [...list, codigo]
      }
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        selectedElectivos: {
          ...prev.selectedElectivos,
          [category]: nextList,
        },
      }
    })
  }, [])

  const resetProgress = useCallback(() => {
    const fresh = buildDefaultState()
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
    setProgress(fresh)
    return { ok: true, message: 'Progreso restablecido a los valores iniciales.' }
  }, [])

  const exportProgress = useCallback(() => {
    const payload = {
      app: 'Ruta Multimedia: De Bases a Senior',
      exportedAt: new Date().toISOString(),
      ...progress,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const dateStamp = new Date().toISOString().slice(0, 10)
    link.href = url
    link.download = `ruta-multimedia-progreso-${dateStamp}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    return { ok: true, message: 'Respaldo JSON exportado correctamente.' }
  }, [progress])

  const importProgress = useCallback((jsonText) => {
    try {
      const parsed = JSON.parse(jsonText)
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, message: 'El archivo no contiene un objeto JSON válido.' }
      }
      if (!parsed.modules && !parsed.senaRaps && !parsed.portfolioUrls) {
        return { ok: false, message: 'El JSON no corresponde a un respaldo de Ruta Multimedia.' }
      }
      const merged = mergeWithDefaults(parsed)
      merged.updatedAt = new Date().toISOString()
      setProgress(merged)
      return { ok: true, message: 'Progreso importado y restaurado correctamente.' }
    } catch {
      return { ok: false, message: 'No se pudo leer el archivo JSON. Verifica el formato.' }
    }
  }, [])

  const stats = useMemo(() => {
    let totalModules = 0
    let unadTotal = 0
    let extraTotal = 0
    let dominados = 0
    let reforzando = 0
    let pendientes = 0
    let unadDominados = 0
    let extraDominados = 0
    let totalSubtemas = 0
    let completedSubtemas = 0

    const levels = []

    for (const nivel of curriculumData.niveles) {
      let lvlDom = 0
      let lvlRef = 0
      let lvlPend = 0

      for (const mod of nivel.modulos) {
        totalModules += 1
        if (mod.origen === 'UNAD') unadTotal += 1
        else extraTotal += 1

        const modState = progress.modules[mod.id]
        const estado = modState?.estado || 'pendiente'
        if (estado === 'dominado') {
          dominados += 1
          lvlDom += 1
          if (mod.origen === 'UNAD') unadDominados += 1
          else extraDominados += 1
        } else if (estado === 'reforzando') {
          reforzando += 1
          lvlRef += 1
        } else {
          pendientes += 1
          lvlPend += 1
        }

        const subCount = mod.subtemas?.length || 0
        totalSubtemas += subCount
        if (modState?.subtemas_completados) {
          for (let i = 0; i < subCount; i++) {
            if (modState.subtemas_completados[String(i)]) completedSubtemas += 1
          }
        }
      }

      const lvlTotal = nivel.modulos.length
      const lvlPercent = lvlTotal > 0 ? Math.round((lvlDom / lvlTotal) * 100) : 0
      levels.push({
        id: nivel.id,
        nombre: nivel.nombre,
        shortName: nivel.nombre.replace(/^Nivel \d+:\s*/i, ''),
        total: lvlTotal,
        dominados: lvlDom,
        reforzando: lvlRef,
        pendientes: lvlPend,
        percent: lvlPercent,
        isComplete: lvlTotal > 0 && lvlDom === lvlTotal,
      })
    }

    // Recommend next module: first 'reforzando' in earliest incomplete level, else first 'pendiente'
    let nextRecommended = null
    for (const nivel of curriculumData.niveles) {
      const firstRef = nivel.modulos.find(
        (m) => (progress.modules[m.id]?.estado || 'pendiente') === 'reforzando'
      )
      if (firstRef) {
        nextRecommended = { modulo: firstRef, nivel, reason: 'En curso (reforzando)' }
        break
      }
      const firstPend = nivel.modulos.find(
        (m) => (progress.modules[m.id]?.estado || 'pendiente') === 'pendiente'
      )
      if (firstPend) {
        nextRecommended = { modulo: firstPend, nivel, reason: 'Siguiente en tu nivel activo' }
        break
      }
    }

    const globalDominadoPercent = totalModules > 0 ? Math.round((dominados / totalModules) * 100) : 0

    let totalRaps = 0
    let oficialAprobados = 0
    let oficialPorEvaluar = 0
    let practDominado = 0
    let practIntermedio = 0
    let practPorReforzar = 0
    let practPendiente = 0

    for (const comp of senaData.competencias) {
      for (const rap of comp.raps) {
        totalRaps += 1
        if (rap.estado_oficial === 'APROBADO') oficialAprobados += 1
        else oficialPorEvaluar += 1

        const real = progress.senaRaps[rap.id] || rap.nivel_real
        if (real === 'dominado') practDominado += 1
        else if (real === 'intermedio') practIntermedio += 1
        else if (real === 'por_reforzar') practPorReforzar += 1
        else practPendiente += 1
      }
    }

    const oficialPercent = totalRaps > 0 ? Math.round((oficialAprobados / totalRaps) * 100) : 0
    const practicaPercent =
      totalRaps > 0 ? Math.round(((practDominado + practIntermedio * 0.5) / totalRaps) * 100) : 0

    const portfolioPublished = curriculumData.niveles.filter((n) =>
      isValidHttpsUrl(progress.portfolioUrls[String(n.id)])
    ).length

    return {
      global: {
        totalModules,
        unadTotal,
        extraTotal,
        dominados,
        reforzando,
        pendientes,
        unadDominados,
        extraDominados,
        totalSubtemas,
        completedSubtemas,
        dominadoPercent: globalDominadoPercent,
      },
      levels,
      nextRecommended,
      senaOficial: {
        totalCompetencias: senaData.competencias.length,
        totalRaps,
        aprobados: oficialAprobados,
        porEvaluar: oficialPorEvaluar,
        percent: oficialPercent,
      },
      senaPractica: {
        totalRaps,
        dominado: practDominado,
        intermedio: practIntermedio,
        porReforzar: practPorReforzar,
        pendiente: practPendiente,
        percent: practicaPercent,
      },
      portfolio: {
        published: portfolioPublished,
        total: curriculumData.niveles.length,
      },
    }
  }, [progress])

  return {
    curriculum: curriculumData,
    sena: senaData,
    progress,
    stats,
    setModuleEstado,
    setModuleFeynman,
    toggleSubtema,
    setRapNivelReal,
    setPortfolioUrl,
    setSelectedLineaId,
    toggleElectivo,
    resetProgress,
    exportProgress,
    importProgress,
  }
}
