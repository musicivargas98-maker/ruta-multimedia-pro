import { ArrowRight, Sparkles, CheckCircle2, Award } from 'lucide-react'
import { ORIGIN_CONFIG, MODULE_STATUS_CONFIG } from '../utils/styles'

function ProgressRing({ percent, size = 56, strokeWidth = 5, colorClass = 'stroke-indigo-400' }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(100, Math.max(0, percent)) / 100) * circumference

  return (
    <div className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-zinc-800/90"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`${colorClass} transition-all duration-500 ease-out`}
        />
      </svg>
      <span className="absolute font-mono text-xs font-semibold text-zinc-100 tabular-nums">
        {percent}%
      </span>
    </div>
  )
}

export function DashboardHeader({ stats, onOpenRecommended, onJumpToLevel }) {
  const { global, senaOficial, senaPractica, nextRecommended, levels } = stats

  const domPct = global.totalModules > 0 ? (global.dominados / global.totalModules) * 100 : 0
  const refPct = global.totalModules > 0 ? (global.reforzando / global.totalModules) * 100 : 0

  const practDomPct = senaPractica.totalRaps > 0 ? (senaPractica.dominado / senaPractica.totalRaps) * 100 : 0
  const practIntPct = senaPractica.totalRaps > 0 ? (senaPractica.intermedio / senaPractica.totalRaps) * 100 : 0
  const practRefPct = senaPractica.totalRaps > 0 ? (senaPractica.porReforzar / senaPractica.totalRaps) * 100 : 0

  return (
    <section aria-label="Panel de métricas principales" className="space-y-3.5">
      {/* 3 High-Impact KPI Cards */}
      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
        {/* KPI 1: Progreso Global (UNAD + Extras) */}
        <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 backdrop-blur-sm flex flex-col justify-between gap-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Progreso Global Real
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-mono text-2xl font-semibold tracking-tight text-zinc-50 tabular-nums">
                  {global.dominados}/{global.totalModules}
                </span>
                <span className="text-xs text-zinc-400">módulos dominados</span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-zinc-500 tabular-nums">
                UNAD {global.unadDominados}/{global.unadTotal} · EXTRA {global.extraDominados}/{global.extraTotal}
              </p>
            </div>

            <ProgressRing
              percent={global.dominadoPercent}
              colorClass={global.dominadoPercent === 100 ? 'stroke-emerald-400' : 'stroke-indigo-400'}
            />
          </div>

          <div className="space-y-2">
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/90 flex">
              <div
                className="h-full bg-emerald-400 transition-all duration-500 ease-out"
                style={{ width: `${domPct}%` }}
                data-tooltip={`Dominados: ${global.dominados}`}
              />
              <div
                className="h-full bg-amber-400/85 transition-all duration-500 ease-out"
                style={{ width: `${refPct}%` }}
                data-tooltip={`Reforzando: ${global.reforzando}`}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400 tabular-nums">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {global.dominados} dom.
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  {global.reforzando} ref.
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                  {global.pendientes} pend.
                </span>
              </div>
              <span className="font-mono text-zinc-500">
                {global.completedSubtemas}/{global.totalSubtemas} subtemas
              </span>
            </div>
          </div>
        </div>

        {/* KPI 2: SENA Oficial vs Dominio Práctico Real */}
        <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4 backdrop-blur-sm flex flex-col justify-between gap-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-emerald-400" />
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Base SENA · Oficial vs Práctica
                </p>
              </div>
              <div className="mt-1 flex flex-wrap items-baseline gap-2">
                <span className="font-mono text-xl font-semibold text-zinc-50 tabular-nums">
                  {senaOficial.aprobados}/{senaOficial.totalRaps}
                </span>
                <span className="text-xs font-medium text-emerald-400">aprobados</span>
                <span className="rounded-full border border-amber-400/25 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300 tabular-nums">
                  {senaOficial.porEvaluar} por evaluar
                </span>
              </div>
            </div>
            <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
              {senaOficial.totalCompetencias} comp.
            </span>
          </div>

          {/* Official bar */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400">Reporte oficial SENA</span>
              <span className="font-mono text-emerald-300 tabular-nums">{senaOficial.percent}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800/90 flex">
              <div
                className="h-full bg-emerald-500/85 transition-all duration-500"
                style={{ width: `${(senaOficial.aprobados / senaOficial.totalRaps) * 100}%` }}
              />
              <div
                className="h-full bg-amber-400/80 transition-all duration-500"
                style={{ width: `${(senaOficial.porEvaluar / senaOficial.totalRaps) * 100}%` }}
              />
            </div>
          </div>

          {/* Separate Practical Self-Assessment Bar */}
          <div className="space-y-1.5 border-t border-white/10 pt-2.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-300 font-medium">Dominio práctico real</span>
              <span className="font-mono font-semibold text-zinc-100 tabular-nums">
                {senaPractica.percent}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/90 flex">
              <div
                className="h-full bg-emerald-400 transition-all duration-500 ease-out"
                style={{ width: `${practDomPct}%` }}
                data-tooltip={`Dominado: ${senaPractica.dominado}`}
              />
              <div
                className="h-full bg-amber-400/85 transition-all duration-500 ease-out"
                style={{ width: `${practIntPct}%` }}
                data-tooltip={`Intermedio: ${senaPractica.intermedio}`}
              />
              <div
                className="h-full bg-rose-400/80 transition-all duration-500 ease-out"
                style={{ width: `${practRefPct}%` }}
                data-tooltip={`Por reforzar: ${senaPractica.porReforzar}`}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-400 tabular-nums">
              <span>{senaPractica.dominado} dom.</span>
              <span>{senaPractica.intermedio} int.</span>
              <span>{senaPractica.porReforzar} por ref.</span>
              {senaPractica.pendiente > 0 && (
                <span className="text-zinc-500">{senaPractica.pendiente} sin eval.</span>
              )}
            </div>
          </div>
        </div>

        {/* KPI 3: Qué estudiar hoy (Next Recommended Module) */}
        <div className="rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/[0.08] via-zinc-900/80 to-zinc-900/70 p-4 backdrop-blur-sm flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Qué estudiar hoy
            </div>
            {nextRecommended && (
              <span className="rounded-md border border-white/10 bg-zinc-950/80 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                Nivel {nextRecommended.nivel.id}
              </span>
            )}
          </div>

          {nextRecommended ? (
            <>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                      ORIGIN_CONFIG[nextRecommended.modulo.origen]?.badge || ORIGIN_CONFIG.UNAD.badge
                    }`}
                  >
                    {nextRecommended.modulo.origen}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">
                    {nextRecommended.modulo.codigo}
                  </span>
                  <span className="text-[11px] text-zinc-500">· {nextRecommended.reason}</span>
                </div>
                <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-zinc-50">
                  {nextRecommended.modulo.nombre}
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenRecommended({
                    modulo: nextRecommended.modulo,
                    nivel: nextRecommended.nivel,
                  })
                }
                className="group inline-flex w-full items-center justify-between rounded-xl border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-2 text-xs font-medium text-indigo-100 transition hover:border-indigo-400/50 hover:bg-indigo-500/25 cursor-pointer"
              >
                <span>
                  {nextRecommended.isStarted ? 'Continuar módulo' : 'Abrir módulo y empezar'}
                </span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3 py-2">
              <CheckCircle2 className="h-8 w-8 shrink-0 text-emerald-400" />
              <div>
                <p className="text-sm font-semibold text-emerald-300">¡Ruta completa dominada!</p>
                <p className="text-xs text-zinc-400">
                  Has marcado los {global.totalModules} módulos como dominados.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mini Visual Chart by Level (0 to 4) - Clickable to jump */}
      <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-3 backdrop-blur-sm">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
            Avance por Nivel (clic para saltar)
          </span>
          <span className="shrink-0 whitespace-nowrap font-mono text-[11px] text-zinc-500 tabular-nums">
            Niveles 0 → 4
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
          {levels.map((lvl) => {
            const domW = lvl.total > 0 ? (lvl.dominados / lvl.total) * 100 : 0
            const refW = lvl.total > 0 ? (lvl.reforzando / lvl.total) * 100 : 0
            const statusStyle = MODULE_STATUS_CONFIG[lvl.isComplete ? 'dominado' : lvl.reforzando > 0 || lvl.dominados > 0 ? 'reforzando' : 'pendiente']

            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onJumpToLevel(lvl.id)}
                className="group flex flex-col rounded-xl border border-white/10 bg-zinc-950/70 p-2.5 text-left transition hover:border-indigo-400/35 hover:bg-zinc-900/90 cursor-pointer"
                data-tooltip={`Saltar a ${lvl.nombre}`}
                aria-label={`Saltar a ${lvl.nombre} (${lvl.percent}% dominado)`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-zinc-200">
                    <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
                    N{lvl.id}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-zinc-100 tabular-nums">
                    {lvl.percent}%
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 min-h-[2.75em] text-[11px] leading-snug text-zinc-400 group-hover:text-zinc-200">
                  {lvl.shortName}
                </p>
                <div className="mt-auto pt-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800 flex">
                  <div
                    className="h-full bg-emerald-400 transition-all duration-500"
                    style={{ width: `${domW}%` }}
                  />
                  <div
                    className="h-full bg-amber-400/80 transition-all duration-500"
                    style={{ width: `${refW}%` }}
                  />
                </div>
                <p className="mt-1 font-mono text-[10px] text-zinc-500 tabular-nums">
                  {lvl.dominados}/{lvl.total} dom.
                </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
