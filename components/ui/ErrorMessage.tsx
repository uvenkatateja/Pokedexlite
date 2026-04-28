'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, RefreshCw } from 'lucide-react'

interface ErrorMessageProps {
  message: string
  onRetry?: () => void
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-24 px-4 text-center"
    >
      {/* Icon */}
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
        style={{
          background: 'var(--surface-2)',
          border: '1px solid var(--surface-border)',
        }}
      >
        <AlertTriangle className="w-9 h-9" style={{ color: '#ef4444' }} />
      </div>

      <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Something went wrong</h3>
      <p className="text-sm max-w-xs mb-6 leading-relaxed" style={{ color: 'var(--text-muted)' }}>{message}</p>

      {onRetry && (
        <motion.button
          onClick={onRetry}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all"
          style={{
            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
            boxShadow: '0 4px 14px #ef444455',
          }}
        >
          <RefreshCw className="w-4 h-4" />
          Try again
        </motion.button>
      )}
    </motion.div>
  )
}
