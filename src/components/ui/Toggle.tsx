interface ToggleProps {
  checked: boolean
  onChange: (v: boolean) => void
  label?: string
  size?: 'sm' | 'md'
}

export function Toggle({ checked, onChange, label, size = 'md' }: ToggleProps) {
  const w = size === 'sm' ? 'w-8 h-4' : 'w-10 h-5'
  const dot = size === 'sm' ? 'w-3 h-3 top-0.5 left-0.5' : 'w-3.5 h-3.5 top-[3px] left-[3px]'
  const translate = size === 'sm' ? 'translate-x-4' : 'translate-x-5'

  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <div className="relative">
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
        />
        <div
          className={`${w} rounded-full transition-colors duration-200 ${
            checked ? 'bg-brand-gold' : 'bg-zinc-700'
          }`}
        />
        <div
          className={`absolute ${dot} bg-white rounded-full shadow transition-transform duration-200 ${
            checked ? translate : ''
          }`}
        />
      </div>
      {label && (
        <span className="text-sm text-zinc-400">{label}</span>
      )}
    </label>
  )
}
