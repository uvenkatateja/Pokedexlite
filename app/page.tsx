'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PokemonGrid } from '@/components/ui/PokemonGrid'
import { SearchBar } from '@/components/ui/SearchBar'
import { TypeFilter } from '@/components/ui/TypeFilter'
import { Pagination } from '@/components/ui/Pagination'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { PokemonDetailModal } from '@/components/ui/PokemonDetailModal'
import { usePokemonList } from '@/hooks/usePokemonList'
import { usePokemonDetail } from '@/hooks/usePokemonDetail'
import { useFilter } from '@/context/FilterContext'
import { PokemonCardData } from '@/types/pokemon'
import { ITEMS_PER_PAGE, TOTAL_POKEMON } from '@/lib/constants'
import { fetchPokemonByType, fetchPokemonDetail, transformToCardData } from '@/lib/api'

export default function HomePage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null)
  const [filteredPokemon, setFilteredPokemon] = useState<PokemonCardData[]>([])
  const [isLoadingFiltered, setIsLoadingFiltered] = useState(false)

  const { searchQuery, setSearchQuery, selectedTypes, toggleType, clearTypes } = useFilter()

  const offset = (currentPage - 1) * ITEMS_PER_PAGE
  const { pokemon, loading, error, totalCount } = usePokemonList(ITEMS_PER_PAGE, offset)

  const {
    pokemon: detailPokemon,
    description,
    loading: detailLoading,
  } = usePokemonDetail(selectedPokemon)

  useEffect(() => { setCurrentPage(1) }, [selectedTypes, searchQuery])

  useEffect(() => {
    const loadFilteredPokemon = async () => {
      if (selectedTypes.length === 0) { setFilteredPokemon([]); return }
      setIsLoadingFiltered(true)
      try {
        const typeResponses = await Promise.all(selectedTypes.map(t => fetchPokemonByType(t)))
        let names = typeResponses[0].pokemon.map(p => p.pokemon.name)
        for (let i = 1; i < typeResponses.length; i++) {
          const cur = typeResponses[i].pokemon.map(p => p.pokemon.name)
          names = names.filter(n => cur.includes(n))
        }
        const valid = names.filter(n => n && typeof n === 'string').slice(0, 100)
        const results = await Promise.all(
          valid.map(async name => {
            try { return transformToCardData(await fetchPokemonDetail(name)) }
            catch { return null }
          })
        )
        setFilteredPokemon(results.filter((r): r is PokemonCardData => r !== null))
      } catch { setFilteredPokemon([]) }
      finally { setIsLoadingFiltered(false) }
    }
    loadFilteredPokemon()
  }, [selectedTypes])

  const displayPokemon = selectedTypes.length > 0 ? filteredPokemon : pokemon
  const searched = displayPokemon.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  )
  const totalPages = selectedTypes.length > 0
    ? Math.ceil(searched.length / ITEMS_PER_PAGE)
    : Math.ceil(totalCount / ITEMS_PER_PAGE)
  const paginated = selectedTypes.length > 0
    ? searched.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)
    : searched

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isLoading = loading || isLoadingFiltered
  const hasFilters = selectedTypes.length > 0 || searchQuery.length > 0

  return (
    <div className="min-h-screen">

      {/* ── Compact Page Header ─────────────────────────────── */}
      <div className="border-b" style={{ borderColor: 'var(--surface-border)' }}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-4">
            {/* Search bar — primary utility */}
            <div className="w-full max-w-2xl mx-auto">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search Pokémon by name…"
              />
            </div>
          </div>

          {/* Type filter — centered row below */}
          <div className="mt-4 flex justify-center">
            <div className="w-full overflow-x-auto hide-scrollbar flex justify-center">
              <TypeFilter
                selectedTypes={selectedTypes}
                onTypeToggle={toggleType}
                onClear={clearTypes}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Pokémon Grid ──────────────────────────────────────── */}
      <div className="container mx-auto px-4 py-5">
        {error ? (
          <ErrorMessage message={error} onRetry={() => window.location.reload()} />
        ) : isLoading ? (
          <LoadingSpinner />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentPage}-${selectedTypes.join(',')}-${searchQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <PokemonGrid pokemon={paginated} onPokemonClick={p => setSelectedPokemon(p.name)} />
              {hasFilters && paginated.length === 0 && (
                <button
                  onClick={() => { clearTypes(); setSearchQuery('') }}
                  className="text-xs transition-colors underline underline-offset-2"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Clear all filters
                </button>
              )}
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* ── Detail Modal ────────────────────────────────────── */}
      <PokemonDetailModal
        pokemon={detailPokemon}
        description={description}
        isOpen={!!selectedPokemon}
        onClose={() => setSelectedPokemon(null)}
        loading={detailLoading}
      />
    </div>
  )
}
