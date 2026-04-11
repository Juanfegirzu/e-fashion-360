/**
 * DEFAULT VALUES & CONFIGURABLE CONSTANTS
 * ────────────────────────────────────────
 * Edit this file to change default inputs, slider bounds, or
 * the projection model constants.
 */

import type { SimInputs, ProjectionDeltas } from '../types'

// ── Base independent values ───────────────────────────────────────────────────
const _sessions        = 18_000
const _conversionRate  = 0.012          // 1.2%
const _avgTicket       = 231_481        // ~50M / (18000 × 0.012)
const _adSpend         = 12_500_000

// ── Derived values (computed from the above) ─────────────────────────────────
const _orders = Math.round(_sessions * _conversionRate)   // 216
const _sales  = Math.round(_orders * _avgTicket)          // ≈ 50M
const _roas   = _sales / _adSpend                         // 4.0
const _cpa    = _adSpend / _orders
const _mer    = _roas

export const DEFAULT_INPUTS: SimInputs = {
  sessions:       _sessions,
  conversionRate: _conversionRate,
  orders:         _orders,
  avgTicket:      _avgTicket,
  sales:          _sales,
  adSpend:        _adSpend,
  roas:           _roas,
  cpa:            _cpa,
  mer:            _mer,
  efashion360:    4_500_000,
}

// ── Default projection deltas ─────────────────────────────────────────────────
export const DEFAULT_DELTAS: ProjectionDeltas = {
  sessionsDeltaPct: 25,
  crImprovementPct: 33,
  adSpendDeltaPct:  20,
}

// ── Slider bounds (internal units — CR is decimal) ────────────────────────────
export const BOUNDS = {
  sessions:         { min: 1_000,      max: 300_000,     step: 500     },
  conversionRate:   { min: 0.001,      max: 0.15,        step: 0.001   },
  orders:           { min: 1,          max: 30_000,      step: 1       },
  avgTicket:        { min: 10_000,     max: 2_000_000,   step: 5_000   },
  sales:            { min: 5_000_000,  max: 500_000_000, step: 1_000_000 },
  adSpend:          { min: 500_000,    max: 100_000_000, step: 500_000 },
  roas:             { min: 0.5,        max: 20,          step: 0.1     },
  cpa:              { min: 5_000,      max: 3_000_000,   step: 5_000   },
  efashion360:      { min: 1_000_000,  max: 20_000_000,  step: 500_000 },
  sessionsDeltaPct: { min: -30,        max: 150,         step: 5       },
  crImprovementPct: { min: -30,        max: 200,         step: 5       },
  adSpendDeltaPct:  { min: -50,        max: 150,         step: 5       },
}

// ── Projection model constants ────────────────────────────────────────────────
export const PAID_TRAFFIC_RATIO         = 0.60
export const AD_SPEND_SESSION_ELASTICITY = 0.65
export const AGGRESSIVE_MULTIPLIER       = 1.5

// ── Branding ──────────────────────────────────────────────────────────────────
export const BRAND = {
  name:    'E-Fashion 360',
  tagline: 'Simulador de Crecimiento Estratégico',
  accent:  '#C9A84C',
}
