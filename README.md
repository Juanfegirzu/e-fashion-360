# E-Fashion 360 — Simulador de Crecimiento

Calculadora/simulador interactivo para ventas consultivas de marcas de moda ecommerce.

## Correr el proyecto

```bash
cd efashion-360
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

---

## Estructura del proyecto

```
src/
├── types/index.ts          → Interfaces TypeScript
├── data/defaults.ts        → 🔧 VALORES EDITABLES: defaults, bounds, constantes del modelo
├── lib/
│   ├── calculations.ts     → Métricas del escenario actual
│   ├── projections.ts      → Modelo de proyección (elasticidades, fórmulas)
│   ├── formatters.ts       → Formateo COP, %, ratios
│   └── insights.ts         → Mensajes dinámicos + lectura estratégica
├── hooks/useSimulator.ts   → Estado global + memos
└── components/
    ├── controls/           → Sliders e inputs
    ├── results/            → KPIs, ScenarioCards
    ├── charts/             → Gráficos Recharts
    └── layout/             → Header, Footer
```

---

## Cómo modificar el simulador

### Cambiar valores por defecto (datos de ejemplo)
Edita `src/data/defaults.ts` → objeto `DEFAULT_INPUTS`.

### Cambiar las fórmulas de proyección
Edita `src/lib/projections.ts`. Las constantes clave están al inicio:
- `PAID_TRAFFIC_RATIO` (default 0.60) — % de sesiones atribuidas a pauta
- `AD_SPEND_SESSION_ELASTICITY` (default 0.65) — rendimiento decreciente de la pauta

También en `src/data/defaults.ts`:
- `AGGRESSIVE_MULTIPLIER` (default 1.5) — multiplicador del escenario agresivo

### Cambiar textos/mensajes
- Insights dinámicos: `src/lib/insights.ts` → función `generateInsights`
- Lectura estratégica: `src/lib/insights.ts` → función `generateStrategicReading`
- Branding: `src/data/defaults.ts` → objeto `BRAND`

### Cambiar límites de sliders
Edita `src/data/defaults.ts` → objeto `BOUNDS`.

### Cambiar colores de escenarios
- Proyectado: `#3B82F6` (blue-500)
- Agresivo: `#C9A84C` (gold)
- Actual: `#52525b` (zinc-600)

Búscalos en `src/hooks/useSimulator.ts` y en `src/components/charts/*.tsx`.

---

## Modelo matemático

```
Sales = Sessions × ConversionRate × AvgTicket   (identidad base)

Sesiones proyectadas:
  = Sessions × (1 + sessionsDelta%)              (crecimiento orgánico)
  + Sessions × 0.60 × (adSpendDelta%) × 0.65    (pauta con elasticidad)

Conversión proyectada:
  = currentCR × (1 + crImprovement%)

ROAS proyectado = Ventas proyectadas / Pauta proyectada
CPA proyectado  = Pauta proyectada / Pedidos proyectados
MER proyectado  = Ventas proyectadas / Pauta proyectada

ROI E-Fashion 360 = (Ingreso incremental - Inversión EF360) / Inversión EF360
Payback           = Inversión EF360 / Ingreso incremental mensual
```

**Escenario agresivo** = todos los deltas × 1.5 (configurable en `AGGRESSIVE_MULTIPLIER`).

---

## Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Recharts 2
- Lucide React (íconos)
