import {
  Search,
  Map,
  Award,
  Briefcase,
  Compass,
  ClipboardCheck,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronRight,
  Play,
} from 'lucide-react'

export const NAV_TABS = [
  { id: 'mapa', label: 'Ruta', mobileLabel: 'Ruta', icon: Map },
  { id: 'entregas', label: 'Mis Entregas', mobileLabel: 'Entregas', icon: ClipboardCheck },
  { id: 'sena', label: 'Base SENA', mobileLabel: 'SENA', icon: Award },
  { id: 'portafolio', label: 'Portafolio', mobileLabel: 'Portafolio', icon: Briefcase },
  { id: 'electivos', label: 'Electivos', mobileLabel: 'Electivos', icon: Compass },
]

export function TopBar({
  activeTab,
  isDesktop,
  sidebarCollapsed,
  mobileSidebarOpen,
  onToggleSidebar,
  onOpenSearch,
  nextRecommended,
  onContinueStudy,
}) {
  const activeLabel = NAV_TABS.find((t) => t.id === activeTab)?.label || 'Ruta'

  const toggleLabel = isDesktop
    ? sidebarCollapsed
      ? 'Expandir barra lateral'
      : 'Contraer barra lateral'
    : mobileSidebarOpen
      ? 'Cerrar menú'
      : 'Abrir menú'

  const ToggleIcon = isDesktop ? (sidebarCollapsed ? PanelLeftOpen : PanelLeftClose) : Menu

  const continueTip = nextRecommended
    ? `${nextRecommended.isStarted ? 'Continuar estudio' : 'Iniciar módulo'}: ${nextRecommended.modulo.nombre}`
    : 'Ruta completa: ver mapa de niveles'

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-6xl items-center gap-2 px-3 sm:gap-3 sm:px-6">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={toggleLabel}
          aria-controls="app-sidebar"
          aria-expanded={isDesktop ? !sidebarCollapsed : mobileSidebarOpen}
          data-tooltip={toggleLabel}
          data-tooltip-side="bottom"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/70 text-zinc-400 transition hover:border-white/20 hover:bg-zinc-800/80 hover:text-zinc-100 cursor-pointer"
        >
          <ToggleIcon className="h-4 w-4" />
        </button>

        {/* Current view / Breadcrumb */}
        <nav aria-label="Miga de pan" className="min-w-0 flex-1">
          <ol className="flex min-w-0 items-center gap-1.5 text-sm">
            <li className="hidden shrink-0 items-center gap-2 sm:flex">
              {!isDesktop && (
                <img src="/icon.svg" alt="" className="h-6 w-6 rounded-md border border-white/10" />
              )}
              <span className="text-zinc-500">Ruta Multimedia</span>
            </li>
            <li aria-hidden="true" className="hidden shrink-0 text-zinc-600 sm:block">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="truncate font-semibold text-zinc-100">
              {activeLabel}
            </li>
          </ol>
        </nav>

        {/* Quick search (Ctrl + K) */}
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Abrir búsqueda rápida (Ctrl+K)"
          data-tooltip="Búsqueda rápida · Ctrl+K"
          data-tooltip-side="bottom"
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/70 px-2.5 text-xs text-zinc-400 transition hover:border-white/20 hover:bg-zinc-800/80 hover:text-zinc-100 cursor-pointer md:w-52 lg:w-60"
        >
          <Search className="h-4 w-4 shrink-0" />
          <span className="hidden flex-1 text-left md:inline">Buscar (Ctrl+K)</span>
          <kbd className="hidden rounded border border-white/10 bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 sm:inline">
            Ctrl K
          </kbd>
        </button>

        {/* Quick action: Continuar estudio */}
        <button
          type="button"
          onClick={onContinueStudy}
          aria-label={continueTip}
          data-tooltip={continueTip}
          data-tooltip-side="bottom"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-indigo-400/35 bg-indigo-500/15 px-2.5 text-xs font-semibold text-indigo-100 transition hover:border-indigo-400/60 hover:bg-indigo-500/25 cursor-pointer sm:px-3"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span className="hidden sm:inline">Continuar estudio</span>
        </button>
      </div>
    </header>
  )
}

export function MobileBottomNav({ activeTab, onSelectTab }) {
  return (
    <nav
      aria-label="Navegación móvil"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-zinc-950/90 backdrop-blur-xl md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-5 px-1 py-1.5">
        {NAV_TABS.map((tab) => {
          const Icon = tab.icon
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 rounded-lg py-1.5 text-[10px] font-medium transition cursor-pointer ${
                active ? 'text-zinc-50' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <span
                className={`flex h-7 w-10 items-center justify-center rounded-full transition ${
                  active ? 'bg-indigo-500/20 text-indigo-300' : 'text-zinc-500'
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="truncate max-w-full px-0.5">{tab.mobileLabel}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
