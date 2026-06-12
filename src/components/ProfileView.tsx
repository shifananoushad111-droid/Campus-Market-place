import React, { useState } from "react";
import { User, Eye, ShieldCheck, Bell, LogOut, Mail, Users, ArrowRight, UserPlus, CheckCircle2, ChevronRight, X, Heart, Star, Sparkles } from "lucide-react";
import { Listing, RoommateCandidate } from "../types";
import { ROOMMATE_CANDIDATES, SELLER_ALEX } from "../data";

interface ProfileProps {
  myActiveListings: Listing[];
  onSelectListing: (listing: Listing) => void;
  savedCount: number;
}

export default function ProfileView({
  myActiveListings,
  onSelectListing,
  savedCount,
}: ProfileProps) {
  const [selectedCandidate, setSelectedCandidate] = useState<RoommateCandidate | null>(null);
  const [showRoommateModal, setShowRoommateModal] = useState(false);
  const [signoutModal, setSignoutModal] = useState(false);

  return (
    <div className="space-y-6 pb-12 animate-fade-in pr-px">
      {/* Profile Header Block */}
      <section className="flex flex-col items-center text-center space-y-3">
        <div className="relative">
          <div className="w-24 h-24 rounded-full ring-4 ring-white shadow-md overflow-hidden bg-white">
            <img
              alt="Alex Rivera Portrait"
              className="w-full h-full object-cover"
              src={SELLER_ALEX.avatar}
            />
          </div>
          <div className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1.5 border-2 border-white shadow-sm">
            <CheckCircle2 className="w-4 h-4 fill-white text-primary stroke-[3]" />
          </div>
        </div>

        <div className="space-y-1">
          <h2 className="text-base font-bold text-gray-900 tracking-tight">{SELLER_ALEX.name}</h2>
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-[10px] bg-secondary-container/20 text-on-secondary-container px-2.5 py-0.5 rounded-full border border-secondary/15 font-bold uppercase tracking-wider">
              {SELLER_ALEX.level}
            </span>
            <span aria-hidden="true" className="text-gray-300 text-xs">•</span>
            <span className="text-xs font-semibold text-gray-500 font-sans">{SELLER_ALEX.major}</span>
          </div>
        </div>

        {/* Account domain verification block */}
        <div className="w-full bg-[#f0f4ff] border border-blue-100 rounded-xl p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-primary shadow-sm border border-blue-50/50">
              <Mail className="w-4.5 h-4.5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none mb-1">
                University Email Address
              </p>
              <p className="text-xs font-bold text-gray-900">{SELLER_ALEX.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-primary text-white px-2 py-1 rounded-lg">
            <CheckCircle2 className="w-3.5 h-3.5 fill-white text-primary" />
            <span className="text-[10px] font-bold font-sans">Verified</span>
          </div>
        </div>
      </section>

      {/* Bento Layout counters & promotions */}
      <div className="grid grid-cols-2 gap-4">
        {/* Roommate matching card */}
        <div className="col-span-2 bg-gradient-to-br from-indigo-600 via-primary to-blue-700 text-white rounded-xl p-5 shadow-sm relative overflow-hidden flex flex-col justify-between">
          {/* Decorative spheres */}
          <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -left-6 -top-6 w-20 h-20 bg-blue-500/20 rounded-full blur-xl" />

          <div className="relative z-15">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-200" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-blue-100 font-sans">
                  Roommate Matching
                </h3>
              </div>
              <span className="bg-white/25 active:bg-white/30 text-white text-[9px] uppercase tracking-widest font-extrabold px-2 py-0.5 rounded border border-white/20">
                Active Search
              </span>
            </div>

            <p className="text-xs text-white/90 font-sans pr-12 leading-relaxed">
              We indexed <strong className="underline underline-offset-2">24 active students</strong> who match your clean research and study habits!
            </p>
          </div>

          <button
            onClick={() => setShowRoommateModal(true)}
            className="mt-4 w-full py-2.5 bg-white text-primary hover:bg-white/95 text-xs font-bold rounded-xl shadow-md active:scale-95 transition-transform flex items-center justify-center gap-1.5 select-none relative z-15"
          >
            <span>Explore Matches</span>
            <ArrowRight className="w-4 h-4 text-primary" />
          </button>
        </div>

        {/* Counter selling */}
        <div className="col-span-1 bg-white border border-gray-100 rounded-xl p-4 flex flex-col justify-between shadow-xs">
          <div>
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-primary mb-2">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-2xl font-extrabold text-gray-900 leading-none">
              {myActiveListings.length}
            </span>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans mt-1">
              Active Listings
            </p>
          </div>
          <p className="text-[11px] text-gray-500 mt-3">Items you post</p>
        </div>

        {/* Counter saved */}
        <div className="col-span-1 bg-white border border-gray-100 rounded-xl p-4 flex flex-col justify-between shadow-xs">
          <div>
            <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 mb-2">
              <Heart className="w-4 h-4 fill-rose-50" />
            </div>
            <span className="text-2xl font-extrabold text-gray-900 leading-none">
              {savedCount}
            </span>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans mt-1">
              Saved watchlist
            </p>
          </div>
          <p className="text-[11px] text-gray-500 mt-3">Watching prices</p>
        </div>
      </div>

      {/* Horizontal listings view history */}
      <section className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest font-sans">
            Manage Listings
          </h3>
          <span className="text-[10px] text-gray-400 font-semibold font-sans">Synced Live</span>
        </div>

        <div className="flex overflow-x-auto gap-4 scrollbar-none py-1 -mx-4 px-4">
          {myActiveListings.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectListing(item)}
              className="min-w-[150px] w-[150px] flex-shrink-0 bg-white rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.02)] border border-gray-150 overflow-hidden group cursor-pointer transition-all active:scale-95"
            >
              <div className="h-24 w-full relative">
                <img
                  alt={item.title}
                  className="w-full h-full object-cover"
                  src={item.imageUrl}
                />
                <span className="absolute bottom-2 left-2 bg-primary/95 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-md backdrop-blur-xs">
                  ₹{item.price.toLocaleString()}
                </span>
              </div>
              <div className="p-2.5">
                <p className="text-[11px] font-semibold text-gray-900 truncate">
                  {item.title}
                </p>
                <p className="text-[10px] text-gray-400 flex items-center gap-1 font-sans font-medium mt-0.5">
                  <Eye className="w-3 h-3 text-gray-300 shrink-0" />
                  <span>{item.views} views</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Checklist */}
      <section className="bg-white border border-gray-100 rounded-xl overflow-hidden divide-y divide-gray-100 shadow-xs">
        <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors text-left font-sans">
          <div className="flex items-center gap-3">
            <User className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="text-xs font-bold text-gray-800">Account Settings</span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </button>

        <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors text-left font-sans">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="text-xs font-bold text-gray-800">Privacy &amp; Verification</span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </button>

        <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors text-left font-sans">
          <div className="flex items-center gap-3">
            <Bell className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="text-xs font-bold text-gray-800">Notifications Settings</span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </button>

        <button
          onClick={() => setSignoutModal(true)}
          className="w-full p-4 flex items-center justify-between hover:bg-red-50/40 transition-colors text-left font-sans text-red-500"
        >
          <div className="flex items-center gap-3">
            <LogOut className="w-4 h-4 text-red-400 shrink-0" />
            <span className="text-xs font-bold">Sign Out</span>
          </div>
        </button>
      </section>

      {/* Roommate Portal Overlay Matching Modal */}
      {showRoommateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-gray-150 flex flex-col h-[460px]">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100 shrink-0">
              <div className="flex items-center gap-1.5">
                <Users className="w-4.5 h-4.5 text-primary" />
                <h3 className="font-bold text-xs text-gray-900">Roommate Matching Portal</h3>
              </div>
              <button
                onClick={() => {
                  setShowRoommateModal(false);
                  setSelectedCandidate(null);
                }}
                className="text-gray-400 hover:text-gray-600 active:scale-90"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List candidates */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 scrollbar-none">
              {!selectedCandidate ? (
                <>
                  <p className="text-[11px] text-gray-500 font-sans leading-relaxed mb-1">
                    Based on your Computer Science major and Quiet Study preference tags, we matching you with:
                  </p>
                  {ROOMMATE_CANDIDATES.map((candidate) => (
                    <div
                      key={candidate.id}
                      onClick={() => setSelectedCandidate(candidate)}
                      className="p-3 bg-gray-50 hover:bg-primary/5 hover:border-primary/30 border border-gray-100 rounded-xl flex items-center gap-3 cursor-pointer active:scale-98 transition-all"
                    >
                      <img
                        src={candidate.avatar}
                        alt={candidate.name}
                        className="w-11 h-11 rounded-full object-cover border border-white"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                          <h4 className="text-xs font-bold text-gray-900 truncate">
                            {candidate.name}
                          </h4>
                          <span className="text-[10px] bg-primary text-white font-extrabold px-1.5 py-0.2 rounded-lg">
                            {candidate.matchPercentage}%
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500 truncate mt-0.5">
                          {candidate.major}
                        </p>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div className="space-y-3 animate-fade-in font-sans">
                  <button
                    onClick={() => setSelectedCandidate(null)}
                    className="text-[10px] text-primary font-bold hover:underline mb-1"
                  >
                    &larr; Back to matches list
                  </button>
                  <div className="flex items-center gap-3 bg-primary/5 p-3 rounded-xl">
                    <img
                      src={selectedCandidate.avatar}
                      alt={selectedCandidate.name}
                      className="w-12 h-12 rounded-full object-cover border border-white"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-gray-900">
                        {selectedCandidate.name}
                      </h4>
                      <p className="text-[10px] text-gray-500">{selectedCandidate.major}</p>
                      <p className="text-[10px] font-bold text-primary mt-0.5">
                        {selectedCandidate.matchPercentage}% Lifestyle Match
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h5 className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                      Bio
                    </h5>
                    <p className="text-xs text-gray-700 leading-relaxed bg-gray-50 p-2.5 rounded-lg font-normal">
                      {selectedCandidate.bio}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h5 className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                      Shared Preference Tags
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedCandidate.lifestyleTags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-purple-100 text-purple-800 text-[9px] font-bold px-2 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      alert(`Message request proposal initiated with ${selectedCandidate.name}! They will appear on your messages tab shortly.`);
                      setShowRoommateModal(false);
                      setSelectedCandidate(null);
                    }}
                    className="w-full py-2.5 bg-primary text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-1"
                  >
                    <UserPlus className="w-4 h-4 text-white" />
                    Connect securely
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Signout dialog widget */}
      {signoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-xs w-full p-5 text-center shadow-xl border border-gray-100">
            <h4 className="text-sm font-bold text-gray-900 mb-2">Signing Out?</h4>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed mb-4">
              You will need your official @edu email keys to log back into CampusMarket. Proceed?
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setSignoutModal(false)}
                className="flex-1 py-2 bg-gray-100 hover:bg-gray-250 text-gray-700 text-xs font-bold rounded-lg transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert("Signed out! Resetting local cache. Reloading standard session.");
                  window.location.reload();
                }}
                className="flex-1 py-1 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition-all"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
