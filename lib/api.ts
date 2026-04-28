import {
  PokemonListResponse,
  PokemonDetail,
  PokemonSpecies,
  TypeResponse,
  PokemonCardData,
} from '@/types/pokemon'
import { API_BASE_URL } from './constants'
import { getPokemonIdFromUrl } from './utils'

// Fetch paginated Pokemon list
export async function fetchPokemonList(
  limit: number = 20,
  offset: number = 0
): Promise<PokemonListResponse> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/pokemon?limit=${limit}&offset=${offset}`,
      {
        next: { revalidate: 3600 },
      }
    )

    if (!response.ok) {
      throw new Error('Failed to fetch Pokemon list')
    }

    return await response.json()
  } catch (error) {
    console.error('Error fetching Pokemon list:', error)
    throw error
  }
}

// Fetch single Pokemon detail
export async function fetchPokemonDetail(
  nameOrId: string | number
): Promise<PokemonDetail> {
  // Validate input
  if (!nameOrId || nameOrId === 'NaN' || (typeof nameOrId === 'number' && isNaN(nameOrId))) {
    throw new Error(`Invalid Pokemon identifier: ${nameOrId}`)
  }

  try {
    const response = await fetch(`${API_BASE_URL}/pokemon/${nameOrId}`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon: ${nameOrId}`)
    }

    return await response.json()
  } catch (error) {
    console.error(`Error fetching Pokemon detail for ${nameOrId}:`, error)
    throw error
  }
}

// Fetch Pokemon species (for flavor text)
export async function fetchPokemonSpecies(
  nameOrId: string | number
): Promise<PokemonSpecies> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/pokemon-species/${nameOrId}`,
      {
        next: { revalidate: 3600 },
      }
    )

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon species: ${nameOrId}`)
    }

    return await response.json()
  } catch (error) {
    console.error(`Error fetching Pokemon species for ${nameOrId}:`, error)
    throw error
  }
}

// Fetch Pokemon by type
export async function fetchPokemonByType(type: string): Promise<TypeResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/type/${type}`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon of type: ${type}`)
    }

    return await response.json()
  } catch (error) {
    console.error(`Error fetching Pokemon by type ${type}:`, error)
    throw error
  }
}

// Get English flavor text
export function getEnglishFlavorText(species: PokemonSpecies): string {
  const englishEntry = species.flavor_text_entries.find(
    entry => entry.language.name === 'en'
  )
  return englishEntry
    ? englishEntry.flavor_text.replace(/\f/g, ' ').replace(/\n/g, ' ')
    : 'No description available.'
}

// Transform Pokemon detail to card data
export function transformToCardData(detail: PokemonDetail): PokemonCardData {
  return {
    id: detail.id,
    name: detail.name,
    image:
      detail.sprites.other['official-artwork'].front_default ||
      detail.sprites.other.home.front_default ||
      detail.sprites.front_default,
    types: detail.types.map(t => t.type.name),
  }
}

// Fetch multiple Pokemon details (for card data)
export async function fetchPokemonCardData(
  urls: string[]
): Promise<PokemonCardData[]> {
  try {
    const promises = urls.map(async url => {
      // Extract the name or ID from the URL
      const parts = url.split('/')
      const nameOrId = parts[parts.length - 1] || parts[parts.length - 2]
      
      // Validate that we have a valid name or ID
      if (!nameOrId || nameOrId === 'pokemon') {
        throw new Error(`Invalid Pokemon URL: ${url}`)
      }
      
      const detail = await fetchPokemonDetail(nameOrId)
      return transformToCardData(detail)
    })

    return await Promise.all(promises)
  } catch (error) {
    console.error('Error fetching Pokemon card data:', error)
    throw error
  }
}
