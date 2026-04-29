"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ListingGallery from "@/components/listings/ListingGallery";
import ListingInfo from "@/components/listings/ListingInfo";
import BookingCard from "@/components/booking/BookingCard";
import SplitBookingCard from "@/components/experimental/SplitBookingCard";
import listings from "@/data/listings.json";
import allReviews from "@/data/reviews.json";
import type { Listing, Review } from "@/lib/types";
import { useFeatureFlag } from "@/hooks/useFeatureFlag";

interface ListingPageProps {
  params: Promise<{ id: string }>;
}

export default function ListingPage({ params }: ListingPageProps) {
  const { id } = use(params);
  const listing = (listings as Listing[]).find((l) => l.id === id);
  const newBookingCard = useFeatureFlag("newBookingCard");

  if (!listing) {
    notFound();
  }

  const reviews = (allReviews as Review[]).filter((r) => r.listingId === id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Back Link */}
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-foreground mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
          <path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" />
        </svg>
        Back to listings
      </Link>

      {/* Gallery */}
      <ListingGallery images={listing.images} title={listing.title} />

      {/* Content */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <ListingInfo listing={listing} reviews={reviews} />
        </div>
        <div className="hidden lg:block">
          {newBookingCard ? (
            <SplitBookingCard listing={listing} />
          ) : (
            <BookingCard listing={listing} />
          )}
        </div>
      </div>

      {/* Mobile Booking Bar */}
      <div className="fixed bottom-16 md:bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 lg:hidden z-40">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <span className="font-semibold">${listing.price}</span>
            <span className="text-gray-500"> night</span>
          </div>
          <Link
            href={`/booking/${listing.id}`}
            className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Reserve
          </Link>
        </div>
      </div>
    </div>
  );
}
