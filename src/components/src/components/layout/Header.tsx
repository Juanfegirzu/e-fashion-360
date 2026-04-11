import { Sun, Moon, RotateCcw } from 'lucide-react'
import { BRAND } from '../../data/defaults'

interface HeaderProps {
  darkMode: boolean
  onToggleTheme: () => void
  onReset: () => void
}

export function Header({ darkMode, onToggleTheme, onReset }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-gold to-brand-gold-dk flex items-center justify-center">
            <span className="text-xs font-bold text-zinc-950">EF</span>
          </div>
          <div className="hidden sm:block">
            <span className="text-sm font-semibold text-zinc-100">{BRAND.name}</span>
            <span className="ml-2 text-xs text-zinc-500">— {BRAND.tagline}</span>
          </div>
          <span className="sm:hidden text-sm font-semibold text-zinc-100">{BRAND.name}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-zinc-500 mr-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Simulación en vivo
          </span>
          <button
            onClick={onReset}
            className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100
              transition-colors duration-150"
            title="Reiniciar valores"
          >
            <RotateCcw size={15} />
          </button>
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100
              transition-colors duration-150"
            title="Cambiar tema"
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </div>
    </header>
  )
}
