import { TrendingUp } from 'lucide-react'
import type { CurrentInputs, CurrentMetrics, ScenarioResult } from '../../types'
import { formatCOP, formatPct, formatRatio, formatNumber, formatROI, formatMonths, formatDelta } from '../../lib/formatters'

interface ScenarioCardProps {
  scenario: ScenarioResult | null
  current?: { inputs: CurrentInputs; metrics: CurrentMetrics }
  isCurrentScenario?: boolean
}

export function ScenarioCard({ scenario, current, isCurrentScenario }: ScenarioCardProps) {
  if (isCurrentScenario && current) {
    const { inputs, metrics } = current
    const orders = metrics.orders

    return (
      <div className="card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Actual
            </span>
            <p className="text-lg font-semibold text-zinc-100 mt-0.5">
              {formatCOP(inputs.sales, true)}
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center">
            <span className="text-xs font-bold text-zinc-400">A</span>
          </div>
        </div>

        <div className="space-y-2">
          <Row label="Sesiones"    value={formatNumber(inputs.sessions)} />
          <Row label="Conversión"  value={formatPct(inputs.conversionRate, 2)} />
          <Row label="Pedidos"     value={formatNumber(orders)} />
          <Row label="Ticket"      value={formatCOP(metrics.avgTicket, true)} />
          <Row label="ROAS"        value={formatRatio(inputs.roas)} />
          <Row label="CPA"         value={formatCOP(metrics.cpa, true)} />
          <Row label="MER"         value={formatRatio(metrics.mer)} />
          <Row label="Pauta"       value={formatCOP(inputs.adSpend, true)} />
        </div>
      </div>
    )
  }

  if (!scenario) return null

  const isAggressive = scenario.label === 'Agresivo'

  return (
    <div className={`card p-5 space-y-4 ${
      isAggressive
        ? 'border-brand-gold/30 bg-gradient-to-b from-brand-gold/5 to-transparent'
        : 'border-blue-500/20 bg-gradient-to-b from-blue-500/5 to-transparent'
    }`}>
      <div className="flex items-center justify-between">
        <div>
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: scenario.color }}
          >
            {scenario.label}
          </span>
          <p className="text-lg font-semibold text-zinc-100 mt-0.5">
            {formatCOP(scenario.sales, true)}
          </p>
        </div>
        <div className="text-right">
          <div className={`text-sm font-bold ${
            scenario.salesIncrementPct >= 0 ? 'text-emerald-400' : 'text-rose-400'
          }`}>
            {formatDelta(scenario.salesIncrementPct)}
          </div>
          <div className="text-[10px] text-zinc-600">en ventas</div>
        </div>
      </div>

      {/* Increment highlight */}
      {scenario.salesIncrement > 0 && (
        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2">
          <TrendingUp size={13} className="text-emerald-400 flex-shrink-0" />
          <span className="text-xs text-emerald-400">
            +{formatCOP(scenario.salesIncrement, true)} adicionales
          </span>
        </div>
      )}

      <div className="space-y-2">
        <Row
          label="Sesiones"
          value={formatNumber(scenario.sessions)}
          delta={`+${((scenario.sessions / (current?.inputs.sessions ?? 1) - 1) * 100).toFixed(0)}%`}
        />
        <Row
          label="Conversión"
          value={formatPct(scenario.conversionRate, 2)}
          delta={`+${((scenario.conversionRate / (current?.inputs.conversionRate ?? 1) - 1) * 100).toFixed(0)}%`}
        />
        <Row label="Pedidos"  value={formatNumber(scenario.orders)} />
        <Row label="Ticket"   value={formatCOP(scenario.avgTicket, true)} />
        <Row label="ROAS"     value={formatRatio(scenario.roas)}
          delta={scenario.roasDiff >= 0 ? `+${scenario.roasDiff.toFixed(2)}x` : `${scenario.roasDiff.toFixed(2)}x`}
          deltaPositive={scenario.roasDiff >= 0}
        />
        <Row label="CPA"      value={formatCOP(scenario.cpa, true)} />
        <Row label="MER"      value={formatRatio(scenario.mer)} />
        <Row label="Pauta"    value={formatCOP(scenario.adSpend, true)} />
      </div>

      {/* EF360 metrics */}
      <div className="border-t border-zinc-800 pt-3 space-y-2">
        <p className="text-[10px] font-medium text-zinc-600 uppercase tracking-wider">E-Fashion 360</p>
        <Row label="Inversión"  value={formatCOP(scenario.efashion360, true)} />
        <Row
          label="ROI"
          value={formatROI(scenario.roi)}
          delta={null}
          valueColor={scenario.roi > 0 ? 'text-emerald-400' : 'text-rose-400'}
        />
        <Row label="Payback"  value={formatMonths(scenario.paybackMonths)} />
      </div>
    </div>
  )
}

interface RowProps {
  label: string
  value: string
  delta?: string | null
  deltaPositive?: boolean
  valueColor?: string
}

function Row({ label, value, delta, deltaPositive, valueColor }: RowProps) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-zinc-600">{label}</span>
      <div className="flex items-center gap-2">
        {delta && (
          <span className={`text-[10px] font-medium ${deltaPositive !== false ? 'text-emerald-500' : 'text-rose-500'}`}>
            {delta}
          </span>
        )}
        <span className={`text-xs font-semibold tabular-nums ${valueColor ?? 'text-zinc-300'}`}>
          {value}
        </span>
      </div>
    </div>
  )
}
