import { Tooltip } from '../ui/Tooltip'

interface KPICardProps {
  label: string
  value: string
  delta?: number          // raw delta (positive = up)
  deltaFormat?: 'pct' | 'abs' | 'x'
  deltaInverse?: boolean  // true = going up is bad (e.g. CPA)
  tooltip?: string
  accent?: boolean        // gold highlight
  size?: 'sm' | 'md'
}

export function KPICard({
  label, value, delta, deltaFormat = 'pct',
  deltaInverse = false, tooltip, accent = false, size = 'md',
}: KPICardProps) {
  const isPositive = delta !== undefined && (deltaInverse ? delta < 0 : delta > 0)
  const isNegative = delta !== undefined && (deltaInverse ? delta > 0 : delta < 0)

  const deltaColor = isPositive ? 'text-emerald-400' : isNegative ? 'text-rose-400' : 'text-zinc-500'
  const deltaSign  = delta !== undefined && delta >= 0 ? '+' : ''

  const formattedDelta = delta !== undefined ? (() => {
    const abs = Math.abs(delta)
    if (deltaFormat === 'pct')  return `${deltaSign}${delta.toFixed(1)}%`
    if (deltaFormat === 'x')    return `${deltaSign}${delta.toFixed(2)}x`
    if (abs >= 1_000_000) return `${deltaSign}$${(delta / 1_000_000).toFixed(1)}M`
    if (abs >= 1_000)     return `${deltaSign}$${(delta / 1_000).toFixed(0)}K`
    return `${deltaSign}${delta.toFixed(0)}`
  })() : null

  return (
    <div className={`card-sm px-4 ${size === 'sm' ? 'py-3' : 'py-4'} space-y-1.5 ${
      accent ? 'border-brand-gold/30 bg-brand-gold/5' : ''
    }`}>
      <div className="flex items-center gap-1.5">
        <span className="text-[11px] text-zinc-500 font-medium uppercase tracking-wider truncate">
          {label}
        </span>
        {tooltip && <Tooltip content={tooltip} />}
      </div>
      <div className={`font-mono font-semibold tabular-nums ${
        size === 'sm' ? 'text-lg' : 'text-xl'
      } ${accent ? 'text-brand-gold' : 'text-zinc-100'}`}>
        {value}
      </div>
      {formattedDelta !== null && (
        <div className={`text-xs font-medium ${deltaColor}`}>
          {formattedDelta} vs. actual
        </div>
      )}
    </div>
  )
}
