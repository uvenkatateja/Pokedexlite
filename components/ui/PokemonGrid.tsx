'use client'

import { PokemonCard } from './PokemonCard'
import { PokemonCardData } from '@/types/pokemon'
import { useFavorites } from '@/hooks/useFavorites'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'

interface PokemonGridProps {
  pokemon: PokemonCardData[]
  onPokemonClick: (pokemon: PokemonCardData) => void
}

export function PokemonGrid({ pokemon, onPokemonClick }: PokemonGridProps) {
  const { isFavorite, toggleFavorite } = useFavorites()

  if (pokemon.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-24 px-4 text-center"
      >
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
          style={{ background: 'var(--surface-2)', border: '1px solid var(--surface-border)' }}
        >
          <Search className="w-8 h-8" style={{ color: 'var(--text-muted)' }} />
        </div>
        <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No Pokémon Found</h3>
        <p className="text-sm max-w-xs" style={{ color: 'var(--text-muted)' }}>
          Try adjusting your search query or clearing some type filters
        </p>
      </motion.div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
      {pokemon.map((p, index) => (
        <PokemonCard
          key={p.id}
          pokemon={p}
          index={index}
          isFavorite={isFavorite(p.name)}
          onFavoriteToggle={e => { e.stopPropagation(); toggleFavorite(p.name) }}
          onClick={() => onPokemonClick(p)}
        />
      ))}
    </div>
  )
}
