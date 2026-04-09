import { BookOpen, Copy, Check } from 'lucide-react'
import { useState } from 'react'

interface Props {
  reading: string
}

export function StrategicReading({ reading }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(reading).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  // Split into paragraphs for better readability
  const paragraphs = reading.split('\n\n').filter(Boolean)

  return (
    <div className="card p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-brand-gold/15 flex items-center justify-center">
            <BookOpen size={14} className="text-brand-gold" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">Lectura estratégica del escenario</h3>
            <p className="text-xs text-zinc-500 mt-0.5">Generada automáticamente según tus inputs</p>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-200
            bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded-lg transition-colors duration-150"
        >
          {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>

      <div className="border-l-2 border-brand-gold/40 pl-5 space-y-4">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-sm text-zinc-400 leading-relaxed">
            {p}
          </p>
        ))}
      </div>

      <div className="flex items-center gap-2 pt-1">
        <div className="flex-1 h-px bg-zinc-800" />
        <span className="text-[10px] text-zinc-600 uppercase tracking-wider">
          Simulación orientativa — no garantía de resultados
        </span>
        <div className="flex-1 h-px bg-zinc-800" />
      </div>
    </div>
  )
}
