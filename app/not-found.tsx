import Link from 'next/link'
import { Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      {/* Pokeball 404 */}
      <div className="relative mb-8">
        <div
          className="w-32 h-32 rounded-full mx-auto"
          style={{
            background: 'linear-gradient(180deg, #ef4444 0%, #ef4444 48%, var(--surface-3) 48%, var(--surface-3) 52%, var(--surface-2) 52%)',
            border: '3px solid var(--surface-border)',
            boxShadow: '0 0 40px oklch(0.65 0.22 25 / 0.2)',
            opacity: 0.5,
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full"
          style={{ background: 'var(--modal-bg)', border: '3px solid var(--surface-border)' }}
        />
        {/* 404 overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center text-5xl font-black"
          style={{
            background: 'linear-gradient(135deg, #ff6b6b, #a855f7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          404
        </div>
      </div>

      <h1 className="text-3xl font-black mb-3" style={{ color: 'var(--text-primary)' }}>Pokémon Not Found</h1>
      <p className="text-sm max-w-sm leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
        This Pokémon doesn&apos;t exist or has fled to another region. 
        Try searching for a different one.
      </p>

      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all"
          style={{
            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
            boxShadow: '0 4px 16px #ef444445',
          }}
        >
          <Home className="w-4 h-4" />
          Go Home
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all"
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--surface-border)',
            color: 'var(--text-secondary)',
          }}
        >
          <Search className="w-4 h-4" />
          Search Pokémon
        </Link>
      </div>
    </div>
  )
}
