"use client";

import Image from "next/image";
import { useState } from "react";
import type { Listing, Review } from "@/lib/types";
import { useFeatureFlag } from "@/hooks/useFeatureFlag";

interface ListingInfoProps {
  listing: Listing;
  reviews: Review[];
}

export default function ListingInfo({ listing, reviews }: ListingInfoProps) {
  const [showFullDesc, setShowFullDesc] = useState(false);
  const showReviewSummary = useFeatureFlag("showReviewSummary");

  return (
    <div>
      {/* Title and Host */}
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold">{listing.title}</h1>
        <p className="text-sm text-gray-500 mt-1">
          {listing.location.city}, {listing.location.state}, {listing.location.country}
        </p>
      </div>

      {/* Host Info */}
      <div className="flex items-center gap-4 py-6 border-b border-gray-200">
        <div className="relative w-12 h-12 rounded-full overflow-hidden">
          <Image src={listing.host.avatar} alt={listing.host.name} fill className="object-cover" sizes="48px" />
        </div>
        <div>
          <p className="font-medium">Hosted by {listing.host.name}</p>
          {listing.host.superhost && (
            <p className="text-sm text-gray-500">Superhost</p>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="flex gap-6 py-6 border-b border-gray-200 text-sm text-gray-500">
        <span>{listing.maxGuests} guests</span>
        <span>{listing.bedrooms} bedroom{listing.bedrooms !== 1 ? "s" : ""}</span>
        <span>{listing.beds} bed{listing.beds !== 1 ? "s" : ""}</span>
        <span>{listing.bathrooms} bath{listing.bathrooms !== 1 ? "s" : ""}</span>
      </div>

      {/* Description */}
      <div className="py-6 border-b border-gray-200">
        <p className={`text-gray-600 leading-relaxed ${!showFullDesc ? "line-clamp-3" : ""}`}>
          {listing.description}
        </p>
        <button
          onClick={() => setShowFullDesc(!showFullDesc)}
          className="mt-2 text-sm font-semibold underline"
        >
          {showFullDesc ? "Show less" : "Show more"}
        </button>
      </div>

      {/* Amenities */}
      <div className="py-6 border-b border-gray-200">
        <h2 className="text-lg font-semibold mb-4">What this place offers</h2>
        <div className="grid grid-cols-2 gap-3">
          {listing.amenities.map((amenity) => (
            <div key={amenity} className="flex items-center gap-3 text-sm text-gray-600">
              <span className="text-lg">
                {amenityIcon(amenity)}
              </span>
              {amenity}
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="py-6">
        <div className="flex items-center gap-2 mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
            <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
          </svg>
          <span className="text-lg font-semibold">{listing.rating}</span>
          <span className="text-gray-400">({listing.reviewCount} reviews)</span>
        </div>

        {showReviewSummary && reviews.length > 0 && (
          <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full">AI SUMMARY</span>
            </div>
            <p className="text-sm text-blue-900 leading-relaxed">
              Guests consistently praise this property for its stunning location and attentive host.
              The space is described as clean, well-equipped, and exactly as pictured.
              Most common highlights: amazing views, great amenities, and seamless check-in.
            </p>
          </div>
        )}
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id}>
              <div className="flex items-center gap-3 mb-2">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image src={review.avatar} alt={review.author} fill className="object-cover" sizes="40px" />
                </div>
                <div>
                  <p className="text-sm font-medium">{review.author}</p>
                  <p className="text-xs text-gray-400">{review.date}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function amenityIcon(amenity: string): string {
  const icons: Record<string, string> = {
    Wifi: "📶", Kitchen: "🍳", Pool: "🏊", "Free parking": "🅿️",
    "Beach access": "🏖️", "Air conditioning": "❄️", Washer: "🧺",
    Dryer: "👕", TV: "📺", "BBQ grill": "🔥", "Hot tub": "♨️",
    Fireplace: "🪵", Heating: "🔆", Elevator: "🛗", "City view": "🌆",
    Gym: "💪", "Mountain view": "🏔️", "Ski-in/ski-out": "⛷️",
    Sauna: "🧖", "Boot warmer": "🥾", Garden: "🌿", "Historic site": "🏛️",
    "Countryside view": "🌄", Deck: "🪑", "Outdoor shower": "🚿",
    "Nature view": "🌲", "Lake view": "🏞️", Kayak: "🛶",
    "Private dock": "⚓", "Ocean view": "🌊", "Outdoor dining": "🍽️",
    "Vineyard view": "🍇", "Farm animals": "🐓", "Snorkel gear": "🤿",
    Hammock: "🏝️", "Rooftop terrace": "🏙️", "Plunge pool": "💧",
    "Ocean access": "🏄", "Room service": "🛎️", "Glass floor": "🔎",
    "Breakfast included": "🥐", Balcony: "🌅", Fan: "🌀",
    "Yoga deck": "🧘", Canoe: "🛶", "Fire pit": "🔥", Terrace: "☀️",
  };
  return icons[amenity] || "✓";
}
