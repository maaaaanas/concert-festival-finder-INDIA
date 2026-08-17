'use client'

import { EventSummaryType } from '@/lib/types'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  CalendarDays,
  Heart,
  MapPin,
} from 'lucide-react'
import { useEffect, useState } from 'react'

const FAVORITES_KEY = 'livefind-india-favorites'

export function EventRow({
  event,
}: {
  event: EventSummaryType
}) {
  const router = useRouter()

  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    try {
      const savedFavorites = JSON.parse(
        localStorage.getItem(FAVORITES_KEY) || '[]'
      )

      setIsFavorite(savedFavorites.includes(event.id))
    } catch {
      setIsFavorite(false)
    }
  }, [event.id])

  const toggleFavorite = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation()

    try {
      const savedFavorites = JSON.parse(
        localStorage.getItem(FAVORITES_KEY) || '[]'
      )

      let updatedFavorites: string[]

      if (savedFavorites.includes(event.id)) {
        updatedFavorites = savedFavorites.filter(
          (id: string) => id !== event.id
        )
        setIsFavorite(false)
      } else {
        updatedFavorites = [
          ...savedFavorites,
          event.id,
        ]
        setIsFavorite(true)
      }

      localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(updatedFavorites)
      )
    } catch {
      console.error('Unable to update favorites')
    }
  }

  const handleCardClick = () => {
    router.push(`/events/${event.id}`)
  }

  return (
    <article
      onClick={handleCardClick}
      className="group cursor-pointer overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Event Image */}
      <div className="relative h-52 w-full overflow-hidden">
        <img
          src={event.image || '/hero-background.jpg'}
          alt={event.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Category */}
        <div className="absolute bottom-4 left-4">
          <span className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-black shadow-sm backdrop-blur">
            {event.category || 'LIVE EVENT'}
          </span>
        </div>

        {/* India badge */}
        <div className="absolute right-16 top-4 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          🇮🇳 India
        </div>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={
            isFavorite
              ? 'Remove from favorites'
              : 'Add to favorites'
          }
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur transition-all duration-200 hover:scale-110"
        >
          <Heart
            className={`h-5 w-5 transition-all ${
              isFavorite
                ? 'fill-red-500 text-red-500'
                : 'text-gray-700'
            }`}
          />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-5">
        {/* Event Name */}
        <h3 className="line-clamp-2 min-h-[3.5rem] text-lg font-bold leading-tight">
          {event.name}
        </h3>

        {/* Venue */}
        <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="truncate">
            {event.venue || 'Venue to be announced'}
          </span>
        </div>

        {/* Date */}
        <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="h-4 w-4 shrink-0" />
          <span>{event.date}</span>
        </div>

        {/* Bottom Action */}
        <div className="mt-5 flex items-center justify-between border-t pt-4">
          <span className="text-sm font-medium text-muted-foreground">
            {isFavorite
              ? 'Saved to favorites'
              : 'Explore event'}
          </span>

          <span className="flex items-center gap-1 text-sm font-bold text-primary transition-transform duration-200 group-hover:translate-x-1">
            View Event
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </article>
  )
}