import React, { useState } from "react";
import { ArrowLeft, Share2, Bookmark, BadgeCheck, Clock, ShieldAlert, MapPin, Star, Sparkles, Send, Coins, ShieldCheck, Check } from "lucide-react";
import { Listing } from "../types";

interface DetailsViewProps {
  listing: Listing;
  onBack: () => void;
  onToggleBookmark: (listingId: string) => void;
  onStartChat: (listing: Listing) => void;
}

export default function DetailsView({
  listing,
  onBack,
  onToggleBookmark,
  onStartChat,
}: DetailsViewProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showShareNotification, setShowShareNotification] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerValue, setOfferValue] = useState(listing.price.toString());
  const [offerSuccess, setOfferSuccess] = useState(false);
  const [messageText, setMessageText] = useState("Hi! I'm interested in buying this. Is it still available?");

  const handleShare = () => {
    setShowShareNotification(true);
    setTimeout(() => setShowShareNotification(false), 2200);
  };

  const handleSendOffer = (e: React.FormEvent) => {
    e.preventDefault();
    setOfferSuccess(true);
    setTimeout(() => {
      setShowOfferModal(false);
      setOfferSuccess(false);
    }, 2500);
  };

  // Check currency
  const isINR = listing.imageUrl.includes(" saved_") || listing.price > 1000 || listing.id.includes("saved_") || listing.id.startsWith("alex_");
  const currencySymbol = isINR ? "₹" : "$";

  return (
    <div className="pb-24 animate-fade-in pr-px">
      {/* Detail Top Sub-Bar */}
      <div className="flex justify-between items-center bg-white p-3 border border-gray-100 rounded-xl mb-4">
        <button
          onClick={onBack}
          id="detail-back-button"
          className="flex items-center text-gray-700 hover:text-primary gap-1.5 transition-all text-xs font-semibold active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Catalog</span>
        </button>
        <div className="flex gap-2">
          <button
            onClick={handleShare}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 active:scale-95 transition-all"
            title="Share listing"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onToggleBookmark(listing.id)}
            className={`w-9 h-9 flex items-center justify-center rounded-lg active:scale-95 transition-all shadow-sm ${
              listing.isSaved
                ? "bg-rose-50 text-error hover:bg-rose-100"
                : "bg-gray-50 text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Bookmark
              className="w-4 h-4"
              fill={listing.isSaved ? "currentColor" : "none"}
            />
          </button>
        </div>
      </div>

      {showShareNotification && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-gray-900/95 backdrop-blur-md text-white text-xs px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Listing link copied to campus clipboard!</span>
        </div>
      )}

      {/* Main Listing Carousel */}
      <section className="relative w-full aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden shadow-sm border border-gray-100/50 mb-4">
        <img
          src={listing.images[activeImageIndex] || listing.imageUrl}
          alt={listing.title}
          className="w-full h-full object-cover"
        />

        {listing.images.length > 1 && (
          <div className="absolute inset-x-4 bottom-4 flex justify-between items-center pointer-events-none">
            {/* Counter */}
            <div className="bg-black/60 text-white px-2.5 py-1 rounded-full font-sans text-[10px] font-bold backdrop-blur-sm shadow-sm">
              {activeImageIndex + 1} / {listing.images.length}
            </div>

            {/* Micro Slider Selectors */}
            <div className="flex gap-1.5 pointer-events-auto">
              {listing.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full border border-white/60 transition-all ${
                    idx === activeImageIndex ? "bg-white scale-125" : "bg-black/40 hover:bg-black/60"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Product Details Header */}
      <section className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-4">
        <div className="flex justify-between items-center mb-4">
          <span className="px-3.5 py-1 rounded-full bg-primary/10 text-primary font-sans text-xs font-bold uppercase tracking-wider">
            {listing.category}
          </span>
          <div className="flex items-center text-emerald-600 font-bold text-xs gap-1">
            <ShieldCheck className="w-4 h-4 fill-emerald-50" />
            <span>Verified Listing</span>
          </div>
        </div>

        <h2 className="text-base md:text-lg font-bold text-gray-900 leading-snug mb-2">
          {listing.title}
        </h2>

        <div className="flex items-baseline gap-2 mb-4">
          <p className="text-2xl font-extrabold text-primary">
            {currencySymbol}
            {listing.price.toLocaleString()}
          </p>
          {listing.originalPrice && (
            <p className="text-gray-400 text-sm line-through decoration-1 opacity-70">
              {currencySymbol}
              {listing.originalPrice.toLocaleString()}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-4 py-3.5 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>
              Condition: <strong className="text-gray-900">{listing.condition}</strong>
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <Clock className="w-4 h-4 text-primary" />
            <span>
              Posted: <strong className="text-gray-900">{listing.postedTime}</strong>
            </span>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-4">
        <h3 className="text-sm font-bold text-gray-900 mb-2">Description</h3>
        <p className="text-xs text-gray-600 leading-relaxed font-sans mb-4">
          {listing.description}
        </p>

        {/* Pickup Location Widget */}
        <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
          <h4 className="text-[10px] uppercase font-bold text-primary tracking-widest mb-1.5">
            Suggested Pickup Area
          </h4>
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">{listing.pickupLocation}</p>
              <p className="text-[11px] text-gray-500 font-sans mt-0.5">{listing.pickupDetail}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Seller Information Section */}
      <section className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-gray-900">Seller Information</h3>
          <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md font-bold uppercase tracking-wider">
            Safe Partner
          </span>
        </div>

        <div className="flex items-center gap-4 p-3.5 rounded-xl bg-gray-50/70 border border-gray-100/60">
          <div className="relative">
            <img
              src={listing.seller.avatar}
              alt={listing.seller.name}
              className="w-14 h-14 rounded-full object-cover ring-2 ring-white shadow-sm"
            />
            {listing.seller.isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-primary text-white p-0.5 rounded-full border border-white">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-gray-900 truncate">
                {listing.seller.name}
              </h4>
              <div className="flex items-center text-amber-500 gap-0.5 shrink-0">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span className="text-xs font-extrabold">{listing.seller.rating}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mt-1 overflow-hidden">
              <span className="text-[10px] bg-secondary-container/25 text-on-secondary-container px-2 py-0.5 rounded font-bold uppercase tracking-wide">
                {listing.seller.level}
              </span>
              <span className="text-gray-400 text-xs">•</span>
              <span className="text-[11px] text-gray-500 truncate font-sans">
                {listing.seller.major}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Area Snippet */}
      <section className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <h3 className="text-sm font-bold text-gray-900 mb-2">Campus Map Grid</h3>
        <div className="w-full h-36 rounded-xl overflow-hidden relative border border-gray-100">
          <img
            alt="Campus Map Coordinates"
            className="w-full h-full object-cover grayscale opacity-50"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuIYpJPAqHFamXUKRxZV9N_WC16FEM7owRy3E2PIsQOzvdKWgLNcTb_DpczEDGfXrwbq7EiD7DyHyoxWU_rKc2elspTkswA5GfnOnX_4wlwTqqfMT76ISiSMK0RgZrm2P0PZthzARzVU55hInSAgQKfVmU1rvgEE6nx3l5fq4UEd-7dHlprOaNRpRh93p6EvqHvAc1MsKka08tsUxrTk2_Al-S8bGqg_vmNiK6lvi5ETP6PpYba1jXN9fsrISr7RIHwdJJEIlJOa4"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center animate-ping absolute duration-1000" />
            <div className="w-10 h-10 bg-primary/30 rounded-full flex items-center justify-center relative">
              <div className="w-4.5 h-4.5 bg-primary rounded-full shadow-[0_0_12px_rgba(0,64,224,0.6)] border-2 border-white"></div>
            </div>
          </div>
        </div>
        <p className="text-[10px] text-gray-400 text-center mt-2">
          Pulsing ring indicates dropoff safety coordinate within @edu boundaries
        </p>
      </section>

      {/* Sticky Bottom Segment */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 px-4 pt-3 pb-7 z-40 shadow-[0_-8px_20px_rgba(0,0,0,0.04)] rounded-t-2xl">
        <div className="max-w-md mx-auto flex gap-3">
          <button
            onClick={() => setShowOfferModal(true)}
            id="make-offer-btn"
            className="flex-1 h-12 rounded-xl border-2 border-primary text-primary hover:bg-primary/5 font-bold text-xs tracking-wide flex items-center justify-center gap-1.5 transition-all active:scale-95"
          >
            <Coins className="w-4 h-4 text-primary" />
            Make Offer
          </button>
          <button
            onClick={() => onStartChat(listing)}
            id="chat-seller-btn"
            className="flex-[1.5] h-12 rounded-xl bg-primary hover:bg-primary/95 text-white font-bold text-xs tracking-wide flex items-center justify-center gap-1.5 shadow-md shadow-primary/20 transition-all active:scale-95"
          >
            <Send className="w-4 h-4 text-white" />
            Chat with Seller
          </button>
        </div>
      </div>

      {/* Propose Offer Overlay modal */}
      {showOfferModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl border border-gray-100">
            {offerSuccess ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-4 animate-bounce">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h4 className="text-sm font-bold text-gray-900">Offer Proponed Successfully!</h4>
                <p className="text-xs text-gray-500 max-w-xs mx-auto mt-2 leading-relaxed">
                  We have proposed your offer of {currencySymbol}
                  {Number(offerValue).toLocaleString()} to {listing.seller.name}. Keep active on Chat tab!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendOffer}>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-on-surface">Propose Custom Offer</h3>
                  <button
                    type="button"
                    onClick={() => setShowOfferModal(false)}
                    className="text-gray-400 hover:text-gray-600 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                </div>

                <div className="mb-4">
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1.5">
                    Propose Price ({currencySymbol})
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-extrabold text-gray-600">
                      {currencySymbol}
                    </span>
                    <input
                      type="number"
                      required
                      min="1"
                      className="w-full pl-7 pr-3 h-11 bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary rounded-lg text-sm text-gray-800 font-extrabold"
                      value={offerValue}
                      onChange={(e) => setOfferValue(e.target.value)}
                    />
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">
                    Original asking price: {currencySymbol}
                    {listing.price.toLocaleString()}
                  </p>
                </div>

                <div className="mb-5">
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1.5">
                    Proposals Message
                  </label>
                  <textarea
                    rows={2}
                    className="w-full text-xs text-gray-700 bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary rounded-lg p-2.5 font-sans"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/95 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <Coins className="w-4 h-4 text-white" />
                  Submit Proposal
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
