"use client";

// EXPERIMENTAL: This component is hidden behind the 'newBookingCard' feature flag.
// It's an A/B test variant of BookingCard with a different layout.
// To enable: set newBookingCard to true in src/lib/features.ts

import { useState } from "react";
import Link from "next/link";
import type { Listing } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

interface SplitBookingCardProps {
  listing: Listing;
}

export default function SplitBookingCard({ listing }: SplitBookingCardProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const nights = checkIn && checkOut
    ? Math.max(1, Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)))
    : 0;

  const total = nights > 0 ? listing.price * nights + 85 + Math.round(listing.price * nights * 0.12) : 0;

  return (
    <div className="border border-gray-200 rounded-xl shadow-lg sticky top-24 overflow-hidden">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-primary to-pink-400 text-white p-4">
        <div className="text-2xl font-bold">{formatPrice(listing.price)}</div>
        <div className="text-sm opacity-90">per night</div>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Check-in</label>
            <input
              type="date"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Check-out</label>
            <input
              type="date"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>
        </div>

        {nights > 0 && (
          <div className="text-center py-2 bg-green-50 rounded-lg">
            <span className="text-sm font-medium text-green-700">
              Total: {formatPrice(total)} for {nights} nights
            </span>
          </div>
        )}

        <Link
          href={`/booking/${listing.id}?checkIn=${checkIn}&checkOut=${checkOut}&guests=1`}
          className="block w-full bg-primary hover:bg-primary-dark text-white text-center font-semibold py-3 rounded-lg transition-colors"
        >
          Book now
        </Link>
      </div>
    </div>
  );
}
