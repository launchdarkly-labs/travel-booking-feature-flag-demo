"use client";

import categories from "@/data/categories.json";

interface CategoryFiltersProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryFilters({ activeCategory, onCategoryChange }: CategoryFiltersProps) {
  return (
    <div className="w-full border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-6 overflow-x-auto scrollbar-hide py-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`flex flex-col items-center gap-1 min-w-fit pb-2 border-b-2 transition-colors ${
                activeCategory === cat.id
                  ? "border-foreground text-foreground"
                  : "border-transparent text-gray-400 hover:text-gray-500 hover:border-gray-200"
              }`}
            >
              <span className="text-xl">{cat.icon}</span>
              <span className="text-xs font-medium whitespace-nowrap">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
