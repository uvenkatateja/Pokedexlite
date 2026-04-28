'use client'

import { useMemo } from 'react'

/**
 * Seeded random logic for deterministic particle positioning
 */
interface AuraSettings {
  animation: string
  count: number
  colors: string[]
  edge: 'bottom' | 'top' | 'all' | 'sides'
  blur: number
  sizeRange: [number, number]
  durationRange: [number, number]
  shape: 'circle' | 'diamond' | 'streak' | 'leaf'
}

/**
 * Seeded pseudo-random generator for stable particle layout
 */
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

const CONFIGS: Record<string, AuraSettings> = {
  fire: {
    animation: 'aura-rise',
    count: 10,
    colors: ['#FF6B35', '#FF8C42', '#FFA751', '#ef4444'],
    edge: 'bottom',
    blur: 2,
    sizeRange: [3, 7],
    durationRange: [1.2, 2.4],
    shape: 'circle',
  },
  water: {
    animation: 'aura-bubble',
    count: 8,
    colors: ['#4FC3F7', '#29B6F6', '#03A9F4', '#81D4FA'],
    edge: 'bottom',
    blur: 1,
    sizeRange: [3, 6],
    durationRange: [1.8, 3.2],
    shape: 'circle',
  },
  electric: {
    animation: 'aura-spark',
    count: 12,
    colors: ['#FFD54F', '#FFC107', '#FFEB3B', '#fff176'],
    edge: 'all',
    blur: 0,
    sizeRange: [2, 4],
    durationRange: [0.3, 0.8],
    shape: 'diamond',
  },
  grass: {
    animation: 'aura-drift',
    count: 7,
    colors: ['#66BB6A', '#81C784', '#A5D6A7', '#4CAF50'],
    edge: 'all',
    blur: 1,
    sizeRange: [4, 7],
    durationRange: [2.5, 4.0],
    shape: 'leaf',
  },
  ice: {
    animation: 'aura-fall',
    count: 8,
    colors: ['#4DD0E1', '#80DEEA', '#B2EBF2', '#e0f7fa'],
    edge: 'top',
    blur: 1,
    sizeRange: [2, 5],
    durationRange: [2.0, 3.5],
    shape: 'diamond',
  },
  poison: {
    animation: 'aura-rise',
    count: 7,
    colors: ['#AB47BC', '#CE93D8', '#BA68C8', '#9C27B0'],
    edge: 'bottom',
    blur: 4,
    sizeRange: [4, 8],
    durationRange: [2.0, 3.5],
    shape: 'circle',
  },
  ghost: {
    animation: 'aura-float',
    count: 6,
    colors: ['#7E57C2', '#9575CD', '#B39DDB', '#5C35A4'],
    edge: 'all',
    blur: 5,
    sizeRange: [6, 12],
    durationRange: [3.0, 5.0],
    shape: 'circle',
  },
  dragon: {
    animation: 'aura-rise',
    count: 9,
    colors: ['#5C6BC0', '#7986CB', '#536DFE', '#304FFE'],
    edge: 'bottom',
    blur: 2,
    sizeRange: [3, 6],
    durationRange: [1.4, 2.6],
    shape: 'diamond',
  },
  psychic: {
    animation: 'aura-float',
    count: 8,
    colors: ['#F06292', '#F48FB1', '#EC407A', '#AD1457'],
    edge: 'all',
    blur: 3,
    sizeRange: [3, 7],
    durationRange: [2.5, 4.5],
    shape: 'circle',
  },
  flying: {
    animation: 'aura-streak',
    count: 5,
    colors: ['#90A4AE', '#B0BEC5', '#CFD8DC', '#78909C'],
    edge: 'sides',
    blur: 2,
    sizeRange: [2, 3],
    durationRange: [1.0, 2.0],
    shape: 'streak',
  },
  bug: {
    animation: 'aura-buzz',
    count: 8,
    colors: ['#9CCC65', '#AED581', '#C5E1A5', '#7CB342'],
    edge: 'all',
    blur: 0,
    sizeRange: [2, 4],
    durationRange: [0.8, 1.6],
    shape: 'circle',
  },
  rock: {
    animation: 'aura-fall',
    count: 6,
    colors: ['#8D6E63', '#A1887F', '#BCAAA4', '#795548'],
    edge: 'top',
    blur: 0,
    sizeRange: [3, 5],
    durationRange: [1.5, 2.8],
    shape: 'diamond',
  },
  ground: {
    animation: 'aura-rise',
    count: 6,
    colors: ['#D4A373', '#DDB892', '#E6CCB2', '#bc8a5f'],
    edge: 'bottom',
    blur: 3,
    sizeRange: [4, 8],
    durationRange: [2.0, 3.5],
    shape: 'circle',
  },
  fighting: {
    animation: 'aura-spark',
    count: 9,
    colors: ['#EF5350', '#E57373', '#FF8A80', '#D32F2F'],
    edge: 'all',
    blur: 0,
    sizeRange: [2, 5],
    durationRange: [0.4, 0.9],
    shape: 'diamond',
  },
  dark: {
    animation: 'aura-fall',
    count: 6,
    colors: ['#455A64', '#546E7A', '#37474F', '#263238'],
    edge: 'top',
    blur: 5,
    sizeRange: [6, 12],
    durationRange: [2.5, 4.0],
    shape: 'circle',
  },
  steel: {
    animation: 'aura-spark',
    count: 7,
    colors: ['#B0BEC5', '#CFD8DC', '#ECEFF1', '#90A4AE'],
    edge: 'all',
    blur: 1,
    sizeRange: [2, 4],
    durationRange: [0.5, 1.2],
    shape: 'diamond',
  },
  fairy: {
    animation: 'aura-float',
    count: 9,
    colors: ['#F48FB1', '#F8BBD0', '#FCE4EC', '#EC407A'],
    edge: 'all',
    blur: 2,
    sizeRange: [2, 5],
    durationRange: [2.0, 3.5],
    shape: 'circle',
  },
  normal: {
    animation: 'aura-drift',
    count: 4,
    colors: ['#BDBDBD', '#E0E0E0', '#F5F5F5', '#9E9E9E'],
    edge: 'all',
    blur: 3,
    sizeRange: [3, 5],
    durationRange: [3.0, 5.0],
    shape: 'circle',
  },
}

/**
 * Logic to anchor particles to specific card edges
 */
function calculatePosition(edge: AuraSettings['edge'], seed: number) {
  const pos: React.CSSProperties = {}
  const r = seededRandom
  const edgePick = edge === 'all'
    ? (['top', 'bottom', 'left', 'right'] as const)[Math.floor(r(seed) * 4)]
    : edge === 'sides'
    ? (['left', 'right'] as const)[Math.floor(r(seed) * 2)]
    : edge

  switch (edgePick) {
    case 'bottom':
      pos.bottom = `${-2 + r(seed + 1) * 6}px`
      pos.left = `${5 + r(seed + 2) * 90}%`
      break
    case 'top':
      pos.top = `${-2 + r(seed + 1) * 6}px`
      pos.left = `${5 + r(seed + 2) * 90}%`
      break
    case 'left':
      pos.left = `${-2 + r(seed + 1) * 6}px`
      pos.top = `${5 + r(seed + 2) * 90}%`
      break
    case 'right':
      pos.right = `${-2 + r(seed + 1) * 6}px`
      pos.top = `${5 + r(seed + 2) * 90}%`
      break
  }
  return pos
}

function getParticleShape(shape: AuraSettings['shape']): React.CSSProperties {
  switch (shape) {
    case 'circle':
      return { borderRadius: '50%' }
    case 'diamond':
      return { borderRadius: '1px', transform: 'rotate(45deg)' }
    case 'streak':
      return { borderRadius: '50%', transform: 'scaleX(3)' }
    case 'leaf':
      return { borderRadius: '50% 2px 50% 2px' }
  }
}

/**
 * Core TypeAura component for type-specific visual effects
 */
interface TypeAuraProps {
  type: string
}

export function TypeAura({ type }: TypeAuraProps) {
  const settings = CONFIGS[type] || CONFIGS.normal

  const elements = useMemo(() => {
    return Array.from({ length: settings.count }, (_, i) => {
      const seed = i * 17 + (type.charCodeAt(0) || 65)
      const size = settings.sizeRange[0] + seededRandom(seed + 3) * (settings.sizeRange[1] - settings.sizeRange[0])
      const color = settings.colors[Math.floor(seededRandom(seed + 4) * settings.colors.length)]
      const delay = seededRandom(seed + 5) * 3
      const duration = settings.durationRange[0] + seededRandom(seed + 6) * (settings.durationRange[1] - settings.durationRange[0])

      const dx = (seededRandom(seed + 7) - 0.5) * 30
      const dy = (seededRandom(seed + 8) - 0.5) * 40

      const coords = calculatePosition(settings.edge, seed)
      const shape = getParticleShape(settings.shape)

      const props: React.CSSProperties = {
        position: 'absolute',
        width: `${size}px`,
        height: `${size}px`,
        background: color,
        filter: settings.blur > 0 ? `blur(${settings.blur}px)` : undefined,
        opacity: 0,
        animation: `${settings.animation} ${duration.toFixed(2)}s ${delay.toFixed(2)}s infinite ease-out`,
        willChange: 'transform, opacity',
        pointerEvents: 'none',
        ['--dx' as string]: `${dx.toFixed(1)}px`,
        ['--dy' as string]: `${dy.toFixed(1)}px`,
        ['--rotate' as string]: `${(seededRandom(seed + 9) * 360).toFixed(0)}deg`,
        ...coords,
        ...shape,
      }

      return props
    })
  }, [type, settings])

  return (
    <div
      className="absolute inset-[-8px] pointer-events-none overflow-visible rounded-2xl z-[5]
                 opacity-0 group-hover:opacity-100
                 transition-opacity duration-500 ease-out"
      aria-hidden="true"
    >
      {elements.map((s, i) => (
        <span key={i} style={s} />
      ))}
    </div>
  )
}
