// API and App Constants

export const API_BASE_URL = 'https://pokeapi.co/api/v2'

export const ITEMS_PER_PAGE = 24

export const POKEMON_TYPES = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
] as const

export type PokemonTypeName = typeof POKEMON_TYPES[number]

export const TOTAL_POKEMON = 1010

export const FIRST_GEN_POKEMON = 151
