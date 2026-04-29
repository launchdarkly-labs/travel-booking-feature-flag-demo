"use client";

import { useState } from "react";

// EXPERIMENTAL: This component is controlled by the 'enhancedSearch' feature flag.
// It replaces the standard SearchBar when the flag is enabled.
// Flag key in LaunchDarkly: "enhanced-search"

interface EnhancedSearchBarProps {
  onSearch?: (query: string) => void;
}

export default function EnhancedSearchBar({ onSearch }: EnhancedSearchBarProps) {
  const [query, setQuery] = useState("");

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6">
      <div className="relative">
        <div className="flex items-center bg-white rounded-full border border-gray-200 shadow-md px-6 py-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                AI-POWERED
              </span>
              <span className="text-xs text-gray-400">Beta</span>
            </div>
            <input
              type="text"
              placeholder="Try: 'Beachfront villa for 4 in California under $300/night'"
              className="w-full text-sm outline-none bg-transparent placeholder-gray-300"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                onSearch?.(e.target.value);
              }}
            />
          </div>
          <button className="bg-primary hover:bg-primary-dark text-white p-3 rounded-full transition-colors ml-4">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
