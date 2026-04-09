import { Tooltip } from '../ui/Tooltip'

interface SliderInputProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  format: (v: number) => string
  tooltip?: string
  color?: 'gold' | 'blue'
  sublabel?: string
}

export function SliderInput({
  label, value, min, max, step,
  onChange, format, tooltip, color = 'gold', sublabel,
}: SliderInputProps) {
  const pct = ((value - min) / (max - min)) * 100

  // Dynamic filled track via inline style
  const trackStyle: React.CSSProperties = {
    background: `linear-gradient(to right, ${
      color === 'gold' ? '#C9A84C' : '#3B82F6'
    } 0%, ${
      color === 'gold' ? '#C9A84C' : '#3B82F6'
    } ${pct}%, #27272a ${pct}%, #27272a 100%)`,
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-zinc-400">{label}</span>
          {tooltip && <Tooltip content={tooltip} />}
        </div>
        <div className="flex items-baseline gap-1">
          <span
            className="text-sm font-semibold tabular-nums"
            style={{ color: color === 'gold' ? '#C9A84C' : '#3B82F6' }}
          >
            {format(value)}
          </span>
          {sublabel && <span className="text-xs text-zinc-600">{sublabel}</span>}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className={`slider ${color === 'blue' ? 'slider-blue' : ''}`}
        style={trackStyle}
      />
      <div className="flex justify-between text-[10px] text-zinc-700">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  )
}
