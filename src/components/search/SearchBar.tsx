"use client";

import { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6">
      <div className="flex flex-col sm:flex-row items-stretch bg-white rounded-full border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        {/* Location */}
        <div className="flex-1 px-6 py-3 border-b sm:border-b-0 sm:border-r border-gray-200">
          <label className="block text-xs font-bold">Where</label>
          <input
            type="text"
            placeholder="Search destinations"
            className="w-full text-sm text-gray-500 outline-none bg-transparent placeholder-gray-300"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              onSearch(e.target.value);
            }}
          />
        </div>

        {/* Check In */}
        <div className="flex-1 px-6 py-3 border-b sm:border-b-0 sm:border-r border-gray-200">
          <label className="block text-xs font-bold">Check in</label>
          <input
            type="date"
            className="w-full text-sm text-gray-500 outline-none bg-transparent"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>

        {/* Check Out */}
        <div className="flex-1 px-6 py-3 border-b sm:border-b-0 sm:border-r border-gray-200">
          <label className="block text-xs font-bold">Check out</label>
          <input
            type="date"
            className="w-full text-sm text-gray-500 outline-none bg-transparent"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>

        {/* Guests */}
        <div className="flex items-center gap-2 px-6 py-3">
          <div className="flex-1">
            <label className="block text-xs font-bold">Guests</label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="w-6 h-6 rounded-full border border-gray-300 text-gray-400 text-sm flex items-center justify-center hover:border-gray-500 hover:text-gray-500"
              >
                -
              </button>
              <span className="text-sm text-gray-500 w-4 text-center">{guests}</span>
              <button
                onClick={() => setGuests(Math.min(16, guests + 1))}
                className="w-6 h-6 rounded-full border border-gray-300 text-gray-400 text-sm flex items-center justify-center hover:border-gray-500 hover:text-gray-500"
              >
                +
              </button>
            </div>
          </div>
          <button className="bg-primary hover:bg-primary-dark text-white p-3 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
