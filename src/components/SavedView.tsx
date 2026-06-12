import React, { useState, useMemo } from "react";
import { Bookmark, ShoppingBag, MessageSquare, Trash2, Edit2, AlertCircle, RefreshCw } from "lucide-react";
import { Listing } from "../types";

interface SavedProps {
  listings: Listing[];
  onToggleBookmark: (listingId: string) => void;
  onSelectListing: (listing: Listing) => void;
  onNavigateToTab: (tabName: string) => void;
  onStartChat: (listing: Listing) => void;
}

export default function SavedView({
  listings,
  onToggleBookmark,
  onSelectListing,
  onNavigateToTab,
  onStartChat,
}: SavedProps) {
  const [filterMode, setFilterMode] = useState<"All" | "Available">("All");
  const [isEditing, setIsEditing] = useState(false);

  // Filter listings that are saved
  const savedItems = useMemo(() => {
    return listings.filter((item) => {
      // Must be saved
      const isSavedItem = item.isSaved || item.id.startsWith("saved_");
      if (!isSavedItem) return false;

      // Filter modes
      if (filterMode === "Available") {
        return !item.isSold;
      }
      return true;
    });
  }, [listings, filterMode]);

  const handleToggleOption = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleBookmark(id);
  };

  const hasItems = savedItems.length > 0;

  return (
    <div className="animate-fade-in pr-px">
      {/* Sub Filter Navigation Bar */}
      <div className="flex items-center justify-between py-3 border-b border-gray-100 mb-5">
        <div className="flex gap-2">
          <button
            onClick={() => setFilterMode("All")}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold select-none transition-all active:scale-95 ${
              filterMode === "All"
                ? "bg-primary text-white shadow-sm shadow-primary/25"
                : "bg-gray-100 hover:bg-gray-200 text-gray-700"
            }`}
          >
            All ({savedItems.filter(item => item.isSaved || item.id.startsWith("saved_")).length})
          </button>
          <button
            onClick={() => setFilterMode("Available")}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold select-none transition-all active:scale-95 ${
              filterMode === "Available"
                ? "bg-primary text-white shadow-sm shadow-primary/25"
                : "bg-gray-100 hover:bg-gray-200 text-gray-700"
            }`}
          >
            Available
          </button>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center gap-1 text-xs font-bold transition-colors select-none ${
            isEditing ? "text-error" : "text-primary hover:underline"
          }`}
        >
          {isEditing ? "Done" : "Edit List"}
          <Edit2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {hasItems ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedItems.map((item) => {
            const isSavedINR = item.imageUrl.includes(" saved_") || item.price > 1000 || item.id.includes("saved_") || item.id.startsWith("alex_");
            const sym = isSavedINR ? "₹" : "$";
            return (
              <div
                key={item.id}
                onClick={() => onSelectListing(item)}
                className={`bg-white rounded-xl shadow-[0_2px_12px_rgba(0,0,0,0.02)] border overflow-hidden group relative transition-all duration-300 transform cursor-pointer ${
                  item.isSold ? "opacity-75" : "hover:shadow-md hover:-translate-y-0.5"
                } ${isEditing ? "border-red-100" : "border-gray-100"}`}
              >
                {/* Image Header */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-gray-50 relative shrink-0">
                  <img
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    src={item.imageUrl}
                    alt={item.title}
                  />

                  {/* SOLD overlay badge */}
                  {item.isSold && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="bg-white/95 text-gray-900 font-extrabold text-xs px-4 py-2 rounded-lg border-2 border-red-500 tracking-wider shadow-md transform -rotate-6">
                        SOLD OUT
                      </span>
                    </div>
                  )}

                  {/* Price drop highlight badge */}
                  {item.priceDropAccent && !item.isSold && (
                    <div className="absolute top-2 left-2">
                      <span className="bg-purple-600 text-white px-2 py-0.5.5 rounded text-[10px] font-extrabold shadow-sm flex items-center gap-1 tracking-wide font-sans">
                        <RefreshCw className="w-3 h-3 animate-spin duration-1500" />
                        {item.priceDropAccent}
                      </span>
                    </div>
                  )}

                  {/* Verification Emblem */}
                  <div className="absolute bottom-2 left-2 flex gap-1">
                    <span className="bg-emerald-600/90 text-white px-2 py-0.5 rounded text-[9px] font-sans font-bold flex items-center gap-1 shadow-sm backdrop-blur-xs">
                      <AlertCircle className="w-3.5 h-3.5 fill-emerald-100 text-emerald-700" />
                      Verified student
                    </span>
                  </div>

                  {/* Unsave action button */}
                  <button
                    onClick={(e) => handleToggleOption(item.id, e)}
                    className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur rounded-full text-rose-500 shadow-sm hover:scale-110 active:scale-90 transition-transform"
                    title="Unsave"
                  >
                    <Bookmark className="w-4 h-4 fill-rose-500" />
                  </button>
                </div>

                {/* Content body */}
                <div className="p-4 space-y-3">
                  <div className="flex justify-between items-start gap-1">
                    <h3 className="font-bold text-xs text-gray-900 line-clamp-1 flex-1 leading-snug">
                      {item.title}
                    </h3>

                    <div className="text-right shrink-0">
                      <span className="font-extrabold text-sm text-primary block leading-none">
                        {sym}
                        {item.price.toLocaleString()}
                      </span>
                      {item.originalPrice && (
                        <span className="text-[10px] text-gray-400 font-sans line-through opacity-70 block mt-0.5">
                          {sym}
                          {item.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 line-clamp-2 font-sans leading-normal">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-50 mt-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <img
                        src={item.seller.avatar}
                        alt={item.seller.name}
                        className="w-6 h-6 rounded-full object-cover border border-gray-100 shrink-0"
                      />
                      <span className="text-[10px] text-gray-500 font-medium truncate font-sans">
                        {item.seller.name}
                      </span>
                    </div>

                    {item.isSold ? (
                      <span className="text-[10px] bg-gray-100 text-gray-400 font-bold px-3 py-1.5 rounded-lg border border-gray-200">
                        Sold out
                      </span>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartChat(item);
                        }}
                        className="px-3.5 py-1.5 bg-primary hover:bg-primary/95 text-white rounded-lg text-[10px] font-bold tracking-wide transition-all active:scale-95 shadow-sm shadow-primary/10 flex items-center gap-1 flex-shrink-0"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Chat
                      </button>
                    )}
                  </div>
                </div>

                {/* Edit overlay trigger */}
                {isEditing && (
                  <div
                    onClick={(e) => handleToggleOption(item.id, e)}
                    className="absolute inset-0 bg-red-500/10 backdrop-blur-xs border-2 border-red-500 rounded-xl flex items-center justify-center cursor-pointer transition-all animate-fade-in"
                  >
                    <div className="bg-white px-4 py-2 rounded-xl text-xs font-bold text-red-600 flex items-center gap-2 shadow-md">
                      <Trash2 className="w-4 h-4" />
                      Remove bookmark
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        // Watchlist empty state
        <div className="text-center py-16 px-4 bg-white rounded-2xl border border-gray-100 min-h-[340px] flex flex-col justify-center items-center">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-primary mb-4 shadow-inner border border-gray-100">
            <Bookmark className="w-8 h-8 opacity-40 text-primary" />
          </div>
          <h2 className="font-bold text-sm text-gray-900">Your campus watchlist is clear</h2>
          <p className="text-xs text-gray-500 max-w-xs mx-auto mt-1.5 leading-relaxed font-sans">
            You haven't bookmarked any listings yet, or your deleted items have cleared. Explore some gear!
          </p>
          <button
            onClick={() => onNavigateToTab("Home")}
            className="mt-6 px-6 py-3 bg-primary hover:bg-primary/95 text-white rounded-xl text-xs font-bold shadow-md shadow-primary/20 hover:shadow-lg transition-all active:scale-95"
          >
            Explore Campus Catalog
          </button>
        </div>
      )}
    </div>
  );
}
