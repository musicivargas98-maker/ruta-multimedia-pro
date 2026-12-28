import { useState, useCallback, useRef, useEffect } from 'react'
import { CheckCircle2, AlertCircle, Sparkles } from 'lucide-react'
import { useRouteProgress } from './hooks/useRouteProgress'
import { TopBar } from './components/TopBar'
import { DashboardHeader } from './components/DashboardHeader'
import { LevelMapView } from './components/LevelMapView'
import { ModuleDrawer } from './components/ModuleDrawer'
import { SenaBaseView } from './components/SenaBaseView'
import { PortfolioView } from './components/PortfolioView'
import { ElectivesView } from './components/ElectivesView'
import { QuickSearchModal } from './components/QuickSearchModal'
import { ResetConfirmModal } from './components/ResetConfirmModal'

export default function App() {
  const [activeTab, setActiveTab] = useState('mapa')
  const [selectedModule, setSelectedModule] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [focusLevelReq, setFocusLevelReq] = useState(null)
  const [senaJumpSearch, setSenaJumpSearch] = useState(null)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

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
    setRapNivelReal,
    setPortfolioUrl,
    setSelectedLineaId,
    toggleElectivo,
    resetProgress,
    exportProgress,
    importProgress,
  } = useRouteProgress({ onLevelCompleted: handleLevelCompleted })

  // Keyboard shortcuts: Ctrl+K / Cmd+K or '/' to open Quick Search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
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
  }, [searchOpen, selectedModule, resetOpen])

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
    setActiveTab('mapa')
    setFocusLevelReq({ levelId, ts: Date.now() })
  }, [])

  const handleJumpToSenaRap = useCallback((rapId) => {
    setActiveTab('sena')
    setSenaJumpSearch({ query: rapId, ts: Date.now() })
  }, [])

  return (
    <div className="min-h-screen text-zinc-100 flex flex-col">
      <TopBar
        metadata={curriculum.metadata}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenSearch={() => setSearchOpen(true)}
        onExport={handleExport}
        onImport={handleImport}
        onRequestReset={() => setResetOpen(true)}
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
            focusRequest={focusLevelReq}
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

      <ModuleDrawer
        selection={selectedModule}
        onClose={() => setSelectedModule(null)}
        progress={progress}
        senaCompetencias={sena.competencias}
        onSetEstado={setModuleEstado}
        onSetFeynman={setModuleFeynman}
        onToggleSubtema={toggleSubtema}
        onSetRapNivelReal={setRapNivelReal}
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
