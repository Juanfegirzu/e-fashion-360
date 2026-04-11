/**
 * CASCADE ENGINE
 * ──────────────
 * When the user moves a slider for any metric, cascadeFrom() recalculates
 * all mathematically-linked metrics to maintain consistency.
 *
 * Cascade rules (which field drives which):
 *   sessions        → orders, avgTicket, cpa
 *   conversionRate  → orders, avgTicket, cpa
 *   orders          → conversionRate, avgTicket, cpa
 *   avgTicket       → sales, roas, mer
 *   sales           → roas, avgTicket, mer
 *   adSpend         → roas, cpa, mer
 *   roas            → adSpend, cpa, mer
 *   cpa             → adSpend, roas, mer
 *   efashion360     → no cascade (independent)
 *   mer             → read-only, no slider
 */

import type { SimInputs } from '../types'

type CascadeField = Exclude<keyof SimInputs, 'mer'>

function safe(n: number, fallback: number): number {
  return isFinite(n) && n > 0 ? n : fallback
}

export function cascadeFrom(
  field: CascadeField,
  value: number,
  current: SimInputs,
): SimInputs {
  // Apply the new value first
  const s: SimInputs = { ...current, [field]: value }

  switch (field) {
    case 'sessions': {
      const orders    = safe(s.sessions * s.conversionRate, s.orders)
      const avgTicket = safe(s.sales / orders, s.avgTicket)
      const cpa       = safe(s.adSpend / orders, s.cpa)
      return { ...s, orders, avgTicket, cpa }
    }

    case 'conversionRate': {
      const orders    = safe(s.sessions * s.conversionRate, s.orders)
      const avgTicket = safe(s.sales / orders, s.avgTicket)
      const cpa       = safe(s.adSpend / orders, s.cpa)
      return { ...s, orders, avgTicket, cpa }
    }

    case 'orders': {
      const conversionRate = safe(s.orders / s.sessions, s.conversionRate)
      const avgTicket      = safe(s.sales / s.orders, s.avgTicket)
      const cpa            = safe(s.adSpend / s.orders, s.cpa)
      return { ...s, conversionRate, avgTicket, cpa }
    }

    case 'avgTicket': {
      const sales = safe(s.orders * s.avgTicket, s.sales)
      const roas  = safe(sales / s.adSpend, s.roas)
      const mer   = roas
      return { ...s, sales, roas, mer }
    }

    case 'sales': {
      const roas      = safe(s.sales / s.adSpend, s.roas)
      const avgTicket = safe(s.sales / s.orders, s.avgTicket)
      const mer       = roas
      return { ...s, roas, avgTicket, mer }
    }

    case 'adSpend': {
      const roas = safe(s.sales / s.adSpend, s.roas)
      const cpa  = safe(s.adSpend / s.orders, s.cpa)
      const mer  = roas
      return { ...s, roas, cpa, mer }
    }

    case 'roas': {
      const adSpend = safe(s.sales / s.roas, s.adSpend)
      const cpa     = safe(adSpend / s.orders, s.cpa)
      const mer     = s.roas
      return { ...s, adSpend, cpa, mer }
    }

    case 'cpa': {
      const adSpend = safe(s.cpa * s.orders, s.adSpend)
      const roas    = safe(s.sales / adSpend, s.roas)
      const mer     = roas
      return { ...s, adSpend, roas, mer }
    }

    case 'efashion360':
      return s  // independent, no cascade

    default:
      return s
  }
}
