/**
 * DEFAULT VALUES & CONFIGURABLE CONSTANTS
 * ────────────────────────────────────────
 * Edit this file to change default inputs, slider bounds, or
 * the projection model constants.
 */

import type { CurrentInputs, ProjectionDeltas } from '../types'

// ── Default business inputs (demo data for sales calls) ──────────────────────
export const DEFAULT_INPUTS: CurrentInputs = {
  sales:        50_000_000,   // COP/month
  sessions:     18_000,
  conversionRate: 0.012,      // 1.2%
  adSpend:      12_500_000,   // COP/month
  roas:         4.0,
  efashion360:  4_500_000,    // COP/month
}

// ── Default projection scenario deltas (sliders start here) ──────────────────
export const DEFAULT_DELTAS: ProjectionDeltas = {
  sessionsDeltaPct:  25,   // +25% sessions
  crImprovementPct:  33,   // +33% on CR  → 1.2% → ~1.6%
  adSpendDeltaPct:   20,   // +20% ad spend
}

// ── Slider bounds ─────────────────────────────────────────────────────────────
export const BOUNDS = {
  sales:             { min: 5_000_000,  max: 500_000_000, step: 1_000_000  },
  sessions:          { min: 1_000,      max: 300_000,     step: 500        },
  conversionRate:    { min: 0.001,      max: 0.15,        step: 0.001      },
  adSpend:           { min: 500_000,    max: 100_000_000, step: 500_000    },
  roas:              { min: 0.5,        max: 20,          step: 0.1        },
  efashion360:       { min: 1_000_000,  max: 20_000_000,  step: 500_000    },
  avgTicket:         { min: 10_000,     max: 2_000_000,   step: 5_000      },
  sessionsDeltaPct:  { min: -30,        max: 150,         step: 5          },
  crImprovementPct:  { min: -30,        max: 200,         step: 5          },
  adSpendDeltaPct:   { min: -50,        max: 150,         step: 5          },
}

// ── Projection model constants ────────────────────────────────────────────────
/**
 * PAID_TRAFFIC_RATIO
 * Proportion of sessions coming from paid channels.
 * Used to isolate the sessions-from-ad-spend effect.
 * Typical range: 0.40 – 0.75 for fashion ecommerce.
 */
export const PAID_TRAFFIC_RATIO = 0.60

/**
 * AD_SPEND_SESSION_ELASTICITY
 * Diminishing-returns factor for converting ad spend increases into session growth.
 * 0.65 means: +10% ad spend → +6.5% more paid sessions (not +10%).
 * Models auction saturation, creative fatigue, and audience overlap.
 * Typical range: 0.50 – 0.80
 */
export const AD_SPEND_SESSION_ELASTICITY = 0.65

// ── Aggressive scenario multiplier ───────────────────────────────────────────
/** Aggressive = Projected deltas × this factor */
export const AGGRESSIVE_MULTIPLIER = 1.5

// ── Branding / copy (easy to customize) ──────────────────────────────────────
export const BRAND = {
  name:    'E-Fashion 360',
  tagline: 'Simulador de Crecimiento Estratégico',
  accent:  '#C9A84C',
}
