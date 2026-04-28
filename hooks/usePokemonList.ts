'use client'

import { useState, useEffect } from 'react'
import { fetchPokemonList, fetchPokemonCardData } from '@/lib/api'
import { PokemonCardData } from '@/types/pokemon'

export function usePokemonList(limit: number, offset: number) {
  const [pokemon, setPokemon] = useState<PokemonCardData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [totalCount, setTotalCount] = useState(0)

  useEffect(() => {
    const loadPokemon = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const listResponse = await fetchPokemonList(limit, offset)
        setTotalCount(listResponse.count)
        
        const urls = listResponse.results.map(p => p.url)
        const cardData = await fetchPokemonCardData(urls)
        
        setPokemon(cardData)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load Pokemon')
      } finally {
        setLoading(false)
      }
    }

    loadPokemon()
  }, [limit, offset])

  return { pokemon, loading, error, totalCount }
}
