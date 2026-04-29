# Staybnb - Vacation Rental Mockup

An Airbnb-style vacation planning mockup built with Next.js 15 (App Router) and Tailwind CSS. Uses mock data with no backend. Structured for easy feature flag integration (e.g., LaunchDarkly).

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Tech Stack

- **Next.js 15** - App Router, TypeScript, server & client components
- **Tailwind CSS** - Utility-first styling with Airbnb-inspired theme (primary: `#FF385C`)
- **Mock Data** - JSON files in `src/data/` (no database)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home page - search bar, category filters, listing card grid |
| `/listings/[id]` | Listing detail - photo gallery, host info, amenities, reviews, booking sidebar |
| `/booking/[listingId]` | Booking flow - date/guest selection, price breakdown, confirmation |
| `/login` | Login/signup form with social auth buttons (mock) |
| `/profile` | User profile with avatar, bio, trip count |
| `/trips` | Upcoming and completed trips list |

## Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (Header + Footer + MobileNav)
│   ├── page.tsx                # Home page
│   ├── listings/[id]/page.tsx  # Listing detail
│   ├── booking/[listingId]/page.tsx  # Booking flow
│   ├── login/page.tsx          # Auth page
│   ├── profile/page.tsx        # User profile
│   └── trips/page.tsx          # Trip history
├── components/
│   ├── layout/                 # Header, Footer, MobileNav
│   ├── search/                 # SearchBar, CategoryFilters
│   ├── listings/               # ListingCard, ListingGrid, ListingGallery, ListingInfo
│   ├── booking/                # BookingCard, (BookingForm/Confirmation in page)
│   └── experimental/           # Feature-flagged components (hidden by default)
│       ├── EnhancedSearchBar.tsx   # AI-powered search (flag: enhancedSearch)
│       ├── PriceAlert.tsx          # Price drop badges (flag: showPriceAlerts)
│       └── SplitBookingCard.tsx    # A/B test booking card (flag: newBookingCard)
├── data/                       # Mock JSON data
│   ├── listings.json           # 16 vacation listings
│   ├── categories.json         # 11 category filters
│   ├── reviews.json            # Guest reviews
│   └── users.json              # Mock user profiles
└── lib/
    ├── types.ts                # TypeScript interfaces
    ├── utils.ts                # Formatting helpers
    └── features.ts             # Feature flag stub (swap point for LaunchDarkly)
```

## Mock Data

- **16 listings** across categories: Beach, Mountain, City, Cabin, Lake, Tropical, Countryside, Ski, Castle, Tiny Home
- **16 reviews** linked to listings
- **1 mock user** with upcoming and completed trips
- Images from `picsum.photos` (deterministic placeholders)

## Feature Flag Integration Points

The app is designed so feature flags can be integrated by modifying a single file: `src/lib/features.ts`. All experimental features are built as separate components in `src/components/experimental/`.

### Available Flag Stubs

| Flag | File to Modify | What It Controls |
|------|---------------|------------------|
| `enhancedSearch` | `SearchBar.tsx` | Swap standard search with AI-powered `EnhancedSearchBar` |
| `showPriceAlerts` | `ListingCard.tsx` | Show `PriceAlert` badge on cards with price drops |
| `newBookingCard` | `listings/[id]/page.tsx` | A/B test `SplitBookingCard` vs standard `BookingCard` |
| `showMapView` | `page.tsx` (home) | Toggle split map+list view on home page |
| `darkMode` | `layout.tsx` | Toggle dark mode class on `<html>` |
| `instantBook` | Booking page | Skip confirmation step, book immediately |
| `showReviewSummary` | `ListingInfo.tsx` | Show AI-generated review summary |
| `newCategoryBar` | `CategoryFilters.tsx` | Test alternate category filter UI |

### How to Integrate LaunchDarkly

1. Install SDKs:
   ```bash
   npm install @launchdarkly/node-server-sdk @launchdarkly/react-client-sdk
   ```

2. Replace `src/lib/features.ts` with LaunchDarkly SDK calls:
   ```typescript
   import { init } from '@launchdarkly/node-server-sdk';

   const client = init('YOUR_SDK_KEY');

   export async function getFeatureFlag(flag: string): Promise<boolean> {
     await client.waitForInitialization();
     return client.variation(flag, { key: 'user-key' }, false);
   }
   ```

3. Wrap app in `<LDProvider>` in `layout.tsx` for client-side flags.

4. Use flags in components:
   ```tsx
   import { getFeatureFlag } from '@/lib/features';

   // In component:
   const useEnhanced = getFeatureFlag('enhancedSearch');
   return useEnhanced ? <EnhancedSearchBar /> : <SearchBar />;
   ```

## Verification Checklist

- [ ] Home page loads with search bar, categories, and listing grid
- [ ] Category filters work (click to filter listings)
- [ ] Search filters listings by location/title
- [ ] Clicking a listing navigates to detail page
- [ ] Detail page shows gallery, info, amenities, reviews, and booking sidebar
- [ ] Booking flow: select dates/guests, confirm, see confirmation
- [ ] Login page renders with form and social buttons
- [ ] Profile page shows user info and trip count
- [ ] Trips page shows upcoming and completed trips
- [ ] Responsive design works at mobile, tablet, and desktop sizes
- [ ] Mobile bottom nav appears on small screens

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```
