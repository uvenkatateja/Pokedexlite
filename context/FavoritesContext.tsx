'use client'

import { createContext, ReactNode } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'

interface FavoritesContextType {
  favorites: string[]
  toggleFavorite: (name: string) => void
  isFavorite: (name: string) => boolean
}

export const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined
)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<string[]>(
    'pokemon-favorites',
    []
  )

  const toggleFavorite = (name: string) => {
    setFavorites(prev => {
      if (prev.includes(name)) {
        return prev.filter(fav => fav !== name)
      }
      return [...prev, name]
    })
  }

  const isFavorite = (name: string) => {
    return favorites.includes(name)
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}
