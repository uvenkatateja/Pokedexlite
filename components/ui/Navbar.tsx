'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Heart, Home, Sun, Moon } from 'lucide-react'
import { useFavorites } from '@/hooks/useFavorites'
import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

export function Navbar() {
  const pathname = usePathname()
  const { favorites } = useFavorites()
  const { theme, toggleTheme } = useTheme()

  return (
    <nav
      className="sticky top-0 z-50 border-b"
      style={{
        background: 'var(--nav-bg)',
        borderColor: 'var(--nav-border)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="Pokédex Lite Home">
            <div className="relative w-8 h-8 flex-shrink-0">
              <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 group-hover:rotate-[180deg] transition-transform duration-500 ease-in-out">
                <path d="M4 16 A12 12 0 0 1 28 16" fill="#ef4444" />
                <path d="M4 16 A12 12 0 0 0 28 16" fill="currentColor" fillOpacity="0.08" />
                <circle cx="16" cy="16" r="12" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1.5" fill="none" />
                <line x1="4" y1="16" x2="28" y2="16" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1.5" />
                <circle cx="16" cy="16" r="4" fill="var(--surface-1)" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
                <circle cx="16" cy="16" r="2" fill="#ef4444" fillOpacity="0.85" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-tight" style={{
                background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 60%, #f9ca24 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Pokédex
              </span>
              <span className="text-[10px] font-semibold tracking-[0.15em] uppercase" style={{ color: 'var(--text-muted)', marginTop: '-2px' }}>
                Lite
              </span>
            </div>
          </Link>

          {/* Right side nav */}
          <div className="flex items-center gap-1">
            <NavLink href="/" active={pathname === '/'} icon={<Home className="w-4 h-4" />} label="Home" />
            <NavLink
              href="/favorites"
              active={pathname === '/favorites'}
              icon={<Heart className="w-4 h-4" />}
              label="Favorites"
              hasItems={favorites.length > 0}
            />

            {/* Theme toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.92 }}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="relative flex items-center justify-center w-9 h-9 rounded-xl ml-1 transition-colors"
              style={{
                background: 'var(--surface-2)',
                border: '1px solid var(--surface-border)',
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                    className="absolute"
                  >
                    <Sun className="w-4 h-4" style={{ color: '#f9ca24' }} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                    className="absolute"
                  >
                    <Moon className="w-4 h-4" style={{ color: '#6c5ce7' }} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </nav>
  )
}

function NavLink({
  href, active, icon, label, hasItems,
}: {
  href: string; active: boolean; icon: React.ReactNode; label: string; hasItems?: boolean
}) {
  return (
    <Link
      href={href}
      className={cn(
        'relative flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200',
      )}
      style={{
        background: active ? 'var(--surface-3)' : 'transparent',
        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
      }}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>

      {active && (
        <motion.div
          layoutId="nav-indicator"
          className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full"
          style={{ background: 'linear-gradient(90deg, #ff6b6b, #ee5a24)' }}
          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
        />
      )}

      <AnimatePresence>
        {hasItems && (
          <motion.span
            key="dot"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', boxShadow: '0 0 8px #ef4444' }}
          />
        )}
      </AnimatePresence>
    </Link>
  )
}
