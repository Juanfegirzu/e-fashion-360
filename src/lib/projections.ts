/**
 * PROJECTION MODEL — E-Fashion 360 Growth Simulator
 * ───────────────────────────────────────────────────
 *
 * CORE IDENTITY
 *   Sales = Sessions × ConversionRate × AvgTicket
 *
 * NON-LINEAR BEHAVIOR (key commercial insights built into the math)
 * ─────────────────────────────────────────────────────────────────
 *
 * 1. AD SPEND → SESSIONS (diminishing returns)
 *    Only a fraction of sessions come from paid channels (PAID_TRAFFIC_RATIO).
 *    Increasing ad spend increases only that fraction, and with an elasticity < 1
 *    (AD_SPEND_SESSION_ELASTICITY) to model auction saturation & creative fatigue.
 *
 *    projectedPaidSessions = paidSessions × (1 + adDelta% × elasticity)
 *
 *    → "Doubling ad spend does NOT double sessions."
 *
 * 2. SESSION DELTA (direct lever)
 *    sessionsDeltaPct captures organic/content/SEO/partnership session growth
 *    independent of ad spend. Applied directly to total current sessions.
 *
 *    → Both paid and direct deltas compound on top of each other.
 *
 * 3. CONVERSION RATE (amplified impact)
 *    CR improvement is applied directly (no penalty) because CR gains come from
 *    UX, trust signals, checkout optimization, email flows — durable structural wins.
 *    The multiplicative math with sessions naturally amplifies its effect.
 *
 *    projectedCR = currentCR × (1 + crImprovement%)
 *
 *    → "Improving CR from 1.2% to 1.8% is a +50% CR gain that acts on ALL sessions."
 *
 * 4. COMPOUND EFFECT
 *    Sales = Sessions × CR × Ticket → multiplicative.
 *    If sessions +25% AND CR +33%: growth ≈ 1.25 × 1.33 − 1 = +66%
 *    This is the simulator's core commercial message.
 *
 * 5. E-FASHION 360 ROI
 *    EF360 is NOT a direct sales multiplier — it's a strategic cost.
 *    ROI = (SalesIncrement − EF360) / EF360
 *    Payback = EF360 / SalesIncrement (monthly periods)
 *
 * TUNABLE CONSTANTS → src/data/defaults.ts
 */

import type { CurrentInputs, CurrentMetrics, ProjectionDeltas, ScenarioResult } from '../types'
import { PAID_TRAFFIC_RATIO, AD_SPEND_SESSION_ELASTICITY } from '../data/defaults'

/**
 * Compute a projected or aggressive scenario.
 *
 * @param inputs          - Baseline current inputs
 * @param currentMetrics  - Pre-computed current metrics
 * @param deltas          - User-controlled % deltas
 * @param efashion360     - Monthly EF360 investment
 * @param multiplier      - 1.0 = projected, 1.5 = aggressive
 * @param label           - Display label
 * @param color           - Hex color for charts
 */
export function computeScenario(
  inputs: CurrentInputs,
  currentMetrics: CurrentMetrics,
  deltas: ProjectionDeltas,
  efashion360: number,
  multiplier: number,
  label: string,
  color: string,
): ScenarioResult {
  const { sessions, conversionRate, adSpend, sales, roas } = inputs
  const { sessionsDeltaPct, crImprovementPct, adSpendDeltaPct } = deltas

  // Apply multiplier (scales all deltas proportionally for aggressive scenario)
  const sd  = sessionsDeltaPct * multiplier
  const crd = crImprovementPct * multiplier
  const asd = adSpendDeltaPct  * multiplier

  // ─── 1. Projected Ad Spend ────────────────────────────────────────────────
  const projectedAdSpend = Math.max(adSpend * (1 + asd / 100), 1)

  // ─── 2. Projected Sessions ────────────────────────────────────────────────
  // Organic/direct session growth (SEO, content, brand awareness)
  const organicSessions   = sessions * (1 - PAID_TRAFFIC_RATIO)
  const paidSessions      = sessions * PAID_TRAFFIC_RATIO

  // Organic grows by sessionsDeltaPct
  const newOrganicSessions = organicSessions * (1 + sd / 100)

  // Paid grows by ad spend delta × elasticity (diminishing returns)
  const paidGrowthFactor   = 1 + (asd / 100) * AD_SPEND_SESSION_ELASTICITY
  const newPaidSessions    = paidSessions * paidGrowthFactor

  // Total sessions also receive the direct sessionsDelta on the paid portion
  // (sessionsDelta represents intentional growth actions beyond just spend)
  const directBoostOnPaid  = paidSessions * (sd / 100)

  const projectedSessions  = Math.max(
    newOrganicSessions + newPaidSessions + directBoostOnPaid,
    1,
  )

  // ─── 3. Projected Conversion Rate ────────────────────────────────────────
  const projectedCR = Math.max(conversionRate * (1 + crd / 100), 0.0001)

  // ─── 4. Projected Orders (multiplicative compound effect) ────────────────
  const projectedOrders = projectedSessions * projectedCR

  // ─── 5. Projected Sales ───────────────────────────────────────────────────
  const projectedSales = projectedOrders * currentMetrics.avgTicket

  // ─── 6. Efficiency metrics ───────────────────────────────────────────────
  const projectedROAS = projectedSales / projectedAdSpend
  const projectedCPA  = projectedAdSpend / Math.max(projectedOrders, 0.01)
  const projectedMER  = projectedSales / projectedAdSpend

  // ─── 7. Incremental impact ────────────────────────────────────────────────
  const salesIncrement    = projectedSales - sales
  const salesIncrementPct = (salesIncrement / Math.max(sales, 1)) * 100
  const roasDiff          = projectedROAS - roas

  // ─── 8. E-Fashion 360 ROI ────────────────────────────────────────────────
  // ROI = (IncrementalRevenue − EF360) / EF360
  // If increment is negative, ROI is negative.
  const safeEF360    = Math.max(efashion360, 1)
  const roi          = (salesIncrement - safeEF360) / safeEF360

  // Payback: months needed to recover the monthly EF360 cost via incremental revenue
  const paybackMonths = salesIncrement > 0
    ? safeEF360 / salesIncrement
    : Infinity

  return {
    label,
    color,
    sessions: projectedSessions,
    conversionRate: projectedCR,
    orders: projectedOrders,
    avgTicket: currentMetrics.avgTicket,
    sales: projectedSales,
    adSpend: projectedAdSpend,
    roas: projectedROAS,
    cpa: projectedCPA,
    mer: projectedMER,
    salesIncrement,
    salesIncrementPct,
    roasDiff,
    efashion360,
    roi,
    paybackMonths,
  }
}
