import { useState, useMemo, useCallback } from 'react'
import type { CurrentInputs, ProjectionDeltas, InsightMessage, ScenarioResult, CurrentMetrics } from '../types'
import { DEFAULT_INPUTS, DEFAULT_DELTAS, AGGRESSIVE_MULTIPLIER } from '../data/defaults'
import { computeCurrentMetrics } from '../lib/calculations'
import { computeScenario } from '../lib/projections'
import { generateInsights, generateStrategicReading } from '../lib/insights'

export interface SimulatorState {
  // Inputs
  inputs: CurrentInputs
  deltas: ProjectionDeltas
  useAutoTicket: boolean
  manualTicket: number
  darkMode: boolean

  // Derived — current scenario
  currentMetrics: CurrentMetrics

  // Derived — projected & aggressive scenarios
  projected: ScenarioResult
  aggressive: ScenarioResult

  // Dynamic insights
  insights: InsightMessage[]
  strategicReading: string

  // Actions
  setInputs: (patch: Partial<CurrentInputs>) => void
  setDeltas: (patch: Partial<ProjectionDeltas>) => void
  setUseAutoTicket: (v: boolean) => void
  setManualTicket: (v: number) => void
  toggleDarkMode: () => void
  reset: () => void
}

export function useSimulator(): SimulatorState {
  const [inputs,          setInputsRaw]   = useState<CurrentInputs>(DEFAULT_INPUTS)
  const [deltas,          setDeltasRaw]   = useState<ProjectionDeltas>(DEFAULT_DELTAS)
  const [useAutoTicket,   setUseAutoTicket] = useState(true)
  const [manualTicket,    setManualTicket]  = useState(0)
  const [darkMode,        setDarkMode]      = useState(true)

  // ── Patching helpers ────────────────────────────────────────────────────
  const setInputs = useCallback((patch: Partial<CurrentInputs>) => {
    setInputsRaw(prev => ({ ...prev, ...patch }))
  }, [])

  const setDeltas = useCallback((patch: Partial<ProjectionDeltas>) => {
    setDeltasRaw(prev => ({ ...prev, ...patch }))
  }, [])

  const toggleDarkMode = useCallback(() => setDarkMode(v => !v), [])

  const reset = useCallback(() => {
    setInputsRaw(DEFAULT_INPUTS)
    setDeltasRaw(DEFAULT_DELTAS)
    setUseAutoTicket(true)
    setManualTicket(0)
  }, [])

  // ── Derived values (all memoized) ───────────────────────────────────────
  const currentMetrics = useMemo(
    () => computeCurrentMetrics(inputs, useAutoTicket, manualTicket),
    [inputs, useAutoTicket, manualTicket],
  )

  const projected = useMemo(
    () => computeScenario(
      inputs, currentMetrics, deltas, inputs.efashion360,
      1.0, 'Proyectado', '#3B82F6',
    ),
    [inputs, currentMetrics, deltas],
  )

  const aggressive = useMemo(
    () => computeScenario(
      inputs, currentMetrics, deltas, inputs.efashion360,
      AGGRESSIVE_MULTIPLIER, 'Agresivo', '#C9A84C',
    ),
    [inputs, currentMetrics, deltas],
  )

  const insights = useMemo(
    () => generateInsights(inputs, deltas, projected),
    [inputs, deltas, projected],
  )

  const strategicReading = useMemo(
    () => generateStrategicReading(inputs, projected, aggressive),
    [inputs, projected, aggressive],
  )

  return {
    inputs, deltas, useAutoTicket, manualTicket, darkMode,
    currentMetrics,
    projected, aggressive,
    insights, strategicReading,
    setInputs, setDeltas, setUseAutoTicket, setManualTicket,
    toggleDarkMode, reset,
  }
}
