'use client'

import { POKEMON_TYPES } from '@/lib/constants'
import { TYPE_COLORS } from '@/lib/utils'
import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const TYPE_EMOJI: Record<string, string> = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡',
  ice: '❄️', fighting: '🥊', poison: '☠️', ground: '🌍',
  flying: '🌬️', psychic: '🔮', bug: '🐛', rock: '🪨',
  ghost: '👻', dragon: '🐉', dark: '🌑', steel: '⚙️',
  fairy: '✨', normal: '⭐',
}

interface TypeFilterProps {
  selectedTypes: string[]
  onTypeToggle: (type: string) => void
  onClear: () => void
}

export function TypeFilter({ selectedTypes, onTypeToggle, onClear }: TypeFilterProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-[11px] font-semibold uppercase tracking-widest flex-shrink-0 mr-1" style={{ color: 'var(--text-muted)' }}>
        Type
      </span>

      {POKEMON_TYPES.map(type => {
        const isSelected = selectedTypes.includes(type)
        const color = TYPE_COLORS[type]
        return (
          <motion.button
            key={type}
            onClick={() => onTypeToggle(type)}
            whileHover={{ scale: 1.06, y: -1 }}
            whileTap={{ scale: 0.93 }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wide cursor-pointer border leading-none"
            style={{
              background: isSelected ? `${color}dd` : 'var(--surface-2)',
              borderColor: isSelected ? color : 'var(--surface-border)',
              color: isSelected ? 'white' : `${color}cc`,
              boxShadow: isSelected ? `0 2px 10px ${color}50` : 'none',
            }}
            aria-pressed={isSelected}
            aria-label={`Filter by ${type}`}
          >
            <span className="text-sm leading-none">{TYPE_EMOJI[type]}</span>
            {type}
          </motion.button>
        )
      })}

      <AnimatePresence>
        {selectedTypes.length > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={onClear}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wide border leading-none"
            style={{ background: 'oklch(0.65 0.22 25 / 0.1)', borderColor: 'oklch(0.65 0.22 25 / 0.35)', color: '#ef4444' }}
            aria-label="Clear type filters"
          >
            <X className="w-3 h-3" /> Clear
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
