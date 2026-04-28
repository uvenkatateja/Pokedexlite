'use client'

import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const getPages = (): (number | '...')[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
    if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages]
    if (currentPage >= totalPages - 3) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages]
  }

  return (
    <div className="flex items-center justify-center gap-1.5 mt-10">
      <PageBtn onClick={() => onPageChange(1)} disabled={currentPage === 1} label="First page"><ChevronsLeft className="w-3.5 h-3.5" /></PageBtn>
      <PageBtn onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} label="Previous page"><ChevronLeft className="w-3.5 h-3.5" /></PageBtn>

      <div className="flex items-center gap-1">
        {getPages().map((page, i) =>
          page === '...' ? (
            <span key={`e-${i}`} className="w-8 flex items-end justify-center pb-1 text-sm font-bold" style={{ color: 'var(--text-muted)' }}>···</span>
          ) : (
            <motion.button
              key={page}
              onClick={() => onPageChange(page as number)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label={`Page ${page}`}
              aria-current={currentPage === page ? 'page' : undefined}
              className="w-9 h-9 rounded-xl text-sm font-bold overflow-hidden"
              style={{
                background: currentPage === page ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 'var(--surface-2)',
                color: currentPage === page ? 'white' : 'var(--text-secondary)',
                border: `1px solid ${currentPage === page ? 'transparent' : 'var(--surface-border)'}`,
                boxShadow: currentPage === page ? '0 4px 12px #ef444455' : 'none',
              }}
            >
              {page}
            </motion.button>
          )
        )}
      </div>

      <PageBtn onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} label="Next page"><ChevronRight className="w-3.5 h-3.5" /></PageBtn>
      <PageBtn onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages} label="Last page"><ChevronsRight className="w-3.5 h-3.5" /></PageBtn>
    </div>
  )
}

function PageBtn({ children, onClick, disabled, label }: { children: React.ReactNode; onClick: () => void; disabled: boolean; label: string }) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.08 } : undefined}
      whileTap={!disabled ? { scale: 0.92 } : undefined}
      aria-label={label}
      className="w-9 h-9 rounded-xl flex items-center justify-center"
      style={{
        background: 'var(--surface-2)',
        border: '1px solid var(--surface-border)',
        color: disabled ? 'var(--text-muted)' : 'var(--text-secondary)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {children}
    </motion.button>
  )
}
