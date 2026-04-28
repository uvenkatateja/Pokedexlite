import { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, Ruler, Weight, Zap, Shield } from 'lucide-react'
import Link from 'next/link'
import {
  fetchPokemonDetail,
  fetchPokemonSpecies,
  getEnglishFlavorText,
} from '@/lib/api'
import {
  formatPokemonName,
  formatPokemonNumber,
  TYPE_COLORS,
  formatStatName,
  getStatColor,
  formatAbilityName,
} from '@/lib/utils'
import { FIRST_GEN_POKEMON } from '@/lib/constants'

interface PageProps {
  params: Promise<{ name: string }>
}

const TYPE_EMOJI: Record<string, string> = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡',
  ice: '❄️', fighting: '🥊', poison: '☠️', ground: '🌍',
  flying: '🌬️', psychic: '🔮', bug: '🐛', rock: '🪨',
  ghost: '👻', dragon: '🐉', dark: '🌑', steel: '⚙️',
  fairy: '✨', normal: '⭐',
}

export async function generateStaticParams() {
  return Array.from({ length: FIRST_GEN_POKEMON }, (_, i) => ({
    name: (i + 1).toString(),
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { name } = await params
  try {
    const pokemon = await fetchPokemonDetail(name)
    const species = await fetchPokemonSpecies(name)
    const description = getEnglishFlavorText(species)
    return {
      title: `${formatPokemonName(pokemon.name)} ${formatPokemonNumber(pokemon.id)} — Pokédex Lite`,
      description,
      openGraph: {
        title: `${formatPokemonName(pokemon.name)} ${formatPokemonNumber(pokemon.id)}`,
        description,
        images: [{ url: pokemon.sprites.other['official-artwork'].front_default, width: 475, height: 475 }],
      },
    }
  } catch {
    return { title: 'Pokémon Not Found — Pokédex Lite' }
  }
}

export default async function PokemonDetailPage({ params }: PageProps) {
  const { name } = await params

  let pokemon: Awaited<ReturnType<typeof fetchPokemonDetail>>
  let description: string

  try {
    const [pokemonData, speciesData] = await Promise.all([
      fetchPokemonDetail(name),
      fetchPokemonSpecies(name),
    ])
    pokemon = pokemonData
    description = getEnglishFlavorText(speciesData)
  } catch {
    notFound()
  }

  const primaryType = pokemon.types[0]?.type?.name ?? 'normal'
  const primaryColor = TYPE_COLORS[primaryType] ?? '#A8A878'
  const secondaryType = pokemon.types[1]?.type?.name
  const secondaryColor = secondaryType ? TYPE_COLORS[secondaryType] : primaryColor
  const totalStats = pokemon.stats.reduce((s, { base_stat }) => s + base_stat, 0)
  const imageUrl =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.other.home.front_default ||
    pokemon.sprites.front_default

  return (
    <div className="min-h-screen">
      {/* Ambient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="hero-orb w-[500px] h-[500px] -top-32 -right-32 opacity-15"
          style={{ background: `radial-gradient(circle, ${primaryColor} 0%, transparent 70%)` }}
        />
        <div
          className="hero-orb w-[400px] h-[400px] bottom-0 -left-32 opacity-10"
          style={{ background: `radial-gradient(circle, ${secondaryColor} 0%, transparent 70%)` }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        {/* Back button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm transition-colors mb-8 group"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Pokédex
        </Link>

        {/* Hero card */}
        <div
          className="rounded-3xl overflow-hidden mb-6"
          style={{
            background: `linear-gradient(135deg, ${primaryColor}25 0%, ${secondaryColor}15 100%)`,
            border: `1px solid ${primaryColor}30`,
          }}
        >
          {/* Ghost number */}
          <div
            className="relative flex flex-col md:flex-row items-center gap-6 p-8"
          >
            <div
              className="absolute right-6 top-1/2 -translate-y-1/2 text-[100px] md:text-[140px] font-black leading-none pointer-events-none select-none"
              style={{ color: `${primaryColor}08` }}
            >
              {/* Ghost number removed */}
            </div>

            {/* Image */}
            <div className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0 z-10">
              <div
                className="absolute inset-0 rounded-full"
                style={{ background: `radial-gradient(circle, ${primaryColor}35 0%, transparent 70%)` }}
              />
              <Image
                src={imageUrl}
                alt={formatPokemonName(pokemon.name)}
                fill
                className="object-contain drop-shadow-2xl"
                priority
                sizes="(max-width: 768px) 192px, 256px"
              />
            </div>

            {/* Info */}
            <div className="flex-1 z-10 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-black capitalize tracking-tight mb-4" style={{ color: 'var(--text-primary)' }}>
                {formatPokemonName(pokemon.name)}
              </h1>

              {/* Type badges */}
              <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                {pokemon.types.map(({ type }) => (
                  <span
                    key={type.name}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider text-white"
                    style={{
                      background: `${TYPE_COLORS[type.name]}dd`,
                      boxShadow: `0 3px 12px ${TYPE_COLORS[type.name]}55`,
                    }}
                  >
                    {TYPE_EMOJI[type.name]} {type.name}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed max-w-md" style={{ color: 'var(--text-secondary)' }}>
                {description}
              </p>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Physical */}
          <div
            className="rounded-2xl p-5"
            style={{ background: 'var(--surface-1)', border: '1px solid var(--surface-border)' }}
          >
            <SectionTitle icon={<Ruler className="w-4 h-4" />} title="Physical" color={primaryColor} />
            <div className="grid grid-cols-2 gap-3 mt-4">
              {[
                { label: 'Height', value: `${(pokemon.height / 10).toFixed(1)} m` },
                { label: 'Weight', value: `${(pokemon.weight / 10).toFixed(1)} kg` },
              ].map(item => (
                <div key={item.label}
                  className="rounded-xl p-4 text-center"
                  style={{ background: 'var(--surface-2)' }}
                >
                  <p className="text-[11px] uppercase tracking-wider font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>{item.label}</p>
                  <p className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Abilities */}
          <div
            className="rounded-2xl p-5"
            style={{ background: 'var(--surface-1)', border: '1px solid var(--surface-border)' }}
          >
            <SectionTitle icon={<Zap className="w-4 h-4" />} title="Abilities" color={primaryColor} />
            <div className="flex flex-wrap gap-2 mt-4">
              {pokemon.abilities.map(({ ability, is_hidden }) => (
                <span
                  key={ability.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold"
                  style={{
                    background: is_hidden ? `${primaryColor}18` : 'var(--surface-2)',
                    border: `1px solid ${is_hidden ? primaryColor + '40' : 'var(--surface-border)'}`,
                    color: is_hidden ? primaryColor : 'var(--text-secondary)',
                  }}
                >
                  {is_hidden && <span className="text-[10px] font-bold uppercase opacity-70">[H]</span>}
                  {formatAbilityName(ability.name)}
                </span>
              ))}
            </div>
          </div>

          {/* Base Stats — full width */}
          <div
            className="rounded-2xl p-5 md:col-span-2"
            style={{ background: 'var(--surface-1)', border: '1px solid var(--surface-border)' }}
          >
            <div className="flex items-center justify-between mb-4">
              <SectionTitle icon={<Shield className="w-4 h-4" />} title="Base Stats" color={primaryColor} />
              <span
                className="text-xl font-black tabular-nums"
                style={{ color: totalStats >= 600 ? '#f9ca24' : primaryColor }}
              >
                {totalStats} <span className="text-xs font-normal" style={{ color: 'var(--text-muted)' }}>total</span>
              </span>
            </div>
            <div className="space-y-3">
              {pokemon.stats.map(({ stat, base_stat }) => {
                const pct = Math.round((base_stat / 255) * 100)
                const barColor = getStatColor(stat.name)
                return (
                  <div key={stat.name} className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider w-20 flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                      {formatStatName(stat.name)}
                    </span>
                    <span className="text-sm font-black tabular-nums w-8 text-right flex-shrink-0" style={{ color: barColor }}>
                      {base_stat}
                    </span>
                    <div
                      className="flex-1 rounded-full overflow-hidden"
                      style={{ height: '6px', background: 'var(--surface-4)' }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          background: barColor,
                          boxShadow: `0 0 6px ${barColor}80`,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionTitle({ icon, title, color }: { icon: React.ReactNode; title: string; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-6 h-6 rounded-lg flex items-center justify-center"
        style={{ background: `${color}25`, color }}
      >
        {icon}
      </div>
      <h2 className="text-sm font-black uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>{title}</h2>
    </div>
  )
}
