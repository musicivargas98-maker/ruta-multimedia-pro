import { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  FolderGit2,
  Globe,
  History,
  ImagePlus,
  Loader2,
  Sparkles,
  Target,
  Trash2,
  Wrench,
  XCircle,
} from 'lucide-react'
import {
  MAX_EVAL_IMAGES,
  buildFallbackGeminiPrompt,
  compressImageFile,
  createPortfolioThumbnail,
  verdictToModuleEstado,
  verdictToRapLevel,
} from '../utils/evaluation'
import { MODULE_STATUS_CONFIG, RAP_LEVEL_CONFIG } from '../utils/styles'

const RUBRIC_BADGE = {
  cumple: {
    label: 'Cumple',
    cls: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
  },
  parcial: {
    label: 'Parcial',
    cls: 'border-amber-400/35 bg-amber-500/15 text-amber-300',
  },
  falta: {
    label: 'Falta',
    cls: 'border-rose-400/35 bg-rose-500/15 text-rose-300',
  },
}

const VERDICT_BADGE = {
  Dominado: {
    cls: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
    ring: 'text-emerald-300 border-emerald-400/45 bg-emerald-500/15',
  },
  Reforzando: {
    cls: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
    ring: 'text-amber-300 border-amber-400/45 bg-amber-500/15',
  },
  'Necesita base': {
    cls: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
    ring: 'text-rose-300 border-rose-400/45 bg-rose-500/15',
  },
}

function formatDate(iso) {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleString('es-CO', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return iso.slice(0, 10)
  }
}

export function GeminiProjectLab({
  modulo,
  nivel,
  miniProyecto,
  linkedCompetencias,
  retoState,
  isPromoted,
  onToggleRubricCheck,
  onUpdateReto,
  onRecordIteration,
  onApplySuggested,
  onPromoteToPortfolio,
  onNotify,
  RichText,
}) {
  const fileInputRef = useRef(null)
  const [images, setImages] = useState([])
  const [imgProcessing, setImgProcessing] = useState(false)
  const [evaluating, setEvaluating] = useState(false)
  const [evalError, setEvalError] = useState(null)
  const [promptCopied, setPromptCopied] = useState(false)
  const [upgradeLinkedRaps, setUpgradeLinkedRaps] = useState(true)
  const [selectedIterId, setSelectedIterId] = useState(null)
  const [historyOpen, setHistoryOpen] = useState(false)

  // Reset transient images & error when switching modules
  useEffect(() => {
    setImages([])
    setEvalError(null)
    setPromptCopied(false)
    setSelectedIterId(null)
    setHistoryOpen(false)
  }, [modulo.id])

  const iterations = Array.isArray(retoState?.iterations) ? retoState.iterations : []
  const latestIteration = iterations.length > 0 ? iterations[iterations.length - 1] : null
  const activeFeedback =
    (selectedIterId && iterations.find((it) => it.id === selectedIterId)) || latestIteration

  const rubrica = miniProyecto?.rubrica || []
  const checkedCount = rubrica.filter((_, idx) => Boolean(retoState?.checklist?.[String(idx)])).length
  const linkedRapIds = linkedCompetencias.flatMap((c) => c.raps.map((r) => r.id))

  const handleImageFiles = async (fileList) => {
    const incoming = Array.from(fileList || [])
    if (incoming.length === 0) return

    const remainingSlots = MAX_EVAL_IMAGES - images.length
    if (remainingSlots <= 0) {
      onNotify?.({ ok: false, message: `Máximo ${MAX_EVAL_IMAGES} capturas por evaluación.` })
      return
    }

    setImgProcessing(true)
    setEvalError(null)
    try {
      const processed = []
      for (const file of incoming.slice(0, remainingSlots)) {
        const compressed = await compressImageFile(file)
        processed.push(compressed)
      }
      setImages((prev) => [...prev, ...processed].slice(0, MAX_EVAL_IMAGES))
    } catch (err) {
      setEvalError({
        type: 'IMAGE_ERROR',
        message: err?.message || 'No se pudo comprimir la imagen seleccionada.',
      })
    } finally {
      setImgProcessing(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const removeImage = (id) => {
    setImages((prev) => prev.filter((img) => img.id !== id))
  }

  const handleEvaluateWithGemini = async () => {
    const submissionUrl = (retoState?.url || '').trim()
    const submissionText = (retoState?.notas || '').trim()

    if (!submissionUrl && !submissionText && images.length === 0) {
      setEvalError({
        type: 'EMPTY_SUBMISSION',
        message:
          'Agrega al menos tu explicación/código, la URL de tu proyecto o 1 captura antes de evaluar con Gemini.',
      })
      return
    }

    setEvaluating(true)
    setEvalError(null)

    try {
      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          moduleId: modulo.id,
          moduleName: modulo.nombre,
          moduleCode: modulo.codigo,
          moduleOrigin: modulo.origen,
          levelName: nivel.nombre,
          miniProject: {
            titulo: miniProyecto.titulo,
            escenario: miniProyecto.escenario,
            retoBase: miniProyecto.retoBase,
            plusIndustria: miniProyecto.plusIndustria,
            aporteAlPortafolio: miniProyecto.aporteAlPortafolio,
            entregable: miniProyecto.entregable,
            herramientas: miniProyecto.herramientas,
            rubrica,
          },
          senaRaps: linkedCompetencias.flatMap((c) =>
            c.raps.map((r) => ({
              id: r.id,
              estado_oficial: r.estado_oficial,
              descripcion: r.descripcion,
            }))
          ),
          submissionUrl,
          submissionText,
          images: images.map((img) => ({
            mimeType: img.mimeType,
            data: img.data,
          })),
        }),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok || !data) {
        setEvalError({
          type: data?.error || 'EVALUATION_ERROR',
          message:
            data?.message ||
            (response.status === 404
              ? 'El endpoint /api/evaluate no está disponible en este servidor local. Usa "Copiar prompt de evaluación para Gemini" o despliega en Vercel con GEMINI_API_KEY.'
              : `No se pudo evaluar con Gemini (HTTP ${response.status}). Tu texto y capturas siguen intactos.`),
        })
        return
      }

      const saved = onRecordIteration(modulo.id, {
        ...data,
        url: submissionUrl,
        notesPreview: submissionText,
        imageCount: images.length,
      })

      if (saved?.id) setSelectedIterId(saved.id)
      onNotify?.({
        ok: true,
        celebration: data.score >= 80,
        message: `Evaluación Gemini lista: ${data.score}/100 (${data.verdict}).`,
      })
    } catch {
      setEvalError({
        type: 'NETWORK_ERROR',
        message:
          'No hubo conexión con /api/evaluate. Tu entrega y capturas se conservan intactas; puedes reintentar o usar "Copiar prompt de evaluación para Gemini".',
      })
    } finally {
      setEvaluating(false)
    }
  }

  const handleCopyPrompt = async () => {
    const promptText = buildFallbackGeminiPrompt({
      modulo,
      nivel,
      miniProyecto,
      linkedCompetencias,
      submissionUrl: retoState?.url || '',
      submissionText: retoState?.notas || '',
      imageCount: images.length,
    })

    try {
      await navigator.clipboard.writeText(promptText)
      setPromptCopied(true)
      onNotify?.({
        ok: true,
        message: 'Prompt de evaluación copiado al portapapeles. Pégalo en gemini.google.com.',
      })
    } catch {
      // Fallback textarea copy
      const ta = document.createElement('textarea')
      ta.value = promptText
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setPromptCopied(true)
      onNotify?.({
        ok: true,
        message: 'Prompt de evaluación copiado al portapapeles.',
      })
    }
  }

  const handleApplySuggestedState = () => {
    if (!activeFeedback) return
    const suggestedEstado = verdictToModuleEstado(activeFeedback.verdict, activeFeedback.score)
    const suggestedRap = verdictToRapLevel(activeFeedback.verdict, activeFeedback.score)
    const { upgradedRapsCount } = onApplySuggested(modulo.id, {
      estado: suggestedEstado,
      rapIds: upgradeLinkedRaps ? linkedRapIds : [],
      rapLevel: upgradeLinkedRaps ? suggestedRap : null,
    })
    const estadoLabel = MODULE_STATUS_CONFIG[suggestedEstado]?.label || suggestedEstado
    const rapMsg =
      upgradedRapsCount > 0
        ? ` y se actualizaron ${upgradedRapsCount} RAP(s) SENA a ${RAP_LEVEL_CONFIG[suggestedRap]?.label}.`
        : '.'
    onNotify?.({
      ok: true,
      celebration: suggestedEstado === 'dominado',
      message: `Estado del módulo actualizado a "${estadoLabel}"${rapMsg}`,
    })
  }

  const handlePromote = async () => {
    if (!activeFeedback) return
    const draft = activeFeedback.portfolioDraft || {}
    const thumbs = []
    for (const img of images.slice(0, 2)) {
      const thumb = await createPortfolioThumbnail(img.previewUrl)
      if (thumb) thumbs.push(thumb)
    }

    onPromoteToPortfolio({
      moduleId: modulo.id,
      moduleName: modulo.nombre,
      moduleCode: modulo.codigo,
      nivelId: nivel.id,
      title: draft.title || miniProyecto.titulo,
      problem: draft.problem || miniProyecto.escenario || '',
      solution:
        draft.solution ||
        activeFeedback.summary ||
        miniProyecto.retoBase ||
        '',
      toolsUsed:
        Array.isArray(draft.toolsUsed) && draft.toolsUsed.length > 0
          ? draft.toolsUsed
          : miniProyecto.herramientas || [],
      keyTakeaway:
        draft.keyTakeaway ||
        activeFeedback.nextStep ||
        miniProyecto.aporteAlPortafolio ||
        '',
      aporteAlPortafolio: miniProyecto.aporteAlPortafolio || '',
      url: (retoState?.url || activeFeedback.url || '').trim(),
      screenshots: thumbs,
      score: activeFeedback.score,
    })
    onNotify?.({
      ok: true,
      celebration: true,
      message: `Caso de Estudio "${draft.title || miniProyecto.titulo}" guardado en tu Portafolio (editable y exportable a Markdown).`,
    })
  }

  const verdictStyle =
    (activeFeedback && VERDICT_BADGE[activeFeedback.verdict]) || VERDICT_BADGE.Reforzando

  return (
    <div className="space-y-5">
      {/* Mini-Project Brief Card */}
      <div className="rounded-2xl border border-indigo-400/25 bg-indigo-500/[0.06] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
              <Target className="h-3.5 w-3.5" />
              <span>Mini-Proyecto práctico</span>
              <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-zinc-950/80 px-2 py-0.5 font-mono text-[10px] font-medium normal-case text-zinc-300">
                <Clock className="h-3 w-3" />
                {miniProyecto.tiempoEstimado}
              </span>
            </div>
            <h2 className="text-base font-bold text-zinc-50 sm:text-lg">{miniProyecto.titulo}</h2>
          </div>

          {miniProyecto.herramientas?.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {miniProyecto.herramientas.map((tool, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-zinc-950/80 px-2 py-0.5 text-[11px] text-zinc-300"
                >
                  <Wrench className="h-2.5 w-2.5 text-zinc-500" />
                  {tool}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-3">
            {/* 3 Explicit Pillars: Reto Base (UNAD) + Plus Industria + Aporte al Portafolio */}
            <div className="space-y-2">
              {miniProyecto.retoBase && (
                <div className="rounded-xl border border-white/10 bg-zinc-950/75 p-3 text-xs leading-relaxed text-zinc-200">
                  <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
                    Reto base (UNAD)
                  </span>
                  <RichText text={miniProyecto.retoBase} />
                </div>
              )}

              {miniProyecto.plusIndustria && (
                <div className="rounded-xl border border-cyan-400/20 bg-cyan-500/[0.06] p-3 text-xs leading-relaxed text-zinc-200">
                  <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                    Plus de industria (estándar profesional)
                  </span>
                  <RichText text={miniProyecto.plusIndustria} />
                </div>
              )}

              {miniProyecto.aporteAlPortafolio && (
                <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] p-3 text-xs leading-relaxed text-zinc-200">
                  <span className="mb-0.5 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    <FolderGit2 className="h-3 w-3" />
                    Aporte al Proyecto Integrador del Nivel {nivel.id}
                  </span>
                  <RichText text={miniProyecto.aporteAlPortafolio} />
                </div>
              )}
            </div>

            <div className="space-y-1 text-xs leading-relaxed text-zinc-300">
              {miniProyecto.escenario && (
                <p>
                  <strong className="text-zinc-100">Escenario real:</strong>{' '}
                  <RichText text={miniProyecto.escenario} />
                </p>
              )}
              <p>
                <strong className="text-zinc-100">Entregable exacto:</strong>{' '}
                <RichText text={miniProyecto.entregable} />
              </p>
            </div>

            {miniProyecto.pasos?.length > 0 && (
              <ol className="space-y-1.5 pt-1">
                {miniProyecto.pasos.map((paso, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                  >
                    <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded bg-zinc-900 font-mono text-[10px] font-semibold text-indigo-300 border border-white/10">
                      {idx + 1}
                    </span>
                    <span>
                      <RichText text={paso} />
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {/* 3-Criterion Pre-check Rubric */}
          <div className="lg:col-span-5 rounded-xl border border-white/10 bg-zinc-950/75 p-3.5 space-y-2.5 h-fit">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                Rúbrica de evaluación (3 criterios)
              </span>
              <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                {checkedCount}/{rubrica.length}
              </span>
            </div>
            <p className="text-[11px] text-zinc-500">
              Autoverifica antes de enviar a Gemini:
            </p>
            <div className="space-y-2">
              {rubrica.map((criterio, idx) => {
                const checked = Boolean(retoState?.checklist?.[String(idx)])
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
                      onChange={() => onToggleRubricCheck(modulo.id, idx)}
                      className="sr-only"
                    />
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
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
                      <RichText text={criterio} />
                    </span>
                  </label>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Multimodal Submission Box */}
      <div className="rounded-2xl border border-white/10 bg-zinc-950/70 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Caja de entrega multimodal
            </h3>
            <p className="text-[11px] text-zinc-400">
              Combina enlace, texto/código y hasta 2 capturas visuales (compresión automática ≤ 1280px).
            </p>
          </div>
          {isPromoted && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
              <FolderGit2 className="h-3 w-3" />
              En mi Portafolio
            </span>
          )}
        </div>

        {/* Project URL (optional) */}
        <div className="space-y-1.5">
          <label htmlFor="lab-url-input" className="block text-xs font-medium text-zinc-300">
            URL del proyecto (GitHub, Vercel, Figma, Drive, Behance, CodePen — opcional)
          </label>
          <div className="relative">
            <Globe className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              id="lab-url-input"
              type="url"
              value={retoState?.url || ''}
              onChange={(e) => onUpdateReto(modulo.id, { url: e.target.value })}
              placeholder="https://github.com/tu-usuario/mini-proyecto"
              className="w-full rounded-xl border border-white/10 bg-zinc-900/90 py-2.5 pl-9 pr-3 text-xs text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-indigo-400/60"
            />
          </div>
        </div>

        {/* Solution / Code / Technical Decisions */}
        <div className="space-y-1.5">
          <label htmlFor="lab-solution-input" className="block text-xs font-medium text-zinc-300">
            Tu solución, brief, código o explicación de decisiones técnicas
          </label>
          <textarea
            id="lab-solution-input"
            rows={6}
            value={retoState?.notas || ''}
            onChange={(e) => onUpdateReto(modulo.id, { notas: e.target.value })}
            placeholder="Pega aquí tu brief, código, tabla de verdad, guion o explica qué construiste, qué decisiones tomaste y cómo resolviste cada criterio de la rúbrica..."
            className="w-full rounded-xl border border-white/10 bg-zinc-900/80 p-3.5 text-xs leading-relaxed text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-indigo-400/60 sm:text-sm"
          />
        </div>

        {/* Optional Visual Screenshots Upload (up to 2, Canvas compressed) */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-zinc-300">
              Capturas del trabajo (opcional, máx. {MAX_EVAL_IMAGES} · PNG/JPG/WEBP)
            </span>
            <button
              type="button"
              disabled={imgProcessing || images.length >= MAX_EVAL_IMAGES}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-indigo-400/40 hover:text-zinc-50 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              {imgProcessing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <ImagePlus className="h-3.5 w-3.5" />
              )}
              <span>
                {images.length >= MAX_EVAL_IMAGES
                  ? 'Máximo 2 imágenes'
                  : `Adjuntar captura (${images.length}/${MAX_EVAL_IMAGES})`}
              </span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              onChange={(e) => handleImageFiles(e.target.files)}
              className="hidden"
            />
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {images.map((img) => (
                <div
                  key={img.id}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-zinc-900/80"
                >
                  <img
                    src={img.previewUrl}
                    alt={`Vista previa: ${img.name}`}
                    className="h-36 w-full object-cover"
                  />
                  <div className="flex items-center justify-between gap-2 border-t border-white/10 px-3 py-2 text-[11px]">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-zinc-200">{img.name}</p>
                      <p className="font-mono text-[10px] text-zinc-500">
                        {img.width}×{img.height} · JPEG ~{img.sizeKB} KB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImage(img.id)}
                      aria-label={`Quitar imagen ${img.name}`}
                      data-tooltip="Quitar captura"
                      className="rounded-lg border border-white/10 bg-zinc-950 p-1.5 text-zinc-400 transition hover:border-rose-400/40 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Evaluation Error Banner (never clears user input) */}
        {evalError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-100"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <div className="space-y-1.5">
              <p className="font-semibold text-amber-200">
                {evalError.type === 'MISSING_API_KEY'
                  ? 'Evaluación directa pendiente de clave en Vercel'
                  : 'No se pudo completar la evaluación directa'}
              </p>
              <p>{evalError.message}</p>
            </div>
          </div>
        )}

        {/* Primary & Fallback Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={evaluating || imgProcessing}
            onClick={handleEvaluateWithGemini}
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/50 bg-indigo-500/20 px-4 py-2.5 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/30 disabled:opacity-50 cursor-pointer"
          >
            {evaluating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            <span>{evaluating ? 'Evaluando con Gemini...' : 'Evaluar entrega con Gemini'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyPrompt}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-zinc-800 cursor-pointer"
          >
            {promptCopied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-zinc-400" />
            )}
            <span>
              {promptCopied ? 'Prompt copiado ✓' : 'Copiar prompt de evaluación para Gemini'}
            </span>
          </button>

          <a
            href="https://gemini.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            data-tooltip="Abre Gemini en una pestaña nueva para pegar tu prompt"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950 px-3 py-2.5 text-xs font-medium text-zinc-400 transition hover:border-indigo-400/35 hover:text-indigo-200"
          >
            <span>Abrir gemini.google.com</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Gemini Feedback Card */}
      {activeFeedback && (
        <div className="rounded-2xl border border-white/15 bg-zinc-900/90 p-4 sm:p-5 space-y-5 shadow-lg">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <div
                className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border font-mono ${verdictStyle.ring}`}
              >
                <span className="text-xl font-bold leading-none tabular-nums">
                  {activeFeedback.score}
                </span>
                <span className="mt-0.5 text-[10px] opacity-80">/100</span>
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${verdictStyle.cls}`}
                  >
                    <Award className="h-3 w-3" />
                    {activeFeedback.verdict}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    Intento #{activeFeedback.attemptNumber} · {formatDate(activeFeedback.createdAt)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                  {activeFeedback.summary}
                </p>
              </div>
            </div>
          </div>

          {/* Rubric Breakdown (3 criteria) */}
          {activeFeedback.rubricBreakdown?.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Desglose por criterio de rúbrica
              </h4>
              <div className="space-y-2">
                {activeFeedback.rubricBreakdown.map((item, idx) => {
                  const badge = RUBRIC_BADGE[item.status] || RUBRIC_BADGE.parcial
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-zinc-950/70 p-3 space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-zinc-100">{item.criterion}</p>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badge.cls}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-zinc-400">{item.comment}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Strengths + Improvements */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] p-3.5 space-y-2">
              <h4 className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Lo que hiciste bien
              </h4>
              <ul className="space-y-1.5 text-xs leading-relaxed text-zinc-200">
                {(activeFeedback.strengths || []).map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-amber-400/20 bg-amber-500/[0.06] p-3.5 space-y-2">
              <h4 className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                <XCircle className="h-3.5 w-3.5" />
                Qué mejorar en tu siguiente iteración
              </h4>
              <ol className="space-y-1.5 text-xs leading-relaxed text-zinc-200">
                {(activeFeedback.improvements || []).slice(0, 3).map((imp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono text-[11px] font-semibold text-amber-300">
                      {i + 1}.
                    </span>
                    <span>{imp}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Next professional step */}
          {activeFeedback.nextStep && (
            <div className="rounded-xl border border-indigo-400/25 bg-indigo-500/[0.08] p-3.5 text-xs leading-relaxed text-zinc-200">
              <strong className="text-indigo-200">Siguiente paso profesional: </strong>
              {activeFeedback.nextStep}
            </div>
          )}

          {/* Auto-generated Case Study Preview when score >= 80 */}
          {activeFeedback.score >= 80 && activeFeedback.portfolioDraft && (
            <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/[0.07] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                  <FolderGit2 className="h-3.5 w-3.5" />
                  Borrador de Caso de Estudio listo para Portafolio
                </span>
                <span className="text-[10px] text-emerald-200/80">
                  Editable y exportable a Markdown al promover
                </span>
              </div>
              <p className="text-xs font-bold text-zinc-50">{activeFeedback.portfolioDraft.title}</p>
              <p className="text-xs text-zinc-300">
                <strong className="text-zinc-100">Problema:</strong> {activeFeedback.portfolioDraft.problem}
              </p>
              <p className="text-xs text-zinc-300">
                <strong className="text-zinc-100">Solución:</strong> {activeFeedback.portfolioDraft.solution}
              </p>
              <p className="text-xs text-zinc-300">
                <strong className="text-zinc-100">Aprendizaje clave:</strong>{' '}
                {activeFeedback.portfolioDraft.keyTakeaway}
              </p>
            </div>
          )}

          {/* Apply suggested status + Promote to Portfolio (>= 80) */}
          <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleApplySuggestedState}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/45 bg-indigo-500/20 px-4 py-2 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/30 cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" />
                <span>
                  Aplicar estado sugerido (
                  {MODULE_STATUS_CONFIG[
                    verdictToModuleEstado(activeFeedback.verdict, activeFeedback.score)
                  ]?.label}
                  )
                </span>
              </button>

              {linkedRapIds.length > 0 && (
                <label className="flex items-center gap-2 text-[11px] text-zinc-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={upgradeLinkedRaps}
                    onChange={(e) => setUpgradeLinkedRaps(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-indigo-500"
                  />
                  <span>
                    También subir {linkedRapIds.length} RAP(s) SENA vinculados a{' '}
                    <strong className="text-zinc-200">
                      {
                        RAP_LEVEL_CONFIG[
                          verdictToRapLevel(activeFeedback.verdict, activeFeedback.score)
                        ]?.label
                      }
                    </strong>
                  </span>
                </label>
              )}
            </div>

            {activeFeedback.score >= 80 && (
              <button
                type="button"
                onClick={handlePromote}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/20 px-4 py-2.5 text-xs font-bold text-emerald-100 transition hover:bg-emerald-500/30 cursor-pointer"
              >
                <FolderGit2 className="h-4 w-4" />
                <span>{isPromoted ? 'Actualizar en mi Portafolio' : 'Promover a mi Portafolio'}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Iterations History */}
      {iterations.length > 0 && (
        <div className="rounded-2xl border border-white/10 bg-zinc-950/60 overflow-hidden">
          <button
            type="button"
            onClick={() => setHistoryOpen((o) => !o)}
            aria-expanded={historyOpen}
            className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.03] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <History className="h-4 w-4 text-indigo-300" />
              Historial de iteraciones ({iterations.length})
            </span>
            <ChevronDown
              className={`h-4 w-4 text-zinc-400 transition-transform duration-200 ${
                historyOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {historyOpen && (
            <div className="divide-y divide-white/[0.06] border-t border-white/10">
              {[...iterations].reverse().map((it) => {
                const isSelected = activeFeedback?.id === it.id
                const vBadge = VERDICT_BADGE[it.verdict] || VERDICT_BADGE.Reforzando
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => setSelectedIterId(it.id)}
                    className={`flex w-full flex-col gap-1.5 px-4 py-3 text-left transition sm:flex-row sm:items-center sm:justify-between cursor-pointer ${
                      isSelected ? 'bg-indigo-500/10' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-zinc-100">
                          Intento #{it.attemptNumber}
                        </span>
                        <span className="text-[11px] text-zinc-500">
                          {formatDate(it.createdAt)}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${vBadge.cls}`}
                        >
                          {it.verdict}
                        </span>
                      </div>
                      <p className="truncate text-xs text-zinc-400">{it.summary}</p>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-bold text-zinc-100 tabular-nums">
                      {it.score}/100
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
