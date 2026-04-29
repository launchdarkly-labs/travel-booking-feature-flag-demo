import Image from "next/image";
import Link from "next/link";
import users from "@/data/users.json";
import listings from "@/data/listings.json";
import type { Listing } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export default function TripsPage() {
  const user = users[0];
  const allListings = listings as Listing[];

  const upcoming = user.trips.filter((t) => t.status === "upcoming");
  const completed = user.trips.filter((t) => t.status === "completed");

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-semibold mb-8">Trips</h1>

      {/* Upcoming */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Upcoming</h2>
        {upcoming.length === 0 ? (
          <div className="border border-gray-200 rounded-xl p-8 text-center">
            <p className="text-gray-400 mb-4">No upcoming trips. Time to start planning!</p>
            <Link href="/" className="text-primary font-semibold hover:underline">
              Start searching
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {upcoming.map((trip) => {
              const listing = allListings.find((l) => l.id === trip.listingId);
              if (!listing) return null;
              return (
                <Link
                  key={`${trip.listingId}-${trip.checkIn}`}
                  href={`/listings/${listing.id}`}
                  className="flex gap-4 border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="relative w-32 h-24 rounded-lg overflow-hidden shrink-0">
                    <Image src={listing.images[0]} alt={listing.title} fill className="object-cover" sizes="128px" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{listing.title}</h3>
                    <p className="text-sm text-gray-500">{listing.location.city}, {listing.location.country}</p>
                    <p className="text-sm text-gray-400 mt-1">{formatDate(trip.checkIn)} - {formatDate(trip.checkOut)}</p>
                  </div>
                  <div className="shrink-0 self-center">
                    <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-2.5 py-1 rounded-full">
                      Upcoming
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Completed */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Where you&apos;ve been</h2>
        {completed.length === 0 ? (
          <p className="text-gray-400">No past trips yet.</p>
        ) : (
          <div className="space-y-4">
            {completed.map((trip) => {
              const listing = allListings.find((l) => l.id === trip.listingId);
              if (!listing) return null;
              return (
                <Link
                  key={`${trip.listingId}-${trip.checkIn}`}
                  href={`/listings/${listing.id}`}
                  className="flex gap-4 border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="relative w-32 h-24 rounded-lg overflow-hidden shrink-0">
                    <Image src={listing.images[0]} alt={listing.title} fill className="object-cover" sizes="128px" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{listing.title}</h3>
                    <p className="text-sm text-gray-500">{listing.location.city}, {listing.location.country}</p>
                    <p className="text-sm text-gray-400 mt-1">{formatDate(trip.checkIn)} - {formatDate(trip.checkOut)}</p>
                  </div>
                  <div className="shrink-0 self-center">
                    <span className="inline-block bg-gray-100 text-gray-500 text-xs font-medium px-2.5 py-1 rounded-full">
                      Completed
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
