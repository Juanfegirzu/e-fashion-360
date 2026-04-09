import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import type { CurrentInputs, CurrentMetrics, ScenarioResult } from '../../types'
import { formatRatio, formatNumber, formatPct } from '../../lib/formatters'

interface Props {
  inputs: CurrentInputs
  metrics: CurrentMetrics
  projected: ScenarioResult
  aggressive: ScenarioResult
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 shadow-xl">
      <p className="text-xs text-zinc-400 mb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span className="text-zinc-400">{p.name}:</span>
          <span className="text-zinc-100 font-semibold tabular-nums">{p.value.toFixed(2)}</span>
        </div>
      ))}
    </div>
  )
}

export function MetricsChart({ inputs, metrics, projected, aggressive }: Props) {
  const roasData = [
    { name: 'Actual',      ROAS: inputs.roas,     MER: metrics.mer },
    { name: 'Proyectado',  ROAS: projected.roas,  MER: projected.mer },
    { name: 'Agresivo',    ROAS: aggressive.roas, MER: aggressive.mer },
  ]

  const convData = [
    {
      name: 'Actual',
      Sesiones: inputs.sessions / 1000,
      'Conv. %': inputs.conversionRate * 100,
      Pedidos:  metrics.orders / 100,
    },
    {
      name: 'Proyectado',
      Sesiones: projected.sessions / 1000,
      'Conv. %': projected.conversionRate * 100,
      Pedidos:  projected.orders / 100,
    },
    {
      name: 'Agresivo',
      Sesiones: aggressive.sessions / 1000,
      'Conv. %': aggressive.conversionRate * 100,
      Pedidos:  aggressive.orders / 100,
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {/* ROAS / MER */}
      <div className="card p-5 space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">ROAS & MER</h3>
          <p className="text-xs text-zinc-500 mt-0.5">Eficiencia publicitaria por escenario</p>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={roasData} barGap={4} barCategoryGap="35%">
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#71717a', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}x`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff08' }} />
            <Legend wrapperStyle={{ fontSize: 10, color: '#71717a' }} iconType="circle" iconSize={7} />
            <Bar dataKey="ROAS" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="MER"  fill="#8B5CF6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Sessions & Conversion */}
      <div className="card p-5 space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Sesiones & Conversión</h3>
          <p className="text-xs text-zinc-500 mt-0.5">
            Sesiones (÷1K) · Conv. % · Pedidos (÷100)
          </p>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={convData} barGap={4} barCategoryGap="35%">
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#71717a', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff08' }} />
            <Legend wrapperStyle={{ fontSize: 10, color: '#71717a' }} iconType="circle" iconSize={7} />
            <Bar dataKey="Sesiones"  fill="#10B981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Conv. %"   fill="#F59E0B" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Pedidos"   fill="#EC4899" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
