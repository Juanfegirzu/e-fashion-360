import { Lightbulb, AlertTriangle, TrendingUp } from 'lucide-react'
import type { InsightMessage } from '../../types'

interface Props {
  insights: InsightMessage[]
}

const icons = {
  positive: TrendingUp,
  warning:  AlertTriangle,
  info:     Lightbulb,
}

const styles = {
  positive: {
    container: 'bg-emerald-500/8 border-emerald-500/25',
    icon:      'text-emerald-400',
    text:      'text-emerald-300/90',
  },
  warning: {
    container: 'bg-amber-500/8 border-amber-500/25',
    icon:      'text-amber-400',
    text:      'text-amber-300/90',
  },
  info: {
    container: 'bg-blue-500/8 border-blue-500/25',
    icon:      'text-blue-400',
    text:      'text-blue-300/90',
  },
}

export function InsightPanel({ insights }: Props) {
  if (!insights.length) return null

  return (
    <div className="card p-5 space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-zinc-100">Insights estratégicos</h2>
        <p className="text-xs text-zinc-500 mt-0.5">Generados en tiempo real según tu escenario</p>
      </div>

      <div className="space-y-2.5">
        {insights.map(insight => {
          const Icon = icons[insight.type]
          const style = styles[insight.type]

          return (
            <div
              key={insight.id}
              className={`flex gap-3 rounded-xl border px-4 py-3 ${style.container}`}
            >
              <Icon size={14} className={`${style.icon} flex-shrink-0 mt-0.5`} />
              <p className={`text-xs leading-relaxed ${style.text}`}>
                {insight.message}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
