import type { RadarAxis, RadarSeries } from '../../types/overview'

/**
 * Gráfico radar demonstrativo da Visão geral.
 *
 * Categorias e valores vêm do overviewMock por meio das props. O React apenas
 * transforma esses valores de apresentação em coordenadas SVG; médias,
 * normalizações e indicadores reais pertencem ao backend C++.
 */
type RadarChartProps = {
  axes: RadarAxis[]
  series: RadarSeries[]
}

const seriesStyle = {
  primary: { fill: 'rgba(23, 105, 168, 0.18)', stroke: '#0f5489', dash: undefined },
  comparison: { fill: 'rgba(100, 116, 139, 0.04)', stroke: '#64748b', dash: '4 4' },
}

const center = { x: 160, y: 132 }
const chartRadius = 92

function pointAt(index: number, total: number, radius: number) {
  // Converte a posição de um eixo em coordenadas do desenho circular. Esta é
  // geometria de apresentação, não cálculo estatístico sobre os dados.
  const angle = -Math.PI / 2 + (index * Math.PI * 2) / total
  return {
    x: center.x + Math.cos(angle) * radius,
    y: center.y + Math.sin(angle) * radius,
  }
}

function polygonPoints(values: number[], total: number) {
  return values
    .slice(0, total)
    .map((value, index) => {
      // Esta conversão serve somente para posicionar no SVG um valor visual
      // que já chega pronto entre 0 e 100. Não há cálculo estatístico aqui.
      const safeValue = Math.max(0, Math.min(100, value))
      const point = pointAt(index, total, chartRadius * (safeValue / 100))
      return `${point.x.toFixed(1)},${point.y.toFixed(1)}`
    })
    .join(' ')
}

export function RadarChart({ axes, series }: RadarChartProps) {
  const totalAxes = axes.length
  const gridLevels = [1, 0.67, 0.34]

  // Um polígono precisa de ao menos três lados. A mensagem evita gerar um SVG
  // inválido caso o mock seja editado incorretamente durante a demonstração.
  if (totalAxes < 3) {
    return <p className="py-10 text-center text-sm text-slate-500">O radar precisa de pelo menos três categorias.</p>
  }

  return (
    <figure>
      <div className="mb-2 flex flex-wrap justify-center gap-4 text-[0.6875rem] text-slate-600">
        {series.map((item) => <span key={item.id} className="flex items-center gap-1.5"><span className={`h-0.5 w-5 ${item.variant === 'primary' ? 'bg-brand-700' : 'border-t border-dashed border-slate-500'}`} />{item.label}</span>)}
      </div>

      <svg viewBox="0 0 320 265" role="img" aria-label="Comparação visual de indicadores territoriais" className="mx-auto h-auto w-full max-w-[21rem]">
        <g fill="none" stroke="#d8e0e8" strokeWidth="1">
          {/* Cada nível do array vira um polígono de fundo da malha. */}
          {gridLevels.map((level) => (
            <polygon key={level} points={axes.map((_, index) => {
              const point = pointAt(index, totalAxes, chartRadius * level)
              return `${point.x.toFixed(1)},${point.y.toFixed(1)}`
            }).join(' ')} />
          ))}
          {axes.map((axis, index) => {
            const point = pointAt(index, totalAxes, chartRadius)
            return <line key={axis.id} x1={center.x} y1={center.y} x2={point.x} y2={point.y} />
          })}
        </g>

        {/* Cada série recebida vira um polígono sobre a mesma malha. */}
        {series.map((item) => (
          <polygon key={item.id} points={polygonPoints(item.values, totalAxes)} fill={seriesStyle[item.variant].fill} stroke={seriesStyle[item.variant].stroke} strokeWidth="2" strokeDasharray={seriesStyle[item.variant].dash} />
        ))}

        <g fill="#334155" fontSize="10" textAnchor="middle">
          {axes.map((axis, index) => {
            const point = pointAt(index, totalAxes, chartRadius + 24)
            return <text key={axis.id} x={point.x} y={point.y} dominantBaseline="middle">{axis.label}</text>
          })}
        </g>
      </svg>

      <figcaption className="sr-only">Os dados exibidos são demonstrativos e já chegam prontos para apresentação.</figcaption>
    </figure>
  )
}
