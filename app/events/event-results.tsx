import { format } from 'date-fns'
import { EventType, PaginationType, SearchParamsType } from '@/lib/types'
import { fetchEventsAPI } from '@/api/api'
import EventPagination from './event-pagination'
import { EventRow } from './event-row'

async function fetchEvents({
  searchParams,
}: {
  searchParams: SearchParamsType
}): Promise<{ events: EventType[]; pagination: PaginationType }> {
  try {
    const response = await fetchEventsAPI(searchParams)

    return response as {
      events: EventType[]
      pagination: PaginationType
    }
  } catch (error) {
    console.error(error)

    return {
      events: [],
      pagination: {
        currentPage: 0,
        totalPages: 0,
      },
    }
  }
}

export async function EventResults({
  searchParams,
}: {
  searchParams: SearchParamsType
}) {
  const { events, pagination } = await fetchEvents({
    searchParams,
  })

  if (!events || events.length === 0) {
    return (
      <div className="flex min-h-40 w-full items-center justify-center text-center text-muted-foreground">
        <div>
          <div className="mb-2 text-4xl">🎟️</div>
          <div className="text-lg font-semibold">
            No events found
          </div>
          <div className="mt-1 text-sm">
            Try another city, category, or date.
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* Results heading */}
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Discover Live Events
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {pagination.totalElements} event
            {pagination.totalElements === 1 ? '' : 's'} found
          </p>
        </div>
      </div>

      {/* Event Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event: EventType) => (
          <EventRow
            key={event.id}
            event={{
              id: event.id,
              name: event.name,
              date: format(
                new Date(
                  `${event.date.localDate} ${event.date.localTime || '00:00:00'}`
                ),
                'MMM d, yyyy h:mm a'
              ),
              image:
                event.images[0] ||
                '/hero-background.jpg',
              category:
                event.genre.name ||
                event.segment.name ||
                'Live Event',
              venue: event.venue,
            }}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-8">
        <EventPagination
          searchParams={searchParams}
          pagination={pagination}
        />
      </div>
    </div>
  )
}