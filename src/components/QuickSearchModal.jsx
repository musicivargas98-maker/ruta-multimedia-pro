import { useState, useEffect, useMemo, useRef } from 'react'
import { Search, X, ArrowRight, Award, Layers } from 'lucide-react'
import { ORIGIN_CONFIG, MODULE_STATUS_CONFIG } from '../utils/styles'

export function QuickSearchModal({
  open,
  onClose,
  curriculum,
  sena,
  progress,
  onSelectModule,
  onJumpToSenaRap,
}) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const items = []

    for (const nivel of curriculum.niveles) {
      for (const mod of nivel.modulos) {
        const modState = progress.modules[mod.id]
        const haystack = [
          mod.nombre,
          mod.codigo,
          mod.origen,
          nivel.nombre,
          ...(mod.subtemas || []),
          ...(mod.sena_refs || []),
        ]
          .join(' ')
          .toLowerCase()

        if (!q || haystack.includes(q)) {
          items.push({
            type: 'module',
            id: mod.id,
            title: mod.nombre,
            subtitle: `Nivel ${nivel.id} · ${mod.codigo}`,
            badge: mod.origen,
            estado: modState?.estado || 'pendiente',
            payload: { modulo: mod, nivel },
          })
        }
      }
    }

    if (q) {
      for (const comp of sena.competencias) {
        for (const rap of comp.raps) {
          const haystack = `${comp.id} ${comp.competencia} ${rap.id} ${rap.descripcion}`.toLowerCase()
          if (haystack.includes(q)) {
            items.push({
              type: 'rap',
              id: rap.id,
              title: rap.descripcion,
              subtitle: `${comp.id} · ${rap.id} · ${rap.estado_oficial}`,
              badge: 'SENA',
              payload: { rapId: rap.id },
            })
          }
        }
      }
    }

    return items.slice(0, 12)
  }, [query, curriculum.niveles, sena.competencias, progress.modules])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        )
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault()
        const item = results[activeIndex]
        if (item.type === 'module') {
          onSelectModule(item.payload)
        } else {
          onJumpToSenaRap(item.payload.rapId)
        }
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, results, activeIndex, onClose, onSelectModule, onJumpToSenaRap])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-16 sm:pt-24 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Búsqueda rápida"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar módulos UNAD, Extras, códigos o RAPs del SENA..."
            className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 cursor-pointer"
            aria-label="Cerrar búsqueda"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-xs text-zinc-500">
              No se encontraron resultados para “{query}”.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((item, idx) => {
                const isSelected = idx === activeIndex
                const badgeCfg = ORIGIN_CONFIG[item.badge] || ORIGIN_CONFIG.UNAD
                const stCfg = item.estado ? MODULE_STATUS_CONFIG[item.estado] : null

                return (
                  <li key={`${item.type}-${item.id}`}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        if (item.type === 'module') onSelectModule(item.payload)
                        else onJumpToSenaRap(item.payload.rapId)
                        onClose()
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                        isSelected ? 'bg-zinc-900 text-zinc-50' : 'text-zinc-300 hover:bg-zinc-900/70'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="mt-0.5 text-zinc-500 shrink-0">
                          {item.type === 'module' ? (
                            <Layers className="h-4 w-4" />
                          ) : (
                            <Award className="h-4 w-4 text-emerald-400" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium ${badgeCfg.badge}`}
                            >
                              {item.badge}
                            </span>
                            <span className="font-mono text-[11px] text-zinc-500">
                              {item.subtitle}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs font-medium text-zinc-100 sm:text-sm">
                            {item.title}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {stCfg && (
                          <span
                            className={`hidden sm:inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] ${stCfg.badge}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${stCfg.dot}`} />
                            {stCfg.label}
                          </span>
                        )}
                        <ArrowRight className="h-3.5 w-3.5 text-zinc-500" />
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-zinc-900/40 px-4 py-2 text-[11px] text-zinc-500">
          <span>↑↓ navegar · Enter abrir</span>
          <span>Esc cerrar</span>
        </div>
      </div>
    </div>
  )
}
