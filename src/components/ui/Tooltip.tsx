import { useState, useRef } from 'react'
import { Info } from 'lucide-react'

interface TooltipProps {
  content: string
  children?: React.ReactNode
}

export function Tooltip({ content, children }: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()

  const show = () => {
    clearTimeout(timerRef.current)
    setVisible(true)
  }
  const hide = () => {
    timerRef.current = setTimeout(() => setVisible(false), 100)
  }

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children ?? (
        <Info size={13} className="text-zinc-500 hover:text-zinc-300 transition-colors cursor-help" />
      )}
      {visible && (
        <span
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50
            w-56 text-xs text-zinc-300 bg-zinc-800 border border-zinc-700
            rounded-lg px-3 py-2 shadow-xl pointer-events-none leading-relaxed"
        >
          {content}
          {/* Arrow */}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-zinc-700" />
        </span>
      )}
    </span>
  )
}
