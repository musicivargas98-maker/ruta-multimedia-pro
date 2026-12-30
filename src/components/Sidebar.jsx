import { useEffect, useRef, useState } from 'react'
import {
  ChevronDown,
  Download,
  Layers,
  Moon,
  RotateCcw,
  Settings,
  Sun,
  Upload,
  X,
} from 'lucide-react'
import { NAV_TABS } from './TopBar'

function levelTone(lvl) {
  if (lvl.isComplete) {
    return {
      badge: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
      bar: 'bg-emerald-400',
    }
  }
  if (lvl.dominados > 0 || lvl.reforzando > 0) {
    return {
      badge: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200',
      bar: 'bg-indigo-400',
    }
  }
  return {
    badge: 'border-white/10 bg-zinc-900 text-zinc-400',
    bar: 'bg-zinc-500',
  }
}

/** Collapsible section that closes with Escape and returns focus to its toggle. */
function Disclosure({ id, label, icon: Icon, open, onToggle, children, className = '' }) {
  const toggleRef = useRef(null)
  return (
    <div
      className={className}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.stopPropagation()
          onToggle(false)
          toggleRef.current?.focus()
        }
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        onClick={() => onToggle(!open)}
        aria-expanded={open}
        aria-controls={id}
        className="group flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 transition hover:bg-white/5 hover:text-zinc-200 cursor-pointer"
      >
        <Icon className="h-3.5 w-3.5 shrink-0" />
        <span className="flex-1 text-left">{label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div id={id} className="mt-1">
          {children}
        </div>
      )}
    </div>
  )
}

export function Sidebar({
  metadata,
  activeTab,
  onSelectTab,
  levels,
  onJumpToLevel,
  compact,
  isDesktop,
  mobileOpen,
  onCloseMobile,
  theme,
  onSetTheme,
  onExport,
  onImport,
  onRequestReset,
}) {
  const fileInputRef = useRef(null)
  const [levelsOpen, setLevelsOpen] = useState(true)
  const [settingsOpen, setSettingsOpen] = useState(false)

  // Close the Ajustes dropdown on Escape even if focus moved outside the disclosure
  useEffect(() => {
    if (!settingsOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !document.querySelector('[role="dialog"]')) {
        e.preventDefault()
        setSettingsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [settingsOpen])

  const hiddenOnMobile = !isDesktop && !mobileOpen
  const tipSide = 'right'

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') onImport(reader.result)
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const runAndClose = (fn) => () => {
    fn()
    if (!isDesktop) onCloseMobile()
  }

  const actionBtn =
    'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-zinc-100 cursor-pointer'
  const iconBtn =
    'flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-zinc-100 cursor-pointer'

  return (
    <>
      {/* Mobile / tablet backdrop */}
      <div
        aria-hidden="true"
        onClick={onCloseMobile}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] transition-opacity duration-200 lg:hidden ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        id="app-sidebar"
        aria-label="Barra lateral de navegación"
        inert={hiddenOnMobile ? '' : undefined}
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-white/10 bg-zinc-950/95 backdrop-blur-xl transition-[transform,width] duration-200 ease-out lg:z-30 lg:max-w-none lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        } ${compact ? 'lg:w-[72px]' : 'lg:w-64'}`}
      >
        {/* Brand */}
        <div
          className={`flex h-14 shrink-0 items-center gap-2.5 border-b border-white/10 ${
            compact ? 'justify-center px-2' : 'px-4'
          }`}
        >
          <img
            src="/icon.svg"
            alt="Ruta Multimedia"
            className="h-8 w-8 shrink-0 rounded-lg border border-white/10"
          />
          {!compact && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold tracking-tight text-zinc-100">Ruta Multimedia</p>
              <p className="truncate text-[11px] text-zinc-500">
                De Bases a Senior · {metadata.universidad}
              </p>
            </div>
          )}
          {!isDesktop && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Cerrar menú"
              className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/5 hover:text-zinc-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Scrollable navigation */}
        <div className={`min-h-0 flex-1 overflow-y-auto py-3 ${compact ? 'px-2' : 'px-3'}`}>
          {/* a) Main sections */}
          <nav aria-label="Secciones principales">
            {!compact && (
              <p className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Secciones
              </p>
            )}
            <ul className={`space-y-1 ${compact ? 'flex flex-col items-center' : ''}`}>
              {NAV_TABS.map((tab) => {
                const Icon = tab.icon
                const active = activeTab === tab.id
                return (
                  <li key={tab.id} className={compact ? '' : 'w-full'}>
                    <button
                      type="button"
                      onClick={runAndClose(() => onSelectTab(tab.id))}
                      aria-current={active ? 'page' : undefined}
                      aria-label={compact ? tab.label : undefined}
                      data-tooltip={compact ? tab.label : undefined}
                      data-tooltip-side={tipSide}
                      className={`relative flex items-center rounded-lg text-sm font-medium transition cursor-pointer ${
                        compact ? 'h-10 w-10 justify-center' : 'w-full gap-3 px-2.5 py-2'
                      } ${
                        active
                          ? 'bg-indigo-500/15 text-zinc-50 ring-1 ring-inset ring-indigo-400/30'
                          : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                      }`}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className={`absolute top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-indigo-400 ${
                            compact ? '-left-2' : '-left-3'
                          }`}
                        />
                      )}
                      <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-indigo-300' : ''}`} />
                      {!compact && <span className="truncate">{tab.label}</span>}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="my-3 border-t border-white/[0.06]" />

          {/* b) Quick access to levels */}
          {compact ? (
            <nav aria-label="Niveles N0 a N4">
              <ul className="flex flex-col items-center gap-1.5">
                {levels.map((lvl) => {
                  const tone = levelTone(lvl)
                  return (
                    <li key={lvl.id}>
                      <button
                        type="button"
                        onClick={() => onJumpToLevel(lvl.id)}
                        aria-label={`Ir a ${lvl.nombre} (${lvl.percent}%)`}
                        data-tooltip={`${lvl.nombre} · ${lvl.percent}% dominado`}
                        data-tooltip-side={tipSide}
                        className={`relative flex h-10 w-10 flex-col items-center justify-center overflow-hidden rounded-lg border font-mono text-[11px] font-semibold transition hover:brightness-125 cursor-pointer ${tone.badge}`}
                      >
                        N{lvl.id}
                        <span className="absolute inset-x-1.5 bottom-1 h-[3px] overflow-hidden rounded-full bg-zinc-800">
                          <span
                            className={`block h-full rounded-full ${tone.bar}`}
                            style={{ width: `${lvl.percent}%` }}
                          />
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </nav>
          ) : (
            <Disclosure
              id="sidebar-levels"
              label="Niveles (N0–N4)"
              icon={Layers}
              open={levelsOpen}
              onToggle={setLevelsOpen}
            >
              <ul className="space-y-0.5">
                {levels.map((lvl) => {
                  const tone = levelTone(lvl)
                  return (
                    <li key={lvl.id}>
                      <button
                        type="button"
                        onClick={runAndClose(() => onJumpToLevel(lvl.id))}
                        aria-label={`Ir a ${lvl.nombre} (${lvl.percent}% dominado)`}
                        className="group flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-white/5 cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-[10px] font-semibold ${tone.badge}`}
                        >
                          N{lvl.id}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs leading-snug text-zinc-300 group-hover:text-zinc-100">
                            {lvl.shortName}
                          </span>
                          <span className="mt-1.5 flex items-center gap-2">
                            <span className="h-1 flex-1 overflow-hidden rounded-full bg-zinc-800">
                              <span
                                className={`block h-full rounded-full transition-all duration-500 ${tone.bar}`}
                                style={{ width: `${lvl.percent}%` }}
                              />
                            </span>
                            <span className="w-8 text-right font-mono text-[10px] text-zinc-500 tabular-nums">
                              {lvl.percent}%
                            </span>
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </Disclosure>
          )}
        </div>

        {/* c) Settings / utilities */}
        <div className={`shrink-0 border-t border-white/10 py-2.5 ${compact ? 'px-2' : 'px-3'}`}>
          {compact ? (
            <div className="flex flex-col items-center gap-1">
              <button
                type="button"
                onClick={() => onSetTheme(theme === 'dark' ? 'light' : 'dark')}
                aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
                data-tooltip={theme === 'dark' ? 'Tema: Oscuro (cambiar a Claro)' : 'Tema: Claro (cambiar a Oscuro)'}
                data-tooltip-side={tipSide}
                className={iconBtn}
              >
                {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={onExport}
                aria-label="Exportar respaldo"
                data-tooltip="Exportar respaldo (JSON)"
                data-tooltip-side={tipSide}
                className={iconBtn}
              >
                <Download className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Importar respaldo"
                data-tooltip="Importar respaldo (JSON)"
                data-tooltip-side={tipSide}
                className={iconBtn}
              >
                <Upload className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onRequestReset}
                aria-label="Reiniciar progreso"
                data-tooltip="Reiniciar progreso"
                data-tooltip-side={tipSide}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-rose-500/10 hover:text-rose-300 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Disclosure
              id="sidebar-settings"
              label="Ajustes"
              icon={Settings}
              open={settingsOpen}
              onToggle={setSettingsOpen}
            >
              <div className="space-y-1 pb-1">
                <div className="px-2.5 pb-1.5">
                  <p className="mb-1.5 text-[11px] text-zinc-500">Tema</p>
                  <div
                    role="radiogroup"
                    aria-label="Tema de la interfaz"
                    className="grid grid-cols-2 gap-1 rounded-lg border border-white/10 bg-zinc-900/70 p-0.5"
                  >
                    {[
                      { id: 'dark', label: 'Oscuro', icon: Moon },
                      { id: 'light', label: 'Claro', icon: Sun },
                    ].map((opt) => {
                      const Icon = opt.icon
                      const selected = theme === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => onSetTheme(opt.id)}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition cursor-pointer ${
                            selected
                              ? 'bg-zinc-800 text-zinc-100 shadow-xs'
                              : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <button type="button" onClick={runAndClose(onExport)} className={actionBtn}>
                  <Download className="h-4 w-4 text-zinc-500" />
                  Exportar respaldo
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={actionBtn}
                >
                  <Upload className="h-4 w-4 text-zinc-500" />
                  Importar respaldo
                </button>
                <button
                  type="button"
                  onClick={runAndClose(onRequestReset)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/10 hover:text-rose-200 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reiniciar progreso
                </button>
              </div>
            </Disclosure>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={(e) => {
              handleFileChange(e)
              if (!isDesktop) onCloseMobile()
            }}
            className="hidden"
          />
        </div>
      </aside>
    </>
  )
}
