import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell,
} from 'recharts'
import type { CurrentInputs, ScenarioResult } from '../../types'
import { formatCOP } from '../../lib/formatters'

interface Props {
  inputs: CurrentInputs
  projected: ScenarioResult
  aggressive: ScenarioResult
}

// Custom tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 shadow-xl">
      <p className="text-xs text-zinc-400 mb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span className="text-zinc-400">{p.name}:</span>
          <span className="text-zinc-100 font-semibold tabular-nums">{formatCOP(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

export function SalesChart({ inputs, projected, aggressive }: Props) {
  const data = [
    {
      name: 'Ventas',
      Actual:      inputs.sales,
      Proyectado:  projected.sales,
      Agresivo:    aggressive.sales,
    },
    {
      name: 'Inc. Ventas',
      Actual:      0,
      Proyectado:  Math.max(projected.salesIncrement, 0),
      Agresivo:    Math.max(aggressive.salesIncrement, 0),
    },
  ]

  return (
    <div className="card p-5 space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-zinc-100">Comparativa de ventas</h3>
        <p className="text-xs text-zinc-500 mt-0.5">Actual vs. escenarios proyectados</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barGap={4} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: '#71717a', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={v => formatCOP(v, true)}
            tick={{ fill: '#71717a', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={55}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff08' }} />
          <Legend
            wrapperStyle={{ fontSize: 11, color: '#71717a', paddingTop: 8 }}
            iconType="circle"
            iconSize={8}
          />
          <Bar dataKey="Actual"     fill="#52525b" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Proyectado" fill="#3B82F6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Agresivo"   fill="#C9A84C" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
