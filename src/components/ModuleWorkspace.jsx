import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FolderGit2,
  Globe,
  HelpCircle,
  Info,
  Lightbulb,
  Link2,
  PenLine,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Wrench,
  XCircle,
} from 'lucide-react'
import { getModuleContent } from '../data/lessonsIndex'
import {
  MODULE_STATUS_CONFIG,
  ORIGIN_CONFIG,
  RAP_LEVEL_CONFIG,
  SENA_CATEGORY_LABELS,
  isValidHttpsUrl,
} from '../utils/styles'

const MODULE_STATES = ['pendiente', 'reforzando', 'dominado']
const RAP_LEVELS = ['por_reforzar', 'intermedio', 'dominado']

const STEPS = [
  { id: 'lecciones', num: 1, label: 'Lecciones', icon: BookOpen },
  { id: 'quiz', num: 2, label: 'Quiz', icon: HelpCircle },
  { id: 'reto', num: 3, label: 'Micro-reto', icon: Wrench },
  { id: 'feynman', num: 4, label: 'Nota Feynman', icon: PenLine },
  { id: 'sena', num: 5, label: 'Conexión SENA', icon: Link2 },
]

/** Safe inline formatter for **bold**, *italic* and `code` inside lesson & quiz text. */
function RichText({ text }) {
  if (!text) return null
  const tokens = String(text).split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return tokens.map((tok, i) => {
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2) {
      return (
        <code
          key={i}
          className="rounded border border-white/10 bg-zinc-950/90 px-1.5 py-0.5 font-mono text-[0.9em] text-indigo-200"
        >
          {tok.slice(1, -1)}
        </code>
      )
    }
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
      return (
        <strong key={i} className="font-semibold text-zinc-50">
          <RichText text={tok.slice(2, -2)} />
        </strong>
      )
    }
    if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
      return (
        <em key={i} className="italic text-zinc-100">
          {tok.slice(1, -1)}
        </em>
      )
    }
    return tok
  })
}

function buildFallbackResources(subtemaTitle, moduleName) {
  const q = encodeURIComponent(`${subtemaTitle} ${moduleName}`)
  return [
    {
      titulo: `Buscar documentación y guías: "${subtemaTitle}"`,
      tipo: 'Guía',
      url: `https://www.google.com/search?q=${q}+documentacion+guia`,
    },
    {
      titulo: `Buscar en MDN Web Docs: "${subtemaTitle}"`,
      tipo: 'Documentación',
      url: `https://developer.mozilla.org/es/search?q=${encodeURIComponent(subtemaTitle)}`,
    },
  ]
}

export function ModuleWorkspace({
  selection,
  curriculum,
  progress,
  senaCompetencias,
  onBackToRoute,
  onNavigateModule,
  onOpenSenaTab,
  onSetEstado,
  onSetFeynman,
  onToggleSubtema,
  onSetQuizAnswer,
  onSubmitQuiz,
  onResetQuiz,
  onToggleRetoCriterio,
  onUpdateReto,
  onLinkRetoToPortfolio,
  onSetRapNivelReal,
  onNotify,
}) {
  const { modulo, nivel } = selection
  const content = useMemo(() => getModuleContent(modulo.id), [modulo.id])
  const hasFullContent = Boolean(content)

  const [activeStep, setActiveStep] = useState('lecciones')
  const [activeSubtemaIdx, setActiveSubtemaIdx] = useState(0)
  const [visitedSenaStep, setVisitedSenaStep] = useState(false)
  const [saveState, setSaveState] = useState('idle') // 'idle' | 'saving' | 'saved'
  const [retoUrlError, setRetoUrlError] = useState('')
  const [senaHelpOpen, setSenaHelpOpen] = useState(true)
  const saveTimerRef = useRef(null)

  // Reset step & subtema selection when switching modules
  useEffect(() => {
    setActiveStep('lecciones')
    setActiveSubtemaIdx(0)
    setVisitedSenaStep(false)
    setSaveState('idle')
    setRetoUrlError('')
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [modulo.id])

  useEffect(() => {
    if (activeStep === 'sena') setVisitedSenaStep(true)
  }, [activeStep])

  // Flat curriculum navigation (previous, next, level position, next level first module)
  const navInfo = useMemo(() => {
    const flat = []
    for (const n of curriculum.niveles) {
      n.modulos.forEach((m, idx) => {
        flat.push({ modulo: m, nivel: n, indexInLevel: idx, levelTotal: n.modulos.length })
      })
    }
    const currentIdx = flat.findIndex((item) => item.modulo.id === modulo.id)
    const current = flat[currentIdx]
    const prev = currentIdx > 0 ? flat[currentIdx - 1] : null
    const next = currentIdx >= 0 && currentIdx < flat.length - 1 ? flat[currentIdx + 1] : null
    const isLastInLevel = current ? current.indexInLevel === current.levelTotal - 1 : false
    const nextLevelObj = curriculum.niveles.find((n) => n.id === nivel.id + 1) || null
    const nextLevelFirst =
      nextLevelObj && nextLevelObj.modulos.length > 0
        ? { modulo: nextLevelObj.modulos[0], nivel: nextLevelObj }
        : null

    const levelDominados = nivel.modulos.filter(
      (m) => (progress.modules[m.id]?.estado || 'pendiente') === 'dominado'
    ).length
    const isLevelComplete = nivel.modulos.length > 0 && levelDominados === nivel.modulos.length

    return {
      positionInLevel: current ? current.indexInLevel + 1 : 1,
      levelTotal: nivel.modulos.length,
      globalPosition: currentIdx + 1,
      globalTotal: flat.length,
      prev,
      next,
      isLastInLevel,
      nextLevelObj,
      nextLevelFirst,
      levelDominados,
      isLevelComplete,
    }
  }, [curriculum.niveles, modulo.id, nivel, progress.modules])

  const linkedCompetencias = useMemo(() => {
    if (!modulo.sena_refs?.length) return []
    const compMap = new Map(senaCompetencias.map((c) => [c.id, c]))
    return modulo.sena_refs.map((refId) => compMap.get(refId)).filter(Boolean)
  }, [modulo.sena_refs, senaCompetencias])

  const modState = progress.modules[modulo.id] || {
    estado: 'pendiente',
    nota_feynman: '',
    subtemas_completados: {},
    quiz: { answers: {}, submitted: false, score: 0, bestScore: 0, passed: false, attempts: 0 },
    reto: { checklist: {}, url: '', notas: '', completed: false },
  }

  const quizState = modState.quiz || {
    answers: {},
    submitted: false,
    score: 0,
    bestScore: 0,
    passed: false,
    attempts: 0,
  }
  const retoState = modState.reto || { checklist: {}, url: '', notas: '', completed: false }

  const originCfg = ORIGIN_CONFIG[modulo.origen] || ORIGIN_CONFIG.UNAD
  const subtemas = modulo.subtemas || []
  const subDone = subtemas.filter((_, idx) => Boolean(modState.subtemas_completados?.[String(idx)])).length
  const allSubtemasDone = subtemas.length > 0 && subDone === subtemas.length

  const quizQuestions = content?.quiz || []
  const answeredCount = quizQuestions.filter(
    (_, idx) => typeof quizState.answers?.[String(idx)] === 'number'
  ).length
  const correctCount = quizQuestions.filter(
    (q, idx) => quizState.answers?.[String(idx)] === q.correcta
  ).length
  const liveScorePercent =
    quizQuestions.length > 0 ? Math.round((correctCount / quizQuestions.length) * 100) : 0

  const retoCriterios = content?.microReto?.criteriosCalidad || []
  const retoCriteriosDone = retoCriterios.filter(
    (_, idx) => Boolean(retoState.checklist?.[String(idx)])
  ).length
  const hasRetoDelivery =
    retoState.completed ||
    isValidHttpsUrl(retoState.url) ||
    (retoState.notas || '').trim().length >= 15 ||
    (retoCriterios.length > 0 && retoCriteriosDone === retoCriterios.length)

  const hasFeynman = (modState.nota_feynman || '').trim().length >= 10
  const totalLinkedRaps = linkedCompetencias.reduce((acc, c) => acc + c.raps.length, 0)

  // Internal 5-step progress calculation
  const stepDoneMap = {
    lecciones: allSubtemasDone,
    quiz: hasFullContent ? quizState.passed : modState.estado === 'dominado',
    reto: hasRetoDelivery,
    feynman: hasFeynman,
    sena: modState.estado === 'dominado' || visitedSenaStep,
  }

  const internalProgress = useMemo(() => {
    const subRatio = subtemas.length > 0 ? subDone / subtemas.length : 1
    const quizPart = hasFullContent ? (quizState.passed ? 1 : answeredCount / Math.max(1, quizQuestions.length) * 0.4) : (modState.estado === 'dominado' ? 1 : 0)
    const retoPart = retoState.completed
      ? 1
      : retoCriterios.length > 0
        ? (retoCriteriosDone / retoCriterios.length) * 0.7 + (isValidHttpsUrl(retoState.url) || (retoState.notas || '').trim().length > 0 ? 0.3 : 0)
        : isValidHttpsUrl(retoState.url) || (retoState.notas || '').trim().length > 0
          ? 1
          : 0
    const feynmanPart = hasFeynman ? 1 : 0
    // Weighted across the 4 active learning steps (Subtemas 35%, Quiz 25%, Reto 25%, Feynman 15%)
    const pct = Math.round((subRatio * 0.35 + Math.min(1, quizPart) * 0.25 + Math.min(1, retoPart) * 0.25 + feynmanPart * 0.15) * 100)
    return Math.min(100, Math.max(0, pct))
  }, [
    subtemas.length,
    subDone,
    hasFullContent,
    quizState.passed,
    answeredCount,
    quizQuestions.length,
    modState.estado,
    retoState.completed,
    retoState.url,
    retoState.notas,
    retoCriterios.length,
    retoCriteriosDone,
    hasFeynman,
  ])

  const currentStepIdx = STEPS.findIndex((s) => s.id === activeStep)
  const nextStep = currentStepIdx < STEPS.length - 1 ? STEPS[currentStepIdx + 1] : null

  const goToStep = (stepId) => {
    setActiveStep(stepId)
    const topEl = document.getElementById('module-steps-anchor')
    if (topEl) topEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  const handleFeynmanChange = (val) => {
    onSetFeynman(modulo.id, val)
    setSaveState('saving')
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => setSaveState('saved'), 350)
  }

  const handleSubmitQuiz = () => {
    if (answeredCount < quizQuestions.length) return
    const passed = liveScorePercent >= 75
    const result = onSubmitQuiz(modulo.id, liveScorePercent, passed)
    if (passed) {
      const promoMsg =
        result?.promotedTo === 'dominado'
          ? ' Estado actualizado automáticamente a Dominado.'
          : result?.promotedTo === 'reforzando'
            ? ' Estado actualizado automáticamente a Reforzando.'
            : ''
      onNotify?.({
        ok: true,
        celebration: true,
        message: `Quiz aprobado con ${liveScorePercent}% (${correctCount}/${quizQuestions.length}).${promoMsg}`,
      })
    } else {
      onNotify?.({
        ok: false,
        message: `Obtuviste ${liveScorePercent}% (${correctCount}/${quizQuestions.length}). Revisa las explicaciones y vuelve a intentarlo (mín. 75%).`,
      })
    }
  }

  const handleLinkPortfolio = () => {
    const trimmed = (retoState.url || '').trim()
    if (!isValidHttpsUrl(trimmed)) {
      setRetoUrlError('Ingresa una URL válida que comience por https:// para vincularla al Portafolio.')
      return
    }
    setRetoUrlError('')
    onLinkRetoToPortfolio(nivel.id, trimmed, false)
    onUpdateReto(modulo.id, { url: trimmed, completed: true })
  }

  const linkedPortfolioUrl = (progress.portfolioUrls?.[String(nivel.id)] || '').trim()
  const isLinkedToPortfolio =
    Boolean(linkedPortfolioUrl) && linkedPortfolioUrl === (retoState.url || '').trim()

  const activeSubtemaTitle = subtemas[activeSubtemaIdx] || subtemas[0] || modulo.nombre
  const activeLesson = content?.subtemas?.[activeSubtemaIdx] || null
  const isCurrentSubtemaStudied = Boolean(modState.subtemas_completados?.[String(activeSubtemaIdx)])

  const showLevelAchievement =
    navInfo.isLastInLevel &&
    (navInfo.isLevelComplete ||
      modState.estado === 'dominado' ||
      quizState.passed ||
      retoState.completed ||
      activeStep === 'sena')

  return (
    <article className="space-y-5">
      {/* Always-visible Top Return Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToRoute}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/80 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-indigo-400/40 hover:bg-zinc-800 hover:text-zinc-50 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver a la Ruta</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
          <span className="rounded-lg border border-white/10 bg-zinc-900/70 px-2.5 py-1 font-mono text-[11px] tabular-nums">
            Nivel {nivel.id} · Módulo {navInfo.positionInLevel}/{navInfo.levelTotal}
          </span>
          <span className="hidden rounded-lg border border-white/10 bg-zinc-900/70 px-2.5 py-1 font-mono text-[11px] text-zinc-500 tabular-nums sm:inline">
            Ruta {navInfo.globalPosition}/{navInfo.globalTotal}
          </span>
        </div>
      </div>

      {/* Module Hero Header + Internal Progress Bar + 5-Step Tabs */}
      <header className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-6 backdrop-blur-sm space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] font-medium ${originCfg.badge}`}
              >
                {modulo.origen}
              </span>
              <span className="font-mono text-xs text-zinc-400">{modulo.codigo}</span>
              {modulo.periodo !== null && modulo.periodo !== undefined && (
                <span className="rounded border border-white/10 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                  Periodo {modulo.periodo}
                </span>
              )}
              {hasFullContent ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  Curso interactivo completo
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                  <Clock className="h-3 w-3" />
                  Guía básica · Contenido profundo pendiente
                </span>
              )}
            </div>

            <h1 className="text-lg font-bold tracking-tight text-zinc-50 sm:text-2xl">
              {modulo.nombre}
            </h1>
            <p className="max-w-3xl text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {content?.resumen ||
                `Módulo oficial del ${nivel.nombre}. Usa el flujo de 5 pasos para estudiar cada subtema, practicar, escribir tu Nota Feynman y evaluar tu dominio práctico SENA.`}
            </p>
          </div>

          {/* Module Status Control */}
          <div className="shrink-0 space-y-1.5 lg:w-72">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Estado del módulo
            </span>
            <div
              className="grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-zinc-950/90 p-1"
              role="radiogroup"
              aria-label="Estado del módulo"
            >
              {MODULE_STATES.map((st) => {
                const cfg = MODULE_STATUS_CONFIG[st]
                const active = modState.estado === st
                return (
                  <button
                    key={st}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onSetEstado(modulo.id, st)}
                    className={`flex items-center justify-center gap-1 rounded-lg border px-2 py-2 text-[11px] font-medium transition cursor-pointer ${
                      active
                        ? cfg.activeBtn
                        : 'border-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                    }`}
                  >
                    {st === 'dominado' && active ? (
                      <Check className="h-3 w-3 text-emerald-400 animate-check-pop" />
                    ) : (
                      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                    )}
                    <span>{cfg.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Internal Progress Bar */}
        <div className="space-y-2 border-t border-white/10 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-zinc-300">
              Avance interno del módulo (flujo de 5 pasos)
            </span>
            <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-400 tabular-nums">
              <span>
                {subDone}/{subtemas.length} lecciones
              </span>
              {hasFullContent && (
                <span>
                  Quiz: {quizState.passed ? `✓ ${quizState.bestScore}%` : `${answeredCount}/${quizQuestions.length}`}
                </span>
              )}
              <strong className="text-zinc-100">{internalProgress}%</strong>
            </div>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/90">
            <div
              className={`h-full transition-all duration-500 ease-out ${
                internalProgress === 100 ? 'bg-emerald-400' : 'bg-indigo-400'
              }`}
              style={{ width: `${internalProgress}%` }}
            />
          </div>
        </div>

        {/* 5 Sequential Step Tabs */}
        <nav
          id="module-steps-anchor"
          aria-label="Pasos de aprendizaje del módulo"
          className="grid grid-cols-2 gap-1.5 sm:grid-cols-5"
        >
          {STEPS.map((step) => {
            const Icon = step.icon
            const active = activeStep === step.id
            const done = stepDoneMap[step.id]
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(step.id)}
                aria-current={active ? 'step' : undefined}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition cursor-pointer ${
                  active
                    ? 'border-indigo-400/50 bg-indigo-500/15 text-zinc-50 shadow-xs'
                    : 'border-white/10 bg-zinc-950/70 text-zinc-400 hover:border-white/20 hover:bg-zinc-900 hover:text-zinc-200'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border font-mono text-[11px] font-semibold ${
                    done
                      ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                      : active
                        ? 'border-indigo-400/40 bg-indigo-500/20 text-indigo-200'
                        : 'border-white/10 bg-zinc-900 text-zinc-500'
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : step.num}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold leading-tight">
                    {step.label}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-zinc-500">
                    <Icon className="h-2.5 w-2.5 shrink-0" />
                    <span className="truncate">
                      {step.id === 'lecciones' && `${subDone}/${subtemas.length}`}
                      {step.id === 'quiz' &&
                        (hasFullContent
                          ? quizState.passed
                            ? `Aprobado (${quizState.bestScore}%)`
                            : '4 preguntas'
                          : 'Pendiente')}
                      {step.id === 'reto' && (retoState.completed ? 'Completado' : 'Práctica')}
                      {step.id === 'feynman' && (hasFeynman ? 'Escrita' : 'Cierre')}
                      {step.id === 'sena' &&
                        (totalLinkedRaps > 0 ? `${totalLinkedRaps} RAPs` : 'Sin vínculo')}
                    </span>
                  </span>
                </div>
              </button>
            )
          })}
        </nav>
      </header>

      {/* ============================================================
          STEP 1: LECCIONES (SUBTEMAS INTERACTIVOS)
          ============================================================ */}
      {activeStep === 'lecciones' && (
        <section aria-label="Paso 1: Lecciones" className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Subtema Selector List (clicking opens lesson — does NOT auto-complete) */}
          <aside className="lg:col-span-4 space-y-2.5">
            <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-3.5 backdrop-blur-sm space-y-2.5">
              <div className="flex items-center justify-between gap-2 px-1">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Subtemas ({subDone}/{subtemas.length})
                </h2>
                <span className="text-[11px] text-zinc-500">Clic para leer</span>
              </div>

              <div className="space-y-1.5">
                {subtemas.map((subTitle, idx) => {
                  const selected = idx === activeSubtemaIdx
                  const studied = Boolean(modState.subtemas_completados?.[String(idx)])
                  const lessonMeta = content?.subtemas?.[idx]
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSubtemaIdx(idx)}
                      aria-current={selected ? 'true' : undefined}
                      className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition cursor-pointer ${
                        selected
                          ? 'border-indigo-400/50 bg-indigo-500/12 text-zinc-50'
                          : 'border-white/10 bg-zinc-950/65 text-zinc-300 hover:border-white/20 hover:bg-zinc-900'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-mono font-semibold ${
                          studied
                            ? 'border-emerald-400 bg-emerald-400/20 text-emerald-300'
                            : selected
                              ? 'border-indigo-400/50 bg-indigo-500/20 text-indigo-200'
                              : 'border-white/15 bg-zinc-900 text-zinc-500'
                        }`}
                      >
                        {studied ? <Check className="h-3 w-3" /> : idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold leading-snug">{subTitle}</p>
                        <div className="mt-1 flex items-center gap-2 text-[10px] text-zinc-500">
                          {lessonMeta?.duracion && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-2.5 w-2.5" />
                              {lessonMeta.duracion}
                            </span>
                          )}
                          <span className={studied ? 'text-emerald-400 font-medium' : ''}>
                            {studied ? 'Estudiado' : 'Por estudiar'}
                          </span>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </aside>

          {/* Lesson Content Reader */}
          <div className="lg:col-span-8 rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-6 backdrop-blur-sm space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-zinc-400">
                  <span>
                    Lección {activeSubtemaIdx + 1} de {subtemas.length}
                  </span>
                  {activeLesson?.duracion && (
                    <>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {activeLesson.duracion}
                      </span>
                    </>
                  )}
                </div>
                <h2 className="text-base font-bold text-zinc-50 sm:text-xl">
                  {activeSubtemaTitle}
                </h2>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                  isCurrentSubtemaStudied
                    ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                    : 'border-white/10 bg-zinc-950 text-zinc-400'
                }`}
              >
                {isCurrentSubtemaStudied ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 animate-check-pop" />
                    Estudiado
                  </>
                ) : (
                  'Pendiente de lectura'
                )}
              </span>
            </div>

            {activeLesson ? (
              <>
                {/* Main Explanation */}
                <div className="space-y-3 text-sm leading-relaxed text-zinc-200 max-w-prose">
                  {activeLesson.explicacion.split('\n\n').map((para, i) => (
                    <p key={i}>
                      <RichText text={para} />
                    </p>
                  ))}
                </div>

                {/* Why it matters (SENA + UNAD industry bridge) */}
                <div className="rounded-xl border border-indigo-400/25 bg-indigo-500/[0.08] p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Por qué importa en la industria multimedia (SENA + UNAD)
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                    <RichText text={activeLesson.porQueImporta} />
                  </p>
                </div>

                {/* Applied Real Example */}
                <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.06] p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    <Lightbulb className="h-3.5 w-3.5" />
                    {activeLesson.ejemploReal.titulo}
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                    <RichText text={activeLesson.ejemploReal.descripcion} />
                  </p>
                </div>

                {/* 3 Key Summary Points */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    3 puntos clave de resumen
                  </h3>
                  <ul className="space-y-2">
                    {activeLesson.puntosClave.map((pt, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-zinc-950/60 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-200 sm:text-sm"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-500/20 font-mono text-[11px] font-semibold text-indigo-300">
                          {idx + 1}
                        </span>
                        <span>
                          <RichText text={pt} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Suggested Resources */}
                {activeLesson.recursos?.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      Recursos sugeridos
                    </h3>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {activeLesson.recursos.map((rec, idx) => (
                        <a
                          key={idx}
                          href={rec.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start justify-between gap-2.5 rounded-xl border border-white/10 bg-zinc-950/70 p-3 transition hover:border-indigo-400/40 hover:bg-zinc-900"
                        >
                          <div className="min-w-0 space-y-1">
                            <span className="inline-block rounded border border-white/10 bg-zinc-900 px-1.5 py-0.5 text-[10px] font-medium text-zinc-400">
                              {rec.tipo}
                            </span>
                            <p className="text-xs font-medium leading-snug text-zinc-200 group-hover:text-zinc-50">
                              {rec.titulo}
                            </p>
                          </div>
                          <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-indigo-300" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Honest pending state for Levels 1–4 */
              <div className="space-y-4">
                <div className="rounded-xl border border-amber-400/30 bg-amber-500/[0.08] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                    <Info className="h-4 w-4 shrink-0" />
                    Contenido didáctico pendiente de cargar
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                    La lección detallada para este subtema del <strong>{nivel.nombre}</strong> aún no se ha cargado en{' '}
                    <code className="rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[11px] text-amber-200">
                      src/data/nivel{nivel.id}.js
                    </code>
                    . Mientras tanto puedes apoyarte en esta guía básica y registrar tu avance normalmente.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-zinc-950/60 p-4 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Guía básica de estudio para “{activeSubtemaTitle}”
                  </h3>
                  <ol className="list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    <li>Consulta la documentación oficial o guía principal sobre <strong>{activeSubtemaTitle}</strong>.</li>
                    <li>Identifica un ejemplo aplicado a tu perfil ({modulo.origen} · {modulo.codigo}).</li>
                    <li>Construye una prueba mínima (5–15 min) y sintetiza lo aprendido en el Paso 4 (Nota Feynman).</li>
                  </ol>

                  <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                    {buildFallbackResources(activeSubtemaTitle, modulo.nombre).map((rec, idx) => (
                      <a
                        key={idx}
                        href={rec.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-2 rounded-xl border border-white/10 bg-zinc-900/70 p-3 transition hover:border-indigo-400/40"
                      >
                        <span className="text-xs font-medium text-zinc-200 group-hover:text-zinc-50">
                          {rec.titulo}
                        </span>
                        <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-indigo-300" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Explicit Mark-as-Studied + Next Lesson / Next Step */}
            <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => onToggleSubtema(modulo.id, activeSubtemaIdx)}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition cursor-pointer ${
                  isCurrentSubtemaStudied
                    ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                    : 'border-indigo-400/45 bg-indigo-500/20 text-indigo-100 hover:bg-indigo-500/30'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {isCurrentSubtemaStudied
                    ? 'Subtema estudiado ✓ (clic para desmarcar)'
                    : 'Marcar subtema como estudiado'}
                </span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {activeSubtemaIdx < subtemas.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setActiveSubtemaIdx((i) => i + 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-zinc-800 cursor-pointer"
                  >
                    <span>Siguiente subtema</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => goToStep('quiz')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-zinc-800/90 px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-indigo-400/50 hover:bg-indigo-500/20 cursor-pointer"
                >
                  <span>Continuar al siguiente paso</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          STEP 2: QUIZ DE COMPROBACIÓN
          ============================================================ */}
      {activeStep === 'quiz' && (
        <section
          aria-label="Paso 2: Quiz de comprobación"
          className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-6 backdrop-blur-sm space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-zinc-50 sm:text-lg">
                Paso 2 · Quiz de comprobación práctica
              </h2>
              <p className="text-xs text-zinc-400">
                Casos reales aplicados. Recibirás retroalimentación inmediata en cada pregunta. Apruebas con mínimo 75% (3/4).
              </p>
            </div>
            {quizState.passed && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Quiz aprobado · Mejor puntaje: {quizState.bestScore}%
              </span>
            )}
          </div>

          {quizQuestions.length > 0 ? (
            <div className="space-y-4">
              {quizQuestions.map((q, qIdx) => {
                const chosen = quizState.answers?.[String(qIdx)]
                const hasAnswered = typeof chosen === 'number'
                const isCorrect = hasAnswered && chosen === q.correcta
                const feedbackText = hasAnswered
                  ? q.explicacionesOpciones?.[chosen] || q.explicacionCorrecta
                  : ''

                return (
                  <div
                    key={qIdx}
                    className="rounded-2xl border border-white/10 bg-zinc-950/65 p-4 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 font-mono text-xs font-semibold text-zinc-300">
                        {qIdx + 1}
                      </span>
                      <p className="text-xs font-semibold leading-relaxed text-zinc-100 sm:text-sm">
                        <RichText text={q.pregunta} />
                      </p>
                    </div>

                    <div className="space-y-2 pl-0 sm:pl-8">
                      {q.opciones.map((opt, optIdx) => {
                        const isPicked = chosen === optIdx
                        const isRightOption = optIdx === q.correcta
                        let btnStyle =
                          'border-white/10 bg-zinc-900/70 text-zinc-200 hover:border-indigo-400/45 hover:bg-zinc-900'

                        if (hasAnswered) {
                          if (isPicked && isCorrect) {
                            btnStyle = 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100'
                          } else if (isPicked && !isCorrect) {
                            btnStyle = 'border-rose-400/60 bg-rose-500/15 text-rose-100'
                          } else if (!isCorrect && isRightOption) {
                            btnStyle = 'border-emerald-400/35 bg-emerald-500/[0.08] text-emerald-200'
                          } else {
                            btnStyle = 'border-white/[0.06] bg-zinc-950/40 text-zinc-500'
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={hasAnswered}
                            onClick={() => onSetQuizAnswer(modulo.id, qIdx, optIdx)}
                            className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs leading-relaxed transition sm:text-sm ${
                              hasAnswered ? 'cursor-default' : 'cursor-pointer'
                            } ${btnStyle}`}
                          >
                            <span className="mt-0.5 font-mono text-[11px] font-semibold opacity-75">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span className="flex-1">
                              <RichText text={opt} />
                            </span>
                            {hasAnswered && isPicked && isCorrect && (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            )}
                            {hasAnswered && isPicked && !isCorrect && (
                              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                            )}
                          </button>
                        )
                      })}

                      {/* Immediate Feedback */}
                      {hasAnswered && (
                        <div
                          className={`mt-2 rounded-xl border p-3 text-xs leading-relaxed space-y-1 ${
                            isCorrect
                              ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100'
                              : 'border-rose-400/30 bg-rose-500/10 text-rose-100'
                          }`}
                        >
                          <p className="font-semibold">
                            {isCorrect ? '¡Correcto!' : 'No exactamente — revisa el razonamiento:'}
                          </p>
                          <p>
                            <RichText text={feedbackText} />
                          </p>
                          {!isCorrect && (
                            <p className="pt-1 text-emerald-200">
                              <strong>Clave correcta:</strong> <RichText text={q.explicacionCorrecta} />
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}

              {/* Quiz Result / Submit Bar */}
              <div className="rounded-2xl border border-white/10 bg-zinc-950/80 p-4 space-y-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-zinc-100 sm:text-sm">
                      {quizState.submitted
                        ? `Resultado registrado: ${quizState.score}% (${correctCount}/${quizQuestions.length} correctas)`
                        : `Respondidas: ${answeredCount} de ${quizQuestions.length} preguntas`}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {quizState.submitted
                        ? quizState.score >= 75
                          ? '¡Aprobado! Puedes continuar al micro-reto práctico o marcar el módulo como Dominado.'
                          : 'Necesitas al menos 75% (3/4) para aprobar. Reintenta después de repasar las explicaciones.'
                        : answeredCount === quizQuestions.length
                          ? 'Ya respondiste todas. Pulsa el botón para validar tu puntaje y actualizar el estado del módulo.'
                          : 'Responde las 4 preguntas para calcular tu puntaje final.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {!quizState.submitted ? (
                      <button
                        type="button"
                        disabled={answeredCount < quizQuestions.length}
                        onClick={handleSubmitQuiz}
                        className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/45 bg-indigo-500/20 px-4 py-2 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/30 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Finalizar y calcular puntaje</span>
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onResetQuiz(modulo.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800 cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Reintentar quiz</span>
                        </button>

                        {quizState.score >= 75 && modState.estado !== 'dominado' && (
                          <button
                            type="button"
                            onClick={() => {
                              onSetEstado(modulo.id, 'dominado')
                              onNotify?.({
                                ok: true,
                                message: `Módulo "${modulo.nombre}" marcado como Dominado.`,
                              })
                            }}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25 cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>Marcar módulo como Dominado</span>
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-amber-400/30 bg-amber-500/[0.08] p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Info className="h-4 w-4" />
                Quiz interactivo pendiente de cargar
              </div>
              <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                Las 4 preguntas prácticas de este módulo aún están pendientes de cargarse en{' '}
                <code className="rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[11px] text-amber-200">
                  src/data/nivel{nivel.id}.js
                </code>
                . Puedes avanzar al Paso 3 (Micro-reto) y actualizar manualmente el estado del módulo en la parte superior.
              </p>
            </div>
          )}

          <div className="flex justify-end border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => goToStep('reto')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-zinc-800/90 px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-indigo-400/50 hover:bg-indigo-500/20 cursor-pointer"
            >
              <span>Continuar al siguiente paso</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      )}

      {/* ============================================================
          STEP 3: MICRO-RETO PRÁCTICO
          ============================================================ */}
      {activeStep === 'reto' && (
        <section
          aria-label="Paso 3: Micro-reto práctico"
          className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-6 backdrop-blur-sm space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-zinc-50 sm:text-lg">
                  Paso 3 · {content?.microReto?.titulo || 'Micro-reto práctico para portafolio'}
                </h2>
                {content?.microReto?.tiempoEstimado && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                    <Clock className="h-3 w-3" />
                    {content.microReto.tiempoEstimado}
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-400">
                Aterriza lo aprendido en una pieza real corta que suma evidencia a tu portafolio.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onUpdateReto(modulo.id, { completed: !retoState.completed })}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                retoState.completed
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                  : 'border-white/10 bg-zinc-950 text-zinc-300 hover:border-indigo-400/40'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{retoState.completed ? 'Micro-reto completado ✓' : 'Marcar reto completado'}</span>
            </button>
          </div>

          {content?.microReto ? (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <div className="rounded-xl border border-indigo-400/25 bg-indigo-500/[0.07] p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    <Target className="h-3.5 w-3.5" />
                    Objetivo y entregable
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                    <RichText text={content.microReto.objetivo} />
                  </p>
                  <p className="pt-1 text-xs text-zinc-400">
                    <strong className="text-zinc-200">Entregable:</strong>{' '}
                    <RichText text={content.microReto.entregable} />
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Pasos breves
                  </h3>
                  <ol className="space-y-2">
                    {content.microReto.pasos.map((paso, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-zinc-950/60 p-3 text-xs leading-relaxed text-zinc-200 sm:text-sm"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-zinc-800 font-mono text-[11px] font-semibold text-zinc-300">
                          {idx + 1}
                        </span>
                        <span>
                          <RichText text={paso} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Quality Checklist */}
              <div className="lg:col-span-5 rounded-xl border border-white/10 bg-zinc-950/60 p-4 space-y-3 h-fit">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Criterios de calidad
                  </h3>
                  <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                    {retoCriteriosDone}/{retoCriterios.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {retoCriterios.map((crit, idx) => {
                    const checked = Boolean(retoState.checklist?.[String(idx)])
                    return (
                      <label
                        key={idx}
                        className={`flex items-start gap-2.5 rounded-xl border p-2.5 transition cursor-pointer ${
                          checked
                            ? 'border-emerald-400/30 bg-emerald-500/[0.08]'
                            : 'border-white/10 bg-zinc-900/60 hover:border-white/20'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleRetoCriterio(modulo.id, idx)}
                          className="sr-only"
                        />
                        <span
                          className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition ${
                            checked
                              ? 'border-emerald-400 bg-emerald-400 text-zinc-950 animate-check-pop'
                              : 'border-zinc-700 bg-zinc-950 text-transparent'
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span
                          className={`text-xs leading-snug ${
                            checked ? 'text-zinc-400 line-through' : 'text-zinc-200'
                          }`}
                        >
                          <RichText text={crit} />
                        </span>
                      </label>
                    )
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-amber-400/30 bg-amber-500/[0.08] p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Info className="h-4 w-4" />
                Micro-reto detallado pendiente de cargar
              </div>
              <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                El ejercicio guiado de este módulo aún no está cargado en{' '}
                <code className="rounded bg-zinc-950 px-1.5 py-0.5 font-mono text-[11px] text-amber-200">
                  src/data/nivel{nivel.id}.js
                </code>
                . Como guía práctica, construye una pieza breve relacionada con{' '}
                <strong>{modulo.nombre}</strong> que aporte al entregable del nivel ({nivel.entregable_portafolio.titulo}) y regístrala abajo.
              </p>
            </div>
          )}

          {/* Evidence URL + Notes + Link to Portafolio */}
          <div className="rounded-xl border border-white/10 bg-zinc-950/65 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Tu entrega práctica y conexión con Portafolio
              </h3>
              {isLinkedToPortfolio && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  <FolderGit2 className="h-3 w-3" />
                  Vinculado al Portafolio (Nivel {nivel.id})
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="reto-url-input" className="block text-xs font-medium text-zinc-400">
                Enlace de tu entrega (GitHub, Figma, Notion, CodePen, Vercel o Drive HTTPS)
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Globe className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    id="reto-url-input"
                    type="url"
                    value={retoState.url}
                    onChange={(e) => {
                      setRetoUrlError('')
                      onUpdateReto(modulo.id, { url: e.target.value })
                    }}
                    placeholder="https://github.com/tu-usuario/micro-reto"
                    className="w-full rounded-xl border border-white/10 bg-zinc-900/90 py-2 pl-9 pr-3 text-xs text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-indigo-400/60"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleLinkPortfolio}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-3.5 py-2 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/25 cursor-pointer"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>Vincular al Portafolio (N{nivel.id})</span>
                </button>
              </div>
              {retoUrlError && (
                <p className="flex items-center gap-1.5 text-[11px] text-rose-300">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{retoUrlError}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="reto-notes-input" className="block text-xs font-medium text-zinc-400">
                Notas de lo que construiste, decisiones tomadas o aprendizajes prácticos
              </label>
              <textarea
                id="reto-notes-input"
                rows={4}
                value={retoState.notas}
                onChange={(e) => onUpdateReto(modulo.id, { notas: e.target.value })}
                placeholder="Resume qué hiciste, qué obstáculo resolviste y cómo puedes reutilizarlo en tu portafolio..."
                className="w-full rounded-xl border border-white/10 bg-zinc-900/80 p-3 text-xs leading-relaxed text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-indigo-400/60 sm:text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => goToStep('feynman')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-zinc-800/90 px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-indigo-400/50 hover:bg-indigo-500/20 cursor-pointer"
            >
              <span>Continuar al siguiente paso</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      )}

      {/* ============================================================
          STEP 4: NOTA FEYNMAN (CIERRE)
          ============================================================ */}
      {activeStep === 'feynman' && (
        <section
          aria-label="Paso 4: Nota Feynman"
          className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-6 backdrop-blur-sm space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-zinc-50 sm:text-lg">
                Paso 4 · Nota Feynman (cierre y síntesis propia)
              </h2>
              <p className="text-xs text-zinc-400">
                Ahora que estudiaste y practicaste, explica el módulo con tus propias palabras como si se lo enseñaras a un compañero desde cero.
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                saveState === 'saved'
                  ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                  : saveState === 'saving'
                    ? 'border-indigo-400/30 bg-indigo-500/10 text-indigo-300'
                    : 'border-white/10 bg-zinc-950 text-zinc-400'
              }`}
            >
              {saveState === 'saved' && <CheckCircle2 className="h-3.5 w-3.5 animate-check-pop" />}
              {saveState === 'saving'
                ? 'Guardando...'
                : saveState === 'saved'
                  ? 'Guardado en localStorage'
                  : 'Autoguardado activo'}
            </span>
          </div>

          {/* Mini reminder of studied subtemas */}
          <div className="rounded-xl border border-white/10 bg-zinc-950/65 p-4 space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Recordatorio de subtemas a sintetizar ({subDone}/{subtemas.length} estudiados)
            </p>
            <div className="flex flex-wrap gap-2">
              {subtemas.map((subTitle, idx) => {
                const studied = Boolean(modState.subtemas_completados?.[String(idx)])
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setActiveSubtemaIdx(idx)
                      goToStep('lecciones')
                    }}
                    data-tooltip="Volver a revisar esta lección"
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition cursor-pointer ${
                      studied
                        ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20'
                        : 'border-white/10 bg-zinc-900 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                    }`}
                  >
                    {studied ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                    )}
                    <span>{subTitle}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="feynman-note-input" className="block text-xs font-medium text-zinc-300">
              Tu síntesis Feynman
            </label>
            <textarea
              id="feynman-note-input"
              rows={8}
              value={modState.nota_feynman}
              onChange={(e) => handleFeynmanChange(e.target.value)}
              placeholder={`1. ¿Qué problema real resuelve "${modulo.nombre}"?\n2. ¿Cómo conectan entre sí los subtemas que viste?\n3. ¿Dónde lo aplicarás en tu próximo proyecto o empleo remoto?`}
              className="w-full rounded-xl border border-white/10 bg-zinc-950/80 p-4 text-sm leading-relaxed text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-indigo-400/60"
            />
          </div>

          <div className="flex justify-end border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => goToStep('sena')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-zinc-800/90 px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-indigo-400/50 hover:bg-indigo-500/20 cursor-pointer"
            >
              <span>Continuar al siguiente paso</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      )}

      {/* ============================================================
          STEP 5: CONEXIÓN SENA (RAPS) ENTENDIBLE
          ============================================================ */}
      {activeStep === 'sena' && (
        <section
          aria-label="Paso 5: Conexión SENA"
          className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-6 backdrop-blur-sm space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Link2 className="h-4 w-4 text-emerald-400" />
                <h2 className="text-base font-bold text-zinc-50 sm:text-lg">
                  Paso 5 · Conexión SENA (RAPs vinculados)
                </h2>
              </div>
              <p className="text-xs text-zinc-400">
                Evalúa tu confianza práctica actual en los Resultados de Aprendizaje del Tecnólogo SENA asociados a este módulo.
              </p>
            </div>
            {totalLinkedRaps > 0 && (
              <span className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300 tabular-nums">
                {totalLinkedRaps} RAPs vinculados
              </span>
            )}
          </div>

          {/* Collapsible / Clear Help Box explaining Aprobado vs Nivel práctico */}
          <div className="rounded-xl border border-indigo-400/25 bg-indigo-500/[0.07] overflow-hidden">
            <button
              type="button"
              onClick={() => setSenaHelpOpen((o) => !o)}
              aria-expanded={senaHelpOpen}
              className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/10 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Info className="h-4 w-4 shrink-0 text-indigo-300" />
                ¿Qué significa “Aprobado” vs “Tu nivel práctico”?
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${senaHelpOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {senaHelpOpen && (
              <div className="border-t border-indigo-400/20 px-4 py-3 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                <strong className="text-emerald-300">Aprobado</strong> = ya lo pasaste oficialmente en el SENA.{' '}
                <strong className="text-indigo-200">
                  Tu nivel práctico (Por reforzar / Intermedio / Dominado)
                </strong>{' '}
                mide qué tan listo te sientes hoy para aplicarlo en un proyecto real.
              </div>
            )}
          </div>

          {linkedCompetencias.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/15 bg-zinc-950/60 p-6 text-center space-y-2.5">
              <p className="text-sm font-semibold text-zinc-200">
                Este módulo no tiene RAPs directos del SENA vinculados
              </p>
              <p className="mx-auto max-w-lg text-xs leading-relaxed text-zinc-400">
                Corresponde a formación nueva de Ingeniería Multimedia (UNAD) o habilidades técnicas extra que amplían tu base del tecnólogo.
              </p>
              <button
                type="button"
                onClick={onOpenSenaTab}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-emerald-400/40 hover:text-emerald-200 cursor-pointer"
              >
                <span>Ver los 60 RAPs en Base SENA</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {linkedCompetencias.map((comp) => {
                const catInfo = SENA_CATEGORY_LABELS[comp.categoria] || {
                  label: comp.categoria,
                  cls: 'bg-zinc-800 text-zinc-300 border-white/10',
                }
                return (
                  <div
                    key={comp.id}
                    className="rounded-xl border border-white/10 bg-zinc-950/70 overflow-hidden"
                  >
                    <div className="border-b border-white/10 bg-zinc-900/70 px-4 py-3 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-emerald-300">
                          {comp.id}
                        </span>
                        <span className={`rounded border px-2 py-0.5 text-[10px] font-medium ${catInfo.cls}`}>
                          {catInfo.label}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                        {comp.competencia}
                      </p>
                    </div>

                    <div className="divide-y divide-white/[0.06]">
                      {comp.raps.map((rap) => {
                        const nivelReal = progress.senaRaps[rap.id] || rap.nivel_real
                        const isApproved = rap.estado_oficial === 'APROBADO'
                        return (
                          <div
                            key={rap.id}
                            className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between"
                          >
                            <div className="space-y-1.5 min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-[11px] text-zinc-400">{rap.id}</span>
                                <span
                                  data-tooltip={
                                    isApproved
                                      ? 'Ya aprobado oficialmente en tu historial del SENA'
                                      : 'Aún pendiente de evaluación oficial en el SENA'
                                  }
                                  className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-medium ${
                                    isApproved
                                      ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
                                      : 'border-amber-400/25 bg-amber-500/10 text-amber-300'
                                  }`}
                                >
                                  {isApproved ? (
                                    <ShieldCheck className="h-3 w-3" />
                                  ) : (
                                    <Clock className="h-3 w-3" />
                                  )}
                                  {rap.estado_oficial}
                                </span>
                              </div>
                              <p className="text-xs leading-relaxed text-zinc-200">{rap.descripcion}</p>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0 lg:w-72">
                              {RAP_LEVELS.map((lvl) => {
                                const cfg = RAP_LEVEL_CONFIG[lvl]
                                const active = nivelReal === lvl
                                return (
                                  <button
                                    key={lvl}
                                    type="button"
                                    onClick={() => onSetRapNivelReal(rap.id, lvl)}
                                    className={`flex-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                                      active
                                        ? cfg.activeBtn
                                        : 'border-white/10 bg-zinc-900/70 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                                    }`}
                                  >
                                    {cfg.short}
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Close-out module completion CTA */}
          <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-zinc-400">
              {modState.estado === 'dominado'
                ? '¡Este módulo ya está marcado como Dominado!'
                : '¿Terminaste las lecciones, quiz, micro-reto y Nota Feynman?'}
            </p>
            {modState.estado !== 'dominado' && (
              <button
                type="button"
                onClick={() => {
                  onSetEstado(modulo.id, 'dominado')
                  onNotify?.({
                    ok: true,
                    message: `¡Excelente! "${modulo.nombre}" marcado como Dominado.`,
                  })
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/20 px-4 py-2.5 text-xs font-semibold text-emerald-100 transition hover:bg-emerald-500/30 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Completar y marcar módulo como Dominado</span>
              </button>
            )}
          </div>
        </section>
      )}

      {/* ============================================================
          LEVEL ACHIEVEMENT CARD (when on the last module of a level)
          ============================================================ */}
      {showLevelAchievement && (
        <section
          aria-label={`Cierre del ${nivel.nombre}`}
          className="rounded-2xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/12 via-zinc-900/90 to-indigo-500/10 p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/20 text-emerald-300">
                <Trophy className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                  {navInfo.isLevelComplete
                    ? `¡Nivel ${nivel.id} completado al 100%!`
                    : `Cierre del Nivel ${nivel.id} (${navInfo.levelDominados}/${navInfo.levelTotal} dominados)`}
                </span>
                <h2 className="text-base font-bold text-zinc-50 sm:text-lg">
                  {navInfo.isLevelComplete
                    ? `¡Felicitaciones! Dominaste ${nivel.nombre}`
                    : `Llegaste al último módulo de ${nivel.nombre}`}
                </h2>
                <p className="text-xs leading-relaxed text-zinc-300">
                  {navInfo.nextLevelObj
                    ? `Siguiente hito desbloqueado: ${navInfo.nextLevelObj.nombre}. Puedes avanzar directo ahora o revisar tu entregable en Portafolio.`
                    : 'Has llegado al cierre de toda la Ruta Multimedia Senior. ¡Revisa tu Portafolio completo!'}
                </p>
              </div>
            </div>

            {navInfo.nextLevelFirst ? (
              <button
                type="button"
                onClick={() => onNavigateModule(navInfo.nextLevelFirst)}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/20 px-4 py-3 text-xs font-bold text-emerald-100 transition hover:bg-emerald-500/30 cursor-pointer"
              >
                <span>Avanzar al Nivel siguiente</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onBackToRoute}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/20 px-4 py-3 text-xs font-bold text-emerald-100 transition hover:bg-emerald-500/30 cursor-pointer"
              >
                <span>Volver a la Ruta</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>
      )}

      {/* ============================================================
          CONTINUOUS MODULE NAVIGATION FOOTER (Prev / Next)
          ============================================================ */}
      <nav
        aria-label="Navegación entre módulos"
        className="grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2"
      >
        {navInfo.prev ? (
          <button
            type="button"
            onClick={() =>
              onNavigateModule({ modulo: navInfo.prev.modulo, nivel: navInfo.prev.nivel })
            }
            className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-900/70 p-4 text-left transition hover:border-indigo-400/40 hover:bg-zinc-900 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:-translate-x-0.5 group-hover:text-indigo-300" />
            <div className="min-w-0">
              <span className="block text-[11px] font-semibold text-zinc-400">
                ← Módulo anterior (N{navInfo.prev.nivel.id})
              </span>
              <span className="mt-0.5 block truncate text-xs font-semibold text-zinc-100 sm:text-sm">
                {navInfo.prev.modulo.nombre}
              </span>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        {navInfo.next ? (
          <button
            type="button"
            onClick={() =>
              onNavigateModule({ modulo: navInfo.next.modulo, nivel: navInfo.next.nivel })
            }
            className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-zinc-900/70 p-4 text-right transition hover:border-indigo-400/40 hover:bg-zinc-900 cursor-pointer"
          >
            <div className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold text-indigo-300">
                {navInfo.next.nivel.id !== nivel.id
                  ? `Avanzar al Nivel ${navInfo.next.nivel.id} →`
                  : `Siguiente módulo (N${navInfo.next.nivel.id}) →`}
              </span>
              <span className="mt-0.5 block truncate text-xs font-semibold text-zinc-100 sm:text-sm">
                {navInfo.next.modulo.nombre}
              </span>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-300" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onBackToRoute}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-right transition hover:bg-emerald-500/20 cursor-pointer"
          >
            <div className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold text-emerald-300">
                Fin de la ruta
              </span>
              <span className="mt-0.5 block truncate text-xs font-semibold text-zinc-100 sm:text-sm">
                Volver a la Ruta principal
              </span>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-emerald-300" />
          </button>
        )}
      </nav>
    </article>
  )
}
