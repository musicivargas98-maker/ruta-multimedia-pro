import { useEffect, useMemo, useState, useRef } from 'react'
import { X, Check, Link2, BookOpen, PenLine, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react'
import {
  ORIGIN_CONFIG,
  MODULE_STATUS_CONFIG,
  RAP_LEVEL_CONFIG,
  SENA_CATEGORY_LABELS,
} from '../utils/styles'

const MODULE_STATES = ['pendiente', 'reforzando', 'dominado']
const RAP_LEVELS = ['por_reforzar', 'intermedio', 'dominado']

export function ModuleDrawer({
  selection,
  onClose,
  progress,
  senaCompetencias,
  onSetEstado,
  onSetFeynman,
  onToggleSubtema,
  onSetRapNivelReal,
}) {
  const [saveState, setSaveState] = useState('idle') // 'idle' | 'saving' | 'saved'
  const saveTimerRef = useRef(null)

  useEffect(() => {
    setSaveState('idle')
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
  }, [selection?.modulo?.id])

  useEffect(() => {
    if (!selection) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selection, onClose])

  const linkedCompetencias = useMemo(() => {
    if (!selection?.modulo?.sena_refs?.length) return []
    const compMap = new Map(senaCompetencias.map((c) => [c.id, c]))
    return selection.modulo.sena_refs.map((refId) => compMap.get(refId)).filter(Boolean)
  }, [selection, senaCompetencias])

  if (!selection) return null

  const { modulo, nivel } = selection
  const modState = progress.modules[modulo.id] || {
    estado: 'pendiente',
    nota_feynman: '',
    subtemas_completados: {},
  }

  const originCfg = ORIGIN_CONFIG[modulo.origen] || ORIGIN_CONFIG.UNAD
  const subtemas = modulo.subtemas || []
  const subDone = subtemas.filter((_, idx) => Boolean(modState.subtemas_completados?.[String(idx)])).length
  const subPercent = subtemas.length > 0 ? Math.round((subDone / subtemas.length) * 100) : 0
  const totalLinkedRaps = linkedCompetencias.reduce((acc, c) => acc + c.raps.length, 0)

  const handleFeynmanChange = (val) => {
    onSetFeynman(modulo.id, val)
    setSaveState('saving')
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => {
      setSaveState('saved')
    }, 350)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-module-title"
      onClick={onClose}
    >
      <div
        className="animate-drawer-in relative flex h-full w-full flex-col bg-zinc-950 shadow-2xl sm:max-w-5xl sm:border-l sm:border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-zinc-950/90 px-4 py-4 sm:px-6">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] font-medium ${originCfg.badge}`}
              >
                {modulo.origen}
              </span>
              <span className="font-mono text-xs text-zinc-400">{modulo.codigo}</span>
              {modulo.periodo !== null && modulo.periodo !== undefined && (
                <span className="rounded border border-white/10 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                  Periodo {modulo.periodo}
                </span>
              )}
              <span className="text-xs text-zinc-500">· {nivel.nombre}</span>
            </div>
            <h2 id="drawer-module-title" className="text-base font-semibold tracking-tight text-zinc-50 sm:text-lg">
              {modulo.nombre}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 bg-zinc-900 p-2 text-zinc-400 transition hover:border-white/20 hover:text-zinc-100 cursor-pointer"
            aria-label="Cerrar ficha de módulo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body Split Pane */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Main Left Pane: Segmented Control, Subtemas Checklist + Bar, Feynman Editor */}
          <div className="lg:col-span-7 space-y-6 p-4 sm:p-6 border-b border-white/10 lg:border-b-0 lg:border-r">
            {/* Tactile Segmented Control */}
            <div className="space-y-2.5">
              <label className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Estado del módulo
              </label>
              <div
                className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-zinc-900/80 p-1"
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
                      className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2.5 text-xs font-medium transition cursor-pointer ${
                        active
                          ? cfg.activeBtn
                          : 'border-transparent text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                      }`}
                    >
                      {st === 'dominado' && active ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400 animate-check-pop" />
                      ) : (
                        <span className={`h-2 w-2 rounded-full ${cfg.dot}`} />
                      )}
                      <span>{cfg.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Subtemas Checklist with Internal Progress Bar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-zinc-400" />
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Subtemas clave
                  </h3>
                </div>
                <span className="font-mono text-xs text-zinc-300 tabular-nums">
                  {subDone}/{subtemas.length} ({subPercent}%)
                </span>
              </div>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800/90">
                <div
                  className="h-full bg-emerald-400 transition-all duration-300 ease-out"
                  style={{ width: `${subPercent}%` }}
                />
              </div>

              <div className="space-y-2">
                {subtemas.map((subtema, idx) => {
                  const checked = Boolean(modState.subtemas_completados?.[String(idx)])
                  return (
                    <label
                      key={idx}
                      className={`flex items-start gap-3 rounded-xl border p-3 transition cursor-pointer ${
                        checked
                          ? 'border-emerald-400/25 bg-emerald-500/[0.07]'
                          : 'border-white/10 bg-zinc-900/50 hover:border-white/20'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleSubtema(modulo.id, idx)}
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
                        className={`text-sm leading-snug transition ${
                          checked ? 'text-zinc-400 line-through' : 'text-zinc-100'
                        }`}
                      >
                        {subtema}
                      </span>
                    </label>
                  )
                })}
              </div>
            </div>

            {/* Nota Feynman with Live Save Status */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <PenLine className="h-4 w-4 text-zinc-400" />
                  <label
                    htmlFor="feynman-note-input"
                    className="text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Nota Feynman
                  </label>
                </div>

                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium transition ${
                    saveState === 'saved'
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                      : saveState === 'saving'
                        ? 'border-indigo-400/30 bg-indigo-500/10 text-indigo-300'
                        : 'border-white/10 bg-zinc-900 text-zinc-400'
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
              <p className="text-xs text-zinc-400">
                Explícalo en tus propias palabras, sin copiar definiciones, como si se lo enseñaras a alguien desde cero.
              </p>
              <textarea
                id="feynman-note-input"
                rows={6}
                value={modState.nota_feynman}
                onChange={(e) => handleFeynmanChange(e.target.value)}
                placeholder="¿Qué problema resuelve este módulo? ¿Cómo funciona en la práctica? ¿Qué ejemplo real puedo construir con esto?"
                className="w-full rounded-xl border border-white/10 bg-zinc-900/70 p-3.5 text-sm leading-relaxed text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-indigo-400/50 focus:bg-zinc-900"
              />
            </div>
          </div>

          {/* Right Side Panel: Linked SENA RAPs */}
          <aside className="lg:col-span-5 bg-zinc-900/30 p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Link2 className="h-4 w-4 text-emerald-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                  RAPs SENA vinculados
                </h3>
              </div>
              {totalLinkedRaps > 0 && (
                <span className="rounded-md border border-emerald-400/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300 tabular-nums">
                  {totalLinkedRaps} RAPs
                </span>
              )}
            </div>

            {linkedCompetencias.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/15 bg-zinc-950/60 p-5 text-center space-y-1.5">
                <p className="text-xs font-medium text-zinc-300">Sin competencias SENA vinculadas</p>
                <p className="text-xs text-zinc-500">
                  Este módulo corresponde a formación nueva fuera de los RAPs directos del Tecnólogo SENA.
                </p>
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
                      className="rounded-xl border border-white/10 bg-zinc-950/75 overflow-hidden"
                    >
                      <div className="border-b border-white/10 bg-zinc-900/70 px-3.5 py-3 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-mono text-[11px] font-semibold text-emerald-300">
                            {comp.id}
                          </span>
                          <span className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${catInfo.cls}`}>
                            {catInfo.label}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-200">{comp.competencia}</p>
                      </div>

                      <div className="divide-y divide-white/[0.06]">
                        {comp.raps.map((rap) => {
                          const nivelReal = progress.senaRaps[rap.id] || rap.nivel_real
                          const isApproved = rap.estado_oficial === 'APROBADO'
                          return (
                            <div key={rap.id} className="p-3 space-y-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[11px] text-zinc-400">{rap.id}</span>
                                <span
                                  className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-medium ${
                                    isApproved
                                      ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
                                      : 'border-amber-400/25 bg-amber-500/10 text-amber-300'
                                  }`}
                                >
                                  {isApproved ? (
                                    <ShieldCheck className="h-2.5 w-2.5" />
                                  ) : (
                                    <Clock className="h-2.5 w-2.5" />
                                  )}
                                  {rap.estado_oficial}
                                </span>
                              </div>

                              <p className="text-xs leading-relaxed text-zinc-300">{rap.descripcion}</p>

                              <div className="flex items-center gap-1 pt-0.5">
                                {RAP_LEVELS.map((lvl) => {
                                  const cfg = RAP_LEVEL_CONFIG[lvl]
                                  const active = nivelReal === lvl
                                  return (
                                    <button
                                      key={lvl}
                                      type="button"
                                      onClick={() => onSetRapNivelReal(rap.id, lvl)}
                                      className={`flex-1 rounded-md border px-2 py-1 text-[10px] font-medium transition cursor-pointer ${
                                        active
                                          ? cfg.activeBtn
                                          : 'border-white/10 bg-zinc-900/60 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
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
          </aside>
        </div>
      </div>
    </div>
  )
}
