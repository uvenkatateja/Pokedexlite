'use client'

import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Heart } from 'lucide-react'
import { PokemonCardData } from '@/types/pokemon'
import { formatPokemonName, TYPE_COLORS, formatStatName, getStatColor } from '@/lib/utils'
import { useState, useRef, useEffect, useMemo } from 'react'
import { TypeAura } from './TypeAura'
import { usePokemonDetail } from '@/hooks/usePokemonDetail'
import { LoadingSpinner } from './LoadingSpinner'

const GLYPHS: Record<string, string> = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡',
  ice: '❄️', fighting: '🥊', poison: '☠️', ground: '🌍',
  flying: '🌬️', psychic: '🔮', bug: '🐛', rock: '🪨',
  ghost: '👻', dragon: '🐉', dark: '🌑', steel: '⚙️',
  fairy: '✨', normal: '⭐',
}

interface CardProps {
  pokemon: PokemonCardData
  isFavorite: boolean
  onFavoriteToggle: (e: React.MouseEvent) => void
  onClick: () => void
  index?: number
}

const VolumetricBorder = () => (
  <div className="absolute -inset-8 pointer-events-none overflow-hidden rounded-[40px]">
    {[...Array(12)].map((_, i) => (
      <motion.div
        key={`fog-${i}`}
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{ 
          duration: 8 + i * 1.5, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="absolute inset-0"
        style={{ 
          background: `radial-gradient(circle at ${50 + Math.cos(i * 30) * 45}% ${50 + Math.sin(i * 30) * 45}%, white 0%, transparent 60%)`,
          filter: 'blur(50px)',
          mixBlendMode: 'screen'
        }}
      />
    ))}
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={`burst-${i}`}
        animate={{ 
          scale: [1, 2, 1],
          opacity: [0.1, 0.6, 0.1],
          x: [0, Math.cos(i) * 50, 0],
          y: [0, Math.sin(i) * 50, 0]
        }}
        transition={{ 
          duration: 3 + i, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute inset-0"
        style={{ 
          background: 'radial-gradient(circle at center, rgba(255,255,255,0.8) 0%, transparent 70%)',
          filter: 'blur(30px)',
          mixBlendMode: 'plus-lighter'
        }}
      />
    ))}
  </div>
)

const SummoningSmoke = () => {
  const particles = useMemo(() => Array.from({ length: 16 }), [])
  return (
    <div className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [0, 1.5, 3], 
            opacity: [0, 0.7, 0.9, 0],
            x: [0, Math.cos(i * 22.5) * (Math.random() * 150 + 50)],
            y: [0, Math.sin(i * 22.5) * (Math.random() * 150 + 50)],
            rotate: [0, 180],
          }}
          transition={{ 
            duration: 2 + Math.random(), 
            repeat: Infinity,
            repeatDelay: Math.random() * 0.5,
            ease: "easeInOut",
            delay: i * 0.1
          }}
          className="absolute w-40 h-40 rounded-full mix-blend-screen"
          style={{ 
            background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(220,220,255,0.1) 50%, transparent 80%)',
            filter: 'blur(30px)'
          }}
        />
      ))}
    </div>
  )
}

export function PokemonCard({
  pokemon, isFavorite, onFavoriteToggle, onClick, index = 0,
}: CardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isFlipped, setIsFlipped] = useState(false)
  const [isTouch, setIsTouch] = useState(false)
  const [favTrigger, setFavTrigger] = useState(false)
  
  const timer = useRef<NodeJS.Timeout | null>(null)
  const { pokemon: details, loading } = usePokemonDetail(isHovered ? pokemon.name : null)

  useEffect(() => {
    const media = window.matchMedia('(hover: none), (max-width: 768px)')
    const handler = () => setIsTouch(media.matches)
    handler()
    media.addEventListener('change', handler)
    return () => media.removeEventListener('change', handler)
  }, [])

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 10, mass: 1 })
  const springY = useSpring(y, { stiffness: 150, damping: 10, mass: 1 })

  const rotX = useTransform(springY, [-0.5, 0.5], ["45deg", "-45deg"])
  const rotY = useTransform(springX, [-0.5, 0.5], ["-45deg", "45deg"])
  const sX = useTransform(springX, [-0.5, 0.5], ["50px", "-50px"])
  const sY = useTransform(springY, [-0.5, 0.5], ["80px", "-20px"])
  const gX = useTransform(springX, [-0.5, 0.5], ["-20%", "120%"])
  const gY = useTransform(springY, [-0.5, 0.5], ["-20%", "120%"])
  const gO = useTransform(springX, [-0.5, 0.5], [0.2, 0.9])

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return
    const { width, height, left, top } = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - left) / width - 0.5)
    y.set((e.clientY - top) / height - 0.5)
  }

  const onEnter = () => {
    if (isTouch) return
    setIsHovered(true)
    timer.current = setTimeout(() => setIsFlipped(true), 500)
  }

  const onLeave = () => {
    if (isTouch) return
    setIsHovered(false)
    setIsFlipped(false)
    if (timer.current) clearTimeout(timer.current)
    x.set(0)
    y.set(0)
  }

  const onFav = (e: React.MouseEvent) => {
    e.stopPropagation()
    setFavTrigger(true)
    setTimeout(() => setFavTrigger(false), 400)
    onFavoriteToggle(e)
  }

  const type = pokemon.types[0] ?? 'normal'
  const color = TYPE_COLORS[type] ?? '#A8A878'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: Math.min(index * 0.04, 0.5), duration: 0.4, type: 'spring' }}
      style={{ perspective: isTouch ? undefined : 400 }}
      className="group relative cursor-pointer outline-none rounded-2xl w-full aspect-[3/4] z-10 hover:z-[100]"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseMove={onMove}
      onClick={onClick}
    >
      <motion.div
        style={{ 
          rotateX: isTouch ? 0 : rotX, 
          rotateY: isTouch ? 0 : rotY,
          transformStyle: "preserve-3d",
          transform: !isTouch && isHovered ? (isFlipped ? "translateZ(180px)" : "translateZ(120px)") : "translateZ(0px)",
        }}
        animate={{ scale: !isTouch && isFlipped ? 1.4 : (!isTouch && isHovered ? 1.15 : 1) }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative w-full h-full rounded-2xl"
      >
        <motion.div
          className="absolute inset-0 rounded-2xl bg-black/60 blur-[30px] pointer-events-none"
          style={{ x: sX, y: sY, translateZ: "-150px", opacity: isHovered ? 1 : 0 }}
        />

        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 15 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full h-full"
        >
          {isFlipped && <SummoningSmoke />}

          {/* FRONT */}
          <div style={{ backfaceVisibility: "hidden" }} className="absolute inset-0 w-full h-full">
            <div style={{ transform: "translateZ(80px)", transformStyle: "preserve-3d" }} className="absolute inset-0 pointer-events-none z-10">
              <TypeAura type={type} />
            </div>

            <div className="absolute -inset-[3px] rounded-[19px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden" style={{ transform: "translateZ(-2px)" }}>
              <VolumetricBorder />
              <motion.div 
                animate={isHovered ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-50%] w-[200%] h-[200%]"
                style={{ background: `conic-gradient(from 0deg, transparent 0%, white 25%, white 50%, white 75%, transparent 100%)`, filter: 'blur(10px)', opacity: 0.4 }}
              />
            </div>

            <div className="relative rounded-2xl overflow-hidden h-full flex flex-col z-10" style={{ background: 'var(--surface-1)', border: '1px solid var(--surface-border)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05), 0 10px 30px rgba(0,0,0,0.2)' }}>
              <motion.div className="absolute inset-0 pointer-events-none z-30 mix-blend-overlay" style={{ opacity: isHovered ? gO : 0, background: `radial-gradient(circle at ${gX} ${gY}, rgba(255,255,255,0.8) 0%, transparent 60%)` }} />
              <div className="absolute inset-0 opacity-[0.05] group-hover:opacity-[0.15] transition-opacity duration-500 pointer-events-none z-0" style={{ background: `radial-gradient(ellipse at 50% 0%, ${color} 0%, transparent 70%)` }} />

              <div className="relative p-4 pt-3 flex-1 flex flex-col z-20">
                <div className="flex items-center justify-between mb-1">
                  <div className="h-4" />
                  <motion.button onClick={onFav} className="relative z-40 p-1.5 rounded-xl" style={{ background: isFavorite ? '#ef444420' : 'transparent' }} whileTap={{ scale: 0.8 }}>
                    <motion.div animate={favTrigger ? { scale: [1, 1.4, 1] } : { scale: 1 }} transition={{ duration: 0.35 }}>
                      <Heart className="w-4 h-4" fill={isFavorite ? '#ef4444' : 'none'} stroke={isFavorite ? '#ef4444' : 'var(--text-muted)'} />
                    </motion.div>
                  </motion.button>
                </div>

                <div className="relative w-full flex-1 min-h-0 mb-3 flex items-center justify-center transform-gpu z-30" style={{ transform: "translateZ(180px)" }}>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at center, ${color}70 0%, transparent 70%)` }} />
                  <Image src={pokemon.image} alt={formatPokemonName(pokemon.name)} fill className="object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.7)] transition-transform duration-500" style={{ transform: isHovered ? "scale(1.5) translateY(-25px)" : "scale(1)" }} sizes="20vw" priority={pokemon.id <= 20} />
                </div>

                <div className="mt-auto p-3 -mx-4 -mb-4 border-t relative overflow-hidden z-20" style={{ background: 'var(--surface-2)', borderColor: 'var(--surface-border)', transform: "translateZ(100px)", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
                  <div className="absolute inset-0 opacity-10" style={{ background: `linear-gradient(to bottom, transparent, ${color})` }} />
                  <h3 className="relative z-10 font-black text-lg capitalize tracking-tight mb-2 truncate" style={{ color: 'var(--text-primary)' }}>{formatPokemonName(pokemon.name)}</h3>
                  <div className="relative z-10 flex gap-1.5 flex-wrap">
                    {pokemon.types.map(t => (
                      <span key={t} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white" style={{ background: TYPE_COLORS[t], boxShadow: `0 2px 8px ${TYPE_COLORS[t]}60` }}>
                        <span>{GLYPHS[t]}</span>{t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg) translateZ(1px)", background: 'var(--surface-1)', border: `2px solid ${color}60`, boxShadow: `inset 0 0 40px ${color}15, 0 10px 40px rgba(0,0,0,0.5)` }} className="absolute inset-0 w-full h-full rounded-2xl p-4 flex flex-col">
            <div className="absolute inset-0 opacity-20" style={{ background: `radial-gradient(ellipse at top right, ${color} 0%, transparent 60%)` }} />
            
            {loading ? <div className="flex-1 flex items-center justify-center"><LoadingSpinner /></div> : details ? (
              <div className="relative z-10 flex flex-col h-full w-full">
                <div className="flex items-center justify-between mb-4 pb-2 border-b" style={{ borderColor: 'var(--surface-border)' }}>
                  <h3 className="font-black text-xl capitalize" style={{ color: 'var(--text-primary)' }}>{formatPokemonName(pokemon.name)}</h3>
                  <div />
                </div>

                <div className="mb-4">
                  <span className="text-[9px] uppercase font-bold tracking-widest mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Abilities</span>
                  <div className="flex flex-wrap gap-1">
                    {details.abilities.map(a => (
                      <div key={a.ability.name} className="px-1.5 py-0.5 rounded text-[9px] font-semibold border" style={{ background: 'var(--surface-2)', borderColor: 'var(--surface-border)', color: 'var(--text-secondary)' }}>
                        {a.is_hidden && <span className="opacity-50 mr-1">[H]</span>}
                        {formatPokemonName(a.ability.name.replace('-', ' '))}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-end gap-1.5">
                  <span className="text-[9px] uppercase font-bold tracking-widest mb-1 block" style={{ color: 'var(--text-muted)' }}>Base Stats</span>
                  {details.stats.map(s => {
                    const c = getStatColor(s.stat.name)
                    const v = s.base_stat
                    return (
                      <div key={s.stat.name} className="flex items-center gap-2">
                        <span className="w-9 text-[8px] font-bold truncate" style={{ color: 'var(--text-muted)' }}>{formatStatName(s.stat.name)}</span>
                        <span className="w-5 text-[9px] font-black text-right" style={{ color: 'var(--text-primary)' }}>{v}</span>
                        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--surface-3)' }}>
                          <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(100, (v / 255) * 100)}%` }} transition={{ duration: 0.8, delay: 0.2 }} className="h-full rounded-full" style={{ background: c, boxShadow: `0 0 8px ${c}80` }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
