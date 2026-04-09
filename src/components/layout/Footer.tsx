import { BRAND } from '../../data/defaults'

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/60 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Disclaimer */}
        <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-4 mb-6">
          <p className="text-xs text-zinc-500 leading-relaxed text-center">
            <span className="font-medium text-zinc-400">Nota metodológica — </span>
            Esta herramienta presenta una simulación estratégica basada en variables clave del negocio.
            Los resultados son proyecciones orientativas calculadas con modelos de elasticidad comercial.
            No constituyen una garantía de resultados exactos ni un compromiso contractual.
            Las cifras reales dependen de múltiples factores externos, de mercado y de ejecución.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-brand-gold to-brand-gold-dk flex items-center justify-center">
              <span className="text-[9px] font-bold text-zinc-950">EF</span>
            </div>
            <span className="text-xs text-zinc-500">{BRAND.name} © {new Date().getFullYear()}</span>
          </div>
          <p className="text-xs text-zinc-600">
            Herramienta de ventas consultivas — uso interno
          </p>
        </div>
      </div>
    </footer>
  )
}
