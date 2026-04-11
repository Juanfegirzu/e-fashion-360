/**
 * CURRENT SCENARIO PANEL
 * ───────────────────────
 * All metrics are interconnected via cascade logic:
 *   • Moving a slider → updates related metrics automatically
 *   • Double-clicking a value → inline edit mode, NO cascade (direct override)
 */

import { useState, useRef, useEffect } from 'react'
import { ChevronDown, ChevronUp, Pencil } from 'lucide-react'
import { Tooltip } from '../ui/Tooltip'
import type { SimInputs } from '../../types'
import { BOUNDS } from '../../data/defaults'
import { formatCOP, formatPct, formatRatio, formatNumber } from '../../lib/formatters'

interface Props {
  inputs: SimInputs
  setField: (field: keyof SimInputs, value: number, cascade?: boolean) => void
}

// ── Inline editable value display ────────────────────────────────────────────
interface EditableProps {
  value: string           // formatted display string
  onCommit: (raw: string) => void
}

function EditableValue({ value, onCommit }: EditableProps) {
  const [editing, setEditing] = useState(false)
  const [raw, setRaw] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.select()
    }
  }, [editing])

  const start = () => {
    setRaw(value.replace(/[^0-9.]/g, ''))
    setEditing(true)
  }

  const commit = () => {
    if (raw.trim()) onCommit(raw)
    setEditing(false)
  }

  if (editing) {
    return (
      <input
        ref={inputRef}
        type="text"
        value={raw}
        onChange={e => setRaw(e.target.value)}
        onBlur={commit}
        onKeyDown={e => {
          if (e.key === 'Enter') commit()
          if (e.key === 'Escape') setEditing(false)
        }}
        className="w-28 bg-zinc-800 border border-brand-gold rounded px-2 py-0.5
                   text-sm font-bold text-zinc-100 tabular-nums text-right
                   focus:outline-none focus:ring-1 focus:ring-brand-gold/50"
      />
    )
  }

  return (
    <span
      className="group flex items-center gap-1 cursor-pointer"
      title="Doble clic para editar directamente (sin modificar otras métricas)"
      onDoubleClick={start}
    >
      <span className="text-sm font-bold tabular-nums text-brand-gold
                        group-hover:text-brand-gold-lt transition-colors">
        {value}
      </span>
      <Pencil
        size={9}
        className="text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity"
      />
    </span>
  )
}

// ── Metric row with slider + cascade indicator ────────────────────────────────
interface MetricRowProps {
  label: string
  displayValue: string
  sliderVal: number     // value passed to the slider input (may be scaled, e.g. CR × 100)
  sliderMin: number
  sliderMax: number
  sliderStep: number
  onSlide: (v: number) => void       // slider movement → with cascade
  onDirectEdit: (raw: string) => void // double-click edit → no cascade
  cascadeHint: string
  tooltip?: string
}

function MetricRow({
  label, displayValue, sliderVal,
  sliderMin, sliderMax, sliderStep,
  onSlide, onDirectEdit, cascadeHint, tooltip,
}: MetricRowProps) {
  const pct = Math.max(0, Math.min(100, ((sliderVal - sliderMin) / (sliderMax - sliderMin)) * 100))
  const trackStyle: React.CSSProperties = {
    background: `linear-gradient(to right, #C9A84C 0%, #C9A84C ${pct}%, #27272a ${pct}%, #27272a 100%)`,
  }

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-zinc-400">{label}</span>
          {tooltip && <Tooltip content={tooltip} />}
        </div>
        <EditableValue value={displayValue} onCommit={onDirectEdit} />
      </div>
      <input
        type="range"
        min={sliderMin}
        max={sliderMax}
        step={sliderStep}
        value={sliderVal}
        onChange={e => onSlide(parseFloat(e.target.value))}
        className="slider"
        style={trackStyle}
      />
      <p className="text-[10px] text-zinc-700 text-right">{cascadeHint}</p>
    </div>
  )
}

// ── Section header ────────────────────────────────────────────────────────────
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <p className="text-[10px] font-semibold text-zinc-600 uppercase tracking-widest">{title}</p>
      {children}
    </div>
  )
}

// ── Main panel ────────────────────────────────────────────────────────────────
export function CurrentScenarioPanel({ inputs, setField }: Props) {
  const [expanded, setExpanded] = useState(true)

  const sf = (field: keyof SimInputs) => ({
    withCascade:  (v: number)   => setField(field, v, true),
    directEdit:   (raw: string) => {
      const n = parseFloat(raw.replace(/,/g, ''))
      if (!isNaN(n) && n > 0) setField(field, n, false)
    },
  })

  // CR helper — slider works in % (e.g. 1.2), internal is decimal (0.012)
  const crSliderVal = inputs.conversionRate * 100

  return (
    <div className="card p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-zinc-100">Escenario actual</h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Mueve un slider y las métricas relacionadas se actualizan solas.
            Doble clic en un valor para editarlo directamente.
          </p>
        </div>
        <button
          onClick={() => setExpanded(v => !v)}
          className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 transition-colors"
        >
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Ventas',   value: formatCOP(inputs.sales, true) },
          { label: 'ROAS',     value: formatRatio(inputs.roas) },
          { label: 'Conv.',    value: formatPct(inputs.conversionRate) },
        ].map(item => (
          <div key={item.label} className="card-sm px-3 py-2 text-center">
            <div className="text-[11px] text-zinc-500">{item.label}</div>
            <div className="text-sm font-semibold text-zinc-100 tabular-nums">{item.value}</div>
          </div>
        ))}
      </div>

      {expanded && (
        <div className="space-y-6 pt-1">

          {/* TRÁFICO */}
          <Section title="Tráfico">
            <MetricRow
              label="Sesiones mensuales"
              displayValue={formatNumber(inputs.sessions)}
              sliderVal={inputs.sessions}
              sliderMin={BOUNDS.sessions.min}
              sliderMax={BOUNDS.sessions.max}
              sliderStep={BOUNDS.sessions.step}
              onSlide={sf('sessions').withCascade}
              onDirectEdit={sf('sessions').directEdit}
              cascadeHint="→ actualiza pedidos, ticket, CPA"
              tooltip="Visitas únicas mensuales al sitio web."
            />
            <MetricRow
              label="Tasa de conversión"
              displayValue={formatPct(inputs.conversionRate, 2)}
              sliderVal={crSliderVal}
              sliderMin={0.1}
              sliderMax={15}
              sliderStep={0.1}
              onSlide={v => setField('conversionRate', v / 100, true)}
              onDirectEdit={raw => {
                const n = parseFloat(raw)
                if (!isNaN(n) && n > 0) setField('conversionRate', n / 100, false)
              }}
              cascadeHint="→ actualiza pedidos, ticket, CPA"
              tooltip="% de sesiones que resultan en compra. Promedio moda ecommerce: 1–3%."
            />
            <MetricRow
              label="Pedidos estimados"
              displayValue={formatNumber(inputs.orders)}
              sliderVal={inputs.orders}
              sliderMin={BOUNDS.orders.min}
              sliderMax={BOUNDS.orders.max}
              sliderStep={BOUNDS.orders.step}
              onSlide={sf('orders').withCascade}
              onDirectEdit={sf('orders').directEdit}
              cascadeHint="→ actualiza conversión, ticket, CPA"
              tooltip="Pedidos = Sesiones × Tasa de conversión. Editable: ajusta la conversión para cuadrar."
            />
          </Section>

          {/* TICKET & VENTAS */}
          <Section title="Ticket & Ventas">
            <MetricRow
              label="Ticket promedio"
              displayValue={formatCOP(inputs.avgTicket, true)}
              sliderVal={inputs.avgTicket}
              sliderMin={BOUNDS.avgTicket.min}
              sliderMax={BOUNDS.avgTicket.max}
              sliderStep={BOUNDS.avgTicket.step}
              onSlide={sf('avgTicket').withCascade}
              onDirectEdit={sf('avgTicket').directEdit}
              cascadeHint="→ actualiza ventas, ROAS"
              tooltip="Valor promedio por pedido = Ventas / Pedidos."
            />
            <MetricRow
              label="Ventas mensuales"
              displayValue={formatCOP(inputs.sales, true)}
              sliderVal={inputs.sales}
              sliderMin={BOUNDS.sales.min}
              sliderMax={BOUNDS.sales.max}
              sliderStep={BOUNDS.sales.step}
              onSlide={sf('sales').withCascade}
              onDirectEdit={sf('sales').directEdit}
              cascadeHint="→ actualiza ticket, ROAS"
              tooltip="Facturación mensual total del ecommerce en COP."
            />
          </Section>

          {/* PAUTA */}
          <Section title="Pauta publicitaria">
            <MetricRow
              label="Inversión en pauta"
              displayValue={formatCOP(inputs.adSpend, true)}
              sliderVal={inputs.adSpend}
              sliderMin={BOUNDS.adSpend.min}
              sliderMax={BOUNDS.adSpend.max}
              sliderStep={BOUNDS.adSpend.step}
              onSlide={sf('adSpend').withCascade}
              onDirectEdit={sf('adSpend').directEdit}
              cascadeHint="→ actualiza ROAS, CPA"
              tooltip="Inversión mensual en publicidad paga (Meta Ads, Google Ads, etc.)."
            />
            <MetricRow
              label="ROAS actual"
              displayValue={formatRatio(inputs.roas)}
              sliderVal={inputs.roas}
              sliderMin={BOUNDS.roas.min}
              sliderMax={BOUNDS.roas.max}
              sliderStep={BOUNDS.roas.step}
              onSlide={sf('roas').withCascade}
              onDirectEdit={raw => {
                const n = parseFloat(raw)
                if (!isNaN(n) && n > 0) setField('roas', n, false)
              }}
              cascadeHint="→ actualiza pauta, CPA"
              tooltip="Return on Ad Spend: ventas / pauta. Mover el slider ajusta la inversión en pauta."
            />
            <MetricRow
              label="CPA actual"
              displayValue={formatCOP(inputs.cpa, true)}
              sliderVal={inputs.cpa}
              sliderMin={BOUNDS.cpa.min}
              sliderMax={BOUNDS.cpa.max}
              sliderStep={BOUNDS.cpa.step}
              onSlide={sf('cpa').withCascade}
              onDirectEdit={sf('cpa').directEdit}
              cascadeHint="→ actualiza pauta, ROAS"
              tooltip="Costo por adquisición = Pauta / Pedidos. Editable: ajusta la pauta para cuadrar."
            />
          </Section>

          {/* E-FASHION 360 */}
          <div className="pt-1 border-t border-zinc-800">
            <MetricRow
              label="Inversión E-Fashion 360"
              displayValue={formatCOP(inputs.efashion360, true)}
              sliderVal={inputs.efashion360}
              sliderMin={BOUNDS.efashion360.min}
              sliderMax={BOUNDS.efashion360.max}
              sliderStep={BOUNDS.efashion360.step}
              onSlide={sf('efashion360').withCascade}
              onDirectEdit={sf('efashion360').directEdit}
              cascadeHint="Usado para calcular ROI y payback"
              tooltip="Inversión mensual en el servicio E-Fashion 360."
            />
          </div>

          {/* MER read-only display */}
          <div className="flex items-center justify-between px-3 py-2 card-sm">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-zinc-500">MER</span>
              <Tooltip content="Marketing Efficiency Ratio: ventas totales / pauta. Igual al ROAS en este modelo." />
            </div>
            <span className="text-sm font-semibold text-zinc-300 tabular-nums">
              {formatRatio(inputs.mer)}
            </span>
          </div>

        </div>
      )}
    </div>
  )
}
