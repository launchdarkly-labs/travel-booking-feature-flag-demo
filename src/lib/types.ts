export interface Listing {
  id: string;
  title: string;
  description: string;
  location: {
    city: string;
    state: string;
    country: string;
  };
  category: string;
  images: string[];
  price: number;
  currency: string;
  rating: number;
  reviewCount: number;
  host: {
    id: string;
    name: string;
    avatar: string;
    superhost: boolean;
  };
  amenities: string[];
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  isFavorite: boolean;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
}

export interface Review {
  id: string;
  listingId: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  joinedDate: string;
  trips: {
    listingId: string;
    checkIn: string;
    checkOut: string;
    status: "upcoming" | "completed";
  }[];
}

export interface FeatureFlags {
  enhancedSearch: boolean;
  showPriceAlerts: boolean;
  newBookingCard: boolean;
  showMapView: boolean;
  darkMode: boolean;
  instantBook: boolean;
  showReviewSummary: boolean;
  newCategoryBar: boolean;
}
