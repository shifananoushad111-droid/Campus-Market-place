export interface Seller {
  id: string;
  name: string;
  avatar: string;
  level: string; // e.g. "Verified Junior", "Verified Senior"
  major: string; // e.g. "Computer Science"
  email: string; // e.g. "a.rivera@university.edu"
  rating: number; // e.g. 4.9
  reviewsCount: number; // e.g. 24
  isVerified: boolean;
}

export interface Listing {
  id: string;
  title: string;
  category: string; // "Textbooks" | "Tech" | "Housing" | "Bikes" | "Study Materials" | "Furnishing"
  price: number;
  originalPrice?: number;
  condition: string; // "Like New" | "New" | "Good" | "Fair"
  postedTime: string; // "2h ago", etc.
  description: string;
  imageUrl: string;
  images: string[];
  pickupLocation: string;
  pickupDetail: string;
  seller: Seller;
  views: number;
  isSaved: boolean;
  isSold?: boolean;
  priceDropAccent?: string; // description of price drop or empty
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}

export interface ActiveChat {
  id: string;
  seller: Seller;
  listing: {
    id: string;
    title: string;
    thumbnail: string;
    price: number;
  };
  lastMessage: string;
  lastMessageTime: string;
  messages: Message[];
  unread: boolean;
  active: boolean;
}

export interface RoommateCandidate {
  id: string;
  name: string;
  avatar: string;
  major: string;
  matchPercentage: number;
  lifestyleTags: string[];
  bio: string;
}
