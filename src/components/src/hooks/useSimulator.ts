import { useState, useMemo, useCallback } from 'react'
import type { SimInputs, ProjectionDeltas, InsightMessage, ScenarioResult } from '../types'
import { DEFAULT_INPUTS, DEFAULT_DELTAS, AGGRESSIVE_MULTIPLIER } from '../data/defaults'
import { cascadeFrom } from '../lib/calculations'
import { computeScenario } from '../lib/projections'
import { generateInsights, generateStrategicReading } from '../lib/insights'

export interface SimulatorState {
  inputs: SimInputs
  deltas: ProjectionDeltas
  darkMode: boolean
  projected: ScenarioResult
  aggressive: ScenarioResult
  insights: InsightMessage[]
  strategicReading: string
  /**
   * Update a single metric field.
   * @param cascade  true (default) → cascade to related metrics via math identities
   *                 false          → direct override, no cascade (used for double-click edit)
   */
  setField: (field: keyof SimInputs, value: number, cascade?: boolean) => void
  setDeltas: (patch: Partial<ProjectionDeltas>) => void
  toggleDarkMode: () => void
  reset: () => void
}

export function useSimulator(): SimulatorState {
  const [inputs,  setInputs]  = useState<SimInputs>(DEFAULT_INPUTS)
  const [deltas,  setDeltasRaw] = useState<ProjectionDeltas>(DEFAULT_DELTAS)
  const [darkMode, setDarkMode] = useState(true)

  const setField = useCallback((
    field: keyof SimInputs,
    value: number,
    cascade = true,
  ) => {
    setInputs(prev =>
      cascade
        ? cascadeFrom(field as any, value, prev)
        : { ...prev, [field]: value }
    )
  }, [])

  const setDeltas = useCallback((patch: Partial<ProjectionDeltas>) => {
    setDeltasRaw(prev => ({ ...prev, ...patch }))
  }, [])

  const toggleDarkMode = useCallback(() => setDarkMode(v => !v), [])

  const reset = useCallback(() => {
    setInputs(DEFAULT_INPUTS)
    setDeltasRaw(DEFAULT_DELTAS)
  }, [])

  const projected = useMemo(
    () => computeScenario(inputs, deltas, 1.0, 'Proyectado', '#3B82F6'),
    [inputs, deltas],
  )

  const aggressive = useMemo(
    () => computeScenario(inputs, deltas, AGGRESSIVE_MULTIPLIER, 'Agresivo', '#C9A84C'),
    [inputs, deltas],
  )

  const insights = useMemo(
    () => generateInsights(inputs, deltas, projected),
    [inputs, deltas, projected],
  )

  const strategicReading = useMemo(
    () => generateStrategicReading(inputs, deltas, projected, aggressive),
    [inputs, deltas, projected, aggressive],
  )

  return {
    inputs, deltas, darkMode,
    projected, aggressive,
    insights, strategicReading,
    setField, setDeltas, toggleDarkMode, reset,
  }
}
