'use client'

import { Search, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function SearchBar({ value, onChange, placeholder = 'Search Pokémon…' }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value)
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => onChange(localValue), 300)
    return () => clearTimeout(t)
  }, [localValue, onChange])

  useEffect(() => { setLocalValue(value) }, [value])

  return (
    <div
      className="relative w-full rounded-2xl transition-all duration-300"
      style={{
        boxShadow: isFocused
          ? '0 0 0 1.5px oklch(0.65 0.22 25 / 0.7), 0 0 20px oklch(0.65 0.22 25 / 0.1)'
          : '0 0 0 1px var(--surface-border)',
      }}
    >
      <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div animate={{ scale: isFocused ? 1.1 : 1 }} transition={{ duration: 0.2 }}>
          <Search className="w-4 h-4 transition-colors duration-200" style={{ color: isFocused ? '#ef4444' : 'var(--text-muted)' }} />
        </motion.div>
      </div>

      <input
        type="text"
        value={localValue}
        onChange={e => setLocalValue(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        id="pokemon-search"
        aria-label="Search Pokémon by name"
        className="w-full pl-11 pr-11 py-3.5 rounded-2xl text-sm outline-none"
        style={{
          background: 'var(--search-bg)',
          color: 'var(--text-primary)',
          caretColor: '#ef4444',
        }}
      />

      <AnimatePresence>
        {localValue && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.15 }}
            onClick={() => { setLocalValue(''); onChange('') }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-xl transition-colors"
            style={{ background: 'var(--surface-3)' }}
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
