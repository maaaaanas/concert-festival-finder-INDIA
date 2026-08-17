# 🇮🇳 Concert & Festival Finder India

A modern Indian event discovery platform for finding concerts, music festivals, EDM nights, rock shows, Bollywood events, stand-up comedy and more.

This project was created as a hands-on learning project by customizing an existing open-source event finder and transforming it into an India-focused event discovery experience.

---

## ✨ Features

### 🇮🇳 India-Focused Experience

- Indian cities and locations
- India-focused event categories
- Indian concert and entertainment themes
- Responsive interface for desktop and mobile

### 🎤 Event Categories

The platform currently supports:

- 🎤 Concerts
- 🎪 Music Festivals
- 🎧 EDM & DJ
- 🎸 Rock & Alternative
- 🇮🇳 Bollywood & Indian Music
- 😂 Stand-ups & Comedy Shows
- 🎭 Arts & Theatre

### 🔎 Event Search

Users can filter events by:

- City
- Category
- Date range

The application then displays matching events in a responsive card layout.

### 🃏 Event Cards

Each event card displays:

- Event name
- Event image
- Category
- Venue
- Date
- Time
- Location
- Event details link

### ❤️ Favorites

Users can save events to their favorites using the heart button.

Favorites are stored in the browser using `localStorage`, so no database or account is required.

### 🖼️ Custom Event Images

The project uses locally stored images for different event categories:

- Concert
- Festival
- Comedy
- Rock
- EDM / DJ

---

## 🛠️ Tech Stack

- **Next.js**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **date-fns**
- **Lucide React**
- **Git & GitHub**
- **Browser localStorage**

---

## 📂 Project Structure

```text
event-finder/
│
├── api/
│   ├── api.ts
│   ├── cities.json
│   ├── classifications.json
│   └── demo-events.ts
│
├── app/
│   ├── events/
│   │   ├── event-results.tsx
│   │   └── event-row.tsx
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   └── search-form.tsx
│
├── public/
│   ├── concert image
│   ├── festival image
│   ├── comedy image
│   ├── rock image
│   └── EDM image
│
├── lib/
│
├── package.json
└── README.md