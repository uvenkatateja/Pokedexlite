'use client'

import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Ruler, Weight, Zap, Shield } from 'lucide-react'
import { PokemonDetail } from '@/types/pokemon'
import { formatPokemonName, formatPokemonNumber, TYPE_COLORS, formatStatName, getStatColor, formatAbilityName } from '@/lib/utils'
import { useFavorites } from '@/hooks/useFavorites'
import { useEffect, useRef } from 'react'

const TYPE_EMOJI: Record<string, string> = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡',
  ice: '❄️', fighting: '🥊', poison: '☠️', ground: '🌍',
  flying: '🌬️', psychic: '🔮', bug: '🐛', rock: '🪨',
  ghost: '👻', dragon: '🐉', dark: '🌑', steel: '⚙️',
  fairy: '✨', normal: '⭐',
}

interface PokemonDetailModalProps {
  pokemon: PokemonDetail | null
  description: string
  isOpen: boolean
  onClose: () => void
  loading?: boolean
}

export function PokemonDetailModal({ pokemon, description, isOpen, onClose, loading = false }: PokemonDetailModalProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    if (isOpen) document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [isOpen, onClose])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const primaryType = pokemon?.types?.[0]?.type?.name ?? 'normal'
  const primaryColor = TYPE_COLORS[primaryType] ?? '#A8A878'
  const secondaryType = pokemon?.types?.[1]?.type?.name
  const secondaryColor = secondaryType ? TYPE_COLORS[secondaryType] : primaryColor
  const totalStats = pokemon?.stats?.reduce((s, { base_stat }) => s + base_stat, 0) ?? 0
  const imageUrl = pokemon
    ? pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.other.home.front_default || pokemon.sprites.front_default
    : null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }}
          onClick={e => { if (e.target === overlayRef.current) onClose() }}
          role="dialog"
          aria-modal="true"
          aria-label={pokemon ? `${formatPokemonName(pokemon.name)} details` : 'Pokémon details'}
        >
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            className="relative w-full sm:max-w-3xl max-h-[92vh] sm:max-h-[88vh] overflow-hidden flex flex-col"
            style={{
              borderRadius: '1.5rem 1.5rem 0 0',
              background: 'var(--modal-bg)',
              border: '1px solid var(--modal-border)',
              boxShadow: '0 -8px 60px rgba(0,0,0,0.3)',
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Loading state */}
            {loading || !pokemon ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-14 h-14 rounded-full"
                  style={{
                    background: 'linear-gradient(180deg, #ef4444 0%, #ef4444 48%, var(--surface-3) 48%, var(--surface-3) 52%, var(--surface-2) 52%)',
                    border: '2px solid var(--surface-border)',
                  }}
                />
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Loading Pokémon data…</p>
              </div>
            ) : (
              <>
                {/* Hero header */}
                <div
                  className="relative flex-shrink-0 overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${primaryColor}20 0%, ${secondaryColor}12 100%)`,
                    borderBottom: `1px solid ${primaryColor}20`,
                    minHeight: '200px',
                  }}
                >
                  {/* Ambient glow */}
                  <div className="absolute inset-0 pointer-events-none"
                    style={{ background: `radial-gradient(ellipse at 70% 50%, ${primaryColor}20 0%, transparent 65%)` }}
                  />
                  {/* Ghost number */}
                  <div
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[100px] md:text-[130px] font-black leading-none pointer-events-none select-none"
                    style={{ color: `${primaryColor}08` }}
                  >
                    {/* Ghost number removed */}
                  </div>

                  {/* Close */}
                  <button onClick={onClose} aria-label="Close modal"
                    className="absolute top-4 right-4 z-20 p-2 rounded-xl transition-colors"
                    style={{ background: 'rgba(0,0,0,0.15)', backdropFilter: 'blur(8px)' }}
                  >
                    <X className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
                  </button>

                  {/* Favourite */}
                  <button onClick={() => toggleFavorite(pokemon.name)} aria-label="Toggle favourite"
                    className="absolute top-4 right-14 z-20 p-2 rounded-xl"
                    style={{ background: 'rgba(0,0,0,0.15)', backdropFilter: 'blur(8px)' }}
                  >
                    <motion.div whileTap={{ scale: 0.75 }}>
                      <Heart className="w-5 h-5"
                        fill={isFavorite(pokemon.name) ? '#ef4444' : 'none'}
                        stroke={isFavorite(pokemon.name) ? '#ef4444' : 'var(--text-secondary)'}
                      />
                    </motion.div>
                  </button>

                  {/* Header content */}
                  <div className="relative z-10 flex items-center gap-4 md:gap-6 p-5 md:p-7">
                    {/* Image */}
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
                      className="relative w-32 h-32 md:w-44 md:h-44 flex-shrink-0"
                    >
                      <div className="absolute inset-0 rounded-full"
                        style={{ background: `radial-gradient(circle, ${primaryColor}35 0%, transparent 70%)` }}
                      />
                      {imageUrl && (
                        <Image src={imageUrl} alt={formatPokemonName(pokemon.name)} fill
                          className="object-contain drop-shadow-2xl" sizes="(max-width: 640px) 128px, 176px" priority
                        />
                      )}
                    </motion.div>

                    {/* Text info */}
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}
                      className="flex-1 min-w-0 pr-14"
                    >
                      <h2 className="text-3xl md:text-4xl font-black capitalize tracking-tight mb-3 leading-none" style={{ color: 'var(--text-primary)' }}>
                        {formatPokemonName(pokemon.name)}
                      </h2>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {pokemon.types.map(({ type }) => (
                          <span key={type.name}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
                            style={{ background: `${TYPE_COLORS[type.name]}dd`, boxShadow: `0 2px 10px ${TYPE_COLORS[type.name]}55` }}
                          >
                            {TYPE_EMOJI[type.name]} {type.name}
                          </span>
                        ))}
                      </div>
                      {description && <p className="text-sm leading-relaxed line-clamp-3" style={{ color: 'var(--text-secondary)' }}>{description}</p>}
                    </motion.div>
                  </div>
                </div>

                {/* Scrollable body */}
                <div className="overflow-y-auto flex-1 modal-scrollbar">
                  <div className="p-5 md:p-7 space-y-6">

                    {/* Physical */}
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                      className="grid grid-cols-2 gap-3"
                    >
                      {[
                        { icon: <Ruler className="w-5 h-5" />, label: 'Height', value: `${(pokemon.height / 10).toFixed(1)} m` },
                        { icon: <Weight className="w-5 h-5" />, label: 'Weight', value: `${(pokemon.weight / 10).toFixed(1)} kg` },
                      ].map(item => (
                        <div key={item.label} className="flex items-center gap-3 p-4 rounded-2xl" style={{ background: 'var(--surface-2)' }}>
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ background: `${primaryColor}20`, color: primaryColor }}
                          >
                            {item.icon}
                          </div>
                          <div>
                            <p className="text-[11px] uppercase tracking-wider font-semibold" style={{ color: 'var(--text-muted)' }}>{item.label}</p>
                            <p className="text-xl font-black" style={{ color: 'var(--text-primary)' }}>{item.value}</p>
                          </div>
                        </div>
                      ))}
                    </motion.div>

                    {/* Abilities */}
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                      <SectionTitle icon={<Zap className="w-4 h-4" />} title="Abilities" color={primaryColor} />
                      <div className="flex flex-wrap gap-2 mt-3">
                        {pokemon.abilities.map(({ ability, is_hidden }) => (
                          <span key={ability.name}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold"
                            style={{
                              background: is_hidden ? `${primaryColor}15` : 'var(--surface-2)',
                              border: `1px solid ${is_hidden ? primaryColor + '40' : 'var(--surface-border)'}`,
                              color: is_hidden ? primaryColor : 'var(--text-secondary)',
                            }}
                          >
                            {is_hidden && <span className="text-[10px] font-bold uppercase opacity-70">[H]</span>}
                            {formatAbilityName(ability.name)}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                      <div className="flex items-center justify-between mb-3">
                        <SectionTitle icon={<Shield className="w-4 h-4" />} title="Base Stats" color={primaryColor} />
                        <span className="text-lg font-black tabular-nums" style={{ color: totalStats >= 600 ? '#f9ca24' : primaryColor }}>
                          {totalStats} <span className="text-xs font-normal" style={{ color: 'var(--text-muted)' }}>total</span>
                        </span>
                      </div>
                      <div className="space-y-3">
                        {pokemon.stats.map(({ stat, base_stat }, i) => {
                          const barColor = getStatColor(stat.name)
                          return (
                            <div key={stat.name}>
                              <div className="flex items-center gap-3 mb-1.5">
                                <span className="text-xs font-bold uppercase tracking-wider w-20 flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                                  {formatStatName(stat.name)}
                                </span>
                                <span className="text-sm font-black tabular-nums w-8 text-right flex-shrink-0" style={{ color: barColor }}>{base_stat}</span>
                                <div className="flex-1 rounded-full overflow-hidden" style={{ height: '6px', background: 'var(--surface-4)' }}>
                                  <motion.div className="h-full rounded-full"
                                    style={{ background: barColor, boxShadow: `0 0 6px ${barColor}80` }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.round((base_stat / 255) * 100)}%` }}
                                    transition={{ duration: 0.6, delay: 0.35 + i * 0.06, ease: 'easeOut' }}
                                  />
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </motion.div>

                  </div>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function SectionTitle({ icon, title, color }: { icon: React.ReactNode; title: string; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: `${color}20`, color }}>
        {icon}
      </div>
      <h3 className="text-sm font-black uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{title}</h3>
    </div>
  )
}
