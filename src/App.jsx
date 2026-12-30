import { useState, useCallback, useRef, useEffect } from 'react'
import { CheckCircle2, AlertCircle, Sparkles } from 'lucide-react'
import { useRouteProgress } from './hooks/useRouteProgress'
import { TopBar, MobileBottomNav } from './components/TopBar'
import { Sidebar } from './components/Sidebar'
import { TooltipLayer } from './components/TooltipLayer'
import { DashboardHeader } from './components/DashboardHeader'
import { LevelMapView } from './components/LevelMapView'
import { ModuleWorkspace } from './components/ModuleWorkspace'
import { SubmissionsView } from './components/SubmissionsView'
import { SenaBaseView } from './components/SenaBaseView'
import { PortfolioView } from './components/PortfolioView'
import { ElectivesView } from './components/ElectivesView'
import { QuickSearchModal } from './components/QuickSearchModal'
import { ResetConfirmModal } from './components/ResetConfirmModal'

// UI preferences (kept separate from the progress data key)
const THEME_KEY = 'ruta_multimedia_theme'
const SIDEBAR_KEY = 'ruta_multimedia_sidebar_collapsed'
const THEME_COLORS = { dark: '#09090b', light: '#f5f5f7' }
const DESKTOP_QUERY = '(min-width: 1024px)'

function readPref(key, fallback) {
  try {
    const v = window.localStorage.getItem(key)
    return v === null ? fallback : v
  } catch {
    return fallback
  }
}

function writePref(key, value) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Ignore storage errors
  }
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : true
  )
  useEffect(() => {
    if (!window.matchMedia) return
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

export default function App() {
  const [activeTab, setActiveTab] = useState('mapa')
  const [selectedModule, setSelectedModule] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [focusLevelReq, setFocusLevelReq] = useState(null)
  const [senaJumpSearch, setSenaJumpSearch] = useState(null)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => readPref(SIDEBAR_KEY, '0') === '1')
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [theme, setTheme] = useState(() => (readPref(THEME_KEY, 'dark') === 'light' ? 'light' : 'dark'))

  // Apply theme: html class, native color-scheme and PWA/browser theme-color
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.classList.toggle('light', theme === 'light')
    root.style.colorScheme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', THEME_COLORS[theme])
    writePref(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    writePref(SIDEBAR_KEY, sidebarCollapsed ? '1' : '0')
  }, [sidebarCollapsed])

  // Close the mobile drawer when switching to desktop layout
  useEffect(() => {
    if (isDesktop) setMobileSidebarOpen(false)
  }, [isDesktop])

  // Lock page scroll while the mobile drawer is open
  useEffect(() => {
    if (!mobileSidebarOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileSidebarOpen])

  const toggleSidebar = useCallback(() => {
    if (isDesktop) setSidebarCollapsed((c) => !c)
    else setMobileSidebarOpen((o) => !o)
  }, [isDesktop])

  const closeMobileSidebar = useCallback(() => setMobileSidebarOpen(false), [])

  const showToast = useCallback((result) => {
    setToast(result)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 4000)
  }, [])

  const handleLevelCompleted = useCallback(
    (nivel) => {
      showToast({
        ok: true,
        celebration: true,
        message: `¡Completaste el ${nivel.nombre}!`,
      })
    },
    [showToast]
  )

  const {
    curriculum,
    sena,
    progress,
    stats,
    setModuleEstado,
    setModuleFeynman,
    toggleSubtema,
    setQuizAnswer,
    submitModuleQuiz,
    resetModuleQuiz,
    toggleRetoCriterio,
    updateReto,
    recordEvaluationIteration,
    applySuggestedEvaluation,
    promoteToPortfolio,
    updatePromotedPortfolioItem,
    removePromotedPortfolioItem,
    setRapNivelReal,
    setPortfolioUrl,
    setSelectedLineaId,
    toggleElectivo,
    resetProgress,
    exportProgress,
    importProgress,
  } = useRouteProgress({ onLevelCompleted: handleLevelCompleted })

  // Keyboard shortcuts: Ctrl+K / Cmd+K or '/' to open Quick Search; Escape closes the mobile drawer
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setMobileSidebarOpen(false)
        setSearchOpen((prev) => !prev)
        return
      }
      if (e.key === 'Escape' && !e.defaultPrevented && mobileSidebarOpen && !searchOpen && !selectedModule && !resetOpen) {
        setMobileSidebarOpen(false)
        return
      }
      if (e.key === '/' && !searchOpen && !selectedModule && !resetOpen) {
        const tag = document.activeElement?.tagName?.toLowerCase()
        if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') {
          e.preventDefault()
          setSearchOpen(true)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [searchOpen, selectedModule, resetOpen, mobileSidebarOpen])

  const handleExport = useCallback(() => {
    showToast(exportProgress())
  }, [exportProgress, showToast])

  const handleImport = useCallback(
    (jsonText) => {
      showToast(importProgress(jsonText))
    },
    [importProgress, showToast]
  )

  const handleResetConfirm = useCallback(() => {
    showToast(resetProgress())
  }, [resetProgress, showToast])

  const handleSavePortfolioUrl = useCallback(
    (nivelId, url, cleared) => {
      setPortfolioUrl(nivelId, url)
      showToast({
        ok: true,
        message: cleared
          ? `Enlace de Nivel ${nivelId} eliminado.`
          : `Enlace de portafolio del Nivel ${nivelId} guardado.`,
      })
    },
    [setPortfolioUrl, showToast]
  )

  const handleJumpToLevel = useCallback((levelId) => {
    setSelectedModule(null)
    setActiveTab('mapa')
    setMobileSidebarOpen(false)
    setFocusLevelReq({ levelId, ts: Date.now() })
  }, [])

  const handleFocusHandled = useCallback(() => setFocusLevelReq(null), [])

  const handleSelectTab = useCallback((tabId) => {
    setSelectedModule(null)
    setActiveTab(tabId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleBackToRoute = useCallback(() => {
    setSelectedModule(null)
    setActiveTab('mapa')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleRequestReset = useCallback(() => {
    setMobileSidebarOpen(false)
    setResetOpen(true)
  }, [])

  const handleContinueStudy = useCallback(() => {
    const next = stats.nextRecommended
    if (next) {
      setSelectedModule({ modulo: next.modulo, nivel: next.nivel })
    } else {
      handleSelectTab('mapa')
    }
  }, [stats.nextRecommended, handleSelectTab])

  const handleJumpToSenaRap = useCallback((rapId) => {
    setSelectedModule(null)
    setActiveTab('sena')
    setSenaJumpSearch({ query: rapId, ts: Date.now() })
  }, [])

  return (
    <div className="min-h-screen text-zinc-100">
      <Sidebar
        metadata={curriculum.metadata}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        levels={stats.levels}
        onJumpToLevel={handleJumpToLevel}
        compact={isDesktop && sidebarCollapsed}
        isDesktop={isDesktop}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={closeMobileSidebar}
        theme={theme}
        onSetTheme={setTheme}
        onExport={handleExport}
        onImport={handleImport}
        onRequestReset={handleRequestReset}
      />

      <div
        className={`flex min-h-screen flex-col transition-[padding] duration-200 ease-out ${
          sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-64'
        }`}
      >
      <TopBar
        activeTab={activeTab}
        isDesktop={isDesktop}
        sidebarCollapsed={sidebarCollapsed}
        mobileSidebarOpen={mobileSidebarOpen}
        onToggleSidebar={toggleSidebar}
        onOpenSearch={() => setSearchOpen(true)}
        nextRecommended={stats.nextRecommended}
        onContinueStudy={handleContinueStudy}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-3 py-5 sm:px-6 sm:py-6 pb-24 md:pb-10 space-y-6">
        <DashboardHeader
          stats={stats}
          onOpenRecommended={setSelectedModule}
          onJumpToLevel={handleJumpToLevel}
        />

        {activeTab === 'mapa' && (
          <LevelMapView
            niveles={curriculum.niveles}
            progress={progress}
            onSelectModule={setSelectedModule}
            onOpenPortfolio={() => handleSelectTab('portafolio')}
            focusRequest={focusLevelReq}
            onFocusHandled={handleFocusHandled}
          />
        )}

        {activeTab === 'entregas' && (
          <SubmissionsView
            stats={stats}
            onOpenModuleLab={setSelectedModule}
            onPromoteToPortfolio={promoteToPortfolio}
            onNotify={showToast}
          />
        )}

        {activeTab === 'sena' && (
          <SenaBaseView
            sena={sena}
            curriculum={curriculum}
            progress={progress}
            onSetRapNivelReal={setRapNivelReal}
            onOpenModuleByCode={setSelectedModule}
            initialSearch={senaJumpSearch}
          />
        )}

        {activeTab === 'portafolio' && (
          <PortfolioView
            niveles={curriculum.niveles}
            progress={progress}
            stats={stats}
            onSavePortfolioUrl={handleSavePortfolioUrl}
            onUpdatePromotedItem={updatePromotedPortfolioItem}
            onRemovePromotedItem={removePromotedPortfolioItem}
            onNotify={showToast}
          />
        )}

        {activeTab === 'electivos' && (
          <ElectivesView
            curriculum={curriculum}
            progress={progress}
            onSelectLinea={setSelectedLineaId}
            onToggleElectivo={toggleElectivo}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-white/[0.06] px-4 py-5 text-center text-[11px] text-zinc-500">
        {curriculum.metadata.universidad} · {curriculum.metadata.programa} · {curriculum.metadata.resolucion} · PWA offline-ready con persistencia en navegador
      </footer>
      </div>

      <MobileBottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />

      <TooltipLayer />

      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-20 right-4 left-4 z-50 sm:left-auto sm:bottom-6 sm:right-6"
        >
          <div
            className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium shadow-2xl backdrop-blur-xl ${
              toast.celebration
                ? 'border-emerald-400/40 bg-emerald-950/90 text-emerald-100'
                : toast.ok
                  ? 'border-white/15 bg-zinc-900/95 text-zinc-100'
                  : 'border-rose-400/40 bg-rose-950/90 text-rose-100'
            }`}
          >
            {toast.celebration ? (
              <Sparkles className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : toast.ok ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      <ModuleWorkspace
        selection={selectedModule}
        curriculum={curriculum}
        progress={progress}
        senaCompetencias={sena.competencias}
        onClose={() => setSelectedModule(null)}
        onNavigateModule={setSelectedModule}
        onOpenSenaTab={() => handleSelectTab('sena')}
        onSetEstado={setModuleEstado}
        onSetFeynman={setModuleFeynman}
        onToggleSubtema={toggleSubtema}
        onSetQuizAnswer={setQuizAnswer}
        onSubmitQuiz={submitModuleQuiz}
        onResetQuiz={resetModuleQuiz}
        onToggleRetoCriterio={toggleRetoCriterio}
        onUpdateReto={updateReto}
        onRecordIteration={recordEvaluationIteration}
        onApplySuggested={applySuggestedEvaluation}
        onPromoteToPortfolio={promoteToPortfolio}
        onSetRapNivelReal={setRapNivelReal}
        onNotify={showToast}
      />

      <QuickSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        curriculum={curriculum}
        sena={sena}
        progress={progress}
        onSelectModule={setSelectedModule}
        onJumpToSenaRap={handleJumpToSenaRap}
      />

      <ResetConfirmModal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={handleResetConfirm}
      />
    </div>
  )
}
