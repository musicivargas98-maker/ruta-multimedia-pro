import { useRef } from 'react'
import {
  Download,
  Upload,
  RotateCcw,
  Search,
  Map,
  Award,
  Briefcase,
  Compass,
} from 'lucide-react'

export const NAV_TABS = [
  { id: 'mapa', label: 'Ruta', mobileLabel: 'Ruta', icon: Map },
  { id: 'sena', label: 'Base SENA', mobileLabel: 'SENA', icon: Award },
  { id: 'portafolio', label: 'Portafolio', mobileLabel: 'Portafolio', icon: Briefcase },
  { id: 'electivos', label: 'Electivos', mobileLabel: 'Electivos', icon: Compass },
]

export function TopBar({
  metadata,
  activeTab,
  onSelectTab,
  onOpenSearch,
  onExport,
  onImport,
  onRequestReset,
}) {
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImport(reader.result)
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
          {/* Brand */}
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/icon.svg"
              alt="Ruta Multimedia"
              className="h-8 w-8 shrink-0 rounded-lg border border-white/10 shadow-xs"
            />
            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold tracking-tight text-zinc-100">
                Ruta Multimedia
              </h1>
              <p className="hidden truncate text-[11px] text-zinc-400 lg:block">
                De Bases a Senior · {metadata.universidad} ({metadata.total_creditos} cr.)
              </p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-1 rounded-xl border border-white/10 bg-zinc-900/70 p-1"
          >
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? 'bg-zinc-100 text-zinc-950 shadow-xs'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Actions: Quick Search + Export/Import/Reset */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Abrir búsqueda rápida (Ctrl+K)"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-400 transition hover:border-white/20 hover:bg-zinc-800/80 hover:text-zinc-100 cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Buscar</span>
              <kbd className="hidden rounded border border-white/10 bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 sm:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onExport}
              aria-label="Exportar respaldo JSON"
              title="Exportar respaldo JSON"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900/80 p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:bg-zinc-800 hover:text-zinc-100 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Exportar</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Importar respaldo JSON"
              title="Importar respaldo JSON"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900/80 p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:bg-zinc-800 hover:text-zinc-100 cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Importar</span>
            </button>

            <button
              type="button"
              onClick={onRequestReset}
              aria-label="Restablecer progreso"
              title="Restablecer progreso"
              className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-zinc-900/80 p-1.5 text-zinc-400 transition hover:border-rose-500/35 hover:bg-rose-500/10 hover:text-rose-300 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>
      </header>

      {/* Mobile Native-Style Bottom Navigation Bar */}
      <nav
        aria-label="Navegación móvil"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-zinc-950/90 backdrop-blur-xl md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="grid grid-cols-4 px-1 py-1.5">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition cursor-pointer ${
                  active ? 'text-zinc-50' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <span
                  className={`flex h-7 w-11 items-center justify-center rounded-full transition ${
                    active ? 'bg-indigo-500/20 text-indigo-300' : 'text-zinc-500'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="truncate max-w-full px-1">{tab.mobileLabel}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
