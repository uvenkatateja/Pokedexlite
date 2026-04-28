// Core Pokemon Types and Interfaces

export interface PokemonListItem {
  name: string
  url: string
}

export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export interface PokemonType {
  slot: number
  type: {
    name: string
    url: string
  }
}

export interface PokemonSprites {
  front_default: string
  other: {
    'official-artwork': {
      front_default: string
    }
    home: {
      front_default: string
    }
  }
}

export interface PokemonStat {
  base_stat: number
  effort: number
  stat: {
    name: string
    url: string
  }
}

export interface PokemonAbility {
  ability: {
    name: string
    url: string
  }
  is_hidden: boolean
  slot: number
}

export interface PokemonDetail {
  id: number
  name: string
  height: number
  weight: number
  types: PokemonType[]
  sprites: PokemonSprites
  stats: PokemonStat[]
  abilities: PokemonAbility[]
}

export interface PokemonSpecies {
  flavor_text_entries: {
    flavor_text: string
    language: {
      name: string
      url: string
    }
  }[]
}

export interface TypePokemon {
  pokemon: {
    name: string
    url: string
  }
  slot: number
}

export interface TypeResponse {
  pokemon: TypePokemon[]
}

export interface PokemonCardData {
  id: number
  name: string
  image: string
  types: string[]
}
