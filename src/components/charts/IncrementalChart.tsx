import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'
import type { CurrentInputs, ScenarioResult } from '../../types'
import { formatCOP, formatMonths } from '../../lib/formatters'

interface Props {
  inputs: CurrentInputs
  projected: ScenarioResult
  aggressive: ScenarioResult
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 shadow-xl">
      <p className="text-xs text-zinc-400 mb-2">Mes {label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: p.stroke }} />
          <span className="text-zinc-400">{p.name}:</span>
          <span className="text-zinc-100 font-semibold tabular-nums">{formatCOP(p.value, true)}</span>
        </div>
      ))}
    </div>
  )
}

export function IncrementalChart({ inputs, projected, aggressive }: Props) {
  // Simulate 6 months of incremental cumulative revenue
  // Assumes the improvement ramps up over the first 3 months then stabilizes
  const rampFactor = (month: number) => Math.min(1, month / 3)

  const data = Array.from({ length: 7 }, (_, i) => {
    const m = i + 1
    const rf = rampFactor(m)
    return {
      month: m,
      'Acumulado proyectado':  projected.salesIncrement  * rf * m,
      'Acumulado agresivo':    aggressive.salesIncrement * rf * m,
      'Costo EF360 acum.':     inputs.efashion360 * m,
    }
  })

  // Payback crossing point
  const paybackMonthProj = projected.salesIncrement > 0
    ? inputs.efashion360 / projected.salesIncrement
    : null

  return (
    <div className="card p-5 space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Impacto incremental acumulado</h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            Ingreso adicional estimado vs. costo acumulado de E-Fashion 360 (6 meses)
          </p>
        </div>
        {paybackMonthProj && (
          <div className="text-right">
            <p className="text-[10px] text-zinc-600 uppercase tracking-wider">Payback estimado</p>
            <p className="text-sm font-semibold text-brand-gold tabular-nums">
              {formatMonths(paybackMonthProj)}
            </p>
          </div>
        )}
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="gradProj" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#3B82F6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="gradAgg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#C9A84C" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#C9A84C" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="gradCost" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis
            dataKey="month"
            tickFormatter={v => `Mes ${v}`}
            tick={{ fill: '#71717a', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={v => formatCOP(v, true)}
            tick={{ fill: '#71717a', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={58}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#3f3f46', strokeWidth: 1 }} />
          <Area
            type="monotone"
            dataKey="Acumulado proyectado"
            stroke="#3B82F6"
            strokeWidth={2}
            fill="url(#gradProj)"
          />
          <Area
            type="monotone"
            dataKey="Acumulado agresivo"
            stroke="#C9A84C"
            strokeWidth={2}
            fill="url(#gradAgg)"
          />
          <Area
            type="monotone"
            dataKey="Costo EF360 acum."
            stroke="#ef4444"
            strokeWidth={1.5}
            strokeDasharray="5 3"
            fill="url(#gradCost)"
          />
        </AreaChart>
      </ResponsiveContainer>

      <p className="text-[10px] text-zinc-600 text-center">
        * Proyección con ramp-up de 3 meses. La línea roja representa el costo acumulado de E-Fashion 360.
        El cruce con la curva azul indica el punto de payback.
      </p>
    </div>
  )
}
