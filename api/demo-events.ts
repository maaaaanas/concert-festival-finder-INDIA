import { EventType } from '@/lib/types'

const concertImage =
  '/jonathan-ikemura-z0R4XB25ozI-unsplash.jpg'

const festivalImage =
  '/949b23ec-f599-5fdc-a86a-e7b7681036c8.jpg'

const comedyImage =
  '/comedy.jpg'

const rockImage =
  '/rock.jpg'

const edmImage =
  '/edm-dj.jpg'

export const demoEvents: EventType[] = [
  {
    id: 'demo-001',
    name: 'Arijit Singh Live in Mumbai',
    url: '#',
    images: [concertImage],
    date: {
      localDate: '2026-08-22',
      localTime: '20:00:00',
    },
    segment: {
      id: 'music',
      name: 'Concert',
    },
    genre: {
      id: 'bollywood',
      name: 'Bollywood & Indian Music',
    },
    venue: 'Jio World Garden',
    city: 'Mumbai',
    address: 'Bandra Kurla Complex, Mumbai',
    attractions: [],
  },

  {
    id: 'demo-002',
    name: 'Sunburn Goa 2026',
    url: '#',
    images: [festivalImage],
    date: {
      localDate: '2026-08-29',
      localTime: '17:00:00',
    },
    segment: {
      id: 'music',
      name: 'Festival',
    },
    genre: {
      id: 'edm',
      name: 'EDM & DJ',
    },
    venue: 'Vagator Beach',
    city: 'Goa',
    address: 'Vagator, Goa',
    attractions: [],
  },

  {
    id: 'demo-003',
    name: 'Bollywood Night Live',
    url: '#',
    images: [concertImage],
    date: {
      localDate: '2026-09-05',
      localTime: '19:30:00',
    },
    segment: {
      id: 'music',
      name: 'Concert',
    },
    genre: {
      id: 'bollywood',
      name: 'Bollywood & Indian Music',
    },
    venue: 'Indira Gandhi Indoor Stadium',
    city: 'Delhi',
    address: 'Pragati Vihar, New Delhi',
    attractions: [],
  },

  {
    id: 'demo-004',
    name: 'Bengaluru Indie Music Fest',
    url: '#',
    images: [rockImage],
    date: {
      localDate: '2026-09-12',
      localTime: '18:00:00',
    },
    segment: {
      id: 'music',
      name: 'Festival',
    },
    genre: {
      id: 'rock',
      name: 'Rock & Alternative',
    },
    venue: 'Jayamahal Palace',
    city: 'Bengaluru',
    address: 'Jayamahal, Bengaluru',
    attractions: [],
  },

  {
    id: 'demo-005',
    name: 'The Laugh Factory India',
    url: '#',
    images: [comedyImage],
    date: {
      localDate: '2026-08-24',
      localTime: '20:00:00',
    },
    segment: {
      id: 'comedy',
      name: 'Comedy',
    },
    genre: {
      id: 'standup',
      name: 'Stand-up Comedy',
    },
    venue: 'The Habitat',
    city: 'Mumbai',
    address: 'Khar West, Mumbai',
    attractions: [],
  },

  {
    id: 'demo-006',
    name: 'Anubhav Singh Bassi — Live',
    url: '#',
    images: [comedyImage],
    date: {
      localDate: '2026-09-06',
      localTime: '19:00:00',
    },
    segment: {
      id: 'comedy',
      name: 'Comedy',
    },
    genre: {
      id: 'standup',
      name: 'Stand-up Comedy',
    },
    venue: 'Siri Fort Auditorium',
    city: 'Delhi',
    address: 'August Kranti Marg, New Delhi',
    attractions: [],
  },

  {
    id: 'demo-007',
    name: 'Hyderabad EDM Nights',
    url: '#',
    images: [edmImage],
    date: {
      localDate: '2026-09-19',
      localTime: '21:00:00',
    },
    segment: {
      id: 'music',
      name: 'Concert',
    },
    genre: {
      id: 'edm',
      name: 'EDM & DJ',
    },
    venue: 'HITEX Exhibition Centre',
    city: 'Hyderabad',
    address: 'Madhapur, Hyderabad',
    attractions: [],
  },

  {
    id: 'demo-008',
    name: 'Pune Rock Revolution',
    url: '#',
    images: [rockImage],
    date: {
      localDate: '2026-09-20',
      localTime: '18:30:00',
    },
    segment: {
      id: 'music',
      name: 'Concert',
    },
    genre: {
      id: 'rock',
      name: 'Rock & Alternative',
    },
    venue: 'Mahalaxmi Lawns',
    city: 'Pune',
    address: 'Kharadi, Pune',
    attractions: [],
  },

  {
    id: 'demo-009',
    name: 'Jaipur Classical Evening',
    url: '#',
    images: [concertImage],
    date: {
      localDate: '2026-09-26',
      localTime: '18:00:00',
    },
    segment: {
      id: 'music',
      name: 'Music',
    },
    genre: {
      id: 'classical',
      name: 'Classical & Cultural',
    },
    venue: 'Jawahar Kala Kendra',
    city: 'Jaipur',
    address: 'JLN Marg, Jaipur',
    attractions: [],
  },

  {
    id: 'demo-010',
    name: 'Chennai Indie Waves',
    url: '#',
    images: [rockImage],
    date: {
      localDate: '2026-10-03',
      localTime: '19:00:00',
    },
    segment: {
      id: 'music',
      name: 'Concert',
    },
    genre: {
      id: 'rock',
      name: 'Rock & Alternative',
    },
    venue: 'Phoenix Marketcity',
    city: 'Chennai',
    address: 'Velachery, Chennai',
    attractions: [],
  },

  {
    id: 'demo-011',
    name: 'Kolkata Cultural Nights',
    url: '#',
    images: [concertImage],
    date: {
      localDate: '2026-10-10',
      localTime: '18:30:00',
    },
    segment: {
      id: 'culture',
      name: 'Arts & Theatre',
    },
    genre: {
      id: 'cultural',
      name: 'Classical & Cultural',
    },
    venue: 'Rabindra Sadan',
    city: 'Kolkata',
    address: 'A.J.C. Bose Road, Kolkata',
    attractions: [],
  },

  {
    id: 'demo-012',
    name: 'Ahmedabad Music Carnival',
    url: '#',
    images: [festivalImage],
    date: {
      localDate: '2026-10-17',
      localTime: '17:30:00',
    },
    segment: {
      id: 'music',
      name: 'Festival',
    },
    genre: {
      id: 'music',
      name: 'Music Festival',
    },
    venue: 'Riverfront Event Centre',
    city: 'Ahmedabad',
    address: 'Sabarmati Riverfront, Ahmedabad',
    attractions: [],
  },

  {
    id: 'demo-013',
    name: 'Chandigarh Comedy Night',
    url: '#',
    images: [comedyImage],
    date: {
      localDate: '2026-10-24',
      localTime: '20:00:00',
    },
    segment: {
      id: 'comedy',
      name: 'Comedy',
    },
    genre: {
      id: 'standup',
      name: 'Stand-up Comedy',
    },
    venue: 'Tagore Theatre',
    city: 'Chandigarh',
    address: 'Sector 18, Chandigarh',
    attractions: [],
  },

  {
    id: 'demo-014',
    name: 'Lucknow Sufi Evening',
    url: '#',
    images: [concertImage],
    date: {
      localDate: '2026-11-01',
      localTime: '19:00:00',
    },
    segment: {
      id: 'music',
      name: 'Concert',
    },
    genre: {
      id: 'sufi',
      name: 'Sufi & Indian Music',
    },
    venue: 'Ekana Stadium',
    city: 'Lucknow',
    address: 'Gomti Nagar, Lucknow',
    attractions: [],
  },

  {
    id: 'demo-015',
    name: 'Indore Live Music Festival',
    url: '#',
    images: [festivalImage],
    date: {
      localDate: '2026-11-07',
      localTime: '18:00:00',
    },
    segment: {
      id: 'music',
      name: 'Festival',
    },
    genre: {
      id: 'music',
      name: 'Live Music',
    },
    venue: 'Phoenix Citadel',
    city: 'Indore',
    address: 'Scheme 140, Indore',
    attractions: [],
  },

  {
    id: 'demo-016',
    name: 'Kochi Sunset Sessions',
    url: '#',
    images: [concertImage],
    date: {
      localDate: '2026-11-14',
      localTime: '17:00:00',
    },
    segment: {
      id: 'music',
      name: 'Concert',
    },
    genre: {
      id: 'indie',
      name: 'Indie Music',
    },
    venue: 'Bolgatty Palace',
    city: 'Kochi',
    address: 'Mulavukad, Kochi',
    attractions: [],
  },

  {
    id: 'demo-017',
    name: 'Guwahati Northeast Beats',
    url: '#',
    images: [festivalImage],
    date: {
      localDate: '2026-11-21',
      localTime: '18:00:00',
    },
    segment: {
      id: 'music',
      name: 'Festival',
    },
    genre: {
      id: 'music',
      name: 'Northeast Indian Music',
    },
    venue: 'Sarusajai Stadium',
    city: 'Guwahati',
    address: 'Sarusajai, Guwahati',
    attractions: [],
  },

  {
    id: 'demo-018',
    name: 'Mumbai Comedy Carnival',
    url: '#',
    images: [comedyImage],
    date: {
      localDate: '2026-11-28',
      localTime: '19:30:00',
    },
    segment: {
      id: 'comedy',
      name: 'Comedy',
    },
    genre: {
      id: 'standup',
      name: 'Stand-up Comedy',
    },
    venue: 'NCPA',
    city: 'Mumbai',
    address: 'Nariman Point, Mumbai',
    attractions: [],
  },
]