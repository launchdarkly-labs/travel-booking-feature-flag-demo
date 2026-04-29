"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <svg viewBox="0 0 32 32" className="h-8 w-8 text-primary" fill="currentColor">
              <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.96 3.396l.01.415.001.228c0 4.062-2.907 6.478-6.353 6.478-2.025 0-4.078-.517-6.365-1.694l-.479-.248C15.497 28.63 14.833 28.386 14 28.386c-.7 0-1.638.278-2.87.952l-.457.25c-2.266 1.2-4.168 1.683-5.896 1.412l-.323-.061C2.178 30.357 0 28.025 0 25.522c0-.945.265-1.93.896-3.39l.152-.352c.998-2.328 5.177-11.088 7.124-14.898l.525-1.01C9.998 3.498 11.507 1 16 1zm0 2c-2.59 0-3.762 1.422-4.929 3.644l-.53 1.022c-1.958 3.832-6.155 12.6-7.15 14.92l-.148.36c-.48 1.149-.693 1.906-.693 2.576 0 1.546 1.38 3.046 3.413 3.346 1.314.194 2.903-.19 4.89-1.248l.471-.253C12.738 26.484 13.826 26.1 15 26.1c1.302 0 2.455.354 4.145 1.288l.496.258c2.031 1.089 3.542 1.354 4.756 1.354 2.41 0 4.603-1.714 4.603-4.478 0-.717-.195-1.46-.735-2.806l-.15-.362c-.993-2.298-5.166-11.022-7.117-14.846l-.527-1.018C19.204 3.062 18.548 3 16 3z" />
            </svg>
            <span className="text-primary font-bold text-xl hidden sm:block">staybnb</span>
          </Link>

          {/* Desktop Search Trigger */}
          <div className="hidden md:flex items-center border border-gray-200 rounded-full shadow-sm hover:shadow-md transition-shadow px-4 py-2 cursor-pointer">
            <span className="text-sm font-medium pr-4 border-r border-gray-200">Anywhere</span>
            <span className="text-sm font-medium px-4 border-r border-gray-200">Any week</span>
            <span className="text-sm text-gray-400 pl-4 pr-2">Add guests</span>
            <div className="bg-primary text-white p-1.5 rounded-full ml-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          {/* Right Nav */}
          <div className="flex items-center gap-2">
            <Link href="/" className="hidden lg:block text-sm font-medium hover:bg-gray-50 rounded-full px-4 py-2">
              Become a Host
            </Link>
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 border border-gray-200 rounded-full p-1.5 pl-3 hover:shadow-md transition-shadow"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gray-500">
                  <path fillRule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z" clipRule="evenodd" />
                </svg>
                <div className="bg-gray-500 text-white rounded-full p-1">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
              </button>

              {menuOpen && (
                <>
                  <div className="fixed inset-0" onClick={() => setMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                    <Link href="/login" className="block px-4 py-2 text-sm hover:bg-gray-50 font-medium" onClick={() => setMenuOpen(false)}>
                      Log in
                    </Link>
                    <Link href="/login" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setMenuOpen(false)}>
                      Sign up
                    </Link>
                    <div className="border-t border-gray-100 my-1" />
                    <Link href="/profile" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setMenuOpen(false)}>
                      Profile
                    </Link>
                    <Link href="/trips" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setMenuOpen(false)}>
                      Trips
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
