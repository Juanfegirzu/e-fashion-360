// ─────────────────────────────────────────────
// Core domain types for E-Fashion 360 Simulator
// ─────────────────────────────────────────────

/** Inputs that describe the client's CURRENT business baseline */
export interface CurrentInputs {
  /** Monthly revenue in COP */
  sales: number
  /** Monthly unique sessions */
  sessions: number
  /** Conversion rate as decimal (e.g. 0.012 = 1.2%) */
  conversionRate: number
  /** Monthly ad spend in COP */
  adSpend: number
  /** Current ROAS (used as reference; may differ slightly from derived) */
  roas: number
  /** Monthly investment in E-Fashion 360 service in COP */
  efashion360: number
}

/** Metrics derived from CurrentInputs — not entered by the user */
export interface CurrentMetrics {
  orders: number
  avgTicket: number
  cpa: number
  mer: number
}

/**
 * Percentage deltas the user moves in the Projection Panel.
 * sessionsDeltaPct  = desired total session growth %
 * crImprovementPct  = % improvement over current CR (e.g. +33 → CR goes from 1.2% to 1.6%)
 * adSpendDeltaPct   = % change in ad spend
 */
export interface ProjectionDeltas {
  sessionsDeltaPct: number
  crImprovementPct: number
  adSpendDeltaPct: number
}

/** Full computed result for one scenario (Projected or Aggressive) */
export interface ScenarioResult {
  label: string
  color: string
  sessions: number
  conversionRate: number
  orders: number
  avgTicket: number
  sales: number
  adSpend: number
  roas: number
  cpa: number
  mer: number
  salesIncrement: number
  salesIncrementPct: number
  roasDiff: number
  efashion360: number
  roi: number          // as decimal, e.g. 5.2 = 520% ROI
  paybackMonths: number
}

/** A dynamic insight message shown to the user */
export interface InsightMessage {
  id: string
  message: string
  type: 'positive' | 'warning' | 'info'
}

export type Currency = 'COP' | 'USD'
