import React, { useState, useMemo } from "react";
import { Search, Menu, List, BookOpen, Laptop, Home, Bike, BookMarked, ToggleLeft, ArrowRight, CheckCircle2, Bookmark, Flame } from "lucide-react";
import { Listing } from "../types";

interface HomeViewProps {
  listings: Listing[];
  onSelectListing: (listing: Listing) => void;
  onToggleBookmark: (listingId: string) => void;
  onNavigateToTab: (tabName: string) => void;
}

const CATEGORIES = [
  { name: "All", icon: List },
  { name: "Textbooks", icon: BookOpen },
  { name: "Tech", icon: Laptop },
  { name: "Housing", icon: Home },
  { name: "Study Materials", icon: BookMarked },
  { name: "Bikes", icon: Bike },
];

export default function HomeView({
  listings,
  onSelectListing,
  onToggleBookmark,
  onNavigateToTab,
}: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      // Exclude listings that are sold or belong to saved view specifics unless mapped
      if (item.id.startsWith("saved_") || item.isSold) return false;

      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.seller.name.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [listings, searchQuery, selectedCategory]);

  return (
    <div className="animate-fade-in">
      {/* Search Input Bar */}
      <section className="mb-6">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-sm text-gray-800 placeholder-gray-400"
            placeholder="Search textbooks, tech, housing..."
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* Categories Horizontal Carousel */}
      <section className="mb-6 -mx-4 px-4 overflow-x-auto scrollbar-none">
        <div className="flex gap-3 py-1">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                id={`cat-btn-${cat.name.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-150 active:scale-95 ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/25"
                    : "bg-surface-container-low hover:bg-surface-container text-gray-700"
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Promo Banner Grid */}
      <section className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 relative h-48 md:h-56 rounded-2xl overflow-hidden shadow-sm group">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKHXO3JxH-jDwKXzXlEDoluVh9Iy6s-lOrhIsPRWz34UapMKH9HXcHcOYwuDtoARmPL3SkwC9MtgO02kqV0nBR1qHVU5TLwqFZYPK7WOYOVliU_QpCmvfid8DiabXbDs5srFtumdXKliDG9W-QbzqwNGcb_lqFGx1lLaLhV1_k8CCrdXWPqdQ8eqJeM5cV9mEyPHGrjkd3DtzN94FK3mcnZBfbD_A-lFA2I1GDDTGWPHTw3YgFjaOwbgiOdsekMl_jUgd6cFob6pk"
            alt="Students on Campus"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/70 to-transparent flex flex-col justify-center p-6">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-1.5 leading-tight">
              Sell Your Old Gear
            </h2>
            <p className="text-white/80 text-xs max-w-xs mb-4 leading-relaxed">
              Verified campus-only marketplace for reliable peer-to-peer deals. Free indexing.
            </p>
            <button
              onClick={() => onNavigateToTab("Sell")}
              className="bg-white hover:bg-white/95 text-primary px-5 py-2 rounded-xl text-xs font-bold tracking-wide active:scale-95 transition-all shadow-md w-fit"
            >
              Start Selling
            </button>
          </div>
        </div>

        <div className="hidden md:flex flex-col justify-between bg-purple-50 border border-purple-100 p-6 rounded-2xl">
          <div>
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-700 mb-3">
              <CheckCircle2 className="w-5 h-5 fill-purple-100" />
            </div>
            <h3 className="text-sm font-bold text-purple-900 mb-1">Safe &amp; Verified Only</h3>
            <p className="text-xs text-purple-700/80 leading-relaxed">
              Only @edu emails allowed. Every user is authenticated via administrative college systems.
            </p>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-purple-600 block mt-4">
            Security Guarantee
          </span>
        </div>
      </section>

      {/* Latest Listings */}
      <section className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900 tracking-tight">Latest Listings</h2>
            <p className="text-xs text-gray-500 mt-0.5">Updated just moments ago</p>
          </div>
          {selectedCategory !== "All" && (
            <button
              onClick={() => setSelectedCategory("All")}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {filteredListings.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 p-6">
            <BookMarked className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <h4 className="text-sm font-bold text-gray-800">No active matches found</h4>
            <p className="text-xs text-gray-400 max-w-xs mx-auto mt-1 leading-relaxed">
              We couldn't locate anything under "{searchQuery}" in category "{selectedCategory}." Why not list one yourself?
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-bold transition-all"
            >
              Clear Search filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredListings.map((item) => (
              <article
                key={item.id}
                id={`product-card-${item.id}`}
                onClick={() => onSelectListing(item)}
                className="bg-white rounded-xl shadow-[0_1px_4px_rgba(0,0,0,0.02)] border border-gray-100 overflow-hidden group hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col cursor-pointer"
              >
                {/* Photo Header */}
                <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden shrink-0">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    id={`bookmark-${item.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(item.id);
                    }}
                    className={`absolute top-2.5 right-2.5 p-1.5 rounded-full backdrop-blur-md transition-all shadow-sm ${
                      item.isSaved
                        ? "bg-white text-error"
                        : "bg-white/80 hover:bg-white text-gray-600 hover:scale-110"
                    }`}
                  >
                    <Bookmark
                      className="w-4 h-4"
                      fill={item.isSaved ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                {/* Info Deck */}
                <div className="p-3.5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-xs text-gray-900 group-hover:text-primary transition-colors line-clamp-2 leading-snug mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm font-extrabold text-primary mb-2.5">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-50 mt-auto">
                    {/* Verification Pill */}
                    <div className="flex items-center gap-1 bg-primary/5 text-primary px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider uppercase border border-primary/10">
                      <CheckCircle2 className="w-3 h-3 fill-primary/10" />
                      <span>Verified</span>
                    </div>

                    <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap">
                      {item.postedTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
