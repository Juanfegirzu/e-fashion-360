/**
 * CURRENT SCENARIO CALCULATIONS
 * ──────────────────────────────
 * Pure functions that derive all metrics from the user's baseline inputs.
 * No side effects, safe to call in useMemo.
 */

import type { CurrentInputs, CurrentMetrics } from '../types'

/**
 * Compute all derived metrics for the CURRENT scenario.
 *
 * @param inputs   - Raw user inputs
 * @param useAuto  - If true, avgTicket is derived from sales / orders
 * @param manual   - Manual avgTicket override (used when useAuto = false)
 */
export function computeCurrentMetrics(
  inputs: CurrentInputs,
  useAuto: boolean,
  manual: number,
): CurrentMetrics {
  const { sales, sessions, conversionRate, adSpend } = inputs

  // Guard against division by zero / nonsensical inputs
  const safeSessions = Math.max(sessions, 1)
  const safeCR       = Math.max(conversionRate, 0.0001)
  const safeAdSpend  = Math.max(adSpend, 1)

  const orders    = safeSessions * safeCR
  const safeOrders = Math.max(orders, 0.01)

  const autoAvgTicket = sales / safeOrders
  const avgTicket     = useAuto ? autoAvgTicket : Math.max(manual, 1_000)

  const cpa = safeAdSpend / safeOrders
  const mer = sales / safeAdSpend   // MER ≈ ROAS when all revenue is tracked

  return { orders, avgTicket, cpa, mer }
}
