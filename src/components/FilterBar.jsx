import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { LOCATIONS, PROPERTY_TYPES } from '../data/properties';

export function FilterBar({
  search,
  onSearchChange,
  type,
  onTypeChange,
  location,
  onLocationChange,
  status,
  onStatusChange,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onReset,
}) {
  return (
    <div className="sticky top-[82px] z-30">
      <div className="rounded-[24px] border border-forest-950/10 bg-ivory-50/90 p-3.5 shadow-soft backdrop-blur-xl sm:p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {/* Search Input */}
          <div className="relative sm:col-span-2 lg:col-span-4">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search villa, plot, Assagao, Panaji..."
              aria-label="Search properties"
              className="h-11 w-full rounded-[14px] border border-forest-950/12 bg-white pl-10 pr-9 text-sm text-ink-900 placeholder:text-ink-500/75 transition-colors focus:border-forest-600 focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-500 hover:bg-ivory-100 hover:text-forest-950"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Property Type */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-type" className="sr-only">
              Property Type
            </label>
            <select
              id="filter-type"
              value={type}
              onChange={(e) => onTypeChange(e.target.value)}
              className="h-11 w-full cursor-pointer rounded-[14px] border border-forest-950/12 bg-white px-3.5 text-sm font-medium text-forest-800 transition-colors focus:border-forest-600 focus:outline-none"
            >
              {PROPERTY_TYPES.map((item) => (
                <option key={item} value={item}>
                  {item === 'All' ? 'All Types' : item}
                </option>
              ))}
            </select>
          </div>

          {/* Goa Location */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-location" className="sr-only">
              Goa Location
            </label>
            <select
              id="filter-location"
              value={location}
              onChange={(e) => onLocationChange(e.target.value)}
              className="h-11 w-full cursor-pointer rounded-[14px] border border-forest-950/12 bg-white px-3.5 text-sm font-medium text-forest-800 transition-colors focus:border-forest-600 focus:outline-none"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-status" className="sr-only">
              Listing Status
            </label>
            <select
              id="filter-status"
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
              className="h-11 w-full cursor-pointer rounded-[14px] border border-forest-950/12 bg-white px-3.5 text-sm font-medium text-forest-800 transition-colors focus:border-forest-600 focus:outline-none"
            >
              <option value="All">All Status</option>
              <option value="For Sale">For Sale</option>
              <option value="For Rent">For Rent</option>
            </select>
          </div>

          {/* Sort */}
          <div className="lg:col-span-2">
            <label htmlFor="filter-sort" className="sr-only">
              Sort Properties
            </label>
            <div className="relative">
              <SlidersHorizontal
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gold-700"
              />
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="h-11 w-full cursor-pointer rounded-[14px] border border-forest-950/12 bg-white pl-9 pr-3 text-sm font-medium text-forest-800 transition-colors focus:border-forest-600 focus:outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active filter quick reset row */}
        {hasActiveFilters && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-forest-950/10 pt-3 text-xs">
            <span className="font-medium text-ink-500">
              Active filters applied
            </span>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-full bg-ivory-100 px-3 py-1 font-semibold text-forest-800 transition-colors hover:bg-forest-950 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
              <span>Clear all filters</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
