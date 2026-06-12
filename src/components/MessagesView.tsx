import React, { useState, useMemo, useEffect, useRef } from "react";
import { Search, Send, ArrowLeft, Check, CheckCheck, Smile, HelpCircle, UserCheck } from "lucide-react";
import { ActiveChat, Message } from "../types";
import { ALEX_HEADSHOT } from "../data";

interface MessagesProps {
  initialChats: ActiveChat[];
  onUpdateChats: (updated: ActiveChat[]) => void;
}

export default function MessagesView({ initialChats, onUpdateChats }: MessagesProps) {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [typedMessage, setTypedMessage] = useState("");
  
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Filter list of conversations
  const filteredChats = useMemo(() => {
    return initialChats.filter((chat) => {
      const matchName = chat.seller.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchItem = chat.listing.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchName || matchItem;
    });
  }, [initialChats, searchQuery]);

  // Find currently active chat
  const currentChat = useMemo(() => {
    return initialChats.find((chat) => chat.id === selectedChatId) || null;
  }, [initialChats, selectedChatId]);

  // Mark unread as read when entering discussion
  useEffect(() => {
    if (selectedChatId) {
      const updated = initialChats.map((c) => {
        if (c.id === selectedChatId) {
          return { ...c, unread: false };
        }
        return c;
      });
      // Compare and update parent if different
      const hasUnread = initialChats.some(c => c.id === selectedChatId && c.unread);
      if (hasUnread) {
        onUpdateChats(updated);
      }
    }
  }, [selectedChatId, initialChats, onUpdateChats]);

  // Scroll to bottom of current discussion
  useEffect(() => {
    if (currentChat && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentChat?.messages]);

  // Simulating typical collegiate responses
  const triggerAutoReply = (chatId: string) => {
    setTimeout(() => {
      const chatObj = initialChats.find(c => c.id === chatId);
      if (!chatObj) return;

      const responsesPool = [
        "Sounds like a great deal! Let's arrange down at the Student Union North Lobby.",
        "Perfect! Just checked, paper charger is definitely in the box. See you there!",
        "Yes, I'm online! I'll be in class until 3 PM but can meet anytime right after.",
        "Great, I will reserve the item. Cash or digital payment is fine with me.",
        "Thanks so much. Let's touch base tomorrow morning to finalize coordinates."
      ];
      
      const randomMsg = responsesPool[Math.floor(Math.random() * responsesPool.length)];

      const newReply: Message = {
        id: `auto_${Date.now()}`,
        senderId: chatObj.seller.id,
        senderName: chatObj.seller.name,
        senderAvatar: chatObj.seller.avatar,
        text: randomMsg,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: false
      };

      const revisedChats = initialChats.map((c) => {
        if (c.id === chatId) {
          return {
            ...c,
            lastMessage: randomMsg,
            lastMessageTime: "Just now",
            unread: chatId !== selectedChatId, // Unread if user backed out
            messages: [...c.messages, newReply]
          };
        }
        return c;
      });

      onUpdateChats(revisedChats);
    }, 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || !currentChat) return;

    const newMsg: Message = {
      id: `usr_${Date.now()}`,
      senderId: "alex_rivera",
      senderName: "Alex Rivera",
      senderAvatar: ALEX_HEADSHOT,
      text: typedMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    const currentText = typedMessage.trim();
    setTypedMessage("");

    const revisedChats = initialChats.map((c) => {
      if (c.id === currentChat.id) {
        return {
          ...c,
          lastMessage: currentText,
          lastMessageTime: "Just now",
          messages: [...c.messages, newMsg]
        };
      }
      return c;
    });

    onUpdateChats(revisedChats);

    // Call simulated auto-replies
    triggerAutoReply(currentChat.id);
  };

  const activeHeaderStyle = currentChat?.listing.title.startsWith("Calculus") || currentChat?.listing.price && currentChat.listing.price > 1000;
  const currSymbol = activeHeaderStyle ? "₹" : "$";

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in pr-px">
      {!currentChat ? (
        // Chat list View
        <div className="flex-1 flex flex-col min-h-0 bg-white rounded-2xl border border-gray-100 p-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900 tracking-tight">Messages</h2>
              <p className="text-xs text-gray-500 mt-0.5">Inbox sync over college network</p>
            </div>
            {initialChats.some((c) => c.unread) && (
              <span className="bg-primary hover:bg-primary/95 text-white font-sans text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm animate-pulse">
                Unread Action
              </span>
            )}
          </div>

          {/* Search bar inside chats */}
          <div className="relative group mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 outline-none text-xs rounded-xl py-2.5 pl-10 pr-4 text-gray-800 placeholder-gray-400 transition-all focus:bg-white focus:ring-1 focus:ring-primary"
              placeholder="Search conversations..."
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1 select-none">
            {/* Active chats */}
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setSelectedChatId(chat.id)}
                className={`p-3.5 rounded-xl flex gap-3 items-center hover:bg-gray-50 transition-colors cursor-pointer group active:scale-[0.99] border ${
                  chat.unread
                    ? "bg-blue-50/40 border-blue-100"
                    : "bg-white border-gray-100"
                }`}
              >
                <div className="relative shrink-0">
                  <img
                    src={chat.seller.avatar}
                    alt={chat.seller.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {chat.seller.isVerified && (
                    <div className="absolute -bottom-1 -right-1 bg-primary text-white rounded-full p-0.5 border border-white">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <h3 className="font-bold text-xs text-gray-900 group-hover:text-primary transition-colors truncate">
                      {chat.seller.name}
                    </h3>
                    <span className="text-gray-400 text-[10px] font-medium whitespace-nowrap">
                      {chat.lastMessageTime}
                    </span>
                  </div>

                  <p className="text-[11px] font-bold text-primary truncate mb-0.5">
                    {chat.listing.title}
                  </p>
                  <p className={`text-xs truncate leading-snug ${chat.unread ? "text-gray-900 font-extrabold" : "text-gray-500 font-medium"}`}>
                    {chat.lastMessage}
                  </p>
                </div>

                {chat.unread && (
                  <div className="w-2.5 h-2.5 bg-primary rounded-full shrink-0 animate-bounce" />
                )}
              </div>
            ))}

            {filteredChats.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <p className="text-xs">No conversations matching '{searchQuery}' found.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        // Specific conversation discussion
        <div className="flex-1 flex flex-col min-h-0 bg-white rounded-2xl border border-gray-100 relative overflow-hidden">
          {/* Active Chat Header */}
          <div className="px-4 py-3.5 bg-gray-50/80 backdrop-blur-md border-b border-gray-100 flex items-center gap-3 shrink-0">
            <button
              onClick={() => setSelectedChatId(null)}
              className="text-gray-500 hover:text-primary p-1 rounded-full hover:bg-gray-100 transition-colors active:scale-90"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <img
              src={currentChat.seller.avatar}
              alt={currentChat.seller.name}
              className="w-10 h-10 rounded-full object-cover border border-white shadow-sm"
            />

            <div className="flex-1 min-w-0 leading-tight">
              <h3 className="font-bold text-xs text-gray-900 truncate flex items-center gap-1">
                {currentChat.seller.name}
                <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded uppercase font-extrabold scale-90 tracking-wide font-sans">
                  EDU
                </span>
              </h3>
              <p className="text-[11px] text-gray-500 truncate mt-0.5 font-medium leading-none">
                Ref: {currentChat.listing.title} ({currSymbol}
                {currentChat.listing.price.toLocaleString()})
              </p>
            </div>
          </div>

          {/* Message Streams */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-gray-50/30">
            <div className="text-center py-2">
              <span className="bg-orange-50 text-orange-800 border border-orange-100 rounded-lg text-[9px] font-sans font-bold py-1 px-3 tracking-wide">
                Dropoff coordinates must occupy verified university public zones
              </span>
            </div>

            {currentChat.messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 max-w-[85%] ${
                  m.isMe ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {!m.isMe && (
                  <img
                    src={m.senderAvatar}
                    alt={m.senderName}
                    className="w-8 h-8 rounded-full object-cover shrink-0 self-end border border-gray-100"
                  />
                )}
                <div className="flex flex-col">
                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed font-sans ${
                      m.isMe
                        ? "bg-primary text-white rounded-br-none shadow-sm"
                        : "bg-white border border-gray-100 text-gray-800 rounded-bl-none shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                    }`}
                  >
                    {m.text}
                  </div>
                  <span
                    className={`text-[9px] text-gray-400 font-semibold tracking-wide font-sans mt-1 ${
                      m.isMe ? "text-right mr-1.5" : "text-left ml-1.5"
                    }`}
                  >
                    {m.timestamp}
                    {m.isMe && (
                      <span className="text-primary ml-1 font-bold">
                        Read
                      </span>
                    )}
                  </span>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Inboxes typing form */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-white border-t border-gray-100 flex items-center gap-2.5 shrink-0"
          >
            <input
              type="text"
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              placeholder="Write secure message..."
              className="flex-1 bg-gray-50 border border-gray-100 focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white text-xs rounded-xl h-11 px-4 text-gray-800"
            />
            <button
              type="submit"
              disabled={!typedMessage.trim()}
              className="w-11 h-11 rounded-xl bg-primary hover:bg-primary/95 text-white flex items-center justify-center transition-all active:scale-90 disabled:opacity-40 disabled:pointer-events-none shadow-sm shrink-0"
            >
              <Send className="w-4 h-4 fill-white" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
