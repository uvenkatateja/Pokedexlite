'use client'

import { Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface FavoriteButtonProps {
  isFavorite: boolean
  onClick: (e: React.MouseEvent) => void
  className?: string
}

export function FavoriteButton({
  isFavorite,
  onClick,
  className,
}: FavoriteButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className={cn(
        'p-2 rounded-full hover:bg-accent transition-colors',
        className
      )}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <motion.div
        initial={false}
        animate={{
          scale: isFavorite ? [1, 1.2, 1] : 1,
        }}
        transition={{ duration: 0.3 }}
      >
        <Heart
          className={cn(
            'w-5 h-5 transition-colors',
            isFavorite
              ? 'fill-red-500 text-red-500'
              : 'text-muted-foreground hover:text-red-500'
          )}
        />
      </motion.div>
    </motion.button>
  )
}
