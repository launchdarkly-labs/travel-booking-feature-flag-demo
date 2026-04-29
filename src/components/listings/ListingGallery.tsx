"use client";

import Image from "next/image";

interface ListingGalleryProps {
  images: string[];
  title: string;
}

export default function ListingGallery({ images, title }: ListingGalleryProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 rounded-xl overflow-hidden">
      {/* Large image */}
      <div className="sm:col-span-2 sm:row-span-2 relative aspect-square sm:aspect-auto sm:h-full min-h-[300px]">
        <Image
          src={images[0]}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 50vw"
          priority
        />
      </div>

      {/* Small images */}
      {images.slice(1, 5).map((img, i) => (
        <div key={i} className="hidden sm:block relative aspect-square">
          <Image
            src={img}
            alt={`${title} - photo ${i + 2}`}
            fill
            className="object-cover"
            sizes="25vw"
          />
        </div>
      ))}
    </div>
  );
}
