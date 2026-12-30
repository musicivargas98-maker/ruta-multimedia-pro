import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Award,
  ClipboardCheck,
  ExternalLink,
  FolderGit2,
  History,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { getLearningModule } from '../data/learning/index'
import { ORIGIN_CONFIG, isValidHttpsUrl } from '../utils/styles'

const FILTER_OPTIONS = [
  { id: 'ALL', label: 'Todas' },
  { id: 'READY', label: 'Listas para Portafolio (≥ 80)' },
  { id: 'IMPROVE', label: 'Por mejorar (< 80)' },
  { id: 'DRAFT', label: 'En borrador' },
]

function formatShortDate(iso) {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleDateString('es-CO', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return iso.slice(0, 10)
  }
}

export function SubmissionsView({
  stats,
  onOpenModuleLab,
  onPromoteToPortfolio,
  onNotify,
}) {
  const [filter, setFilter] = useState('ALL')
  const { deliveries, nextRecommended } = stats

  const filteredItems = useMemo(() => {
    return deliveries.items.filter((item) => {
      if (filter === 'READY') return item.bestScore !== null && item.bestScore >= 80
      if (filter === 'IMPROVE') return item.bestScore !== null && item.bestScore < 80
      if (filter === 'DRAFT') return item.bestScore === null
      return true
    })
  }, [deliveries.items, filter])

  const handlePromote = (item) => {
    const learning = getLearningModule(item.modulo, item.nivel)
    const draft = item.latest?.portfolioDraft || {}
    onPromoteToPortfolio({
      moduleId: item.modulo.id,
      moduleName: item.modulo.nombre,
      moduleCode: item.modulo.codigo,
      nivelId: item.nivel.id,
      title: draft.title || learning?.miniProyecto?.titulo || item.modulo.nombre,
      problem: draft.problem || learning?.miniProyecto?.escenario || '',
      solution: draft.solution || item.latest?.summary || learning?.miniProyecto?.retoBase || '',
      toolsUsed:
        Array.isArray(draft.toolsUsed) && draft.toolsUsed.length > 0
          ? draft.toolsUsed
          : learning?.miniProyecto?.herramientas || [],
      keyTakeaway:
        draft.keyTakeaway ||
        item.latest?.nextStep ||
        learning?.miniProyecto?.aporteAlPortafolio ||
        '',
      aporteAlPortafolio: learning?.miniProyecto?.aporteAlPortafolio || '',
      url: (item.url || item.latest?.url || '').trim(),
      score: item.bestScore || 80,
    })
    onNotify?.({
      ok: true,
      celebration: true,
      message: `Caso de Estudio "${draft.title || item.modulo.nombre}" guardado en tu Portafolio.`,
    })
  }

  return (
    <div className="space-y-4">
      {/* Header + Summary Metrics */}
      <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-5 backdrop-blur-sm space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-indigo-300" />
              <h2 className="text-sm font-semibold text-zinc-100 sm:text-base">
                Mis Entregas y Evaluaciones con Gemini
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              Historial centralizado de todos los mini-proyectos que has construido, iterado y evaluado.
            </p>
          </div>

          {nextRecommended && (
            <button
              type="button"
              onClick={() =>
                onOpenModuleLab({
                  modulo: nextRecommended.modulo,
                  nivel: nextRecommended.nivel,
                  initialStep: 'construye',
                })
              }
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-indigo-400/35 bg-indigo-500/15 px-3.5 py-2 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/25 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Abrir laboratorio sugerido</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Evaluados
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-zinc-100 tabular-nums">
              {deliveries.evaluatedCount}
            </p>
            <p className="text-[10px] text-zinc-500">
              {deliveries.totalAttempts} intento{deliveries.totalAttempts === 1 ? '' : 's'} totales
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Promedio Gemini
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-indigo-300 tabular-nums">
              {deliveries.avgScore !== null ? `${deliveries.avgScore}/100` : '—'}
            </p>
            <p className="text-[10px] text-zinc-500">Mejor puntaje por módulo</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Listos Portafolio
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-emerald-300 tabular-nums">
              {deliveries.readyForPortfolioCount}
            </p>
            <p className="text-[10px] text-zinc-500">Puntaje ≥ 80/100</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Por iterar
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-amber-300 tabular-nums">
              {deliveries.needsIterationCount}
            </p>
            <p className="text-[10px] text-zinc-500">Con mejoras sugeridas</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div
          role="group"
          aria-label="Filtrar entregas"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-zinc-950/80 p-1"
        >
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              aria-pressed={filter === opt.id}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                filter === opt.id
                  ? 'bg-zinc-800 text-zinc-100 shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Delivery List or Friendly Empty State */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-zinc-900/40 px-6 py-12 text-center space-y-3">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
            <Wrench className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-zinc-100">
              {deliveries.items.length === 0
                ? 'Aún no tienes entregas registradas'
                : 'No hay entregas en esta categoría'}
            </p>
            <p className="mx-auto max-w-md text-xs leading-relaxed text-zinc-400">
              {deliveries.items.length === 0
                ? 'Abre cualquier módulo, entra al Paso 3 (Construye y evalúa con Gemini) y envía tu primer mini-proyecto con texto, URL o capturas.'
                : 'Prueba cambiando el filtro para ver tus demás entregas o borradores.'}
            </p>
          </div>
          {nextRecommended && deliveries.items.length === 0 && (
            <button
              type="button"
              onClick={() =>
                onOpenModuleLab({
                  modulo: nextRecommended.modulo,
                  nivel: nextRecommended.nivel,
                  initialStep: 'construye',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/20 px-4 py-2 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/30 cursor-pointer"
            >
              <span>Construir mi primer mini-proyecto</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const originCfg = ORIGIN_CONFIG[item.modulo.origen] || ORIGIN_CONFIG.UNAD
            const score = item.bestScore
            const scoreTone =
              score === null
                ? 'border-white/10 bg-zinc-950 text-zinc-400'
                : score >= 80
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                  : score >= 60
                    ? 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                    : 'border-rose-400/40 bg-rose-500/15 text-rose-200'

            return (
              <article
                key={item.modulo.id}
                className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 backdrop-blur-sm space-y-3 transition hover:border-white/15"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium ${originCfg.badge}`}
                      >
                        {item.modulo.origen}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-400">
                        N{item.nivel.id} · {item.modulo.codigo}
                      </span>
                      {item.iterations.length > 0 && (
                        <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                          <History className="h-2.5 w-2.5" />
                          {item.iterations.length} intento{item.iterations.length > 1 ? 's' : ''}
                        </span>
                      )}
                      {item.isPromoted && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                          <FolderGit2 className="h-2.5 w-2.5" />
                          En Portafolio
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm font-semibold text-zinc-100 sm:text-base">
                      {item.modulo.nombre}
                    </h3>

                    {item.latest ? (
                      <p className="text-xs leading-relaxed text-zinc-400">
                        {item.latest.summary}
                      </p>
                    ) : (
                      <p className="text-xs text-zinc-500">
                        Borrador guardado — listo para evaluar con Gemini en el Paso 3.
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 sm:flex-col sm:items-end shrink-0">
                    <div
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-bold tabular-nums ${scoreTone}`}
                    >
                      <Award className="h-3.5 w-3.5" />
                      <span>
                        {score !== null ? `${score}/100 · ${item.latest.verdict}` : 'Borrador'}
                      </span>
                    </div>
                    {item.latest?.createdAt && (
                      <span className="text-[11px] text-zinc-500">
                        {formatShortDate(item.latest.createdAt)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModuleLab({
                          modulo: item.modulo,
                          nivel: item.nivel,
                          initialStep: 'construye',
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/35 bg-indigo-500/15 px-3 py-1.5 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/25 cursor-pointer"
                    >
                      <span>{item.latest ? 'Ver feedback / Iterar' : 'Continuar y evaluar'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    {score !== null && score >= 80 && !item.isPromoted && (
                      <button
                        type="button"
                        onClick={() => handlePromote(item)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25 cursor-pointer"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>Promover a mi Portafolio</span>
                      </button>
                    )}
                  </div>

                  {isValidHttpsUrl(item.url) && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition hover:text-indigo-300"
                    >
                      <span>Abrir enlace</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
