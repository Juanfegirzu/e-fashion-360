/**
 * DYNAMIC INSIGHTS ENGINE
 * ────────────────────────
 * Generates contextual messages based on the combination of inputs and results.
 * These messages are central to the commercial narrative of the simulator.
 */

import type { CurrentInputs, ProjectionDeltas, ScenarioResult, InsightMessage } from '../types'

export function generateInsights(
  inputs: CurrentInputs,
  deltas: ProjectionDeltas,
  projected: ScenarioResult,
): InsightMessage[] {
  const messages: InsightMessage[] = []

  const { conversionRate, sessions, adSpend } = inputs
  const { sessionsDeltaPct, crImprovementPct, adSpendDeltaPct } = deltas

  const crPct    = conversionRate * 100
  const crNew    = projected.conversionRate * 100
  const sessGrowth = projected.sessions / sessions - 1

  // ── Conversion rate leverage ─────────────────────────────────────────────
  if (crPct < 1.5 && crImprovementPct === 0) {
    messages.push({
      id: 'low-cr-untapped',
      message: `Tu tasa de conversión actual (${crPct.toFixed(1)}%) está por debajo del promedio del sector. Mejorarla sin aumentar pauta puede ser el movimiento de mayor impacto.`,
      type: 'warning',
    })
  }

  if (crImprovementPct > 0 && adSpendDeltaPct === 0) {
    messages.push({
      id: 'cr-only',
      message: `Con la misma inversión en pauta, una mejora en conversión puede desbloquear ${projected.salesIncrementPct.toFixed(0)}% más en ventas. Eso es eficiencia pura.`,
      type: 'positive',
    })
  }

  // ── Ad spend without CR improvement ─────────────────────────────────────
  if (adSpendDeltaPct > 20 && crImprovementPct < 10) {
    messages.push({
      id: 'spend-no-cr',
      message: 'Subir inversión en pauta sin mejorar la conversión puede generar más tráfico que no convierte. El crecimiento tiene techo si el sitio no está optimizado.',
      type: 'warning',
    })
  }

  // ── Both sessions and CR improving ───────────────────────────────────────
  if (sessionsDeltaPct > 15 && crImprovementPct > 15) {
    const compoundEffect = ((1 + sessionsDeltaPct / 100) * (1 + crImprovementPct / 100) - 1) * 100
    messages.push({
      id: 'compound-growth',
      message: `Cuando sesiones y conversión mejoran juntas, el efecto es multiplicativo: +${sessionsDeltaPct}% sesiones × +${crImprovementPct}% CR = ~+${compoundEffect.toFixed(0)}% en pedidos. Así se crece en serio.`,
      type: 'positive',
    })
  }

  // ── CR improvement is the strongest lever ───────────────────────────────
  if (crImprovementPct > adSpendDeltaPct && crImprovementPct > sessionsDeltaPct) {
    messages.push({
      id: 'cr-strongest',
      message: 'La tasa de conversión es la palanca con más apalancamiento: actúa sobre todo el tráfico ya existente, sin costo incremental en pauta.',
      type: 'info',
    })
  }

  // ── ROAS improvement ─────────────────────────────────────────────────────
  if (projected.roas > inputs.roas * 1.2) {
    messages.push({
      id: 'roas-boost',
      message: `Un ROAS de ${projected.roas.toFixed(1)}x vs. el actual de ${inputs.roas.toFixed(1)}x significa que cada peso invertido en pauta retorna más. La eficiencia del sistema mejora.`,
      type: 'positive',
    })
  }

  // ── EF360 ROI context ────────────────────────────────────────────────────
  if (projected.roi > 3) {
    messages.push({
      id: 'ef360-strong-roi',
      message: `E-Fashion 360 como inversión estratégica: por cada peso invertido en el servicio, el escenario proyecta un retorno incremental de ${(projected.roi * 100).toFixed(0)}%.`,
      type: 'positive',
    })
  } else if (projected.roi > 0) {
    messages.push({
      id: 'ef360-positive-roi',
      message: 'E-Fashion 360 genera retorno positivo en este escenario. El crecimiento proyectado supera el costo del servicio.',
      type: 'info',
    })
  }

  // ── Payback context ──────────────────────────────────────────────────────
  if (projected.paybackMonths < 1) {
    messages.push({
      id: 'fast-payback',
      message: `El payback estimado del servicio es menor a un mes. La inversión se recupera dentro del mismo ciclo de facturación.`,
      type: 'positive',
    })
  } else if (projected.paybackMonths <= 3) {
    messages.push({
      id: 'good-payback',
      message: `Payback estimado de ${projected.paybackMonths.toFixed(1)} meses. Una estructura de costo eficiente para el crecimiento que habilita.`,
      type: 'info',
    })
  }

  // ── Low total growth warning ─────────────────────────────────────────────
  if (projected.salesIncrementPct < 5 && (adSpendDeltaPct > 10 || sessionsDeltaPct > 10)) {
    messages.push({
      id: 'low-growth-warning',
      message: 'El crecimiento proyectado es bajo a pesar del incremento en inversión. Evalúa si la tasa de conversión o el ticket promedio están limitando el impacto.',
      type: 'warning',
    })
  }

  // ── Structural ecommerce insight (always present) ───────────────────────
  if (sessGrowth > 0.3 && crNew < 1.5) {
    messages.push({
      id: 'structural-limit',
      message: 'Con una conversión aún por debajo del 1.5%, parte del potencial de ese tráfico adicional se diluye. La estructura del ecommerce importa tanto como la pauta.',
      type: 'warning',
    })
  }

  // Ensure at least one message appears
  if (messages.length === 0) {
    messages.push({
      id: 'default',
      message: 'El crecimiento sostenible ocurre cuando mejoras el sistema completo: tráfico, conversión, eficiencia publicitaria y estructura ecommerce.',
      type: 'info',
    })
  }

  return messages.slice(0, 4) // cap at 4 insights for clean UI
}

export function generateStrategicReading(
  inputs: CurrentInputs,
  projected: ScenarioResult,
  aggressive: ScenarioResult,
): string {
  const crPct   = (inputs.conversionRate * 100).toFixed(1)
  const crNew   = (projected.conversionRate * 100).toFixed(1)
  const inc     = projected.salesIncrementPct.toFixed(0)
  const aggInc  = aggressive.salesIncrementPct.toFixed(0)
  const roiPct  = (projected.roi * 100).toFixed(0)

  return `El negocio opera hoy con ${formatCOPSimple(inputs.sales)} COP en ventas mensuales y una conversión del ${crPct}%, lo que indica un espacio de optimización relevante en el funnel. Con las mejoras proyectadas, la conversión alcanzaría el ${crNew}%, generando un crecimiento del ${inc}% en ventas (escenario conservador) y hasta un ${aggInc}% en el escenario agresivo — sin necesidad de multiplicar la inversión en pauta.

E-Fashion 360, con una inversión de ${formatCOPSimple(inputs.efashion360)} COP mensuales, actuaría como la palanca estratégica que habilita estas mejoras: optimización del sitio, estructura comercial, automatizaciones y eficiencia publicitaria. El retorno proyectado sobre esa inversión es del ${roiPct}%, con un payback estimado de ${formatMonthsSimple(projected.paybackMonths)}.

La conclusión estratégica es clara: el mayor potencial de crecimiento no está en escalar pauta indiscriminadamente, sino en mejorar la estructura del ecommerce para que cada visita convierta mejor. Ahí es exactamente donde opera E-Fashion 360.`
}

function formatCOPSimple(v: number): string {
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`
  if (v >= 1_000) return `${(v / 1_000).toFixed(0)}K`
  return v.toFixed(0)
}

function formatMonthsSimple(v: number): string {
  if (!isFinite(v) || v > 36) return 'más de 36 meses'
  return `${parseFloat(v.toFixed(1))} ${v === 1 ? 'mes' : 'meses'}`
}
