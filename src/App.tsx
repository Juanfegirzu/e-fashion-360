import { useEffect } from 'react'
import { useSimulator } from './hooks/useSimulator'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { CurrentScenarioPanel } from './components/controls/CurrentScenarioPanel'
import { ProjectionPanel } from './components/controls/ProjectionPanel'
import { ResultsPanel } from './components/results/ResultsPanel'
import { InsightPanel } from './components/results/InsightPanel'
import { ScenarioCard } from './components/results/ScenarioCard'
import { SalesChart } from './components/charts/SalesChart'
import { MetricsChart } from './components/charts/MetricsChart'
import { IncrementalChart } from './components/charts/IncrementalChart'
import { StrategicReading } from './components/StrategicReading'

export default function App() {
  const sim = useSimulator()

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement
    if (sim.darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [sim.darkMode])

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Header
        darkMode={sim.darkMode}
        onToggleTheme={sim.toggleDarkMode}
        onReset={sim.reset}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">

        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-100">
              Simulador de Crecimiento
            </h1>
            <span className="hidden sm:inline-flex items-center text-xs bg-brand-gold/15 text-brand-gold border border-brand-gold/30 px-2.5 py-1 rounded-full font-medium">
              E-Fashion 360
            </span>
          </div>
          <p className="text-sm text-zinc-400 max-w-2xl">
            Mueve las variables de tu negocio y descubre el potencial de crecimiento al optimizar
            la estructura completa de tu ecommerce — no solo la pauta.
          </p>
        </div>

        {/* ── Main two-column layout ────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Left: Controls */}
          <div className="space-y-5">
            <CurrentScenarioPanel
              inputs={sim.inputs}
              metrics={sim.currentMetrics}
              useAutoTicket={sim.useAutoTicket}
              manualTicket={sim.manualTicket}
              onChangeInputs={sim.setInputs}
              onSetAutoTicket={sim.setUseAutoTicket}
              onSetManualTicket={sim.setManualTicket}
            />
            <ProjectionPanel
              deltas={sim.deltas}
              onChange={sim.setDeltas}
            />
          </div>

          {/* Right: Results */}
          <div className="space-y-5">
            <ResultsPanel
              inputs={sim.inputs}
              metrics={sim.currentMetrics}
              projected={sim.projected}
              aggressive={sim.aggressive}
            />
            <InsightPanel insights={sim.insights} />
          </div>
        </div>

        {/* ── Scenario comparison cards ─────────────────────────────────── */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-base font-semibold text-zinc-100">Comparativa de escenarios</h2>
            <div className="flex-1 h-px bg-zinc-800" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <ScenarioCard
              scenario={null}
              current={{ inputs: sim.inputs, metrics: sim.currentMetrics }}
              isCurrentScenario
            />
            <ScenarioCard
              scenario={sim.projected}
              current={{ inputs: sim.inputs, metrics: sim.currentMetrics }}
            />
            <ScenarioCard
              scenario={sim.aggressive}
              current={{ inputs: sim.inputs, metrics: sim.currentMetrics }}
            />
          </div>
        </div>

        {/* ── Charts section ────────────────────────────────────────────── */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-base font-semibold text-zinc-100">Visualizaciones</h2>
            <div className="flex-1 h-px bg-zinc-800" />
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SalesChart
                inputs={sim.inputs}
                projected={sim.projected}
                aggressive={sim.aggressive}
              />
              <div className="space-y-6">
                {/* Quick stats sidebar */}
                <div className="card p-5 space-y-4">
                  <h3 className="text-sm font-semibold text-zinc-100">Resumen de impacto</h3>
                  <div className="space-y-3">
                    {[
                      {
                        label: 'Crecimiento proyectado',
                        value: `+${sim.projected.salesIncrementPct.toFixed(1)}%`,
                        color: 'text-blue-400',
                      },
                      {
                        label: 'Crecimiento agresivo',
                        value: `+${sim.aggressive.salesIncrementPct.toFixed(1)}%`,
                        color: 'text-brand-gold',
                      },
                      {
                        label: 'ROAS proyectado',
                        value: `${sim.projected.roas.toFixed(2)}x`,
                        color: 'text-emerald-400',
                      },
                      {
                        label: 'ROI E-Fashion 360',
                        value: `${(sim.projected.roi * 100).toFixed(0)}%`,
                        color: sim.projected.roi > 0 ? 'text-emerald-400' : 'text-rose-400',
                      },
                    ].map(item => (
                      <div key={item.label} className="flex items-center justify-between py-2 border-b border-zinc-800 last:border-0">
                        <span className="text-xs text-zinc-500">{item.label}</span>
                        <span className={`text-sm font-bold tabular-nums ${item.color}`}>
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <MetricsChart
              inputs={sim.inputs}
              metrics={sim.currentMetrics}
              projected={sim.projected}
              aggressive={sim.aggressive}
            />

            <IncrementalChart
              inputs={sim.inputs}
              projected={sim.projected}
              aggressive={sim.aggressive}
            />
          </div>
        </div>

        {/* ── Strategic reading ─────────────────────────────────────────── */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-base font-semibold text-zinc-100">Análisis estratégico</h2>
            <div className="flex-1 h-px bg-zinc-800" />
          </div>
          <StrategicReading reading={sim.strategicReading} />
        </div>

      </main>

      <Footer />
    </div>
  )
}
