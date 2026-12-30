import { useState, useEffect } from 'react'
import {
  Briefcase,
  ExternalLink,
  FolderGit2,
  CheckCircle2,
  Globe,
  Sparkles,
  AlertCircle,
  Save,
  Clock,
  Award,
  Trash2,
  Copy,
  Check,
  Pencil,
  Trophy,
  X,
} from 'lucide-react'
import { isValidHttpsUrl } from '../utils/styles'
import { getIntegratorProject } from '../data/learning/index'
import { buildCaseStudyMarkdown } from '../utils/evaluation'

function detectPlatform(rawUrl) {
  const lower = (rawUrl || '').trim().toLowerCase()
  if (!lower) return null
  if (lower.includes('github.com')) return 'GitHub'
  if (lower.includes('behance.net')) return 'Behance'
  if (lower.includes('vercel.app')) return 'Vercel'
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'YouTube'
  if (lower.includes('figma.com')) return 'Figma'
  if (lower.includes('dribbble.com')) return 'Dribbble'
  if (lower.includes('vimeo.com')) return 'Vimeo'
  return 'Web HTTPS'
}

function getReadinessInfo(percent, isPublished) {
  if (percent >= 80 && isPublished) {
    return {
      label: 'Listo para aplicar',
      cls: 'border-emerald-400/30 bg-emerald-500/12 text-emerald-300',
      bar: 'bg-emerald-400',
    }
  }
  if (percent >= 40 || isPublished) {
    return {
      label: 'En preparación',
      cls: 'border-amber-400/30 bg-amber-500/12 text-amber-300',
      bar: 'bg-amber-400',
    }
  }
  return {
    label: 'En construcción',
    cls: 'border-white/10 bg-zinc-800/80 text-zinc-400',
    bar: 'bg-indigo-400',
  }
}

function CaseStudyCard({ item, onUpdate, onRemove, onNotify }) {
  const [editing, setEditing] = useState(false)
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({
    title: item.title || '',
    problem: item.problem || '',
    solution: item.solution || '',
    toolsText: (item.toolsUsed || []).join(', '),
    keyTakeaway: item.keyTakeaway || '',
    url: item.url || '',
  })

  useEffect(() => {
    setForm({
      title: item.title || '',
      problem: item.problem || '',
      solution: item.solution || '',
      toolsText: (item.toolsUsed || []).join(', '),
      keyTakeaway: item.keyTakeaway || '',
      url: item.url || '',
    })
  }, [item])

  const handleSave = (e) => {
    e.preventDefault()
    const toolsUsed = form.toolsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    onUpdate?.(item.moduleId, {
      title: form.title.trim() || item.moduleName,
      problem: form.problem.trim(),
      solution: form.solution.trim(),
      toolsUsed,
      keyTakeaway: form.keyTakeaway.trim(),
      url: form.url.trim(),
    })
    setEditing(false)
    onNotify?.({ ok: true, message: `Caso de Estudio "${form.title.trim() || item.title}" actualizado.` })
  }

  const handleCopyMarkdown = async () => {
    const md = buildCaseStudyMarkdown(item)
    try {
      await navigator.clipboard.writeText(md)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = md
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
    onNotify?.({
      ok: true,
      message: 'Caso de Estudio copiado en Markdown (listo para GitHub, LinkedIn o Behance).',
    })
  }

  return (
    <article className="rounded-xl border border-white/10 bg-zinc-950/85 p-4 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded border border-emerald-400/35 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
              Gemini {item.score}/100
            </span>
            <span className="font-mono text-[10px] text-zinc-400">
              Nivel {item.nivelId} · {item.moduleCode}
            </span>
          </div>
          <h4 className="text-sm font-bold text-zinc-50">{item.title}</h4>
          <p className="text-[11px] text-zinc-500">{item.moduleName}</p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            data-tooltip="Copiar Caso de Estudio en Markdown"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 transition hover:border-indigo-400/40 hover:text-indigo-200 cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copiado' : 'Markdown'}</span>
          </button>

          <button
            type="button"
            onClick={() => setEditing((v) => !v)}
            data-tooltip={editing ? 'Cancelar edición' : 'Editar Caso de Estudio'}
            aria-label={editing ? 'Cancelar edición' : 'Editar Caso de Estudio'}
            className="rounded-lg border border-white/10 bg-zinc-900 p-1.5 text-zinc-400 transition hover:border-white/25 hover:text-zinc-100 cursor-pointer"
          >
            {editing ? <X className="h-3.5 w-3.5" /> : <Pencil className="h-3.5 w-3.5" />}
          </button>

          {onRemove && (
            <button
              type="button"
              onClick={() => onRemove(item.moduleId)}
              aria-label={`Quitar ${item.title} del Portafolio`}
              data-tooltip="Quitar del Portafolio"
              className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-rose-500/10 hover:text-rose-300 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {item.screenshots?.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {item.screenshots.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`Captura ${idx + 1} de ${item.title}`}
              className="h-28 w-full rounded-lg border border-white/10 object-cover"
            />
          ))}
        </div>
      )}

      {editing ? (
        <form onSubmit={handleSave} className="space-y-2.5 border-t border-white/10 pt-3">
          <div>
            <label className="mb-1 block text-[11px] font-medium text-zinc-400">Título del caso</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-100 outline-none focus:border-indigo-400/60"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium text-zinc-400">Problema abordado</label>
            <textarea
              rows={2}
              value={form.problem}
              onChange={(e) => setForm((f) => ({ ...f, problem: e.target.value }))}
              className="w-full rounded-lg border border-white/10 bg-zinc-900 p-2 text-xs text-zinc-100 outline-none focus:border-indigo-400/60"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium text-zinc-400">Solución implementada</label>
            <textarea
              rows={2}
              value={form.solution}
              onChange={(e) => setForm((f) => ({ ...f, solution: e.target.value }))}
              className="w-full rounded-lg border border-white/10 bg-zinc-900 p-2 text-xs text-zinc-100 outline-none focus:border-indigo-400/60"
            />
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-medium text-zinc-400">
                Herramientas (separadas por coma)
              </label>
              <input
                type="text"
                value={form.toolsText}
                onChange={(e) => setForm((f) => ({ ...f, toolsText: e.target.value }))}
                className="w-full rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-100 outline-none focus:border-indigo-400/60"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-zinc-400">Enlace HTTPS</label>
              <input
                type="url"
                value={form.url}
                onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
                placeholder="https://..."
                className="w-full rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-100 outline-none focus:border-indigo-400/60"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium text-zinc-400">Aprendizaje clave</label>
            <textarea
              rows={2}
              value={form.keyTakeaway}
              onChange={(e) => setForm((f) => ({ ...f, keyTakeaway: e.target.value }))}
              className="w-full rounded-lg border border-white/10 bg-zinc-900 p-2 text-xs text-zinc-100 outline-none focus:border-indigo-400/60"
            />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-300 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/20 px-3 py-1.5 text-xs font-semibold text-emerald-100 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Guardar cambios</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-2 border-t border-white/[0.08] pt-2.5 text-xs leading-relaxed text-zinc-300">
          {item.problem && (
            <p>
              <strong className="text-zinc-100">Problema:</strong> {item.problem}
            </p>
          )}
          {item.solution && (
            <p>
              <strong className="text-zinc-100">Solución:</strong> {item.solution}
            </p>
          )}
          {item.keyTakeaway && (
            <p>
              <strong className="text-zinc-100">Aprendizaje clave:</strong> {item.keyTakeaway}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {(item.toolsUsed || []).map((tool, idx) => (
                <span
                  key={idx}
                  className="rounded border border-white/10 bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-zinc-300"
                >
                  {tool}
                </span>
              ))}
            </div>
            {isValidHttpsUrl(item.url) && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-300 hover:text-indigo-200"
              >
                <span>Abrir proyecto</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  )
}

function PortfolioLevelCard({
  nivel,
  integrator,
  geminiApprovedCount,
  savedUrl,
  domMods,
  totalMods,
  microRetos,
  onSaveUrl,
}) {
  const [draft, setDraft] = useState(savedUrl || '')
  const [error, setError] = useState('')

  useEffect(() => {
    setDraft(savedUrl || '')
    setError('')
  }, [savedUrl])

  const trimmedDraft = draft.trim()
  const isPublished = isValidHttpsUrl(savedUrl)
  const isDirty = trimmedDraft !== (savedUrl || '').trim()
  const platform = detectPlatform(savedUrl)
  const pct = totalMods > 0 ? Math.round((domMods / totalMods) * 100) : 0
  const readiness = getReadinessInfo(pct, isPublished)

  const handleSave = (e) => {
    e.preventDefault()
    if (!trimmedDraft) {
      setError('')
      onSaveUrl(nivel.id, '', true)
      return
    }
    if (!isValidHttpsUrl(trimmedDraft)) {
      setError('Ingresa una URL válida que comience por https:// (ej. https://github.com/usuario/repo).')
      return
    }
    setError('')
    onSaveUrl(nivel.id, trimmedDraft, false)
  }

  return (
    <article className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-5 space-y-4 backdrop-blur-sm transition hover:border-white/15">
      {/* Top Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-semibold ${
              isPublished
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                : 'border-white/10 bg-zinc-950 text-zinc-300'
            }`}
          >
            N{nivel.id}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-zinc-100 sm:text-base">{nivel.nombre}</h3>
              {isPublished ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Publicado
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-800/80 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                  <Clock className="h-3 w-3" />
                  Sin entregar
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-zinc-400">{nivel.objetivo}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:flex-col sm:items-end sm:gap-1 shrink-0">
          <span className="font-mono text-xs text-zinc-300 tabular-nums">
            Avance del nivel {pct}% ({domMods}/{totalMods})
          </span>
          <div className="h-1.5 w-32 overflow-hidden rounded-full bg-zinc-800">
            <div
              className="h-full bg-emerald-400 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Deliverable & Unlocked Roles */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 rounded-xl border border-white/10 bg-zinc-950/65 p-4 space-y-3"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-indigo-300">
                <Trophy className="h-3.5 w-3.5" />
                Proyecto Integrador Estrella · Nivel {nivel.id}
              </div>
              <span className="font-mono text-[10px] text-emerald-300 tabular-nums">
                {geminiApprovedCount}/{totalMods} mini-trabajos aprobados (≥ 80)
              </span>
            </div>
            <h4 className="text-sm font-semibold text-zinc-100">
              {integrator?.titulo || nivel.entregable_portafolio.titulo}
            </h4>
            <p className="text-xs leading-relaxed text-zinc-400">
              {integrator?.descripcion || nivel.entregable_portafolio.descripcion}
            </p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800 pt-0">
              <div
                className="h-full bg-gradient-to-r from-indigo-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${totalMods > 0 ? Math.round((geminiApprovedCount / totalMods) * 100) : 0}%` }}
              />
            </div>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={`portfolio-url-${nivel.id}`}
                className="text-[11px] font-medium text-zinc-400"
              >
                URL del proyecto real (requiere https://)
              </label>
              {platform && isPublished && (
                <span className="rounded border border-white/10 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                  {platform}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Globe className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                <input
                  id={`portfolio-url-${nivel.id}`}
                  type="url"
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="https://github.com/usuario/proyecto"
                  className={`w-full rounded-xl border bg-zinc-900/90 py-2 pl-8.5 pr-3 text-xs text-zinc-100 placeholder-zinc-500 outline-none transition ${
                    error
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/10 focus:border-indigo-400/60'
                  }`}
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="submit"
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer ${
                    isDirty
                      ? 'border-indigo-400/40 bg-indigo-500/20 text-indigo-100 hover:bg-indigo-500/30'
                      : 'border-white/10 bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                  }`}
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Guardar</span>
                </button>

                {isPublished && (
                  <a
                    href={savedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-xs font-medium text-emerald-200 transition hover:bg-emerald-500/25"
                  >
                    <span>Abrir</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {error && (
              <p className="flex items-center gap-1.5 text-[11px] text-rose-300">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{error}</span>
              </p>
            )}
          </div>

          {microRetos.length > 0 && (
            <div className="border-t border-white/[0.08] pt-3 space-y-1.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Micro-retos registrados en este nivel ({microRetos.length})
              </p>
              <div className="space-y-1.5">
                {microRetos.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-zinc-900/60 px-2.5 py-1.5 text-[11px]"
                  >
                    <span className="truncate text-zinc-300">{item.nombre}</span>
                    {isValidHttpsUrl(item.url) ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 font-medium text-indigo-300 hover:text-indigo-200"
                      >
                        <span>Ver</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="shrink-0 text-[10px] text-emerald-300">Completado</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>

        {/* Unlocked Remote Roles + Readiness Indicator */}
        <div className="lg:col-span-5 rounded-xl border border-white/10 bg-zinc-950/45 p-4 flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                <Briefcase className="h-3.5 w-3.5" />
                Roles remotos desbloqueados
              </div>
              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${readiness.cls}`}>
                {readiness.label}
              </span>
            </div>

            <ul className="space-y-2">
              {nivel.roles_desbloqueados.map((role, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 rounded-lg border border-white/[0.08] bg-zinc-900/60 px-3 py-2 text-xs text-zinc-200"
                >
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                      isPublished && pct >= 80 ? 'bg-emerald-400' : 'bg-indigo-400/80'
                    }`}
                  />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1 border-t border-white/[0.06] pt-2.5">
            <div className="flex items-center justify-between text-[11px] text-zinc-400">
              <span>Preparación para estos cargos</span>
              <span className="font-mono text-zinc-200 tabular-nums">{pct}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
              <div
                className={`h-full transition-all duration-500 ${readiness.bar}`}
                style={{ width: `${Math.max(pct, isPublished ? 15 : 0)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function PortfolioView({
  niveles,
  progress,
  stats,
  onSavePortfolioUrl,
  onUpdatePromotedItem,
  onRemovePromotedItem,
  onNotify,
}) {
  const promotedItems = Array.isArray(progress.portfolioExtras) ? progress.portfolioExtras : []

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:flex-row sm:items-center sm:justify-between backdrop-blur-sm">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-zinc-100">
            Portafolio Real y Desbloqueo de Empleo Remoto
          </h2>
          <p className="text-xs text-zinc-400">
            Guarda el enlace HTTPS de cada entregable obligatorio (GitHub, Behance, Vercel, YouTube o Figma) o promueve mini-proyectos evaluados ≥ 80/100 por Gemini.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-950/90 px-3 py-2">
            <FolderGit2 className="h-4 w-4 text-emerald-400" />
            <span className="font-mono text-xs text-zinc-200 tabular-nums">
              {stats.portfolio.published}/{stats.portfolio.total} niveles
            </span>
          </div>
          {promotedItems.length > 0 && (
            <div className="flex items-center gap-1.5 rounded-xl border border-indigo-400/25 bg-indigo-500/10 px-3 py-2">
              <Award className="h-4 w-4 text-indigo-300" />
              <span className="font-mono text-xs text-indigo-200 tabular-nums">
                +{promotedItems.length} promovido{promotedItems.length > 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Promoted Gemini Case Studies Section */}
      {promotedItems.length > 0 && (
        <section className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.05] p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-emerald-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Casos de Estudio promovidos desde Gemini Lab ({promotedItems.length})
              </h3>
            </div>
            <span className="text-[11px] text-zinc-400">
              Editables y listos para copiar en Markdown a GitHub, LinkedIn o Behance
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {promotedItems.map((item) => (
              <CaseStudyCard
                key={item.id}
                item={item}
                onUpdate={onUpdatePromotedItem}
                onRemove={onRemovePromotedItem}
                onNotify={onNotify}
              />
            ))}
          </div>
        </section>
      )}

      <div className="space-y-3.5">
        {niveles.map((nivel) => {
          const savedUrl = progress.portfolioUrls[String(nivel.id)] || ''
          const totalMods = nivel.modulos.length
          const domMods = nivel.modulos.filter(
            (m) => (progress.modules[m.id]?.estado || 'pendiente') === 'dominado'
          ).length
          const levelStats = stats.levels.find((l) => l.id === nivel.id)
          const integrator = getIntegratorProject(nivel.id)
          const microRetos = nivel.modulos
            .map((m) => ({
              id: m.id,
              nombre: m.nombre,
              url: progress.modules[m.id]?.reto?.url || '',
              completed: Boolean(progress.modules[m.id]?.reto?.completed),
            }))
            .filter((r) => r.completed || isValidHttpsUrl(r.url))

          return (
            <PortfolioLevelCard
              key={nivel.id}
              nivel={nivel}
              integrator={integrator}
              geminiApprovedCount={levelStats?.geminiApprovedCount || 0}
              savedUrl={savedUrl}
              domMods={domMods}
              totalMods={totalMods}
              microRetos={microRetos}
              onSaveUrl={onSavePortfolioUrl}
            />
          )
        })}
      </div>
    </div>
  )
}
