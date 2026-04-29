"use client";

import { useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import listings from "@/data/listings.json";
import type { Listing } from "@/lib/types";
import { formatPrice, calculateNights } from "@/lib/utils";
import { useFeatureFlag } from "@/hooks/useFeatureFlag";

export default function BookingPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const listing = (listings as Listing[]).find((l) => l.id === params.listingId);
  const instantBook = useFeatureFlag("instantBook");

  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [guests, setGuests] = useState(Number(searchParams.get("guests")) || 1);
  const [confirmed, setConfirmed] = useState(false);

  if (!listing) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Listing not found</h1>
        <Link href="/" className="text-primary underline mt-4 inline-block">Back to home</Link>
      </div>
    );
  }

  const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 0;
  const subtotal = listing.price * Math.max(nights, 0);
  const cleaningFee = nights > 0 ? 85 : 0;
  const serviceFee = nights > 0 ? Math.round(subtotal * 0.12) : 0;
  const total = subtotal + cleaningFee + serviceFee;

  if (confirmed) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="text-3xl font-semibold mb-4">Booking Confirmed!</h1>
        <p className="text-gray-500 mb-8">
          Your trip to {listing.location.city} has been booked. Get ready for an amazing experience!
        </p>
        <div className="bg-gray-50 rounded-xl p-6 text-left mb-8">
          <div className="flex gap-4 items-start">
            <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0">
              <Image src={listing.images[0]} alt={listing.title} fill className="object-cover" sizes="96px" />
            </div>
            <div>
              <h3 className="font-semibold">{listing.title}</h3>
              <p className="text-sm text-gray-500">{listing.location.city}, {listing.location.country}</p>
              <div className="flex gap-4 mt-2 text-sm text-gray-500">
                <span>{checkIn} - {checkOut}</span>
                <span>{guests} guest{guests !== 1 ? "s" : ""}</span>
              </div>
              <p className="font-semibold mt-2">Total: {formatPrice(total)}</p>
            </div>
          </div>
        </div>
        <div className="flex gap-4 justify-center">
          <Link href="/trips" className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            View your trips
          </Link>
          <Link href="/" className="border border-gray-300 font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link href={`/listings/${listing.id}`} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-foreground mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
          <path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" />
        </svg>
        Back to listing
      </Link>

      <h1 className="text-2xl font-semibold mb-8">Confirm and pay</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Form */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Your trip</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Check-in</label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-foreground"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Check-out</label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-foreground"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Guests</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-500"
                >
                  -
                </button>
                <span className="text-sm w-16 text-center">{guests} guest{guests !== 1 ? "s" : ""}</span>
                <button
                  onClick={() => setGuests(Math.min(listing.maxGuests, guests + 1))}
                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-500"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={() => setConfirmed(true)}
            disabled={!checkIn || !checkOut || nights <= 0}
            className="w-full mt-8 bg-primary hover:bg-primary-dark disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {instantBook ? "Book instantly" : "Confirm and pay"}
          </button>

          {instantBook && (
            <p className="text-xs text-center text-gray-400 mt-2">
              Instant Book is enabled — no approval needed from the host.
            </p>
          )}
        </div>

        {/* Right: Summary */}
        <div className="border border-gray-200 rounded-xl p-6 h-fit">
          <div className="flex gap-4 pb-4 border-b border-gray-200">
            <div className="relative w-28 h-24 rounded-lg overflow-hidden shrink-0">
              <Image src={listing.images[0]} alt={listing.title} fill className="object-cover" sizes="112px" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{listing.category}</p>
              <p className="font-medium text-sm">{listing.title}</p>
              <div className="flex items-center gap-1 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                  <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">{listing.rating}</span>
                <span className="text-sm text-gray-400">({listing.reviewCount})</span>
              </div>
            </div>
          </div>

          {nights > 0 && (
            <div className="pt-4 space-y-3 text-sm">
              <h3 className="font-semibold text-base">Price details</h3>
              <div className="flex justify-between">
                <span className="text-gray-500">{formatPrice(listing.price)} x {nights} nights</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Cleaning fee</span>
                <span>{formatPrice(cleaningFee)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Service fee</span>
                <span>{formatPrice(serviceFee)}</span>
              </div>
              <div className="flex justify-between font-semibold pt-3 border-t border-gray-200">
                <span>Total (USD)</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
