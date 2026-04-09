/**
 * Formatting utilities for the E-Fashion 360 simulator.
 * All monetary values are in COP by default.
 */

/** Format a number as COP currency (compact: M / K suffixes) */
export function formatCOP(value: number, compact = false): string {
  if (compact) {
    if (Math.abs(value) >= 1_000_000) {
      return `$${(value / 1_000_000).toFixed(1)}M`
    }
    if (Math.abs(value) >= 1_000) {
      return `$${(value / 1_000).toFixed(0)}K`
    }
    return `$${value.toFixed(0)}`
  }
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

/** Format a percentage (0.012 → "1.2%") */
export function formatPct(value: number, decimals = 1): string {
  return `${(value * 100).toFixed(decimals)}%`
}

/** Format a delta percentage with sign (+25.3% / −8.1%) */
export function formatDelta(value: number, decimals = 1): string {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(decimals)}%`
}

/** Format a ratio (ROAS, MER) */
export function formatRatio(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}x`
}

/** Format a plain integer with thousands separator */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('es-CO').format(Math.round(value))
}

/** Format months (1 → "1 mes", 2.3 → "2.3 meses") */
export function formatMonths(value: number): string {
  if (!isFinite(value) || value > 36) return '> 36 meses'
  if (value < 0.1) return '< 0.1 mes'
  const rounded = parseFloat(value.toFixed(1))
  return `${rounded} ${rounded === 1 ? 'mes' : 'meses'}`
}

/** Format ROI as percentage */
export function formatROI(value: number): string {
  if (!isFinite(value)) return 'N/D'
  const sign = value >= 0 ? '+' : ''
  return `${sign}${(value * 100).toFixed(0)}%`
}
