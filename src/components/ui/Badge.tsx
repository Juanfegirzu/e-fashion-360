import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface BadgeProps {
  value: number       // positive = good, negative = bad
  label?: string
  format?: 'pct' | 'abs' | 'x'
  inverse?: boolean   // if true, positive value is "bad" (e.g. CPA going up)
  size?: 'sm' | 'md'
}

export function Badge({ value, label, format = 'pct', inverse = false, size = 'md' }: BadgeProps) {
  const isPositive = inverse ? value < 0 : value > 0
  const isNegative = inverse ? value > 0 : value < 0
  const isNeutral  = value === 0

  const colorClass = isNeutral
    ? 'bg-zinc-800 text-zinc-400'
    : isPositive
    ? 'bg-emerald-500/15 text-emerald-400'
    : 'bg-rose-500/15 text-rose-400'

  const Icon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown

  const formatted = (() => {
    const abs = Math.abs(value)
    const sign = value >= 0 ? '+' : '−'
    if (format === 'pct') return `${sign}${abs.toFixed(1)}%`
    if (format === 'x')   return `${sign}${abs.toFixed(2)}x`
    if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(1)}M`
    if (abs >= 1_000)     return `${sign}$${(abs / 1_000).toFixed(0)}K`
    return `${sign}${abs.toFixed(0)}`
  })()

  const sz = size === 'sm' ? 'text-xs px-2 py-0.5 gap-1' : 'text-xs px-2.5 py-1 gap-1.5'

  return (
    <span className={`inline-flex items-center rounded-full font-medium ${colorClass} ${sz}`}>
      <Icon size={10} strokeWidth={2.5} />
      {formatted}
      {label && <span className="ml-0.5 opacity-70">{label}</span>}
    </span>
  )
}
