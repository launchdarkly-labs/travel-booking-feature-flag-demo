"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Listing } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useFeatureFlag } from "@/hooks/useFeatureFlag";
import PriceAlert from "@/components/experimental/PriceAlert";

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  const [favorite, setFavorite] = useState(listing.isFavorite);
  const [imgIndex, setImgIndex] = useState(0);
  const showPriceAlerts = useFeatureFlag("showPriceAlerts");

  // Mock: simulate some listings having price drops
  const hasPriceDrop = showPriceAlerts && parseInt(listing.id) % 3 === 0;
  const originalPrice = Math.round(listing.price * 1.2);

  return (
    <div className="group relative">
      {/* Image */}
      <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
        {hasPriceDrop && (
          <PriceAlert originalPrice={originalPrice} currentPrice={listing.price} />
        )}
        <Link href={`/listings/${listing.id}`}>
          <Image
            src={listing.images[imgIndex]}
            alt={listing.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </Link>

        {/* Favorite Button */}
        <button
          onClick={() => setFavorite(!favorite)}
          className="absolute top-3 right-3 z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6" strokeWidth={1.5}>
            <path
              d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z"
              fill={favorite ? "#FF385C" : "rgba(0,0,0,0.5)"}
              stroke="white"
            />
          </svg>
        </button>

        {/* Image Navigation Dots */}
        {listing.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
            {listing.images.map((_, i) => (
              <button
                key={i}
                onClick={() => setImgIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === imgIndex ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <Link href={`/listings/${listing.id}`} className="block mt-3">
        <div className="flex items-start justify-between">
          <h3 className="text-sm font-semibold truncate pr-2">
            {listing.location.city}, {listing.location.country}
          </h3>
          <div className="flex items-center gap-1 shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
              <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">{listing.rating}</span>
          </div>
        </div>
        <p className="text-sm text-gray-400 truncate">{listing.title}</p>
        <p className="text-sm mt-1">
          <span className="font-semibold">{formatPrice(listing.price)}</span>
          <span className="text-gray-400"> night</span>
        </p>
      </Link>
    </div>
  );
}
