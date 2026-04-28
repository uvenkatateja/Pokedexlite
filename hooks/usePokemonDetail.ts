'use client'

import { useState, useEffect } from 'react'
import {
  fetchPokemonDetail,
  fetchPokemonSpecies,
  getEnglishFlavorText,
} from '@/lib/api'
import { PokemonDetail } from '@/types/pokemon'

export function usePokemonDetail(nameOrId: string | number | null) {
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null)
  const [description, setDescription] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!nameOrId) {
      setPokemon(null)
      setDescription('')
      return
    }

    const loadPokemon = async () => {
      try {
        setLoading(true)
        setError(null)

        const [detail, species] = await Promise.all([
          fetchPokemonDetail(nameOrId),
          fetchPokemonSpecies(nameOrId),
        ])

        setPokemon(detail)
        setDescription(getEnglishFlavorText(species))
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to load Pokemon details'
        )
      } finally {
        setLoading(false)
      }
    }

    loadPokemon()
  }, [nameOrId])

  return { pokemon, description, loading, error }
}
