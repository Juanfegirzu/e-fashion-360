import { useState } from 'react'
import { KPICard } from './KPICard'
import type { CurrentInputs, CurrentMetrics, ScenarioResult } from '../../types'
import {
  formatCOP, formatPct, formatRatio, formatNumber,
  formatROI, formatMonths,
} from '../../lib/formatters'

interface Props {
  inputs: CurrentInputs
  metrics: CurrentMetrics
  projected: ScenarioResult
  aggressive: ScenarioResult
}

type Tab = 'projected' | 'aggressive'

export function ResultsPanel({ inputs, metrics, projected, aggressive }: Props) {
  const [tab, setTab] = useState<Tab>('projected')
  const s = tab === 'projected' ? projected : aggressive

  return (
    <div className="card p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-zinc-100">Resultados proyectados</h2>
          <p className="text-xs text-zinc-500 mt-0.5">Comparativa vs. escenario actual</p>
        </div>
        {/* Scenario tabs */}
        <div className="flex bg-zinc-800 rounded-lg p-0.5 gap-0.5">
          {(['projected', 'aggressive'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`text-xs px-3 py-1.5 rounded-md font-medium transition-all duration-150 ${
                tab === t
                  ? t === 'projected'
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-brand-gold text-zinc-950 shadow'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {t === 'projected' ? 'Proyectado' : 'Agresivo'}
            </button>
          ))}
        </div>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-2 gap-3">
        <KPICard
          label="Ventas proyectadas"
          value={formatCOP(s.sales, true)}
          delta={s.salesIncrementPct}
          deltaFormat="pct"
          accent
          tooltip="Ventas estimadas = Sesiones proyectadas × CR proyectado × Ticket promedio."
        />
        <KPICard
          label="Ingreso incremental"
          value={formatCOP(s.salesIncrement, true)}
          tooltip="Diferencia entre ventas proyectadas y ventas actuales."
        />
      </div>

      {/* Efficiency metrics */}
      <div className="grid grid-cols-3 gap-2">
        <KPICard
          label="ROAS"
          value={formatRatio(s.roas)}
          delta={s.roasDiff}
          deltaFormat="x"
          size="sm"
          tooltip="Ventas proyectadas / Pauta proyectada."
        />
        <KPICard
          label="MER"
          value={formatRatio(s.mer)}
          size="sm"
          tooltip="Marketing Efficiency Ratio: Ventas / Pauta. Igual al ROAS en este modelo."
        />
        <KPICard
          label="CPA est."
          value={formatCOP(s.cpa, true)}
          delta={s.cpa - metrics.cpa}
          deltaFormat="abs"
          deltaInverse
          size="sm"
          tooltip="Costo por adquisición estimado = Pauta / Pedidos proyectados."
        />
      </div>

      {/* Traffic & conversion */}
      <div className="grid grid-cols-2 gap-3">
        <KPICard
          label="Sesiones"
          value={formatNumber(s.sessions)}
          delta={(s.sessions / inputs.sessions - 1) * 100}
          size="sm"
          tooltip="Sesiones proyectadas combinando crecimiento orgánico y efecto de la pauta (con elasticidad 0.65)."
        />
        <KPICard
          label="Conversión"
          value={formatPct(s.conversionRate, 2)}
          delta={(s.conversionRate / inputs.conversionRate - 1) * 100}
          size="sm"
          tooltip="Tasa de conversión proyectada."
        />
        <KPICard
          label="Pedidos est."
          value={formatNumber(s.orders)}
          delta={(s.orders / metrics.orders - 1) * 100}
          size="sm"
          tooltip="Pedidos = Sesiones × Tasa de conversión."
        />
        <KPICard
          label="Ticket prom."
          value={formatCOP(s.avgTicket, true)}
          size="sm"
          tooltip="Ticket promedio usado en la proyección (derivado del escenario actual o manual)."
        />
      </div>

      {/* E-Fashion 360 block */}
      <div className="border-t border-zinc-800 pt-4 space-y-3">
        <p className="text-xs font-semibold text-brand-gold uppercase tracking-wider">
          Impacto E-Fashion 360
        </p>
        <div className="grid grid-cols-3 gap-2">
          <KPICard
            label="Inversión"
            value={formatCOP(s.efashion360, true)}
            size="sm"
            accent
            tooltip="Inversión mensual en el servicio."
          />
          <KPICard
            label="ROI estimado"
            value={formatROI(s.roi)}
            size="sm"
            tooltip="(Ingreso incremental − Inversión EF360) / Inversión EF360."
          />
          <KPICard
            label="Payback"
            value={formatMonths(s.paybackMonths)}
            size="sm"
            tooltip="Meses para recuperar la inversión mensual en EF360 con el ingreso incremental generado."
          />
        </div>
        {/* ROI bar */}
        {s.roi > 0 && (
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-zinc-600">
              <span>Inversión EF360</span>
              <span>Ingreso incremental</span>
            </div>
            <div className="relative h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="absolute left-0 h-full bg-brand-gold rounded-full transition-all duration-500"
                style={{ width: `${Math.min((s.efashion360 / Math.max(s.salesIncrement, 1)) * 100, 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-zinc-600 text-right">
              EF360 representa el {((s.efashion360 / Math.max(s.salesIncrement, 1)) * 100).toFixed(1)}% del ingreso incremental
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
