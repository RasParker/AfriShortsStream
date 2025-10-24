# AfriShorts Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from TikTok's immersive video experience, Netflix's content-forward interface, and Instagram Reels' social engagement patterns. This mobile-first streaming platform prioritizes video content discovery and seamless vertical scrolling.

## Core Design Principles
1. **Content-First Immersion**: Video content dominates the interface with minimal chrome
2. **Instant Gratification**: Zero-friction access to content within 1 second of app load
3. **Cultural Authenticity**: Visual language that resonates with Ghanaian youth culture
4. **Social by Default**: Engagement actions are always visible and accessible

---

## Typography System

**Font Families**
- Primary: Inter (400, 500, 600, 700) for UI elements and body text
- Display: Poppins (600, 700) for video titles and dramatic headings

**Type Scale**
- Video Titles: text-xl md:text-2xl (Poppins 600)
- Section Headers: text-lg font-semibold
- Body Text: text-sm md:text-base
- Caption/Meta: text-xs
- Tab Labels: text-sm font-medium
- Button Text: text-sm font-semibold

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 3, 4, 6, and 8
- Micro spacing (gaps, padding): 2, 3
- Component spacing: 4, 6
- Section spacing: 8, 12, 16

**Container Strategy**
- Mobile: Full-width with px-4 side padding
- Tablet/Desktop: max-w-md mx-auto (constrains to mobile-like experience)
- Content max-width: max-w-7xl for wider sections on desktop

**Grid Systems**
- Video Feed: Single column on mobile (full immersion)
- Discover Grid: grid-cols-2 md:grid-cols-3 with gap-3
- Genre Tabs: Horizontal scroll with snap points

---

## Component Library

### Navigation Components

**Bottom Tab Bar**
- Fixed position bottom navigation (h-16)
- 4 equal-width tabs with icon + label stacked vertically
- Active state: Gold accent color with scale transform
- Icons: 24x24px, labels: text-xs
- Background: Translucent dark with backdrop blur (bg-black/90 backdrop-blur-md)
- Safe area padding for mobile devices (pb-safe)

**Genre Filter Bar**
- Horizontal scroll with hidden scrollbar
- Pills with px-4 py-2 spacing
- Active: Solid gold background with dark text
- Inactive: Transparent with gold border and gold text
- Sticky positioned below header (top-0 z-10)

### Video Components

**Feed Video Card** (Primary Experience)
- Full viewport height on mobile (h-screen)
- Thumbnail overlay until interaction
- Video metadata overlay (bottom gradient from transparent to black)
- Engagement sidebar (right edge): Like count, Comment count, Share button stacked vertically with gap-6
- Title and genre tag positioned at bottom-left with p-4
- Genre tag: Rounded-full pill with gold text, semi-transparent dark background

**Video Player (Full Screen)**
- Edge-to-edge video (no letterboxing)
- Minimal controls overlay with auto-hide after 3s
- Progress bar: Thin 2px line at bottom in gold
- Title overlay appears below video, not over it
- Next Episode button: Prominent CTA at video end (rounded-2xl, gold background, dark text)

**Recommended Drama Cards**
- Horizontal scrollable row
- Each card: w-40 with aspect-video thumbnail
- Title below in 2 lines max (text-sm, line-clamp-2)
- Subtle shadow for depth

### Interactive Elements

**Share Modal**
- Bottom sheet on mobile (slides up from bottom)
- Backdrop blur overlay (bg-black/60)
- Share options in grid-cols-2 with gap-3
- Each option: Icon + Label, rounded-xl, p-4
- Close button: Top-right, minimal

**Engagement Buttons**
- Like: Heart icon with count below
- Comment: Speech bubble with count
- Share: Arrow icon
- All icons: 28x28px, stroke-width-1.5
- Hover: Scale 1.1 transform
- Active (liked): Fill animation with gold color

### Content Cards

**Discover Grid Cards**
- Aspect ratio: 9:16 (vertical video format)
- Rounded corners: rounded-lg
- Thumbnail with play button overlay (centered, semi-transparent circle)
- Title overlay at bottom with gradient background
- Hover: Slight scale transform (scale-105)

**Daily Drop Carousel**
- Horizontal scroll with snap-x
- Large cards: w-72 each
- Featured drama styling with "NEW" badge
- Gold border for emphasis

### Profile Components

**Watch History Items**
- Horizontal layout: Thumbnail (w-24) + Details
- Progress indicator bar below thumbnail (gold line showing % watched)
- Timestamp: "Watched 2h ago" in muted text

**Stats Display**
- Horizontal grid showing: Total Watched, Likes Given, Dramas Completed
- Each stat: Large number (text-3xl) above label (text-xs)
- Dividers between stats

---

## Interaction Patterns

**Auto-Play Behavior**
- Videos auto-play when 70% visible in viewport
- Muted by default, tap to unmute
- Pause when user scrolls away
- Continuous play in video player mode

**Scroll Mechanics**
- Snap scrolling on feed (snap-y snap-mandatory)
- Momentum scrolling for genre tabs
- Pull-to-refresh on feed (subtle animation)

**Transitions**
- Page transitions: Slide from right (300ms ease-out)
- Modal appearances: Slide up (200ms ease-out)
- Card hovers: Transform scale (150ms ease-in-out)
- Tab switches: Fade crossfade (200ms)

**Loading States**
- Video thumbnails: Skeleton with shimmer animation
- Content cards: Pulsing placeholder
- Infinite scroll: Spinner at bottom in gold

---

## Visual Treatments

**Elevation & Depth**
- Cards: shadow-lg for floating effect
- Modals: shadow-2xl with backdrop blur
- Active elements: shadow-xl with subtle glow

**Borders & Dividers**
- Hairline borders: border-white/10
- Section dividers: Subtle gold gradient line (h-px)
- Card outlines: border-white/5 for definition

**Backgrounds**
- Primary: #0B0B0B (near black)
- Card backgrounds: Slightly lighter (#141414)
- Overlays: Gradient from transparent to #0B0B0B
- Glass morphism for modals: bg-zinc-900/80 backdrop-blur-xl

**Iconography**
- Use Heroicons (outline style for inactive, solid for active states)
- Consistent stroke width across all icons
- Genre icons: Custom emoji-style for personality

---

## Images & Media

**Hero Section**: No traditional hero - app launches directly into video feed

**Required Images**
1. **Video Thumbnails** (9:16 aspect ratio)
   - Dramatic stills from each micro-drama
   - High contrast, culturally relevant visuals
   - Faces clearly visible, emotional expressions
   - 6-8 unique thumbnails for mock dramas

2. **User Avatar** (Profile page)
   - Circular, 80x80px
   - Placeholder: Silhouette on dark background

3. **Genre Icons** (Tab bar)
   - Simple emoji or line icons for each genre
   - Consistent style across all 7 genres

4. **Daily Drop Promotional**
   - Wide banner-style images (16:9)
   - "Tonight's Drop" featured drama art

**Image Treatment**
- Slight vignette on thumbnails for depth
- Blur overlays for text legibility (backdrop-blur-sm)
- Lazy loading for performance

---

## Responsive Behavior

**Mobile (< 768px)**: Primary experience
- Single column layouts
- Full-width video cards
- Bottom navigation always visible
- Swipe gestures enabled

**Tablet (768px - 1024px)**
- Constrained width (max-w-md) centered
- Same mobile layout, just centered
- Discover grid expands to 3 columns

**Desktop (> 1024px)**
- Mobile interface centered with max-w-lg
- Dark background fills remaining space
- Optional: Side panel for trending content

---

## Accessibility Standards

- Focus states: 2px gold outline on all interactive elements
- Touch targets: Minimum 44x44px for all buttons
- Color contrast: Maintain 4.5:1 ratio for all text
- Screen reader labels for all icon-only buttons
- Keyboard navigation support for all interactive elements
- Video captions support (placeholder for future implementation)

---

## Platform-Specific Considerations

**Mobile Web Optimizations**
- Disable pull-to-refresh where it conflicts with video scrolling
- Account for safe area insets on iOS (env(safe-area-inset-*))
- Prevent bounce scroll on body
- Hide address bar on scroll for full-screen experience

**Performance Guidelines**
- Videos load with poster images first
- Infinite scroll preloads 3 videos ahead
- Lazy load thumbnails outside viewport
- Use video streaming URLs (not full downloads)