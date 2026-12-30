import { useState, useEffect, useMemo, useCallback } from 'react'
import curriculumData from '../data/curriculum.json'
import senaData from '../data/sena_raps.json'
import { isValidHttpsUrl } from '../utils/styles'

const STORAGE_KEY = 'ruta_multimedia_progress_v1'
const VALID_MODULE_STATES = new Set(['pendiente', 'reforzando', 'dominado'])
const VALID_RAP_LEVELS = new Set(['por_reforzar', 'intermedio', 'dominado', 'pendiente'])

function defaultQuizState() {
  return {
    answers: {},
    submitted: false,
    score: 0,
    bestScore: 0,
    passed: false,
    attempts: 0,
  }
}

function defaultRetoState() {
  return {
    checklist: {},
    url: '',
    notas: '',
    completed: false,
    iterations: [],
  }
}

const RAP_RANK = { pendiente: 0, por_reforzar: 1, intermedio: 2, dominado: 3 }

function sanitizeIterations(rawList) {
  if (!Array.isArray(rawList)) return []
  return rawList
    .filter((it) => it && typeof it === 'object')
    .slice(-15)
    .map((it, idx) => ({
      id: typeof it.id === 'string' ? it.id : `iter-${idx + 1}`,
      attemptNumber: typeof it.attemptNumber === 'number' ? it.attemptNumber : idx + 1,
      createdAt: typeof it.createdAt === 'string' ? it.createdAt : new Date().toISOString(),
      url: typeof it.url === 'string' ? it.url : '',
      notesPreview: typeof it.notesPreview === 'string' ? it.notesPreview : '',
      imageCount: typeof it.imageCount === 'number' ? it.imageCount : 0,
      score: typeof it.score === 'number' ? Math.max(0, Math.min(100, Math.round(it.score))) : 0,
      verdict: typeof it.verdict === 'string' ? it.verdict : 'Reforzando',
      summary: typeof it.summary === 'string' ? it.summary : '',
      rubricBreakdown: Array.isArray(it.rubricBreakdown) ? it.rubricBreakdown.slice(0, 5) : [],
      strengths: Array.isArray(it.strengths) ? it.strengths.slice(0, 5) : [],
      improvements: Array.isArray(it.improvements) ? it.improvements.slice(0, 3) : [],
      nextStep: typeof it.nextStep === 'string' ? it.nextStep : '',
      model: typeof it.model === 'string' ? it.model : '',
      portfolioDraft:
        it.portfolioDraft && typeof it.portfolioDraft === 'object'
          ? {
              title: typeof it.portfolioDraft.title === 'string' ? it.portfolioDraft.title : '',
              problem:
                typeof it.portfolioDraft.problem === 'string' ? it.portfolioDraft.problem : '',
              solution:
                typeof it.portfolioDraft.solution === 'string' ? it.portfolioDraft.solution : '',
              toolsUsed: Array.isArray(it.portfolioDraft.toolsUsed)
                ? it.portfolioDraft.toolsUsed.filter((t) => typeof t === 'string').slice(0, 8)
                : [],
              keyTakeaway:
                typeof it.portfolioDraft.keyTakeaway === 'string'
                  ? it.portfolioDraft.keyTakeaway
                  : '',
            }
          : null,
    }))
}

function sanitizePortfolioExtras(rawList) {
  if (!Array.isArray(rawList)) return []
  return rawList
    .filter((p) => p && typeof p === 'object' && typeof p.moduleId === 'string')
    .map((p) => ({
      id: typeof p.id === 'string' ? p.id : `promo-${p.moduleId}`,
      moduleId: p.moduleId,
      moduleName: typeof p.moduleName === 'string' ? p.moduleName : '',
      moduleCode: typeof p.moduleCode === 'string' ? p.moduleCode : '',
      nivelId: typeof p.nivelId === 'number' ? p.nivelId : 0,
      title: typeof p.title === 'string' ? p.title : p.moduleName || 'Mini-Proyecto destacado',
      problem: typeof p.problem === 'string' ? p.problem : '',
      solution: typeof p.solution === 'string' ? p.solution : '',
      toolsUsed: Array.isArray(p.toolsUsed)
        ? p.toolsUsed.filter((t) => typeof t === 'string' && t.trim()).slice(0, 10)
        : [],
      keyTakeaway: typeof p.keyTakeaway === 'string' ? p.keyTakeaway : '',
      aporteAlPortafolio: typeof p.aporteAlPortafolio === 'string' ? p.aporteAlPortafolio : '',
      url: typeof p.url === 'string' ? p.url : '',
      screenshots: Array.isArray(p.screenshots)
        ? p.screenshots.filter((s) => typeof s === 'string' && s.startsWith('data:image/')).slice(0, 2)
        : [],
      score: typeof p.score === 'number' ? p.score : 80,
      promotedAt: typeof p.promotedAt === 'string' ? p.promotedAt : new Date().toISOString(),
    }))
}

function hasModuleActivity(modState) {
  if (!modState) return false
  if (modState.estado === 'reforzando') return true
  if (modState.subtemas_completados && Object.values(modState.subtemas_completados).some(Boolean)) {
    return true
  }
  if ((modState.nota_feynman || '').trim().length > 0) return true
  if ((modState.quiz?.attempts || 0) > 0 || Object.keys(modState.quiz?.answers || {}).length > 0) {
    return true
  }
  if (
    modState.reto?.completed ||
    (modState.reto?.url || '').trim().length > 0 ||
    (modState.reto?.notas || '').trim().length > 0 ||
    (modState.reto?.iterations?.length || 0) > 0 ||
    Object.values(modState.reto?.checklist || {}).some(Boolean)
  ) {
    return true
  }
  return false
}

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
        quiz: defaultQuizState(),
        reto: defaultRetoState(),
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
    portfolioExtras: [],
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

        const cleanQuiz = defaultQuizState()
        if (saved.quiz && typeof saved.quiz === 'object') {
          if (saved.quiz.answers && typeof saved.quiz.answers === 'object') {
            for (const [qIdx, ans] of Object.entries(saved.quiz.answers)) {
              if (typeof ans === 'number' && Number.isInteger(ans) && ans >= 0 && ans <= 3) {
                cleanQuiz.answers[qIdx] = ans
              }
            }
          }
          cleanQuiz.submitted = Boolean(saved.quiz.submitted)
          cleanQuiz.score = typeof saved.quiz.score === 'number' ? saved.quiz.score : 0
          cleanQuiz.bestScore =
            typeof saved.quiz.bestScore === 'number' ? saved.quiz.bestScore : cleanQuiz.score
          cleanQuiz.passed = Boolean(saved.quiz.passed)
          cleanQuiz.attempts = typeof saved.quiz.attempts === 'number' ? saved.quiz.attempts : 0
        }

        const cleanReto = defaultRetoState()
        if (saved.reto && typeof saved.reto === 'object') {
          if (saved.reto.checklist && typeof saved.reto.checklist === 'object') {
            for (const [cIdx, val] of Object.entries(saved.reto.checklist)) {
              if (val === true) cleanReto.checklist[cIdx] = true
            }
          }
          if (typeof saved.reto.url === 'string') cleanReto.url = saved.reto.url
          if (typeof saved.reto.notas === 'string') cleanReto.notas = saved.reto.notas
          cleanReto.completed = Boolean(saved.reto.completed)
          cleanReto.iterations = sanitizeIterations(saved.reto.iterations)
        }

        base.modules[modId] = {
          estado: VALID_MODULE_STATES.has(saved.estado) ? saved.estado : base.modules[modId].estado,
          nota_feynman:
            typeof saved.nota_feynman === 'string'
              ? saved.nota_feynman
              : base.modules[modId].nota_feynman,
          subtemas_completados: cleanSubtemas,
          quiz: cleanQuiz,
          reto: cleanReto,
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

  if (Array.isArray(raw.portfolioExtras)) {
    base.portfolioExtras = sanitizePortfolioExtras(raw.portfolioExtras)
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

  const setQuizAnswer = useCallback((moduleId, questionIndex, optionIndex) => {
    setProgress((prev) => {
      const mod = prev.modules[moduleId]
      if (!mod) return prev
      const prevQuiz = mod.quiz || defaultQuizState()
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        modules: {
          ...prev.modules,
          [moduleId]: {
            ...mod,
            quiz: {
              ...prevQuiz,
              answers: {
                ...prevQuiz.answers,
                [String(questionIndex)]: optionIndex,
              },
            },
          },
        },
      }
    })
  }, [])

  const submitModuleQuiz = useCallback(
    (moduleId, scorePercent, passed) => {
      let completedNivel = null
      let promotedTo = null

      setProgress((prev) => {
        const mod = prev.modules[moduleId]
        if (!mod) return prev
        const prevQuiz = mod.quiz || defaultQuizState()
        const prevEstado = mod.estado || 'pendiente'

        // Auto-promote status when quiz is passed (>= 75%)
        let nextEstado = prevEstado
        if (passed && prevEstado === 'pendiente') {
          nextEstado = 'reforzando'
          promotedTo = 'reforzando'
        } else if (passed && prevEstado === 'reforzando') {
          const ownerNivel = curriculumData.niveles.find((n) =>
            n.modulos.some((m) => m.id === moduleId)
          )
          const rawMod = ownerNivel?.modulos.find((m) => m.id === moduleId)
          const subTotal = rawMod?.subtemas?.length || 0
          const subDone = Object.values(mod.subtemas_completados || {}).filter(Boolean).length
          if (subTotal > 0 && subDone >= subTotal && mod.reto?.completed) {
            nextEstado = 'dominado'
            promotedTo = 'dominado'
          }
        }

        const nextModules = {
          ...prev.modules,
          [moduleId]: {
            ...mod,
            estado: nextEstado,
            quiz: {
              ...prevQuiz,
              submitted: true,
              score: scorePercent,
              bestScore: Math.max(prevQuiz.bestScore || 0, scorePercent),
              passed: prevQuiz.passed || passed,
              attempts: (prevQuiz.attempts || 0) + 1,
            },
          },
        }

        if (nextEstado === 'dominado' && prevEstado !== 'dominado') {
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

      return { promotedTo }
    },
    [onLevelCompleted]
  )

  const resetModuleQuiz = useCallback((moduleId) => {
    setProgress((prev) => {
      const mod = prev.modules[moduleId]
      if (!mod) return prev
      const prevQuiz = mod.quiz || defaultQuizState()
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        modules: {
          ...prev.modules,
          [moduleId]: {
            ...mod,
            quiz: {
              ...prevQuiz,
              answers: {},
              submitted: false,
              score: 0,
            },
          },
        },
      }
    })
  }, [])

  const toggleRetoCriterio = useCallback((moduleId, criterioIndex) => {
    setProgress((prev) => {
      const mod = prev.modules[moduleId]
      if (!mod) return prev
      const prevReto = mod.reto || defaultRetoState()
      const key = String(criterioIndex)
      const nextChecklist = { ...prevReto.checklist }
      if (nextChecklist[key]) {
        delete nextChecklist[key]
      } else {
        nextChecklist[key] = true
      }
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        modules: {
          ...prev.modules,
          [moduleId]: {
            ...mod,
            reto: {
              ...prevReto,
              checklist: nextChecklist,
            },
          },
        },
      }
    })
  }, [])

  const updateReto = useCallback((moduleId, patch) => {
    setProgress((prev) => {
      const mod = prev.modules[moduleId]
      if (!mod) return prev
      const prevReto = mod.reto || defaultRetoState()
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        modules: {
          ...prev.modules,
          [moduleId]: {
            ...mod,
            reto: {
              ...prevReto,
              ...patch,
            },
          },
        },
      }
    })
  }, [])

  const recordEvaluationIteration = useCallback((moduleId, evaluationPayload) => {
    let savedEntry = null
    setProgress((prev) => {
      const mod = prev.modules[moduleId]
      if (!mod) return prev
      const prevReto = mod.reto || defaultRetoState()
      const prevIters = Array.isArray(prevReto.iterations) ? prevReto.iterations : []
      const attemptNumber = prevIters.length + 1
      savedEntry = {
        id: `iter-${Date.now()}-${attemptNumber}`,
        attemptNumber,
        createdAt: new Date().toISOString(),
        url: (evaluationPayload.url || '').trim(),
        notesPreview: (evaluationPayload.notesPreview || '').trim().slice(0, 260),
        imageCount: evaluationPayload.imageCount || 0,
        score: Math.max(0, Math.min(100, Math.round(Number(evaluationPayload.score) || 0))),
        verdict: evaluationPayload.verdict || 'Reforzando',
        summary: evaluationPayload.summary || '',
        rubricBreakdown: Array.isArray(evaluationPayload.rubricBreakdown)
          ? evaluationPayload.rubricBreakdown
          : [],
        strengths: Array.isArray(evaluationPayload.strengths) ? evaluationPayload.strengths : [],
        improvements: Array.isArray(evaluationPayload.improvements)
          ? evaluationPayload.improvements.slice(0, 3)
          : [],
        nextStep: evaluationPayload.nextStep || '',
        model: evaluationPayload.model || '',
        portfolioDraft: evaluationPayload.portfolioDraft || null,
      }
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        modules: {
          ...prev.modules,
          [moduleId]: {
            ...mod,
            reto: {
              ...prevReto,
              completed: prevReto.completed || savedEntry.score >= 60,
              iterations: [...prevIters, savedEntry].slice(-15),
            },
          },
        },
      }
    })
    return savedEntry
  }, [])

  const applySuggestedEvaluation = useCallback(
    (moduleId, { estado, rapIds = [], rapLevel = null }) => {
      let completedNivel = null
      let upgradedRapsCount = 0

      setProgress((prev) => {
        const mod = prev.modules[moduleId]
        if (!mod) return prev

        const prevEstado = mod.estado || 'pendiente'
        const nextEstado = VALID_MODULE_STATES.has(estado) ? estado : prevEstado

        const nextModules = {
          ...prev.modules,
          [moduleId]: {
            ...mod,
            estado: nextEstado,
          },
        }

        const nextSenaRaps = { ...prev.senaRaps }
        if (rapLevel && VALID_RAP_LEVELS.has(rapLevel) && Array.isArray(rapIds)) {
          const targetRank = RAP_RANK[rapLevel] ?? 0
          for (const rapId of rapIds) {
            const currentLevel = nextSenaRaps[rapId] || 'por_reforzar'
            const currentRank = RAP_RANK[currentLevel] ?? 0
            if (targetRank > currentRank) {
              nextSenaRaps[rapId] = rapLevel
              upgradedRapsCount += 1
            }
          }
        }

        if (nextEstado === 'dominado' && prevEstado !== 'dominado') {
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
          senaRaps: nextSenaRaps,
        }
      })

      if (completedNivel && onLevelCompleted) {
        onLevelCompleted(completedNivel)
      }

      return { upgradedRapsCount }
    },
    [onLevelCompleted]
  )

  const promoteToPortfolio = useCallback(
    ({
      moduleId,
      moduleName,
      moduleCode,
      nivelId,
      title,
      problem = '',
      solution = '',
      toolsUsed = [],
      keyTakeaway = '',
      aporteAlPortafolio = '',
      url = '',
      screenshots = [],
      score = 80,
    }) => {
      const cleanUrl = (url || '').trim()
      setProgress((prev) => {
        const list = Array.isArray(prev.portfolioExtras) ? prev.portfolioExtras : []
        const prevExisting = list.find((item) => item.moduleId === moduleId)
        const entry = {
          id: `promo-${moduleId}`,
          moduleId,
          moduleName,
          moduleCode,
          nivelId,
          title: (title || prevExisting?.title || moduleName || 'Caso de Estudio').trim(),
          problem: (problem || prevExisting?.problem || '').trim(),
          solution: (solution || prevExisting?.solution || '').trim(),
          toolsUsed:
            Array.isArray(toolsUsed) && toolsUsed.length > 0
              ? toolsUsed
              : prevExisting?.toolsUsed || [],
          keyTakeaway: (keyTakeaway || prevExisting?.keyTakeaway || '').trim(),
          aporteAlPortafolio: (aporteAlPortafolio || prevExisting?.aporteAlPortafolio || '').trim(),
          url: cleanUrl || prevExisting?.url || '',
          screenshots:
            Array.isArray(screenshots) && screenshots.length > 0
              ? screenshots.slice(0, 2)
              : prevExisting?.screenshots || [],
          score: Math.round(Number(score) || 80),
          promotedAt: new Date().toISOString(),
        }
        const existsIdx = list.findIndex((item) => item.moduleId === moduleId)
        const nextList =
          existsIdx >= 0
            ? list.map((item, i) => (i === existsIdx ? entry : item))
            : [entry, ...list]

        const nextPortfolioUrls = { ...prev.portfolioUrls }
        const lvlKey = String(nivelId)
        if (isValidHttpsUrl(cleanUrl) && !isValidHttpsUrl(nextPortfolioUrls[lvlKey])) {
          nextPortfolioUrls[lvlKey] = cleanUrl
        }

        return {
          ...prev,
          updatedAt: new Date().toISOString(),
          portfolioUrls: nextPortfolioUrls,
          portfolioExtras: nextList,
        }
      })
    },
    []
  )

  const updatePromotedPortfolioItem = useCallback((moduleId, patch) => {
    setProgress((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      portfolioExtras: (prev.portfolioExtras || []).map((item) =>
        item.moduleId === moduleId ? { ...item, ...patch } : item
      ),
    }))
  }, [])

  const removePromotedPortfolioItem = useCallback((moduleId) => {
    setProgress((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      portfolioExtras: (prev.portfolioExtras || []).filter((item) => item.moduleId !== moduleId),
    }))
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
      let geminiApprovedCount = 0
      let geminiAttemptedCount = 0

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

        const iters = modState?.reto?.iterations || []
        if (iters.length > 0) {
          geminiAttemptedCount += 1
          if (iters.some((it) => (it.score || 0) >= 80)) {
            geminiApprovedCount += 1
          }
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
      const integratorPercent =
        lvlTotal > 0 ? Math.round((geminiApprovedCount / lvlTotal) * 100) : 0
      levels.push({
        id: nivel.id,
        nombre: nivel.nombre,
        shortName: nivel.nombre.replace(/^Nivel \d+:\s*/i, ''),
        total: lvlTotal,
        dominados: lvlDom,
        reforzando: lvlRef,
        pendientes: lvlPend,
        percent: lvlPercent,
        geminiApprovedCount,
        geminiAttemptedCount,
        integratorPercent,
        isComplete: lvlTotal > 0 && lvlDom === lvlTotal,
      })
    }

    // Recommend next module: first already-started (incomplete) module across the curriculum,
    // otherwise the first pending module in the earliest incomplete level.
    let nextRecommended = null
    for (const nivel of curriculumData.niveles) {
      const startedMod = nivel.modulos.find((m) => {
        const ms = progress.modules[m.id]
        const estado = ms?.estado || 'pendiente'
        return estado !== 'dominado' && hasModuleActivity(ms)
      })
      if (startedMod) {
        const estado = progress.modules[startedMod.id]?.estado || 'pendiente'
        nextRecommended = {
          modulo: startedMod,
          nivel,
          isStarted: true,
          reason: estado === 'reforzando' ? 'En curso (reforzando)' : 'Módulo iniciado',
        }
        break
      }
    }
    if (!nextRecommended) {
      for (const nivel of curriculumData.niveles) {
        const firstPend = nivel.modulos.find(
          (m) => (progress.modules[m.id]?.estado || 'pendiente') === 'pendiente'
        )
        if (firstPend) {
          nextRecommended = {
            modulo: firstPend,
            nivel,
            isStarted: false,
            reason: 'Siguiente pendiente en tu nivel activo',
          }
          break
        }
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
    const promotedSet = new Set((progress.portfolioExtras || []).map((p) => p.moduleId))

    // Aggregate mini-project deliveries & Gemini iterations for "Mis Entregas"
    const deliveryItems = []
    let totalAttempts = 0
    let evaluatedCount = 0
    let readyForPortfolioCount = 0
    let needsIterationCount = 0
    let scoreSum = 0

    for (const nivel of curriculumData.niveles) {
      for (const mod of nivel.modulos) {
        const ms = progress.modules[mod.id]
        const reto = ms?.reto
        const iterations = Array.isArray(reto?.iterations) ? reto.iterations : []
        const hasDraft =
          Boolean((reto?.url || '').trim()) ||
          Boolean((reto?.notas || '').trim()) ||
          Boolean(reto?.completed)

        if (iterations.length === 0 && !hasDraft) continue

        totalAttempts += iterations.length
        const latest = iterations.length > 0 ? iterations[iterations.length - 1] : null
        const bestScore =
          iterations.length > 0 ? Math.max(...iterations.map((it) => it.score || 0)) : null

        if (latest) {
          evaluatedCount += 1
          scoreSum += bestScore
          if (bestScore >= 80) readyForPortfolioCount += 1
          else needsIterationCount += 1
        }

        deliveryItems.push({
          modulo: mod,
          nivel,
          estado: ms?.estado || 'pendiente',
          url: reto?.url || '',
          notas: reto?.notas || '',
          completed: Boolean(reto?.completed),
          iterations,
          latest,
          bestScore,
          isPromoted: promotedSet.has(mod.id),
          sortDate: latest?.createdAt || progress.updatedAt || '',
        })
      }
    }

    deliveryItems.sort((a, b) => (b.sortDate || '').localeCompare(a.sortDate || ''))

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
        promotedCount: (progress.portfolioExtras || []).length,
      },
      deliveries: {
        items: deliveryItems,
        totalWithWork: deliveryItems.length,
        evaluatedCount,
        totalAttempts,
        avgScore: evaluatedCount > 0 ? Math.round(scoreSum / evaluatedCount) : null,
        readyForPortfolioCount,
        needsIterationCount,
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
    setQuizAnswer,
    submitModuleQuiz,
    resetModuleQuiz,
    toggleRetoCriterio,
    updateReto,
    recordEvaluationIteration,
    applySuggestedEvaluation,
    promoteToPortfolio,
    updatePromotedPortfolioItem,
    removePromotedPortfolioItem,
    setRapNivelReal,
    setPortfolioUrl,
    setSelectedLineaId,
    toggleElectivo,
    resetProgress,
    exportProgress,
    importProgress,
  }
}
