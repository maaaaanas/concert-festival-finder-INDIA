import {
  EventType,
  PaginationType,
  SearchParamsType,
} from '@/lib/types'
import cities from './cities.json'
import classifications from './classifications.json'
import { demoEvents } from './demo-events'

export function getCities(filter?: string) {
  const lowerFilter = filter?.toLocaleLowerCase()

  if (lowerFilter) {
    return cities
      .filter(({ name }) =>
        name.toLocaleLowerCase().startsWith(lowerFilter)
      )
      .map(({ name, id }) => ({
        value: id,
        label: name,
      }))
  }

  return cities.map(({ name, id }) => ({
    value: id,
    label: name,
  }))
}

export const categoryList = classifications._embedded.classifications
  .filter((item) => item?.segment)
  .map((item) => ({
    id: item.segment!.id,
    name: item.segment!.name,
  }))

export const categories = [
  {
    value: 'concerts',
    label: '🎤 Concerts',
  },
  {
    value: 'festivals',
    label: '🎪 Music Festivals',
  },
  {
    value: 'edm',
    label: '🎧 EDM & DJ',
  },
  {
    value: 'rock',
    label: '🎸 Rock & Alternative',
  },
  {
    value: 'bollywood',
    label: '🇮🇳 Bollywood & Indian Music',
  },
  {
    value: 'comedy',
    label: '😂 Stand-ups & Comedy Shows',
  },
  {
    value: 'theatre',
    label: '🎭 Arts & Theatre',
  },
]

export async function fetchEventsAPI(params: SearchParamsType) {
  const {
    city,
    category,
    startDateTime,
    endDateTime,
    page,
  } = await params

  let filteredEvents = [...demoEvents]

  // Filter by city
  if (city) {
    filteredEvents = filteredEvents.filter(
      (event) =>
        event.city.toLowerCase() === city.toLowerCase()
    )
  }

  // Filter by category
  if (category) {
    const categoryMap: Record<string, string[]> = {
      concerts: ['Concert'],
      festivals: ['Festival'],
      edm: ['EDM & DJ'],
      rock: ['Rock & Alternative'],
      bollywood: ['Bollywood & Indian Music'],
      comedy: ['Comedy', 'Stand-up Comedy'],
      theatre: ['Arts & Theatre'],
    }

    const matchingGenres = categoryMap[category]

    if (matchingGenres) {
      filteredEvents = filteredEvents.filter((event) =>
        matchingGenres.some(
          (genre) =>
            event.genre.name
              .toLowerCase()
              .includes(genre.toLowerCase()) ||
            event.segment.name
              .toLowerCase()
              .includes(genre.toLowerCase())
        )
      )
    }
  }

  // Filter by start date
  if (startDateTime) {
    const startDate = new Date(startDateTime)

    filteredEvents = filteredEvents.filter((event) => {
      const eventDate = new Date(
        `${event.date.localDate}T${event.date.localTime || '00:00:00'}`
      )

      return eventDate >= startDate
    })
  }

  // Filter by end date
  if (endDateTime) {
    const endDate = new Date(endDateTime)

    filteredEvents = filteredEvents.filter((event) => {
      const eventDate = new Date(
        `${event.date.localDate}T${event.date.localTime || '00:00:00'}`
      )

      return eventDate <= endDate
    })
  }

  // Pagination
  const pageSize = 10
  const currentPage = page || 0

  const startIndex = currentPage * pageSize
  const endIndex = startIndex + pageSize

  const paginatedEvents = filteredEvents.slice(
    startIndex,
    endIndex
  )

  const totalElements = filteredEvents.length
  const totalPages = Math.ceil(totalElements / pageSize)

  const pagination: PaginationType = {
    totalElements,
    totalPages,
    currentPage,
  }

  return {
    events: paginatedEvents as EventType[],
    pagination,
  }
}

export async function fetchEventById(id: string) {
  const event = demoEvents.find(
    (event) => event.id === id
  )

  if (!event) {
    return null
  }

  return event
}
