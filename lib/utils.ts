import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Pokemon Type Color Mapping
export const TYPE_COLORS: Record<string, string> = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
}

// Get Pokemon ID from URL
export const getPokemonIdFromUrl = (url: string): number => {
  const parts = url.split('/')
  return parseInt(parts[parts.length - 2])
}

// Format Pokemon name (capitalize first letter)
export const formatPokemonName = (name: string): string => {
  return name.charAt(0).toUpperCase() + name.slice(1)
}

// Format Pokemon number with leading zeros
export const formatPokemonNumber = (id: number): string => {
  return `#${id.toString().padStart(3, '0')}`
}

// Format stat name
export const formatStatName = (statName: string): string => {
  const statMap: Record<string, string> = {
    hp: 'HP',
    attack: 'Attack',
    defense: 'Defense',
    'special-attack': 'Sp. Atk',
    'special-defense': 'Sp. Def',
    speed: 'Speed',
  }
  return statMap[statName] || statName
}

// Get stat color
export const getStatColor = (statName: string): string => {
  const colorMap: Record<string, string> = {
    hp: '#FF5959',
    attack: '#F5AC78',
    defense: '#FAE078',
    'special-attack': '#9DB7F5',
    'special-defense': '#A7DB8D',
    speed: '#FA92B2',
  }
  return colorMap[statName] || '#A8A878'
}

// Format ability name
export const formatAbilityName = (name: string): string => {
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

// Get type gradient
export const getTypeGradient = (types: string[]): string => {
  if (types.length === 1) {
    return TYPE_COLORS[types[0]] || '#A8A878'
  }
  return `linear-gradient(135deg, ${TYPE_COLORS[types[0]]} 0%, ${TYPE_COLORS[types[1]]} 100%)`
}
