'use client'

import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Heart } from 'lucide-react'
import { PokemonCardData } from '@/types/pokemon'
import { formatPokemonName, TYPE_COLORS, formatStatName, getStatColor } from '@/lib/utils'
import { useState, useRef, useEffect } from 'react'
import { TypeAura } from './TypeAura'
import { usePokemonDetail } from '@/hooks/usePokemonDetail'
import { LoadingSpinner } from './LoadingSpinner'

const TYPE_EMOJI: Record<string, string> = {
  fire: '🔥', water: '💧', grass: '🌿', electric: '⚡',
  ice: '❄️', fighting: '🥊', poison: '☠️', ground: '🌍',
  flying: '🌬️', psychic: '🔮', bug: '🐛', rock: '🪨',
  ghost: '👻', dragon: '🐉', dark: '🌑', steel: '⚙️',
  fairy: '✨', normal: '⭐',
}

interface PokemonCardProps {
  pokemon: PokemonCardData
  isFavorite: boolean
  onFavoriteToggle: (e: React.MouseEvent) => void
  onClick: () => void
  index?: number
}

function SmokeBorder() {
  return (
    <div className="absolute -inset-8 pointer-events-none overflow-hidden rounded-[40px]">
      {/* Dense base smoke layer */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`base-${i}`}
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
      {/* High-intensity pulsing wisps */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`pulse-${i}`}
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
}

function SmokeEffect() {
  const particles = Array.from({ length: 12 })
  return (
    <div className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
          animate={{
            scale: [0, 1.2, 2.5],
            opacity: [0, 0.6, 0.8, 0],
            x: (Math.cos(i * 45) * (Math.random() * 120 + 40)),
            y: (Math.sin(i * 45) * (Math.random() * 120 + 40)),
            rotate: [0, 90],
          }}
          transition={{
            duration: 1.5 + Math.random(),
            ease: "easeOut",
            delay: i * 0.02
          }}
          className="absolute w-32 h-32 rounded-full mix-blend-screen"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(200,200,255,0.1) 40%, transparent 70%)',
            filter: 'blur(20px)'
          }}
        />
      ))}
    </div>
  )
}

export function PokemonCard({
  pokemon, isFavorite, onFavoriteToggle, onClick, index = 0,
}: PokemonCardProps) {
  const [favAnimating, setFavAnimating] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isFlipped, setIsFlipped] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const flipTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Check if it's a touch device or small screen
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(hover: none), (max-width: 768px)').matches)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Only fetch full details when the user starts hovering to save bandwidth
  const { pokemon: detailData, loading } = usePokemonDetail(isHovered ? pokemon.name : null)

  const primaryType = pokemon.types[0] ?? 'normal'
  const primaryColor = TYPE_COLORS[primaryType] ?? '#A8A878'

  // 3D Tilt Logic
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // EXTREME bouncy spring physics
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 10, mass: 1 })
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 10, mass: 1 })

  // Extreme rotation bounds (45 degrees!)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["45deg", "-45deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-45deg", "45deg"])

  // Huge shadow movement
  const shadowX = useTransform(mouseXSpring, [-0.5, 0.5], ["50px", "-50px"])
  const shadowY = useTransform(mouseYSpring, [-0.5, 0.5], ["80px", "-20px"])

  // Intense glare
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["-20%", "120%"])
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["-20%", "120%"])
  const glareOpacity = useTransform(mouseXSpring, [-0.5, 0.5], [0.2, 0.9])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (isMobile) return
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseEnter = () => {
    if (isMobile) return

    setIsHovered(true)
    // Wait 500ms before flipping so we don't flip accidentally while scrolling
    flipTimeoutRef.current = setTimeout(() => {
      setIsFlipped(true)
    }, 500)
  }

  const handleMouseLeave = () => {
    if (isMobile) return

    setIsHovered(false)
    setIsFlipped(false)
    if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current)
    x.set(0)
    y.set(0)
  }

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    setFavAnimating(true)
    setTimeout(() => setFavAnimating(false), 400)
    onFavoriteToggle(e)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: Math.min(index * 0.04, 0.5), duration: 0.4, type: 'spring', stiffness: 260, damping: 20 }}
      style={{ perspective: isMobile ? undefined : 400 }}
      className="group relative cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded-2xl w-full aspect-[3/4] z-10 hover:z-[100]"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={onClick} // Click still opens standard Modal on mobile
    >
      {/* ── 3D Tracking Wrapper ── */}
      <motion.div
        style={{
          rotateX: isMobile ? 0 : rotateX,
          rotateY: isMobile ? 0 : rotateY,
          transformStyle: "preserve-3d",
          transform: !isMobile && isHovered ? (isFlipped ? "translateZ(180px)" : "translateZ(120px)") : "translateZ(0px)",
        }}
        animate={{ scale: !isMobile && isFlipped ? 1.4 : (!isMobile && isHovered ? 1.15 : 1) }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative w-full h-full rounded-2xl"
      >
        {/* Dynamic 3D Drop Shadow */}
        <motion.div
          className="absolute inset-0 rounded-2xl bg-black/60 blur-[30px] pointer-events-none transition-opacity duration-300"
          style={{ x: shadowX, y: shadowY, translateZ: "-150px", opacity: isHovered ? 1 : 0 }}
        />

        {/* ── Flip Wrapper ── */}
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 15 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full h-full"
        >
          {/* Smoke burst on flip */}
          {isFlipped && <SmokeEffect />}

          {/* ========================================================= */}
          {/* FRONT FACE                                                */}
          {/* ========================================================= */}
          <div style={{ backfaceVisibility: "hidden" }} className="absolute inset-0 w-full h-full">
            {/* Type-specific particle aura */}
            <div style={{ transform: "translateZ(80px)", transformStyle: "preserve-3d" }} className="absolute inset-0 pointer-events-none z-10">
              <TypeAura type={primaryType} />
            </div>

            {/* Thick Fluid Border Background */}
            <div
              className="absolute -inset-[3px] rounded-[19px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden"
              style={{ transform: "translateZ(-2px)" }}
            >
              <SmokeBorder />
              <motion.div
                animate={isHovered ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-50%] w-[200%] h-[200%]"
                style={{ background: `conic-gradient(from 0deg, transparent 0%, white 25%, white 50%, white 75%, transparent 100%)`, filter: 'blur(10px)', opacity: 0.4 }}
              />
            </div>

            {/* Card Body */}
            <div
              className="relative rounded-2xl overflow-hidden h-full flex flex-col z-10"
              style={{
                background: 'var(--surface-1)',
                border: '1px solid var(--surface-border)',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05), 0 10px 30px rgba(0,0,0,0.2)',
              }}
            >
              <motion.div className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-300 mix-blend-overlay"
                style={{ opacity: isHovered ? glareOpacity : 0, background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.8) 0%, transparent 60%)` }}
              />
              <div className="absolute inset-0 opacity-[0.05] group-hover:opacity-[0.15] transition-opacity duration-500 pointer-events-none z-0"
                style={{ background: `radial-gradient(ellipse at 50% 0%, ${primaryColor} 0%, transparent 70%)` }}
              />

              <div className="relative p-4 pt-3 flex-1 flex flex-col z-20">
                <div className="flex items-center justify-between mb-1">
                  <div className="h-4" />
                  <motion.button onClick={handleFavorite} className="relative z-40 p-1.5 rounded-xl transition-colors" style={{ background: isFavorite ? '#ef444420' : 'transparent' }} whileTap={{ scale: 0.8 }}>
                    <motion.div animate={favAnimating ? { scale: [1, 1.4, 1] } : { scale: 1 }} transition={{ duration: 0.35 }}>
                      <Heart className="w-4 h-4 transition-colors" fill={isFavorite ? '#ef4444' : 'none'} stroke={isFavorite ? '#ef4444' : 'var(--text-muted)'} />
                    </motion.div>
                  </motion.button>
                </div>

                {/* Pokemon Image */}
                <div className="relative w-full flex-1 min-h-0 mb-3 flex items-center justify-center transform-gpu z-30" style={{ transform: "translateZ(180px)" }}>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: `radial-gradient(circle at center, ${primaryColor}70 0%, transparent 70%)` }} />
                  <Image src={pokemon.image} alt={formatPokemonName(pokemon.name)} fill className="object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-out"
                    style={{ transform: isHovered ? "scale(1.5) translateY(-25px)" : "scale(1)" }} sizes="(max-width: 640px) 45vw, (max-width: 768px) 30vw, 18vw" priority={pokemon.id <= 20}
                  />
                </div>

                {/* Footer */}
                <div className="mt-auto p-3 -mx-4 -mb-4 border-t relative overflow-hidden z-20"
                  style={{ background: 'var(--surface-2)', borderColor: 'var(--surface-border)', transform: "translateZ(100px)", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}
                >
                  <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ background: `linear-gradient(to bottom, transparent, ${primaryColor})` }} />
                  <h3 className="relative z-10 font-black text-lg capitalize tracking-tight mb-2 truncate" style={{ color: 'var(--text-primary)' }}>{formatPokemonName(pokemon.name)}</h3>
                  <div className="relative z-10 flex gap-1.5 flex-wrap">
                    {pokemon.types.map(type => (
                      <span key={type} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white" style={{ background: `${TYPE_COLORS[type]}`, boxShadow: `0 2px 8px ${TYPE_COLORS[type]}60` }}>
                        <span>{TYPE_EMOJI[type]}</span>{type}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>


          {/* ========================================================= */}
          {/* BACK FACE (HOVER DETAILS)                                 */}
          {/* ========================================================= */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg) translateZ(1px)",
              background: 'var(--surface-1)',
              border: `2px solid ${primaryColor}60`,
              boxShadow: `inset 0 0 40px ${primaryColor}15, 0 10px 40px rgba(0,0,0,0.5)`
            }}
            className="absolute inset-0 w-full h-full rounded-2xl p-4 overflow-hidden flex flex-col"
          >
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ background: `radial-gradient(ellipse at top right, ${primaryColor} 0%, transparent 60%)` }} />

            {loading ? (
              <div className="flex-1 flex items-center justify-center"><LoadingSpinner /></div>
            ) : detailData ? (
              <div className="relative z-10 flex flex-col h-full w-full">

                {/* Header Row */}
                <div className="flex items-center justify-between mb-4 pb-2 border-b" style={{ borderColor: 'var(--surface-border)' }}>
                  <h3 className="font-black text-xl capitalize" style={{ color: 'var(--text-primary)' }}>{formatPokemonName(pokemon.name)}</h3>
                  <div /> {/* Removed ID badge */}
                </div>

                {/* Abilities */}
                <div className="mb-4">
                  <span className="text-[9px] uppercase font-bold tracking-widest mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Abilities</span>
                  <div className="flex flex-wrap gap-1">
                    {detailData.abilities.map(a => (
                      <div key={a.ability.name} className="px-1.5 py-0.5 rounded text-[9px] font-semibold border" style={{ background: 'var(--surface-2)', borderColor: 'var(--surface-border)', color: 'var(--text-secondary)' }}>
                        {a.is_hidden && <span className="opacity-50 mr-1">[H]</span>}
                        {formatPokemonName(a.ability.name.replace('-', ' '))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Base Stats */}
                <div className="flex-1 flex flex-col justify-end gap-1.5">
                  <span className="text-[9px] uppercase font-bold tracking-widest mb-1 block" style={{ color: 'var(--text-muted)' }}>Base Stats</span>
                  {detailData.stats.map(stat => {
                    const color = getStatColor(stat.stat.name)
                    const val = stat.base_stat
                    return (
                      <div key={stat.stat.name} className="flex items-center gap-2">
                        <span className="w-9 text-[8px] font-bold truncate" style={{ color: 'var(--text-muted)' }}>{formatStatName(stat.stat.name)}</span>
                        <span className="w-5 text-[9px] font-black text-right" style={{ color: 'var(--text-primary)' }}>{val}</span>
                        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--surface-3)' }}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(100, (val / 255) * 100)}%` }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="h-full rounded-full"
                            style={{ background: color, boxShadow: `0 0 8px ${color}80` }}
                          />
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
