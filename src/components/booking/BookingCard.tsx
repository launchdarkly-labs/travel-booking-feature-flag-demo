"use client";

import { useState } from "react";
import Link from "next/link";
import type { Listing } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

interface BookingCardProps {
  listing: Listing;
}

export default function BookingCard({ listing }: BookingCardProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  const nights = checkIn && checkOut
    ? Math.max(1, Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)))
    : 0;

  const subtotal = listing.price * nights;
  const cleaningFee = nights > 0 ? 85 : 0;
  const serviceFee = nights > 0 ? Math.round(subtotal * 0.12) : 0;
  const total = subtotal + cleaningFee + serviceFee;

  return (
    <div className="border border-gray-200 rounded-xl shadow-lg p-6 sticky top-24">
      {/* Price */}
      <div className="mb-6">
        <span className="text-xl font-semibold">{formatPrice(listing.price)}</span>
        <span className="text-gray-500"> night</span>
      </div>

      {/* Date & Guest Inputs */}
      <div className="border border-gray-300 rounded-xl overflow-hidden mb-4">
        <div className="grid grid-cols-2">
          <div className="p-3 border-r border-b border-gray-300">
            <label className="block text-[10px] font-bold uppercase">Check-in</label>
            <input
              type="date"
              className="w-full text-sm outline-none bg-transparent"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>
          <div className="p-3 border-b border-gray-300">
            <label className="block text-[10px] font-bold uppercase">Checkout</label>
            <input
              type="date"
              className="w-full text-sm outline-none bg-transparent"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>
        </div>
        <div className="p-3">
          <label className="block text-[10px] font-bold uppercase">Guests</label>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setGuests(Math.max(1, guests - 1))}
              className="w-7 h-7 rounded-full border border-gray-300 text-sm flex items-center justify-center hover:border-gray-500"
            >
              -
            </button>
            <span className="text-sm">{guests} guest{guests !== 1 ? "s" : ""}</span>
            <button
              onClick={() => setGuests(Math.min(listing.maxGuests, guests + 1))}
              className="w-7 h-7 rounded-full border border-gray-300 text-sm flex items-center justify-center hover:border-gray-500"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Reserve Button */}
      <Link
        href={`/booking/${listing.id}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
        className="block w-full bg-primary hover:bg-primary-dark text-white text-center font-semibold py-3 rounded-lg transition-colors"
      >
        Reserve
      </Link>

      {/* Price Breakdown */}
      {nights > 0 && (
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500 underline">{formatPrice(listing.price)} x {nights} nights</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 underline">Cleaning fee</span>
            <span>{formatPrice(cleaningFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 underline">Service fee</span>
            <span>{formatPrice(serviceFee)}</span>
          </div>
          <div className="flex justify-between font-semibold pt-3 border-t border-gray-200">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
