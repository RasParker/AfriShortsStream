# AfriShorts - Ghanaian Micro Drama Streaming Platform

## Project Overview
AfriShorts is a mobile-first web application for watching 2-minute African micro dramas. The platform brings short, emotional, culturally rich Ghanaian stories to users on the go, with a cinematic dark theme featuring gold (#F5C518) and red (#E50914) accents.

## Tech Stack
- **Frontend**: React with TypeScript, Vite
- **Styling**: Tailwind CSS with custom dark theme
- **Backend**: Express.js with in-memory storage
- **State Management**: TanStack Query (React Query v5)
- **Routing**: Wouter
- **UI Components**: Shadcn UI with Radix primitives
- **Icons**: Lucide React

## Key Features

### Home Feed
- Vertical scrolling video feed with snap scrolling
- Auto-play functionality (muted by default)
- Genre filtering (All, Love, Comedy, Hustle, Spiritual, Campus, Village)
- Daily Drop carousel showcasing new releases
- Like, comment, and share buttons on each video
- Real-time like synchronization with backend

### Discover Page
- Trending dramas grid with 9:16 aspect ratio cards
- "Top in Ghana" section with ranked list
- Search bar (placeholder for future implementation)
- Hover effects and smooth transitions

### Video Player
- Full-screen video viewing experience
- Recommended dramas section
- Episode navigation (for series)
- Share functionality with native share API support

### Profile Page
- User statistics (Total Watched, Likes Given, Completed)
- Watch history with progress indicators
- Liked dramas grid
- Creator Mode placeholder

### Library Page
- Continue Watching section
- Saved for Later dramas
- Offline Downloads placeholder

## Design System

### Colors
- **Background**: #0B0B0B (near black)
- **Primary (Gold)**: #F5C518
- **Destructive (Red)**: #E50914
- **Card Background**: Slightly lighter (#141414)

### Typography
- **Primary Font**: Inter (400, 500, 600, 700)
- **Display Font**: Poppins (600, 700) for video titles
- **Type Scale**: Responsive text sizes using Tailwind utilities

### Spacing
- Micro spacing: 2, 3 (gaps, padding)
- Component spacing: 4, 6
- Section spacing: 8, 12, 16

## API Endpoints

### Dramas
- `GET /api/dramas` - Get all dramas or filter by genre (?genre=Love)
- `GET /api/dramas/:id` - Get single drama by ID
- `GET /api/dramas/recommended/:id` - Get recommended dramas based on genre
- `POST /api/dramas` - Create new drama

### Thumbnails
- `GET /api/thumbnails/:type` - Serve generated drama thumbnails

### User Interactions
- `POST /api/likes` - Toggle like on a drama
- `GET /api/watch-history` - Get user's watch history
- `POST /api/watch-history` - Add to watch history
- `GET /api/liked-dramas` - Get user's liked dramas
- `GET /api/saved-dramas` - Get saved dramas

## Data Models

### Drama
- id, title, description, thumbnail, videoUrl
- genre, duration, likes, views
- episode, series (for episodic content)
- isTrending, isNew flags
- createdAt timestamp

### Watch History
- userId, dramaId, progress, completed
- watchedAt timestamp

### Like
- userId, dramaId, createdAt

## Component Structure

### Pages
- `Home.tsx` - Main feed with genre filtering
- `Discover.tsx` - Trending and top dramas
- `VideoPlayer.tsx` - Full-screen video viewing
- `Profile.tsx` - User profile and statistics
- `Library.tsx` - Saved and in-progress content

### Components
- `BottomNavigation.tsx` - Fixed bottom tab bar
- `GenreFilter.tsx` - Horizontal genre pills
- `VideoCard.tsx` - Feed video card with engagement buttons
- `ShareModal.tsx` - Bottom sheet share modal
- `DailyDrop.tsx` - Featured new releases carousel

## Mobile-First Design
- Full viewport height video cards (h-screen)
- Snap scrolling for immersive experience
- Touch-friendly 44px minimum touch targets
- Bottom navigation for thumb-friendly access
- Responsive typography and spacing
- Safe area padding for iOS devices

## Future Integrations (Placeholders)
- AI Story Generator
- AI Voiceover & Dubbing
- Recommendation Engine
- Payment & MoMo Integration
- Offline Downloads
- Creator Mode

## Development

### Running the App
```bash
npm run dev
```
The application runs on port 5000 with both frontend and backend served together.

### Mock Data
8 sample dramas are seeded on server startup with different genres, covering all MVP categories.

### Generated Assets
Drama thumbnails are AI-generated images stored in `attached_assets/generated_images/` and served via `/api/thumbnails/:type`.

## Performance Considerations
- Lazy loading for thumbnails outside viewport
- Skeleton loading states
- Optimistic UI updates for likes
- Query caching with TanStack Query
- Image optimization with proper caching headers

## Accessibility
- Semantic HTML structure
- ARIA labels for icon-only buttons
- Keyboard navigation support
- 4.5:1 color contrast ratio
- Focus states on all interactive elements
- Screen reader friendly components
