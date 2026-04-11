/**
 * Core type definitions for E-Fashion 360 Simulator.
 *
 * SimInputs merges all current metrics into one object. Both "independent"
 * variables (sessions, adSpend) and derived ones (orders, sales, roas, cpa,
 * mer) are stored together so each can be overridden or cascade-updated
 * independently via the setField() hook.
 */

export interface SimInputs {
  sessions: number        // independent — no cascade receives it
  conversionRate: number  // decimal: 0.012 = 1.2%  ← cascade from orders
  orders: number          // sessions × CR           ← cascade from sessions / CR
  avgTicket: number       // sales / orders          ← cascade from sales / orders
  sales: number           // orders × avgTicket      ← cascade from avgTicket
  adSpend: number         // independent (unless driven by roas or cpa)
  roas: number            // sales / adSpend         ← cascade from adSpend / sales
  cpa: number             // adSpend / orders        ← cascade from adSpend / orders
  mer: number             // same as roas in this model — always derived
  efashion360: number     // independent
}

export interface ProjectionDeltas {
  sessionsDeltaPct: number   // % organic session growth
  crImprovementPct: number   // % improvement over current CR
  adSpendDeltaPct: number    // % change in ad spend
}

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
  roi: number
  paybackMonths: number
}

export interface InsightMessage {
  id: string
  message: string
  type: 'positive' | 'warning' | 'info'
}
