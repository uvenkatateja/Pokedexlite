'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PokemonGrid } from '@/components/ui/PokemonGrid'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { PokemonDetailModal } from '@/components/ui/PokemonDetailModal'
import { useFavorites } from '@/hooks/useFavorites'
import { usePokemonDetail } from '@/hooks/usePokemonDetail'
import { fetchPokemonCardData } from '@/lib/api'
import { PokemonCardData } from '@/types/pokemon'
import { Heart, Sparkles, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function FavoritesPage() {
  const { favorites } = useFavorites()
  const [favoritePokemon, setFavoritePokemon] = useState<PokemonCardData[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null)

  const {
    pokemon: detailPokemon,
    description,
    loading: detailLoading,
  } = usePokemonDetail(selectedPokemon)

  useEffect(() => {
    const loadFavorites = async () => {
      if (favorites.length === 0) {
        setFavoritePokemon([])
        setLoading(false)
        return
      }

      setLoading(true)
      try {
        const urls = favorites.map(name => `https://pokeapi.co/api/v2/pokemon/${name}`)
        const cardData = await fetchPokemonCardData(urls)
        setFavoritePokemon(cardData)
      } catch (error) {
        console.error('Error loading favorites:', error)
      } finally {
        setLoading(false)
      }
    }

    loadFavorites()
  }, [favorites])

  const handlePokemonClick = (pokemon: PokemonCardData) => {
    setSelectedPokemon(pokemon.name)
  }

  const handleCloseModal = () => {
    setSelectedPokemon(null)
  }

  return (
    <div className="relative min-h-screen">
      {/* Ambient background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="hero-orb w-[500px] h-[500px] -top-32 -right-32 opacity-15"
          style={{ background: 'radial-gradient(circle, #ef4444 0%, transparent 70%)' }}
        />
        <div
          className="hero-orb w-[400px] h-[400px] bottom-0 -left-32 opacity-10"
          style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-10">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm transition-colors mb-8 group"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Pokédex
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--surface-2)', border: '1px solid var(--surface-border)' }}
            >
              <Heart className="w-5 h-5" fill="#ef4444" stroke="#ef4444" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">
              <span className="gradient-text-pokemon">My</span>{' '}
              <span style={{ color: 'var(--text-primary)' }}>Favorites</span>
            </h1>
          </div>
          <p className="text-sm ml-[52px]" style={{ color: 'var(--text-muted)' }}>
            {favorites.length === 0
              ? 'Start exploring and save your favourite Pokémon'
              : 'Your curated collection of Pokémon'}
          </p>
        </motion.div>

        {/* Content */}
        {loading ? (
          <LoadingSpinner />
        ) : favorites.length === 0 ? (
          <EmptyState />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <PokemonGrid pokemon={favoritePokemon} onPokemonClick={handlePokemonClick} />
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Detail Modal */}
      <PokemonDetailModal
        pokemon={detailPokemon}
        description={description}
        isOpen={!!selectedPokemon}
        onClose={handleCloseModal}
        loading={detailLoading}
      />
    </div>
  )
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="flex flex-col items-center justify-center py-28 text-center"
    >
      {/* Animated icon */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative mb-8"
      >
        <div
          className="w-28 h-28 rounded-3xl flex items-center justify-center"
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--surface-border)',
            boxShadow: '0 0 40px oklch(0.65 0.22 25 / 0.15)',
          }}
        >
          <Heart className="w-12 h-12" style={{ color: 'var(--text-faint)' }} />
        </div>
        {/* Sparkle decorations */}
        <Sparkles
          className="absolute -top-2 -right-2 w-5 h-5 text-yellow-400/40"
        />
        <Sparkles
          className="absolute -bottom-1 -left-2 w-4 h-4 text-pink-400/40"
        />
      </motion.div>

      <h2 className="text-2xl font-black mb-3" style={{ color: 'var(--text-primary)' }}>No favorites yet</h2>
      <p className="text-sm max-w-xs leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
        Browse the Pokédex and tap the{' '}
        <Heart className="inline w-3.5 h-3.5 text-red-400 -mt-0.5" />{' '}
        heart on any card to save it here
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold text-white transition-all"
        style={{
          background: 'linear-gradient(135deg, #ef4444, #dc2626)',
          boxShadow: '0 4px 20px #ef444445',
        }}
      >
        <Sparkles className="w-4 h-4" />
        Explore Pokémon
      </Link>
    </motion.div>
  )
}
