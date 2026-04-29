"use client";

import { useState, useMemo } from "react";
import SearchBar from "@/components/search/SearchBar";
import EnhancedSearchBar from "@/components/experimental/EnhancedSearchBar";
import CategoryFilters from "@/components/search/CategoryFilters";
import ListingGrid from "@/components/listings/ListingGrid";
import listings from "@/data/listings.json";
import type { Listing } from "@/lib/types";
import { useFeatureFlag } from "@/hooks/useFeatureFlag";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const enhancedSearch = useFeatureFlag("enhancedSearch");

  const filteredListings = useMemo(() => {
    let results = listings as Listing[];

    if (activeCategory !== "all") {
      results = results.filter((l) => l.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (l) =>
          l.location.city.toLowerCase().includes(q) ||
          l.location.country.toLowerCase().includes(q) ||
          l.title.toLowerCase().includes(q)
      );
    }

    return results;
  }, [searchQuery, activeCategory]);

  return (
    <div>
      {enhancedSearch ? (
        <EnhancedSearchBar onSearch={setSearchQuery} />
      ) : (
        <SearchBar onSearch={setSearchQuery} />
      )}
      <CategoryFilters activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <ListingGrid listings={filteredListings} />
      </div>
    </div>
  );
}
