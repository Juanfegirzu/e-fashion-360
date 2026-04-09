import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { SliderInput } from './SliderInput'
import { Toggle } from '../ui/Toggle'
import { Tooltip } from '../ui/Tooltip'
import type { CurrentInputs, CurrentMetrics } from '../../types'
import { BOUNDS } from '../../data/defaults'
import { formatCOP, formatPct, formatRatio, formatNumber } from '../../lib/formatters'

interface Props {
  inputs: CurrentInputs
  metrics: CurrentMetrics
  useAutoTicket: boolean
  manualTicket: number
  onChangeInputs: (p: Partial<CurrentInputs>) => void
  onSetAutoTicket: (v: boolean) => void
  onSetManualTicket: (v: number) => void
}

export function CurrentScenarioPanel({
  inputs, metrics, useAutoTicket, manualTicket,
  onChangeInputs, onSetAutoTicket, onSetManualTicket,
}: Props) {
  const [expanded, setExpanded] = useState(true)

  return (
    <div className="card p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-zinc-100">Escenario actual</h2>
          <p className="text-xs text-zinc-500 mt-0.5">Datos base de tu negocio</p>
        </div>
        <button
          onClick={() => setExpanded(v => !v)}
          className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 transition-colors"
        >
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>

      {/* Quick summary strip */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Ventas',    value: formatCOP(inputs.sales, true) },
          { label: 'ROAS',      value: formatRatio(inputs.roas) },
          { label: 'Conv.',     value: formatPct(inputs.conversionRate) },
        ].map(item => (
          <div key={item.label} className="card-sm px-3 py-2 text-center">
            <div className="text-[11px] text-zinc-500">{item.label}</div>
            <div className="text-sm font-semibold text-zinc-100 tabular-nums">{item.value}</div>
          </div>
        ))}
      </div>

      {expanded && (
        <div className="space-y-5 pt-1">
          {/* Ventas actuales */}
          <SliderInput
            label="Ventas actuales"
            value={inputs.sales}
            min={BOUNDS.sales.min}
            max={BOUNDS.sales.max}
            step={BOUNDS.sales.step}
            onChange={v => onChangeInputs({ sales: v })}
            format={v => formatCOP(v, true)}
            tooltip="Facturación mensual total del ecommerce en COP."
          />

          {/* Sesiones */}
          <SliderInput
            label="Sesiones mensuales"
            value={inputs.sessions}
            min={BOUNDS.sessions.min}
            max={BOUNDS.sessions.max}
            step={BOUNDS.sessions.step}
            onChange={v => onChangeInputs({ sessions: v })}
            format={v => formatNumber(v)}
            tooltip="Visitas únicas mensuales al sitio web."
          />

          {/* Tasa de conversión */}
          <SliderInput
            label="Tasa de conversión"
            value={inputs.conversionRate}
            min={BOUNDS.conversionRate.min}
            max={BOUNDS.conversionRate.max}
            step={BOUNDS.conversionRate.step}
            onChange={v => onChangeInputs({ conversionRate: v })}
            format={v => formatPct(v, 2)}
            tooltip="% de sesiones que resultan en una compra. Promedio moda ecommerce: 1–3%."
          />

          {/* Inversión en pauta */}
          <SliderInput
            label="Inversión en pauta"
            value={inputs.adSpend}
            min={BOUNDS.adSpend.min}
            max={BOUNDS.adSpend.max}
            step={BOUNDS.adSpend.step}
            onChange={v => onChangeInputs({ adSpend: v })}
            format={v => formatCOP(v, true)}
            tooltip="Inversión mensual en publicidad paga (Meta Ads, Google Ads, etc.)."
          />

          {/* ROAS */}
          <SliderInput
            label="ROAS actual"
            value={inputs.roas}
            min={BOUNDS.roas.min}
            max={BOUNDS.roas.max}
            step={BOUNDS.roas.step}
            onChange={v => onChangeInputs({ roas: v })}
            format={v => `${v.toFixed(1)}x`}
            tooltip="Return on Ad Spend: ventas atribuidas / inversión en pauta. Se usa como referencia; el ROAS proyectado se deriva de las fórmulas del simulador."
          />

          {/* Inversión E-Fashion 360 */}
          <div className="pt-1 border-t border-zinc-800">
            <SliderInput
              label="Inversión E-Fashion 360"
              value={inputs.efashion360}
              min={BOUNDS.efashion360.min}
              max={BOUNDS.efashion360.max}
              step={BOUNDS.efashion360.step}
              onChange={v => onChangeInputs({ efashion360: v })}
              format={v => formatCOP(v, true)}
              tooltip="Inversión mensual en el servicio E-Fashion 360. Se usa para calcular ROI y payback."
            />
          </div>

          {/* Ticket promedio */}
          <div className="pt-1 border-t border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-zinc-400">Ticket promedio</span>
                <Tooltip content="Valor promedio por pedido. Se calcula como Ventas / Pedidos. Puedes editarlo manualmente si los datos no cuadran." />
              </div>
              <Toggle
                checked={!useAutoTicket}
                onChange={v => onSetAutoTicket(!v)}
                label={useAutoTicket ? 'Auto' : 'Manual'}
                size="sm"
              />
            </div>

            {useAutoTicket ? (
              <div className="card-sm px-4 py-3 flex items-center justify-between">
                <span className="text-xs text-zinc-500">Calculado automáticamente</span>
                <span className="text-sm font-semibold text-brand-gold tabular-nums">
                  {formatCOP(metrics.avgTicket)}
                </span>
              </div>
            ) : (
              <SliderInput
                label="Ticket manual"
                value={manualTicket || metrics.avgTicket}
                min={BOUNDS.avgTicket.min}
                max={BOUNDS.avgTicket.max}
                step={BOUNDS.avgTicket.step}
                onChange={onSetManualTicket}
                format={v => formatCOP(v, true)}
              />
            )}

            {/* Derived quick metrics */}
            <div className="grid grid-cols-2 gap-2">
              <div className="card-sm px-3 py-2">
                <div className="text-[10px] text-zinc-600">Pedidos est.</div>
                <div className="text-sm font-semibold text-zinc-300 tabular-nums">
                  {formatNumber(metrics.orders)}
                </div>
              </div>
              <div className="card-sm px-3 py-2">
                <div className="text-[10px] text-zinc-600">CPA actual</div>
                <div className="text-sm font-semibold text-zinc-300 tabular-nums">
                  {formatCOP(metrics.cpa, true)}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
