import { TrendingUp, Zap } from 'lucide-react'
import { SliderInput } from './SliderInput'
import type { ProjectionDeltas, ScenarioResult } from '../../types'
import { BOUNDS, AGGRESSIVE_MULTIPLIER } from '../../data/defaults'
import { formatDelta } from '../../lib/formatters'

interface Props {
  deltas: ProjectionDeltas
  projected: ScenarioResult
  aggressive: ScenarioResult
  onChange: (p: Partial<ProjectionDeltas>) => void
}

function deltaFmt(v: number) {
  const sign = v >= 0 ? '+' : ''
  return `${sign}${v.toFixed(0)}%`
}

export function ProjectionPanel({ deltas, projected, aggressive, onChange }: Props) {
  return (
    <div className="card p-5 space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-sm font-semibold text-zinc-100">Escenario proyectado</h2>
        <p className="text-xs text-zinc-500 mt-0.5">
          Mueve los sliders para construir el escenario de crecimiento
        </p>
      </div>

      {/* ── PRIMARY: Sales growth result ─────────────────────────────────── */}
      <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 space-y-3">
        <div className="flex items-center gap-2">
          <TrendingUp size={14} className="text-brand-gold" />
          <p className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
            Crecimiento en ventas
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-0.5">
            <p className="text-[10px] text-zinc-600 uppercase tracking-wider">Proyectado</p>
            <p className={`text-2xl font-bold tabular-nums ${
              projected.salesIncrementPct >= 0 ? 'text-blue-400' : 'text-rose-400'
            }`}>
              {formatDelta(projected.salesIncrementPct, 1)}
            </p>
            <p className="text-[10px] text-zinc-500">
              en ventas mensuales
            </p>
          </div>
          <div className="space-y-0.5">
            <p className="text-[10px] text-zinc-600 uppercase tracking-wider">Agresivo</p>
            <p className={`text-2xl font-bold tabular-nums ${
              aggressive.salesIncrementPct >= 0 ? 'text-brand-gold' : 'text-rose-400'
            }`}>
              {formatDelta(aggressive.salesIncrementPct, 1)}
            </p>
            <p className="text-[10px] text-zinc-500">
              deltas × {AGGRESSIVE_MULTIPLIER}×
            </p>
          </div>
        </div>
      </div>

      {/* Aggressive note */}
      <div className="flex items-start gap-2 bg-brand-gold/8 border border-brand-gold/20 rounded-xl px-3 py-2.5">
        <Zap size={13} className="text-brand-gold mt-0.5 flex-shrink-0" />
        <p className="text-[11px] text-brand-gold/80 leading-relaxed">
          El <strong className="text-brand-gold">escenario agresivo</strong> se genera automáticamente
          aplicando <strong>{AGGRESSIVE_MULTIPLIER}×</strong> los valores que definas aquí.
        </p>
      </div>

      {/* ── DETAIL: The three growth levers ──────────────────────────────── */}
      <div className="space-y-5">
        <SliderInput
          label="Crecimiento de sesiones"
          value={deltas.sessionsDeltaPct}
          min={BOUNDS.sessionsDeltaPct.min}
          max={BOUNDS.sessionsDeltaPct.max}
          step={BOUNDS.sessionsDeltaPct.step}
          onChange={v => onChange({ sessionsDeltaPct: v })}
          format={deltaFmt}
          color="blue"
          tooltip="% de crecimiento orgánico en sesiones (SEO, contenido, referidos, alianzas). El impacto de la pauta se calcula por separado con elasticidad."
        />
        <SliderInput
          label="Mejora en conversión"
          value={deltas.crImprovementPct}
          min={BOUNDS.crImprovementPct.min}
          max={BOUNDS.crImprovementPct.max}
          step={BOUNDS.crImprovementPct.step}
          onChange={v => onChange({ crImprovementPct: v })}
          format={deltaFmt}
          color="blue"
          tooltip="% de mejora sobre la tasa de conversión actual. Ej: +33% sobre 1.2% → 1.6%. Puede venir de UX, checkout, oferta, branding, automatizaciones."
        />
        <SliderInput
          label="Cambio en inversión pauta"
          value={deltas.adSpendDeltaPct}
          min={BOUNDS.adSpendDeltaPct.min}
          max={BOUNDS.adSpendDeltaPct.max}
          step={BOUNDS.adSpendDeltaPct.step}
          onChange={v => onChange({ adSpendDeltaPct: v })}
          format={deltaFmt}
          color="blue"
          tooltip="% de cambio en la inversión mensual en pauta. El impacto en sesiones usa elasticidad 0.65 (rendimientos decrecientes)."
        />
      </div>

      {/* Elasticity note */}
      <div className="card-sm px-3 py-2.5 space-y-1">
        <p className="text-[10px] font-medium text-zinc-500 uppercase tracking-wider">Modelo de elasticidad</p>
        <p className="text-[11px] text-zinc-600 leading-relaxed">
          +10% de pauta → ~+4% sesiones adicionales (60% tráfico pagado × 0.65 elasticidad).
          Esto modela saturación de audiencias y fatiga creativa.
        </p>
      </div>
    </div>
  )
}
