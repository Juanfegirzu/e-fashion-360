/**
 * PROJECTION MODEL — E-Fashion 360 Growth Simulator
 * ───────────────────────────────────────────────────
 *
 * CORE IDENTITY
 *   Sales = Sessions × ConversionRate × AvgTicket
 *
 * NON-LINEAR BEHAVIOR
 * ─────────────────────────────────────────────────
 *
 * 1. AD SPEND → SESSIONS (diminishing returns)
 *    Only PAID_TRAFFIC_RATIO of sessions come from paid channels.
 *    Increasing ad spend increases only that fraction, with an elasticity < 1
 *    to model auction saturation & creative fatigue.
 *
 * 2. SESSION DELTA
 *    sessionsDeltaPct = organic/SEO/content growth, independent of ad spend.
 *
 * 3. CONVERSION RATE
 *    CR improvement multiplies on ALL sessions — it's the highest-leverage lever.
 *
 * 4. COMPOUND EFFECT
 *    Sales = Sessions × CR × Ticket → multiplicative growth.
 *
 * TUNABLE CONSTANTS → src/data/defaults.ts
 */

import type { SimInputs, ProjectionDeltas, ScenarioResult } from '../types'
import { PAID_TRAFFIC_RATIO, AD_SPEND_SESSION_ELASTICITY } from '../data/defaults'

export function computeScenario(
  inputs: SimInputs,
  deltas: ProjectionDeltas,
  multiplier: number,
  label: string,
  color: string,
): ScenarioResult {
  const { sessions, conversionRate, adSpend, avgTicket, efashion360, sales, roas } = inputs
  const { sessionsDeltaPct, crImprovementPct, adSpendDeltaPct } = deltas

  const sd  = sessionsDeltaPct * multiplier
  const crd = crImprovementPct * multiplier
  const asd = adSpendDeltaPct  * multiplier

  // ─── 1. Projected Ad Spend ────────────────────────────────────────────────
  const projAdSpend = Math.max(adSpend * (1 + asd / 100), 1)

  // ─── 2. Projected Sessions ────────────────────────────────────────────────
  const organicSessions    = sessions * (1 - PAID_TRAFFIC_RATIO)
  const paidSessions       = sessions * PAID_TRAFFIC_RATIO
  const newOrganicSessions = organicSessions * (1 + sd / 100)
  const paidGrowthFactor   = 1 + (asd / 100) * AD_SPEND_SESSION_ELASTICITY
  const newPaidSessions    = paidSessions * paidGrowthFactor
  const directBoostOnPaid  = paidSessions * (sd / 100)
  const projSessions       = Math.max(newOrganicSessions + newPaidSessions + directBoostOnPaid, 1)

  // ─── 3. Projected Conversion Rate ────────────────────────────────────────
  const projCR = Math.max(conversionRate * (1 + crd / 100), 0.0001)

  // ─── 4. Projected Orders & Sales ─────────────────────────────────────────
  const projOrders = projSessions * projCR
  const projSales  = projOrders * avgTicket

  // ─── 5. Efficiency metrics ───────────────────────────────────────────────
  const projROAS = projAdSpend > 0 ? projSales / projAdSpend : 0
  const projCPA  = projOrders  > 0 ? projAdSpend / projOrders : 0
  const projMER  = projROAS

  // ─── 6. Incremental impact ────────────────────────────────────────────────
  const salesIncrement    = projSales - sales
  const salesIncrementPct = sales > 0 ? (salesIncrement / sales) * 100 : 0
  const roasDiff          = projROAS - roas

  // ─── 7. E-Fashion 360 ROI ────────────────────────────────────────────────
  const safeEF360     = Math.max(efashion360, 1)
  const roi           = (salesIncrement - safeEF360) / safeEF360
  const paybackMonths = salesIncrement > 0 ? safeEF360 / salesIncrement : Infinity

  return {
    label,
    color,
    sessions: projSessions,
    conversionRate: projCR,
    orders: projOrders,
    avgTicket,
    sales: projSales,
    adSpend: projAdSpend,
    roas: projROAS,
    cpa: projCPA,
    mer: projMER,
    salesIncrement,
    salesIncrementPct,
    roasDiff,
    efashion360,
    roi,
    paybackMonths,
  }
}
