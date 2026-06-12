import React, { useState, useMemo } from "react";
import { Home, MessageSquare, Plus, Bookmark, User, Menu, Search, Sparkles } from "lucide-react";
import HomeView from "./components/HomeView";
import DetailsView from "./components/DetailsView";
import MessagesView from "./components/MessagesView";
import SavedView from "./components/SavedView";
import ProfileView from "./components/ProfileView";
import SellView from "./components/SellView";
import { Listing, ActiveChat, Message } from "./types";
import { INITIAL_LISTINGS, INITIAL_CHATS, ALEX_ACTIVE_LISTINGS, ALEX_AVATAR, ALEX_HEADSHOT } from "./data";

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>("Home");
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  // Core Datasets State
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [chats, setChats] = useState<ActiveChat[]>(INITIAL_CHATS);
  const [myListings, setMyListings] = useState<Listing[]>(ALEX_ACTIVE_LISTINGS);

  // Search trigger inside application header
  const [showHeaderSearch, setShowHeaderSearch] = useState(false);

  // Aggregate counters
  const savedCount = useMemo(() => {
    // Count both initial standard saved listings and preset saved items in mock data
    return listings.filter((item) => item.isSaved || item.id.startsWith("saved_")).length;
  }, [listings]);

  // Synchronized watchlist bookmark toggle
  const handleToggleBookmark = (listingId: string) => {
    setListings((currentListings) =>
      currentListings.map((entity) => {
        if (entity.id === listingId) {
          return { ...entity, isSaved: !entity.isSaved };
        }
        return entity;
      })
    );

    // Sync state for the selected item if focused
    if (selectedListing && selectedListing.id === listingId) {
      setSelectedListing((currentSelected) => {
        if (currentSelected) {
          return { ...currentSelected, isSaved: !currentSelected.isSaved };
        }
        return null;
      });
    }
  };

  // Safe handler to initiate or resume chats
  const handleStartChat = (listing: Listing) => {
    const existingChat = chats.find(
      (c) => c.seller.id === listing.seller.id && c.listing.id === listing.id
    );

    if (existingChat) {
      // Resume existing chat
      setSelectedListing(null);
      setActiveTab("Chat");
      // Set active chatId toggler inside Chats console
      const renovatedChats = chats.map((c) => {
        if (c.id === existingChat.id) {
          return { ...c, unread: false };
        }
        return c;
      });
      setChats(renovatedChats);
    } else {
      // Establish new collegiate chat session
      const newChatId = `chat_${Date.now()}`;
      const firstMessage: Message = {
        id: `msg_first_${Date.now()}`,
        senderId: "alex_rivera",
        senderName: "Alex Rivera",
        senderAvatar: ALEX_HEADSHOT,
        text: `Hi ${listing.seller.name}! I saw your listing for the "${listing.title}". Is it still available?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true,
      };

      const newChatObj: ActiveChat = {
        id: newChatId,
        seller: listing.seller,
        listing: {
          id: listing.id,
          title: listing.title,
          thumbnail: listing.imageUrl,
          price: listing.price,
        },
        lastMessage: firstMessage.text,
        lastMessageTime: "Just now",
        messages: [firstMessage],
        unread: false,
        active: true,
      };

      setChats([newChatObj, ...chats]);
      setSelectedListing(null);
      setActiveTab("Chat");
    }
  };

  // Dynamic publisher injection
  const handlePublishListing = (newListing: Listing) => {
    // Inject into home catalog feed
    setListings([newListing, ...listings]);
    // Synchronize to profile active lists
    setMyListings([newListing, ...myListings]);
  };

  const handleSelectListing = (item: Listing) => {
    setSelectedListing(item);
  };

  const handleNavigateToTab = (tabName: string) => {
    setSelectedListing(null);
    setActiveTab(tabName);
  };

  // Header Title Resolver
  const headerTitle = useMemo(() => {
    if (selectedListing) return "Details";
    if (activeTab === "Saved") return "Saved Items";
    if (activeTab === "Chat") return "Messages";
    if (activeTab === "Sell") return "Sell Gear";
    if (activeTab === "Profile") return "My Profile";
    return "CampusMarket";
  }, [activeTab, selectedListing]);

  return (
    <div className="bg-[#f8f9ff] text-gray-900 font-sans min-h-screen pb-24 flex flex-col items-center">
      {/* Universal Sticky Top App Bar */}
      <header className="fixed top-0 w-full max-w-lg z-50 bg-white border-b border-gray-150 h-14 flex justify-between items-center px-4 shadow-[0_2px_10px_rgba(0,0,0,0.015)]">
        <div className="flex items-center gap-2">
          <Menu className="w-5 h-5 text-primary hover:text-primary-container cursor-pointer transition-colors active:scale-90" />
          <h1 className="font-extrabold text-[#0040e0] text-base tracking-tight select-none">
            {headerTitle}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {activeTab === "Home" && !selectedListing && (
            <div className="flex items-center text-primary text-[10px] font-extrabold uppercase bg-blue-50 border border-blue-100 rounded-lg px-2.5 py-1 tracking-wider gap-1 select-none font-sans">
              <Sparkles className="w-3.5 h-3.5 fill-blue-50" />
              <span>@edu Network</span>
            </div>
          )}

          {/* User tiny frame */}
          <div
            onClick={() => handleNavigateToTab("Profile")}
            className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary/20 ring-1 ring-white cursor-pointer select-none transition-transform hover:scale-105 active:scale-95"
          >
            <img src={ALEX_AVATAR} alt="My Headshot Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Main View Port Container */}
      <main className="w-full max-w-lg pt-18 px-4 flex-1">
        {selectedListing ? (
          <DetailsView
            listing={selectedListing}
            onBack={() => setSelectedListing(null)}
            onToggleBookmark={handleToggleBookmark}
            onStartChat={handleStartChat}
          />
        ) : (
          <>
            {activeTab === "Home" && (
              <HomeView
                listings={listings}
                onSelectListing={handleSelectListing}
                onToggleBookmark={handleToggleBookmark}
                onNavigateToTab={handleNavigateToTab}
              />
            )}
            {activeTab === "Chat" && (
              <MessagesView initialChats={chats} onUpdateChats={setChats} />
            )}
            {activeTab === "Sell" && (
              <SellView
                onPublishListing={handlePublishListing}
                onNavigateToTab={handleNavigateToTab}
              />
            )}
            {activeTab === "Saved" && (
              <SavedView
                listings={listings}
                onToggleBookmark={handleToggleBookmark}
                onSelectListing={handleSelectListing}
                onNavigateToTab={handleNavigateToTab}
                onStartChat={handleStartChat}
              />
            )}
            {activeTab === "Profile" && (
              <ProfileView
                myActiveListings={myListings}
                onSelectListing={handleSelectListing}
                savedCount={savedCount}
              />
            )}
          </>
        )}
      </main>

      {/* Persistent Dock Bottom Navigation Bar */}
      <nav className="fixed bottom-0 w-full max-w-lg z-50 bg-white border-t border-gray-150 flex justify-around items-center pt-2 pb-5 h-16 rounded-t-2xl shadow-[0_-4px_16px_rgba(0,0,0,0.035)]">
        {/* Home */}
        <button
          onClick={() => handleNavigateToTab("Home")}
          id="nav-tab-home"
          className={`flex flex-col items-center justify-center py-1 transition-all ${
            activeTab === "Home" && !selectedListing
              ? "text-primary scale-102"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <Home className="w-5 h-5" fill={activeTab === "Home" && !selectedListing ? "currentColor" : "none"} />
          <span className="text-[10px] font-sans font-bold mt-0.5 tracking-wider uppercase">Home</span>
        </button>

        {/* Chat */}
        <button
          onClick={() => handleNavigateToTab("Chat")}
          id="nav-tab-chat"
          className={`flex flex-col items-center justify-center py-1 transition-all relative ${
            activeTab === "Chat" && !selectedListing
              ? "text-primary scale-102"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <MessageSquare className="w-5 h-5" fill={activeTab === "Chat" && !selectedListing ? "currentColor" : "none"} />
          <span className="text-[10px] font-sans font-bold mt-0.5 tracking-wider uppercase">Chat</span>
          {chats.some((c) => c.unread) && (
            <span className="absolute top-0.5 right-2 w-2 h-2 bg-primary rounded-full border border-white" />
          )}
        </button>

        {/* FAB Style Sell Gear */}
        <button
          onClick={() => handleNavigateToTab("Sell")}
          id="nav-tab-sell"
          className="-mt-7 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30 transition-transform active:scale-90 hover:scale-105"
          title="List an item"
        >
          <Plus className="w-6 h-6 stroke-[3]" />
        </button>

        {/* Saved Watchlist */}
        <button
          onClick={() => handleNavigateToTab("Saved")}
          id="nav-tab-saved"
          className={`flex flex-col items-center justify-center py-1 transition-all relative ${
            activeTab === "Saved" && !selectedListing
              ? "text-primary scale-102"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <Bookmark className="w-5 h-5" fill={activeTab === "Saved" && !selectedListing ? "currentColor" : "none"} />
          <span className="text-[10px] font-sans font-bold mt-0.5 tracking-wider uppercase">Saved</span>
          {savedCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-rose-500 text-white text-[9px] font-bold h-4 min-w-4 px-1 rounded-full flex items-center justify-center font-sans">
              {savedCount}
            </span>
          )}
        </button>

        {/* Profile */}
        <button
          onClick={() => handleNavigateToTab("Profile")}
          id="nav-tab-profile"
          className={`flex flex-col items-center justify-center py-1 transition-all ${
            activeTab === "Profile" && !selectedListing
              ? "text-primary scale-102"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-sans font-bold mt-0.5 tracking-wider uppercase">Profile</span>
        </button>
      </nav>
    </div>
  );
}
