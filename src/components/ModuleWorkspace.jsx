import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  HelpCircle,
  Info,
  Lightbulb,
  Link2,
  Maximize2,
  Minimize2,
  PenLine,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wrench,
  X,
  XCircle,
} from 'lucide-react'
import { getLearningModule } from '../data/learning/index'
import { GeminiProjectLab } from './GeminiProjectLab'
import {
  MODULE_STATUS_CONFIG,
  ORIGIN_CONFIG,
  RAP_LEVEL_CONFIG,
  SENA_CATEGORY_LABELS,
} from '../utils/styles'

const MODULE_STATES = ['pendiente', 'reforzando', 'dominado']
const RAP_LEVELS = ['por_reforzar', 'intermedio', 'dominado']

const STEPS = [
  { id: 'aprende', num: 1, label: 'Aprende', shortSub: 'Lecciones', icon: BookOpen },
  { id: 'comprueba', num: 2, label: 'Comprueba', shortSub: 'Mini-Quiz', icon: HelpCircle },
  { id: 'construye', num: 3, label: 'Construye', shortSub: 'Gemini Lab', icon: Wrench },
  { id: 'consolida', num: 4, label: 'Consolida', shortSub: 'Feynman + SENA', icon: PenLine },
]

/** Safe inline formatter for **bold**, *italic* and `code` inside lesson & quiz text. */
export function RichText({ text }) {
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
      titulo: `Buscar guías confiables: "${subtemaTitle}"`,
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
  onClose,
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
  onRecordIteration,
  onApplySuggested,
  onPromoteToPortfolio,
  onSetRapNivelReal,
  onNotify,
}) {
  const modulo = selection?.modulo
  const nivel = selection?.nivel

  const [focusMode, setFocusMode] = useState(false)
  const [activeStep, setActiveStep] = useState(selection?.initialStep || 'aprende')
  const [activeSubtemaIdx, setActiveSubtemaIdx] = useState(0)
  const [saveState, setSaveState] = useState('idle')
  const [senaHelpOpen, setSenaHelpOpen] = useState(false)
  const saveTimerRef = useRef(null)
  const scrollAreaRef = useRef(null)

  // Reset step & scroll when switching module
  useEffect(() => {
    if (!modulo?.id) return
    setActiveStep(selection?.initialStep || 'aprende')
    setActiveSubtemaIdx(0)
    setSaveState('idle')
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    scrollAreaRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [modulo?.id, selection?.initialStep])

  // Lock background page scroll and allow Escape to close when not typing in an input
  useEffect(() => {
    if (!selection) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return
      const tag = document.activeElement?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        document.activeElement.blur()
        return
      }
      onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selection, onClose])

  const learning = useMemo(
    () => (modulo ? getLearningModule(modulo, nivel) : null),
    [modulo, nivel]
  )

  const navInfo = useMemo(() => {
    if (!modulo || !nivel) return null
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
  }, [curriculum.niveles, modulo, nivel, progress.modules])

  const linkedCompetencias = useMemo(() => {
    if (!modulo?.sena_refs?.length) return []
    const compMap = new Map(senaCompetencias.map((c) => [c.id, c]))
    return modulo.sena_refs.map((refId) => compMap.get(refId)).filter(Boolean)
  }, [modulo?.sena_refs, senaCompetencias])

  if (!selection || !modulo || !nivel || !learning || !navInfo) return null

  const hasFullContent = Boolean(learning.hasFullContent)
  const modState = progress.modules[modulo.id] || {
    estado: 'pendiente',
    nota_feynman: '',
    subtemas_completados: {},
    quiz: { answers: {}, submitted: false, score: 0, bestScore: 0, passed: false, attempts: 0 },
    reto: { checklist: {}, url: '', notas: '', completed: false, iterations: [] },
  }
  const quizState = modState.quiz || {
    answers: {},
    submitted: false,
    score: 0,
    bestScore: 0,
    passed: false,
    attempts: 0,
  }
  const retoState = modState.reto || {
    checklist: {},
    url: '',
    notas: '',
    completed: false,
    iterations: [],
  }

  const originCfg = ORIGIN_CONFIG[modulo.origen] || ORIGIN_CONFIG.UNAD
  const subtemas = modulo.subtemas || []
  const subDone = subtemas.filter((_, idx) => Boolean(modState.subtemas_completados?.[String(idx)])).length
  const allSubtemasDone = subtemas.length > 0 && subDone === subtemas.length

  const quizQuestions = learning.quiz || []
  const answeredCount = quizQuestions.filter(
    (_, idx) => typeof quizState.answers?.[String(idx)] === 'number'
  ).length
  const correctCount = quizQuestions.filter(
    (q, idx) => quizState.answers?.[String(idx)] === q.correcta
  ).length
  const liveScorePercent =
    quizQuestions.length > 0 ? Math.round((correctCount / quizQuestions.length) * 100) : 0

  const iterations = Array.isArray(retoState.iterations) ? retoState.iterations : []
  const bestGeminiScore =
    iterations.length > 0 ? Math.max(...iterations.map((it) => it.score || 0)) : null
  const isPromoted = (progress.portfolioExtras || []).some((p) => p.moduleId === modulo.id)

  const hasFeynman = (modState.nota_feynman || '').trim().length >= 10
  const totalLinkedRaps = linkedCompetencias.reduce((acc, c) => acc + c.raps.length, 0)

  const stepDoneMap = {
    aprende: allSubtemasDone,
    comprueba: quizState.passed,
    construye: (bestGeminiScore !== null && bestGeminiScore >= 60) || Boolean(retoState.completed),
    consolida: hasFeynman && modState.estado === 'dominado',
  }

  const internalProgress = (() => {
    const subPart = subtemas.length > 0 ? subDone / subtemas.length : 1
    const quizPart = hasFullContent ? (quizState.passed ? 1 : (answeredCount / Math.max(1, quizQuestions.length)) * 0.4) : (modState.estado !== 'pendiente' ? 0.5 : 0)
    const labPart =
      bestGeminiScore !== null
        ? Math.min(1, bestGeminiScore / 80)
        : retoState.completed || (retoState.notas || '').trim().length > 20
          ? 0.6
          : 0
    const consPart = (hasFeynman ? 0.6 : 0) + (modState.estado === 'dominado' ? 0.4 : 0)
    return Math.min(100, Math.round((subPart * 0.3 + quizPart * 0.2 + labPart * 0.35 + consPart * 0.15) * 100))
  })()

  const activeSubtemaTitle = subtemas[activeSubtemaIdx] || subtemas[0] || modulo.nombre
  const activeLesson = learning.subtemas?.[activeSubtemaIdx] || null
  const isCurrentSubtemaStudied = Boolean(modState.subtemas_completados?.[String(activeSubtemaIdx)])

  const goToStep = (stepId) => {
    setActiveStep(stepId)
    scrollAreaRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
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
    onSubmitQuiz(modulo.id, liveScorePercent, passed)
    if (passed) {
      onNotify?.({
        ok: true,
        celebration: true,
        message: `¡Teoría validada! Puntaje: ${liveScorePercent}% (${correctCount}/${quizQuestions.length}).`,
      })
    } else {
      onNotify?.({
        ok: false,
        message: `Puntaje: ${liveScorePercent}% (${correctCount}/${quizQuestions.length}). Repasa las explicaciones o avanza al mini-proyecto.`,
      })
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-drawer-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`animate-drawer-in relative flex h-full w-full flex-col bg-zinc-950 shadow-2xl transition-[max-width] duration-200 ${
          focusMode ? 'max-w-none' : 'sm:max-w-5xl sm:border-l sm:border-white/15'
        }`}
      >
        {/* Top Drawer Bar: Return + Badges + Modo Enfoque + Close */}
        <div className="shrink-0 border-b border-white/10 bg-zinc-950/95 px-4 py-3.5 sm:px-6 space-y-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:border-indigo-400/40 hover:text-zinc-50 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Volver a la Ruta</span>
                </button>
                <span
                  className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-medium ${originCfg.badge}`}
                >
                  {modulo.origen}
                </span>
                <span className="font-mono text-[11px] text-zinc-400">{modulo.codigo}</span>
                <span className="rounded border border-white/10 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-400 tabular-nums">
                  N{nivel.id} · {navInfo.positionInLevel}/{navInfo.levelTotal}
                </span>
                {quizState.passed && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    <Award className="h-3 w-3" />
                    Teoría validada
                  </span>
                )}
              </div>

              <h1
                id="study-drawer-title"
                className="text-base font-bold tracking-tight text-zinc-50 sm:text-xl"
              >
                {modulo.nombre}
              </h1>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFocusMode((f) => !f)}
                aria-label={focusMode ? 'Salir de Modo Enfoque' : 'Expandir a Modo Enfoque'}
                data-tooltip={focusMode ? 'Salir de Modo Enfoque' : 'Modo Enfoque (pantalla completa)'}
                data-tooltip-side="bottom"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-indigo-400/40 hover:text-zinc-50 cursor-pointer"
              >
                {focusMode ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span className="hidden md:inline">Vista Drawer</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden md:inline">Modo Enfoque</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar módulo"
                data-tooltip="Cerrar (Esc)"
                data-tooltip-side="bottom"
                className="rounded-lg border border-white/10 bg-zinc-900 p-2 text-zinc-400 transition hover:border-white/25 hover:text-zinc-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Internal Progress + Manual Status */}
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-zinc-400 tabular-nums">
                <span>Progreso guiado del módulo</span>
                <span className="font-mono font-semibold text-zinc-200">{internalProgress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className={`h-full transition-all duration-500 ${
                    internalProgress === 100 ? 'bg-emerald-400' : 'bg-indigo-400'
                  }`}
                  style={{ width: `${internalProgress}%` }}
                />
              </div>
            </div>

            <div
              className="grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-zinc-900/90 p-0.5 md:w-64 shrink-0"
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
                    className={`flex items-center justify-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
                      active
                        ? cfg.activeBtn
                        : 'border-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                    <span>{cfg.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 4 Sequential Step Tabs */}
          <nav aria-label="Pasos de estudio del módulo" className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {STEPS.map((step) => {
              const Icon = step.icon
              const active = activeStep === step.id
              const done = stepDoneMap[step.id]
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => goToStep(step.id)}
                  aria-current={active ? 'step' : undefined}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                    active
                      ? 'border-indigo-400/50 bg-indigo-500/15 text-zinc-50 shadow-xs'
                      : 'border-white/10 bg-zinc-900/60 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border font-mono text-[11px] font-semibold ${
                      done
                        ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300'
                        : active
                          ? 'border-indigo-400/45 bg-indigo-500/20 text-indigo-200'
                          : 'border-white/10 bg-zinc-950 text-zinc-500'
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : step.num}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold leading-tight">
                      {step.num}. {step.label}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-zinc-500">
                      <Icon className="h-2.5 w-2.5 shrink-0" />
                      <span className="truncate">
                        {step.id === 'aprende' && `${subDone}/${subtemas.length} lecciones`}
                        {step.id === 'comprueba' &&
                          (quizState.passed
                            ? `Validada (${quizState.bestScore}%)`
                            : hasFullContent
                              ? `${quizQuestions.length} preguntas`
                              : 'Guía básica')}
                        {step.id === 'construye' &&
                          (bestGeminiScore !== null ? `Gemini ${bestGeminiScore}/100` : 'Gemini Lab')}
                        {step.id === 'consolida' &&
                          (totalLinkedRaps > 0 ? `Feynman · ${totalLinkedRaps} RAPs` : 'Feynman + Cierre')}
                      </span>
                    </span>
                  </div>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Scrollable Body */}
        <div ref={scrollAreaRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          <div className={focusMode ? 'mx-auto max-w-5xl space-y-5' : 'space-y-5'}>
            {/* =======================================================
                PASO 1 — APRENDE (Lecciones interactivas por subtema)
                ======================================================= */}
            {activeStep === 'aprende' && (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Subtema list (clicking opens lesson — never auto-marks) */}
                <aside className="lg:col-span-4 space-y-2">
                  <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-3 space-y-2">
                    <div className="flex items-center justify-between px-1">
                      <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                        Subtemas ({subDone}/{subtemas.length})
                      </h2>
                      <span className="text-[10px] text-zinc-500">Clic para abrir</span>
                    </div>
                    <div className="space-y-1.5">
                      {subtemas.map((subTitle, idx) => {
                        const selected = idx === activeSubtemaIdx
                        const studied = Boolean(modState.subtemas_completados?.[String(idx)])
                        const meta = learning.subtemas?.[idx]
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveSubtemaIdx(idx)}
                            aria-current={selected ? 'true' : undefined}
                            className={`flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                              selected
                                ? 'border-indigo-400/50 bg-indigo-500/12 text-zinc-50'
                                : 'border-white/10 bg-zinc-950/70 text-zinc-300 hover:border-white/20 hover:bg-zinc-900'
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-semibold ${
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
                                {meta?.duracion && <span>{meta.duracion}</span>}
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

                {/* Lesson Reader */}
                <div className="lg:col-span-8 rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-3.5">
                    <div className="space-y-1">
                      <span className="font-mono text-[11px] text-zinc-400">
                        Subtema {activeSubtemaIdx + 1} de {subtemas.length}
                        {activeLesson?.duracion ? ` · ${activeLesson.duracion}` : ''}
                      </span>
                      <h2 className="text-base font-bold text-zinc-50 sm:text-lg">
                        {activeSubtemaTitle}
                      </h2>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        isCurrentSubtemaStudied
                          ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                          : 'border-white/10 bg-zinc-950 text-zinc-400'
                      }`}
                    >
                      {isCurrentSubtemaStudied ? 'Estudiado ✓' : 'Por estudiar'}
                    </span>
                  </div>

                  {activeLesson ? (
                    <>
                      <div className="space-y-3 text-sm leading-relaxed text-zinc-200 max-w-prose">
                        {activeLesson.explicacion.split('\n\n').map((para, i) => (
                          <p key={i}>
                            <RichText text={para} />
                          </p>
                        ))}
                      </div>

                      <div className="rounded-xl border border-indigo-400/25 bg-indigo-500/[0.08] p-4 space-y-1.5">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                          <Sparkles className="h-3.5 w-3.5" />
                          Conexión real: Base SENA + Ingeniería Multimedia UNAD
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                          <RichText text={activeLesson.porQueImporta} />
                        </p>
                      </div>

                      <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.06] p-4 space-y-1.5">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                          <Lightbulb className="h-3.5 w-3.5" />
                          {activeLesson.ejemploReal.titulo}
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                          <RichText text={activeLesson.ejemploReal.descripcion} />
                        </p>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                          Para recordar (3 ideas clave)
                        </h3>
                        <ul className="space-y-2">
                          {activeLesson.puntosClave.map((pt, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-zinc-950/65 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-200 sm:text-sm"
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

                      {activeLesson.recursos?.length > 0 && (
                        <div className="space-y-2">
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
                                className="group flex items-start justify-between gap-2 rounded-xl border border-white/10 bg-zinc-950/70 p-3 transition hover:border-indigo-400/40"
                              >
                                <div className="min-w-0 space-y-1">
                                  <span className="inline-block rounded border border-white/10 bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-400">
                                    {rec.tipo}
                                  </span>
                                  <p className="text-xs font-medium text-zinc-200 group-hover:text-zinc-50">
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
                    <div className="space-y-4">
                      <div className="rounded-xl border border-amber-400/30 bg-amber-500/[0.08] p-4 space-y-1.5">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                          <Info className="h-4 w-4" />
                          Guía extendida en preparación
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                          Las lecciones detalladas de este módulo ({nivel.nombre}) están en preparación. Ya puedes usar los enlaces rápidos de consulta abajo y pasar directo al{' '}
                          <strong>Paso 3 (Mini-Proyecto + Evaluador Gemini)</strong>, la Nota Feynman y los RAPs SENA.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {buildFallbackResources(activeSubtemaTitle, modulo.nombre).map((rec, idx) => (
                          <a
                            key={idx}
                            href={rec.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-start justify-between gap-2 rounded-xl border border-white/10 bg-zinc-950/70 p-3 transition hover:border-indigo-400/40"
                          >
                            <span className="text-xs font-medium text-zinc-200 group-hover:text-zinc-50">
                              {rec.titulo}
                            </span>
                            <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-indigo-300" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Explicit study completion + Next subtema / Step 2 */}
                  <div className="flex flex-col gap-2.5 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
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
                          ? 'Subtema estudiado ✓ (desmarcar)'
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
                          <span>Siguiente subtema →</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => goToStep('comprueba')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-zinc-800 px-3.5 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-indigo-400/45 hover:bg-indigo-500/20 cursor-pointer"
                      >
                        <span>Ir a Comprueba</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* =======================================================
                PASO 2 — COMPRUEBA (Mini-Quiz práctico)
                ======================================================= */}
            {activeStep === 'comprueba' && (
              <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-zinc-50 sm:text-lg">
                      Paso 2 · Mini-Quiz práctico
                    </h2>
                    <p className="text-xs text-zinc-400">
                      Escenarios reales de trabajo multimedia. Aprueba con ≥ 75% para desbloquear la insignia “Teoría validada” (puedes pasar al Mini-Proyecto cuando quieras).
                    </p>
                  </div>
                  {quizState.passed && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                      <Award className="h-4 w-4 text-emerald-300" />
                      Teoría validada ({quizState.bestScore}%)
                    </span>
                  )}
                </div>

                {quizQuestions.length > 0 ? (
                  <div className="space-y-4">
                    {quizQuestions.map((q, qIdx) => {
                      const chosen = quizState.answers?.[String(qIdx)]
                      const hasAnswered = typeof chosen === 'number'
                      const isCorrect = hasAnswered && chosen === q.correcta
                      const feedback = hasAnswered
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

                          <div className="space-y-2 sm:pl-8">
                            {q.opciones.map((opt, optIdx) => {
                              const isPicked = chosen === optIdx
                              const isRight = optIdx === q.correcta
                              let style =
                                'border-white/10 bg-zinc-900/70 text-zinc-200 hover:border-indigo-400/45 hover:bg-zinc-900'
                              if (hasAnswered) {
                                if (isPicked && isCorrect) {
                                  style = 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100'
                                } else if (isPicked && !isCorrect) {
                                  style = 'border-rose-400/60 bg-rose-500/15 text-rose-100'
                                } else if (!isCorrect && isRight) {
                                  style = 'border-emerald-400/35 bg-emerald-500/[0.08] text-emerald-200'
                                } else {
                                  style = 'border-white/[0.06] bg-zinc-950/40 text-zinc-500'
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
                                  } ${style}`}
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

                            {hasAnswered && (
                              <div
                                className={`mt-2 rounded-xl border p-3 text-xs leading-relaxed space-y-1 ${
                                  isCorrect
                                    ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100'
                                    : 'border-rose-400/30 bg-rose-500/10 text-rose-100'
                                }`}
                              >
                                <p className="font-semibold">
                                  {isCorrect ? '¡Correcto!' : 'Revisa este criterio:'}
                                </p>
                                <p>
                                  <RichText text={feedback} />
                                </p>
                                {!isCorrect && (
                                  <p className="pt-1 text-emerald-200">
                                    <strong>Clave correcta:</strong>{' '}
                                    <RichText text={q.explicacionCorrecta} />
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })}

                    <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-zinc-950/80 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold text-zinc-100 sm:text-sm">
                          {quizState.submitted
                            ? `Puntaje: ${quizState.score}% (${correctCount}/${quizQuestions.length})`
                            : `Respondidas: ${answeredCount}/${quizQuestions.length}`}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {quizState.submitted
                            ? quizState.score >= 75
                              ? '¡Insignia "Teoría validada" desbloqueada! Ahora ponlo a prueba en el Mini-Proyecto.'
                              : 'Puedes reintentar el quiz o pasar directo a construir el Mini-Proyecto.'
                            : 'Responde todas las preguntas para registrar tu puntaje.'}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {!quizState.submitted ? (
                          <button
                            type="button"
                            disabled={answeredCount < quizQuestions.length}
                            onClick={handleSubmitQuiz}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/45 bg-indigo-500/20 px-4 py-2 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/30 disabled:opacity-45 cursor-pointer"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Finalizar y calcular puntaje</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onResetQuiz(modulo.id)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800 cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span>Reintentar quiz</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-amber-400/30 bg-amber-500/[0.08] p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                      <Info className="h-4 w-4" />
                      Guía extendida en preparación
                    </div>
                    <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                      El mini-quiz de este módulo aún está en preparación, pero ya puedes construir tu entrega y evaluarla con Gemini en el Paso 3.
                    </p>
                  </div>
                )}

                <div className="flex justify-end border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => goToStep('construye')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/45 bg-indigo-500/20 px-4 py-2.5 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/30 cursor-pointer"
                  >
                    <span>Ir al Paso 3: Construye y evalúa con Gemini</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* =======================================================
                PASO 3 — CONSTRUYE Y EVALÚA CON GEMINI
                ======================================================= */}
            {activeStep === 'construye' && (
              <div className="space-y-5">
                <GeminiProjectLab
                  modulo={modulo}
                  nivel={nivel}
                  miniProyecto={learning.miniProyecto}
                  linkedCompetencias={linkedCompetencias}
                  retoState={retoState}
                  isPromoted={isPromoted}
                  onToggleRubricCheck={onToggleRetoCriterio}
                  onUpdateReto={onUpdateReto}
                  onRecordIteration={onRecordIteration}
                  onApplySuggested={onApplySuggested}
                  onPromoteToPortfolio={onPromoteToPortfolio}
                  onNotify={onNotify}
                  RichText={RichText}
                />

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => goToStep('consolida')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-zinc-800 px-4 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-indigo-400/45 hover:bg-indigo-500/20 cursor-pointer"
                  >
                    <span>Ir al Paso 4: Consolida y avanza</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* =======================================================
                PASO 4 — CONSOLIDA Y AVANZA (Nota Feynman + Base SENA)
                ======================================================= */}
            {activeStep === 'consolida' && (
              <div className="space-y-5">
                {/* Compact summary of studied subtemas & mini-project */}
                <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3.5">
                    <div className="space-y-1">
                      <h2 className="text-base font-bold text-zinc-50 sm:text-lg">
                        Paso 4 · Nota Feynman (cierre y síntesis)
                      </h2>
                      <p className="text-xs text-zinc-400">
                        Sintetiza con tus propias palabras lo que estudiaste y construiste en este módulo.
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        saveState === 'saved'
                          ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                          : saveState === 'saving'
                            ? 'border-indigo-400/30 bg-indigo-500/10 text-indigo-300'
                            : 'border-white/10 bg-zinc-950 text-zinc-400'
                      }`}
                    >
                      {saveState === 'saved' && <CheckCircle2 className="h-3 w-3 animate-check-pop" />}
                      {saveState === 'saving'
                        ? 'Guardando...'
                        : saveState === 'saved'
                          ? 'Guardado'
                          : 'Autoguardado activo'}
                    </span>
                  </div>

                  {/* Summary chips */}
                  <div className="rounded-xl border border-white/10 bg-zinc-950/65 p-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold uppercase tracking-wider text-zinc-400">
                        Resumen de lo visto ({subDone}/{subtemas.length} subtemas)
                      </span>
                      <span className="font-mono text-zinc-400">
                        Mini-proyecto:{' '}
                        <strong className="text-zinc-200">
                          {bestGeminiScore !== null
                            ? `${bestGeminiScore}/100 (${iterations.length} intento${iterations.length > 1 ? 's' : ''})`
                            : retoState.completed
                              ? 'Completado'
                              : 'Sin evaluar aún'}
                        </strong>
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {subtemas.map((subTitle, idx) => {
                        const studied = Boolean(modState.subtemas_completados?.[String(idx)])
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setActiveSubtemaIdx(idx)
                              goToStep('aprende')
                            }}
                            data-tooltip="Volver a revisar este subtema"
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition cursor-pointer ${
                              studied
                                ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                                : 'border-white/10 bg-zinc-900 text-zinc-400 hover:text-zinc-200'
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

                  <div className="space-y-1.5">
                    <label htmlFor="feynman-note-input" className="block text-xs font-medium text-zinc-300">
                      Tu Nota Feynman
                    </label>
                    <textarea
                      id="feynman-note-input"
                      rows={6}
                      value={modState.nota_feynman}
                      onChange={(e) => handleFeynmanChange(e.target.value)}
                      placeholder={`Explica "${modulo.nombre}" sin copiar definiciones: ¿qué problema resuelve, cómo lo aplicaste en tu mini-proyecto y qué te llevas para un proyecto real?`}
                      className="w-full rounded-xl border border-white/10 bg-zinc-950/80 p-3.5 text-sm leading-relaxed text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-indigo-400/60"
                    />
                  </div>
                </div>

                {/* Base SENA vinculada (sena_refs) */}
                <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Link2 className="h-4 w-4 text-emerald-400" />
                      <h3 className="text-sm font-bold text-zinc-100">
                        Base SENA vinculada ({totalLinkedRaps} RAPs)
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSenaHelpOpen((o) => !o)}
                      aria-expanded={senaHelpOpen}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 text-[11px] font-medium text-indigo-200 transition hover:bg-indigo-500/20 cursor-pointer"
                    >
                      <Info className="h-3.5 w-3.5" />
                      <span>¿Oficial vs Dominio práctico?</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          senaHelpOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {senaHelpOpen && (
                    <div className="rounded-xl border border-indigo-400/25 bg-indigo-500/[0.08] p-3.5 text-xs leading-relaxed text-zinc-200">
                      <strong className="text-emerald-300">Aprobado oficial SENA</strong> = nota académica ya aprobada en tu tecnólogo.{' '}
                      <strong className="text-indigo-200">
                        Dominio práctico real (Por reforzar / Intermedio / Dominado)
                      </strong>{' '}
                      mide qué tan seguro te sientes hoy para aplicarlo en un proyecto o empleo real.
                    </div>
                  )}

                  {linkedCompetencias.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-white/15 bg-zinc-950/60 p-5 text-center space-y-2">
                      <p className="text-xs font-semibold text-zinc-200">
                        Sin RAPs directos del SENA en este módulo
                      </p>
                      <p className="text-xs text-zinc-400">
                        Este módulo fortalece competencias nuevas de Ingeniería Multimedia (UNAD) o prácticas clave de la industria.
                      </p>
                      <button
                        type="button"
                        onClick={onOpenSenaTab}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-emerald-400/40 cursor-pointer"
                      >
                        <span>Explorar los 60 RAPs en Base SENA</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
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
                            <div className="border-b border-white/10 bg-zinc-900/70 px-3.5 py-2.5 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-xs font-semibold text-emerald-300">
                                  {comp.id}
                                </span>
                                <span
                                  className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${catInfo.cls}`}
                                >
                                  {catInfo.label}
                                </span>
                              </div>
                              <p className="text-xs text-zinc-200">{comp.competencia}</p>
                            </div>

                            <div className="divide-y divide-white/[0.06]">
                              {comp.raps.map((rap) => {
                                const nivelReal = progress.senaRaps[rap.id] || rap.nivel_real
                                const isApproved = rap.estado_oficial === 'APROBADO'
                                return (
                                  <div
                                    key={rap.id}
                                    className="flex flex-col gap-2.5 p-3.5 lg:flex-row lg:items-center lg:justify-between"
                                  >
                                    <div className="min-w-0 flex-1 space-y-1">
                                      <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="font-mono text-[11px] text-zinc-400">
                                          {rap.id}
                                        </span>
                                        <span
                                          data-tooltip={
                                            isApproved
                                              ? 'Nota académica ya aprobada oficialmente en el SENA'
                                              : 'Pendiente de evaluación oficial en el SENA'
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
                                      <p className="text-xs leading-relaxed text-zinc-300">
                                        {rap.descripcion}
                                      </p>
                                    </div>

                                    <div className="flex items-center gap-1.5 shrink-0 lg:w-64">
                                      {RAP_LEVELS.map((lvl) => {
                                        const cfg = RAP_LEVEL_CONFIG[lvl]
                                        const active = nivelReal === lvl
                                        return (
                                          <button
                                            key={lvl}
                                            type="button"
                                            onClick={() => onSetRapNivelReal(rap.id, lvl)}
                                            className={`flex-1 rounded-lg border px-2 py-1.5 text-[10px] font-medium transition cursor-pointer ${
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
                </div>

                {/* Level Closing Card when on last module of a level */}
                {navInfo.isLastInLevel && (
                  <div className="rounded-2xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/12 via-zinc-900/90 to-indigo-500/10 p-5 space-y-3">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/20 text-emerald-300">
                          <Trophy className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                            {navInfo.isLevelComplete
                              ? `¡Nivel ${nivel.id} completado al 100%!`
                              : `Cierre del Nivel ${nivel.id} (${navInfo.levelDominados}/${navInfo.levelTotal} dominados)`}
                          </span>
                          <h3 className="text-sm font-bold text-zinc-50 sm:text-base">
                            Último módulo de {nivel.nombre}
                          </h3>
                          <p className="text-xs text-zinc-300">
                            {navInfo.nextLevelObj
                              ? `Siguiente etapa: ${navInfo.nextLevelObj.nombre}.`
                              : '¡Llegaste al cierre completo de la Ruta Multimedia Senior!'}
                          </p>
                        </div>
                      </div>

                      {navInfo.nextLevelFirst && (
                        <button
                          type="button"
                          onClick={() => onNavigateModule(navInfo.nextLevelFirst)}
                          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/20 px-4 py-2.5 text-xs font-bold text-emerald-100 transition hover:bg-emerald-500/30 cursor-pointer"
                        >
                          <span>Avanzar al Nivel {navInfo.nextLevelObj.id} →</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sticky Footer: Continuous Navigation between Modules & Levels */}
        <footer className="shrink-0 border-t border-white/10 bg-zinc-950/95 px-4 py-3 sm:px-6 backdrop-blur-xl">
          <div
            className={`flex items-center justify-between gap-2 ${
              focusMode ? 'mx-auto max-w-5xl' : ''
            }`}
          >
            {navInfo.prev ? (
              <button
                type="button"
                onClick={() =>
                  onNavigateModule({ modulo: navInfo.prev.modulo, nivel: navInfo.prev.nivel })
                }
                data-tooltip={`Módulo anterior: ${navInfo.prev.modulo.nombre}`}
                className="inline-flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-indigo-400/40 hover:text-zinc-50 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  <span className="hidden sm:inline">Módulo anterior · </span>
                  {navInfo.prev.modulo.codigo}
                </span>
              </button>
            ) : (
              <span className="text-[11px] text-zinc-600">Inicio de la Ruta</span>
            )}

            <span className="hidden font-mono text-[11px] text-zinc-500 tabular-nums md:inline">
              Módulo {navInfo.globalPosition} de {navInfo.globalTotal}
            </span>

            {navInfo.next ? (
              <button
                type="button"
                onClick={() =>
                  onNavigateModule({ modulo: navInfo.next.modulo, nivel: navInfo.next.nivel })
                }
                data-tooltip={`Siguiente: ${navInfo.next.modulo.nombre}`}
                className="inline-flex min-w-0 items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-3.5 py-2 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/25 cursor-pointer"
              >
                <span className="truncate">
                  {navInfo.next.nivel.id !== nivel.id
                    ? `Avanzar al Nivel ${navInfo.next.nivel.id}`
                    : 'Siguiente módulo'}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-100 transition hover:bg-emerald-500/25 cursor-pointer"
              >
                <span>Finalizar ruta</span>
                <Check className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </footer>
      </div>
    </div>
  )
}
