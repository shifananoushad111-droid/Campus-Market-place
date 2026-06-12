import { Listing, Seller, ActiveChat, RoommateCandidate } from "./types";

// Premium Avatars
export const ALEX_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuCOdawcneeRDhylifJeVXB50zVVyhod426LU6kShrxjBBSxqQ71L1bM8zINDZxzFE443mb1lgIStMJ1yeDvFaga1KqX06LrFaoXfbdOy6hy8NwL0Zq87nQCAGQTBNHJldHroxeJ9XSOJPKNNkvIgp3xsbNwRSdXtG_OEyiaG5NtZLt7pOeGN9UN3QrVRUtEGJtZo5qoWz67h0UdY561W6l7lkMzYDHnzJUT9xEzlemXtiHLWWRsJ4p0KHNJBxknLTM7EbcwiFIot4M";
export const ALEX_HEADSHOT = "https://lh3.googleusercontent.com/aida-public/AB6AXuAIkKqn0Z9Yxj0BKr09l9NJ9H6uGw2e_PLQJJF1BnsJOGoxQw5RrynixJjmqbFusJbHF8Kcsn7Mn4LFPUJEnpzAWb7IFISnh6MYfx2f5grhyqokITMla0ttIyymjX90lt_zwcWHiZdg4WFS83z1KNYKxuT9dBH2h68DqwilxzLud_s8s05yi5MT5Zhh_lNpWlnwxmmXcLbIoY6EoTeUmlmRvsGgnN6kyPkOQQeqvE6Q_ANCQHMEKxW7DcxfY-vquyI8yobOTQqvFxA";
export const JORDAN_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuAjcIalRdNzJQo821fDJMKE9dlLtbOMYSrJEvL4JyMZlx2Wsw9sQHjz6hihTCeRkScIMztaP01FeCRCUhUOhbVdxkDlX-Iezs4h-uuorwtQOBYFwQfP9WPWyQ8jbWdaJXboZ0eYG_7pPdT5jwUIVanwVjCvSSFUdBauVuD1auvbrMxMXTtawIdzE8rsIY8kg5Eqo4qVJMIM-XH0GnzDV2B-nJjAv039ScXO99AVfQkkyz2eQI8QxTEVBS1lWufGJLLB3CRonFQn110";
export const SOPHIA_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuD9W5ALL-0IYvg_zceUNCbFmRwaMP4qqzWXGjEmbtfOBCbMqPVBkFj4HChm1lFu-l0auOWfn5Oqep3QEmzzBIoJ00azJhKjnc9vPySfN58WQbqVfd5JdN0gnPTIFBYz87eDB6iD5kz_tDIjOODSeFpoCDGQHZXepiaP1P387q81g4-0084zx3wwAktXEdXYZQ1pdCag_CZWXP8-gSac4wsvQMxpXDYS8cOUaLRHTYdU-HRFl2yIDGJbdky9ek6Nd1KJPQ29HvZ-hck";
export const MARCUS_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuBuSwv44Dq4UrMKvNP30LFRMKrkn_EOSsFYkZDEzZuQHOG0xoprTfzNuzg50NpJ4blbjBRJ2Nvf9Y3Ccmrh1OWYkA5G1jn0oX_WNwkJnnswQ-1c7_jKl_su2ELwU-XSAimK9tw3jDKA2JDo4esMqSyON72vq8Ze5qChNgFQfIdT-dWKYjW5J-b1nP-GzbHl8-djp5MWRLTbDgglJYulgGIPajlGlZ7fAfDY3BEsv8ojDoVTD2pGOoGNZ44LKXBSvrHUYRqZ3uv7Fdk";
export const ELENA_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuBisGOuf24UcoBiaYuyE2MxPvVWQ6FkVQocO2_olMA6t70_9c6CA-81PIB3YkO45_KiQn6jGHXxhASOdAvBhAZUmZCavC_d35Vb38XUMJuzfOV6wEWKFEF5ZNPiEpGC_2JlXUNA_-13aH1_M1ojE07bP1BcU6AgTCQ-uzOPOEvnKuq6p0I-Tve3VXp1p5ngsxZdEuPGR9aZdH2hgCdqjUj7Jf61VY50Dw7MVaFh93-c5jIqyzsiAtNHCALuSHIYRl4c5solAtaC61c";
export const LIAM_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuBLjlMOq-WPNpwgS62xFE3fkAXut223KqxH45jKDrTxh-odjiPDp9N3pkdnnxQckcmGX67pPTRwZ_Y6OlGk4NpR25AieD3HCHmKNVg7fJ-KmUVt-Tr0MRoTjzsJwqzGYHE_5OAcZaVbOL9spGB2b7De1UmL1I9UGJP34d9yXJVamDTTBs_nxfvDVagSqq8kts42VlS0K3y5JhoYmD_SFAIApWbcpopZ9ZpSkSYIV63FPhUe_lea0iSjaVBlD4nlYjZjcBZasjASe6s";

// Sellers mapping
export const SELLER_ALEX: Seller = {
  id: "alex_rivera",
  name: "Alex Rivera",
  avatar: ALEX_AVATAR,
  level: "Verified Junior",
  major: "Computer Science",
  email: "a.rivera@university.edu",
  rating: 4.9,
  reviewsCount: 24,
  isVerified: true,
};

export const SELLER_SOPHIA: Seller = {
  id: "sophia_chen",
  name: "Sophia Chen",
  avatar: SOPHIA_AVATAR,
  level: "Verified Sophomore",
  major: "Psychology",
  email: "s.chen@university.edu",
  rating: 4.8,
  reviewsCount: 19,
  isVerified: true,
};

export const SELLER_JORDAN: Seller = {
  id: "jordan_miller",
  name: "Jordan Miller",
  avatar: JORDAN_AVATAR,
  level: "Verified Senior",
  major: "Engineering",
  email: "j.miller6@university.edu",
  rating: 4.7,
  reviewsCount: 31,
  isVerified: true,
};

export const SELLER_RAHUL: Seller = {
  id: "rahul_m",
  name: "Rahul M.",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaOEv3xjILxtEWwA484EdmqTfY_Y_GvWD_sCdKsbYJqvbFpyUrQWkQjqJbdRQNnbgDT6_IkCKA-bqkLC0ju8LVmC_ZW5tWZcZkeXEw5Vct7F7HoaPvOZ_6Tk3K5JX3AmvcGJIZHcMbIkTVd8PixyGAN363DIJMXAKIWtcNRQ_kYdZ4wM2efPgY2v3p5gKn0si0Nhzv0-665eNIjPC3ZHQoXXYUs9L7_7d_C0qsE_Mg7s7x-1YXnmunGTzRISh-m09CYNaIGruW2-Q",
  level: "Verified Graduate",
  major: "Chemistry",
  email: "r.mishra@university.edu",
  rating: 4.9,
  reviewsCount: 15,
  isVerified: true,
};

export const SELLER_ANANYA: Seller = {
  id: "ananya_s",
  name: "Ananya S.",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9W5ALL-0IYvg_zceUNCbFmRwaMP4qqzWXGjEmbtfOBCbMqPVBkFj4HChm1lFu-l0auOWfn5Oqep3QEmzzBIoJ00azJhKjnc9vPySfN58WQbqVfd5JdN0gnPTIFBYz87eDB6iD5kz_tDIjOODSeFpoCDGQHZXepiaP1P387q81g4-0084zx3wwAktXEdXYZQ1pdCag_CZWXP8-gSac4wsvQMxpXDYS8cOUaLRHTYdU-HRFl2yIDGJbdky9ek6Nd1KJPQ29HvZ-hck",
  level: "Verified Junior",
  major: "Informatics & Computing",
  email: "a.sharma@university.edu",
  rating: 4.8,
  reviewsCount: 22,
  isVerified: true,
};

export const SELLER_MARCUS: Seller = {
  id: "marcus_wright",
  name: "Marcus Wright",
  avatar: MARCUS_AVATAR,
  level: "Verified Junior",
  major: "Business Administration",
  email: "m.wright@university.edu",
  rating: 4.6,
  reviewsCount: 12,
  isVerified: true,
};

export const SELLER_ISHAAN: Seller = {
  id: "ishaan_k",
  name: "Ishaan K.",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBisGOuf24UcoBiaYuyE2MxPvVWQ6FkVQocO2_olMA6t70_9c6CA-81PIB3YkO45_KiQn6jGHXxhASOdAvBhAZUmZCavC_d35Vb38XUMJuzfOV6wEWKFEF5ZNPiEpGC_2JlXUNA_-13aH1_M1ojE07bP1BcU6AgTCQ-uzOPOEvnKuq6p0I-Tve3VXp1p5ngsxZdEuPGR9aZdH2hgCdqjUj7Jf61VY50Dw7MVaFh93-c5jIqyzsiAtNHCALuSHIYRl4c5solAtaC61c",
  level: "Verified Sophomore",
  major: "Economics",
  email: "i.kapoor@university.edu",
  rating: 4.9,
  reviewsCount: 18,
  isVerified: true,
};

// Initial Listings
export const INITIAL_LISTINGS: Listing[] = [
  {
    id: "algorithms_textbook",
    title: "Algorithms and Data Structures: A Comprehensive Guide",
    category: "Textbooks",
    price: 45,
    condition: "Like New",
    postedTime: "2h ago",
    description: "Selling my Algorithms textbook from last semester. No highlighting or markings inside. I kept it in a smoke-free environment. Essential for CS201 and CS302 courses.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9HC-sZvsdzMwXdMVhr0pZ6DZJEJpWzpjkjA3DyrhtroJTp_vrnOK7fkmrdxOGKu2WWoqlOtrj5oMISeuImh8HOfaSnx8ppZVazXP9y0UGWPtv49aZSqitqhS4YhxvYMrdoAraC1mVriQ-a936WvdgZ0ulYLHe0Wx1qqAja9iLbjH6uAgjzrmFn9g_Odebux0ZRPU-1e0srWmrcTI1CMq2hQ5aZhNo8bZos_ctUHHDuse1z5tMBU1sd2BMLBBQgOdTMneUn2uGyhA",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC9HC-sZvsdzMwXdMVhr0pZ6DZJEJpWzpjkjA3DyrhtroJTp_vrnOK7fkmrdxOGKu2WWoqlOtrj5oMISeuImh8HOfaSnx8ppZVazXP9y0UGWPtv49aZSqitqhS4YhxvYMrdoAraC1mVriQ-a936WvdgZ0ulYLHe0Wx1qqAja9iLbjH6uAgjzrmFn9g_Odebux0ZRPU-1e0srWmrcTI1CMq2hQ5aZhNo8bZos_ctUHHDuse1z5tMBU1sd2BMLBBQgOdTMneUn2uGyhA",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD4_BD2IWGBiOOkRVKNcJwxVnATFjEC5vhVOz5y8v2inY73_09j75KjDvMw2L5N9X2r1632PsdFSBK_olqlPehf219Fv7yII-DCkhSQ5r5nQdZr2dqSRTqV-xKm0K3XHyUPfhF639CB9uC2Jx56E2b89P8tj5v9mtQpcW608Z4XS6oSq0oCWySIY_PBIX7WSl2vAdnzVX6U1c0WwrF-bnKb3B2qtQ6dq8dP-e-oKNWiVDwvcjfXVkbh1m-MuRwzO6wsd1KgJ602XQc"
    ],
    pickupLocation: "Student Union North Lobby",
    pickupDetail: "Usually available weekdays after 3:00 PM",
    seller: SELLER_ALEX,
    views: 84,
    isSaved: true
  },
  {
    id: "organic_chemistry",
    title: "Organic Chemistry 7th Ed",
    category: "Textbooks",
    price: 45,
    condition: "Good",
    postedTime: "2h ago",
    description: "A clean, studio shot Organic Chemistry textbook. There are slight usage marks on the front cover but structurally perfect and legible. Perfect companion for university Organic Chemistry courses.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWZg46oYgaof_Z8NzIi4qK-htlZBC-hCliTAPWrPprulsGkrt3Zbv8IfxJi8A4Cj_uTGRxt9jLG8UYYyZPcLcueobpbUeTJs1fch8yw-hwnw1-VK-kC-yBOnPY2c6ipn2WWs2MPUICYX3kVQ0-t_UpzWe3ygvCKB3odM4iR2TdVS6y6TW6UaleDsgs_rbaNksmdGl3_XAQsXGPXiwioh4F6AksuzbUVqmguxZvCOJ-u920mblsRPW_0E4Ha8z_RmhQotT9ZCDZ6Uo",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDWZg46oYgaof_Z8NzIi4qK-htlZBC-hCliTAPWrPprulsGkrt3Zbv8IfxJi8A4Cj_uTGRxt9jLG8UYYyZPcLcueobpbUeTJs1fch8yw-hwnw1-VK-kC-yBOnPY2c6ipn2WWs2MPUICYX3kVQ0-t_UpzWe3ygvCKB3odM4iR2TdVS6y6TW6UaleDsgs_rbaNksmdGl3_XAQsXGPXiwioh4F6AksuzbUVqmguxZvCOJ-u920mblsRPW_0E4Ha8z_RmhQotT9ZCDZ6Uo"
    ],
    pickupLocation: "Chemistry Lab Lounge Room 304",
    pickupDetail: "Available Tuesdays and Thursdays after 11 AM",
    seller: SELLER_SOPHIA,
    views: 42,
    isSaved: false
  },
  {
    id: "macbook_air_m1",
    title: "MacBook Air M1 2020",
    category: "Tech",
    price: 650,
    condition: "Like New",
    postedTime: "5h ago",
    description: "MacBook Air laptop positioned on a clean tabletop. Space Gray format. Battery health is at excellent 92%. Screen is flawless, keyboard works perfectly. Comes with native Type-C charger block.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB43QZU2JUBYPlpv_b1pb8aU91gsUROjqlUKaP3tVqUWesSvc1gw_TrV3Kt5Kq9QavEYiaEtD-eIJTXHzhDi8wQwoRVFBSHp2bFN1NXOs4HhZnqKarR8k66ZzxYmjI3JQSWAb5OrILC6kUrqd5PM0zISQ_hATDMd6wAvFf9rEiLhlsSy20Vnp8kKOUUHB4MoUEJcON2BjphU3-LbTTeKW4cpf4MU6L-ngR-o-zPxQXcF_dioVjZoKxfFne5EPYlzKerpD-9nuAflg0",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB43QZU2JUBYPlpv_b1pb8aU91gsUROjqlUKaP3tVqUWesSvc1gw_TrV3Kt5Kq9QavEYiaEtD-eIJTXHzhDi8wQwoRVFBSHp2bFN1NXOs4HhZnqKarR8k66ZzxYmjI3JQSWAb5OrILC6kUrqd5PM0zISQ_hATDMd6wAvFf9rEiLhlsSy20Vnp8kKOUUHB4MoUEJcON2BjphU3-LbTTeKW4cpf4MU6L-ngR-o-zPxQXcF_dioVjZoKxfFne5EPYlzKerpD-9nuAflg0"
    ],
    pickupLocation: "Graduate Library Study Group No. 5",
    pickupDetail: "Can coordinate any weekday morning",
    seller: SELLER_ANANYA,
    views: 154,
    isSaved: false
  },
  {
    id: "specialized_bike",
    title: "Specialized Mountain Bike",
    category: "Bikes",
    price: 280,
    condition: "Good",
    postedTime: "12h ago",
    description: "Authentic dynamic high-performance mountain bike. Ready for offroad trails or quick campus commuting. Lightweight aluminum frame, custom disc gears, fully functioning suspension shock absorption.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKDGWwAAGIajbCwNiKknw0tY-F_H76uECqa-aE1fHK8HXOaPVAbPjsPyMOUtvTxk_oL7WAeeTNPlJrrP3gyMdl4a9CC6Qf3gTeBIF9_ab2DA3Ei5H2Cpg47_Ei6-M483i_X37Sk4ssy5P3zA1uIhddSAeAqGIGlWZqJXiSsBx7EWnqCrNvUWVEGsEFN2FGM29J1YAmFH7vxQA7SwiB7b77NZ4NLOtv003v9sLeQFb4dmJlPpNNL3dqj7K1XYo3UgQmYdRlKxBg0eQ",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBKDGWwAAGIajbCwNiKknw0tY-F_H76uECqa-aE1fHK8HXOaPVAbPjsPyMOUtvTxk_oL7WAeeTNPlJrrP3gyMdl4a9CC6Qf3gTeBIF9_ab2DA3Ei5H2Cpg47_Ei6-M483i_X37Sk4ssy5P3zA1uIhddSAeAqGIGlWZqJXiSsBx7EWnqCrNvUWVEGsEFN2FGM29J1YAmFH7vxQA7SwiB7b77NZ4NLOtv003v9sLeQFb4dmJlPpNNL3dqj7K1XYo3UgQmYdRlKxBg0eQ"
    ],
    pickupLocation: "Bike Rack outside Student Recreation Facility",
    pickupDetail: "Available after 5:00 PM for viewing and test ride",
    seller: SELLER_RAHUL,
    views: 79,
    isSaved: false
  },
  {
    id: "sony_headphones",
    title: "Sony WH-1000XM4",
    category: "Tech",
    price: 190,
    condition: "Like New",
    postedTime: "1d ago",
    description: "Premium over-ear wireless noise canceling headphones in Matte Black. Perfect sound cancellation for long, intensive sessions in the campus quiet zone. Includes case, aux cable, and USB-C wire.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAN4mH9R94Y_f8o1KAsB06yRyldC-tr5tb3l93Dy9ipmxII7vxL_Wmb1fmVuUAHqI9HNXy5dnvUazblasfCyexYIUa5raT3DzB09d70QJjdWHx-0YHZ9zYfAJenLIPJI6YrKLGVNpAxgwXfz72n_xtura-M1AI3d31t7J5keduiBl892puRYi4dD-1rAMIKrwZalajcB-jSd2aCIXrDVvacawlHbtu_7BE59HXMen_PMfv9w5nSAR1HZaqTGmo0S9xho0Gei6tbIUA",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAN4mH9R94Y_f8o1KAsB06yRyldC-tr5tb3l93Dy9ipmxII7vxL_Wmb1fmVuUAHqI9HNXy5dnvUazblasfCyexYIUa5raT3DzB09d70QJjdWHx-0YHZ9zYfAJenLIPJI6YrKLGVNpAxgwXfz72n_xtura-M1AI3d31t7J5keduiBl892puRYi4dD-1rAMIKrwZalajcB-jSd2aCIXrDVvacawlHbtu_7BE59HXMen_PMfv9w5nSAR1HZaqTGmo0S9xho0Gei6tbIUA"
    ],
    pickupLocation: "University Center Starbucks Lounge",
    pickupDetail: "Flexible coordinate times Mon-Fri",
    seller: SELLER_JORDAN,
    views: 92,
    isSaved: false
  },

  // Saved View Specifics (mapped in INR / rupees)
  {
    id: "saved_organic_chem_Rahul",
    title: "Organic Chemistry: 9th Ed",
    category: "Textbooks",
    price: 3700,
    condition: "Excellent",
    postedTime: "1d ago",
    description: "Excellent textbook condition with premium molecular models listed inside, barely some highlight markers on Chapter 3. Required for core CHEM 201 sequence.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrPFyUVWUOYHf5t-3IOLrWk3AM3LopfHtAMtJ8xv1D2-FujKIRwq0gODsTLRCFxfJZxQ29Z6BmcOUBlqDdg0u4K6LaSLgnPR2U1tkj4E4SIW0rqGbxtKj8WGv8eFajminztrxiyi49mhv2cUVxjbMyIM1t2ON57q-SkRztGdJGoQ22QqzxmZbe5odmzqGmLOsHl8L21ASxSGevVXjKuX_whzjp0r8NVZrT5ffvFKbU_QPWF2mmmT4r73P6pEIsZrVhQ4r9j1Q0PNg",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuDrPFyUVWUOYHf5t-3IOLrWk3AM3LopfHtAMtJ8xv1D2-FujKIRwq0gODsTLRCFxfJZxQ29Z6BmcOUBlqDdg0u4K6LaSLgnPR2U1tkj4E4SIW0rqGbxtKj8WGv8eFajminztrxiyi49mhv2cUVxjbMyIM1t2ON57q-SkRztGdJGoQ22QqzxmZbe5odmzqGmLOsHl8L21ASxSGevVXjKuX_whzjp0r8NVZrT5ffvFKbU_QPWF2mmmT4r73P6pEIsZrVhQ4r9j1Q0PNg"],
    pickupLocation: "Chemistry Research Wing Lab 304",
    pickupDetail: "Meet at rahul convenience",
    seller: SELLER_RAHUL,
    views: 18,
    isSaved: true
  },
  {
    id: "saved_macbook_price_drop",
    title: "MacBook Air M1 (8GB/256GB)",
    category: "Tech",
    price: 54000,
    originalPrice: 56000,
    condition: "Excellent",
    postedTime: "2d ago",
    description: "Used meticulously for exactly 1 year. Battery Health 94%. Flawless operating system. Includes original brand box and functional Apple charger.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzHfTkssL-cPTNSm-5Z5MIn26ZBxi50dBWY6cISmPoW4PGjAOyUZUnHYa82aSl8ch4MgT49Qlwh82kC8zXFFV38KUYETW9MTu5X0FDSqKtV71L6NTiCsrl7WpDe5x0UnWMmqeB-2_2CKpHtEQ-jKD-UbD7-QCqsswfeQAq24X5-FsfXhfvkzINTvaRHj_aA5TIU_SFWGnoG9ZOXCtRXBSsf7PCMBr6gyKNdRz9mmP5qnAHOjv1x_255kS3hnUVDLnMk1a8mGF_Nqk",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuCzHfTkssL-cPTNSm-5Z5MIn26ZBxi50dBWY6cISmPoW4PGjAOyUZUnHYa82aSl8ch4MgT49Qlwh82kC8zXFFV38KUYETW9MTu5X0FDSqKtV71L6NTiCsrl7WpDe5x0UnWMmqeB-2_2CKpHtEQ-jKD-UbD7-QCqsswfeQAq24X5-FsfXhfvkzINTvaRHj_aA5TIU_SFWGnoG9ZOXCtRXBSsf7PCMBr6gyKNdRz9mmP5qnAHOjv1x_255kS3hnUVDLnMk1a8mGF_Nqk"],
    pickupLocation: "Engineering Commons Hall Lounge",
    pickupDetail: "Available almost anytime after class hour",
    seller: SELLER_ANANYA,
    views: 45,
    isSaved: true,
    priceDropAccent: "₹2,000 Price Drop!"
  },
  {
    id: "saved_yoga_mat_sold",
    title: "Premium Yoga Mat",
    category: "Study Materials",
    price: 1200,
    condition: "Fair",
    postedTime: "4d ago",
    description: "5mm thick premium high-performance yoga mat, non-slip textured finish. Lightweight. Barely deployed at student gym.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuPVN1JAGWlCloent0LTjEMuANCNO3RlNPcGuipKps_GfIqEKtvBJAndNxh-JcLU6VlKdb6ZuWC-NulHLDre74C97XNJwyoMg-eXT3NI4eFw7Davw0BoGKSMiH9JiGWMOKruvr9IVPyUF2VAGnfmh2BAMVAtagnqip6_9wDRU-InGC_cT--jCOPWEQhKI7ELcMzcMDrEYFVoIdC4TdQZciXR5Xx2B-QKdATu1eyhxPaVOs1KVoeRaXPFNtJPDTb0XkytUCCr9Rpdg",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuCuPVN1JAGWlCloent0LTjEMuANCNO3RlNPcGuipKps_GfIqEKtvBJAndNxh-JcLU6VlKdb6ZuWC-NulHLDre74C97XNJwyoMg-eXT3NI4eFw7Davw0BoGKSMiH9JiGWMOKruvr9IVPyUF2VAGnfmh2BAMVAtagnqip6_9wDRU-InGC_cT--jCOPWEQhKI7ELcMzcMDrEYFVoIdC4TdQZciXR5Xx2B-QKdATu1eyhxPaVOs1KVoeRaXPFNtJPDTb0XkytUCCr9Rpdg"],
    pickupLocation: "Student Gym Hub Rec Desk",
    pickupDetail: "Already completed listing",
    seller: SELLER_ISHAAN,
    views: 32,
    isSaved: true,
    isSold: true
  },
  {
    id: "saved_ergonomic_chair",
    title: "Ergonomic Office Chair",
    category: "Furnishing",
    price: 4500,
    condition: "Excellent",
    postedTime: "12h ago",
    description: "Sleek and robust contemporary workspace mesh chair. Ultimate adjustable mesh height and lumbar support structure.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBmF9Ihxpi0bRSc4kebdThQhhtoFc4YSQM5cXkL93HiKr3bu6hBLiWoX5VKC1kp4A1avQA-UwVX8RvtfQmqdujU0Afd0sfgPcMhzHUgHd_Dh-_TSyJxHDnk9mJ1YkFtC7soh4xCITBjRPwGY5-pAO60Ru3LQsm9ObCYMiGJZtIf3TmZ50XqTbj9Fl-DCDn-lzvAS2g7JGtF5ZeyMjDmzDsOlZ91vz9qgAJolMFAe5kiJl_n2-FQv1WQ7B9Dgw9b6X-iG-FL-vOZGY",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuBBmF9Ihxpi0bRSc4kebdThQhhtoFc4YSQM5cXkL93HiKr3bu6hBLiWoX5VKC1kp4A1avQA-UwVX8RvtfQmqdujU0Afd0sfgPcMhzHUgHd_Dh-_TSyJxHDnk9mJ1YkFtC7soh4xCITBjRPwGY5-pAO60Ru3LQsm9ObCYMiGJZtIf3TmZ50XqTbj9Fl-DCDn-lzvAS2g7JGtF5ZeyMjDmzDsOlZ91vz9qgAJolMFAe5kiJl_n2-FQv1WQ7B9Dgw9b6X-iG-FL-vOZGY"],
    pickupLocation: "Tower B Dorms Floor 3 Lounge",
    pickupDetail: "Can carry down using elevators easily",
    seller: SELLER_ISHAAN,
    views: 29,
    isSaved: true
  }
];

// Profile Listings belonging to Alex Rivera
export const ALEX_ACTIVE_LISTINGS: Listing[] = [
  {
    id: "alex_calculus",
    title: "Calculus III Textbook",
    category: "Textbooks",
    price: 3750,
    condition: "Excellent",
    postedTime: "1d ago",
    description: "Highly rigorous Multivariable Calculus textbook by Stewart (8th Edition). No internal highlighters, clean pages. Bound elegantly.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4_BD2IWGBiOOkRVKNcJwxVnATFjEC5vhVOz5y8v2inY73_09j75KjDvMw2L5N9X2r1632PsdFSBK_olqlPehf219Fv7yII-DCkhSQ5r5nQdZr2dqSRTqV-xKm0K3XHyUPfhF639CB9uC2Jx56E2b89P8tj5v9mtQpcW608Z4XS6oSq0oCWySIY_PBIX7WSl2vAdnzVX6U1c0WwrF-bnKb3B2qtQ6dq8dP-e-oKNWiVDwvcjfXVkbh1m-MuRwzO6wsd1KgJ602XQc",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuD4_BD2IWGBiOOkRVKNcJwxVnATFjEC5vhVOz5y8v2inY73_09j75KjDvMw2L5N9X2r1632PsdFSBK_olqlPehf219Fv7yII-DCkhSQ5r5nQdZr2dqSRTqV-xKm0K3XHyUPfhF639CB9uC2Jx56E2b89P8tj5v9mtQpcW608Z4XS6oSq0oCWySIY_PBIX7WSl2vAdnzVX6U1c0WwrF-bnKb3B2qtQ6dq8dP-e-oKNWiVDwvcjfXVkbh1m-MuRwzO6wsd1KgJ602XQc"],
    pickupLocation: "Science Commons Lounge",
    pickupDetail: "Weekdays after 3pm",
    seller: SELLER_ALEX,
    views: 12,
    isSaved: false
  },
  {
    id: "alex_desk_lamp",
    title: "LED Desk Lamp",
    category: "Study Materials",
    price: 1250,
    condition: "Like New",
    postedTime: "3d ago",
    description: "Minimalist and modern LED desk lamp with 3 color options and touch dimmers. Powered via standard micro-USB.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuADfLBjpfRQMdZIyHZqp_Jhh001v0oUGNHIxvCrKJNgnqyfXpMaVe5MFoqaRkTLLqInkgePrThG0bIOwni_9wVp2FpRLo-K6aUTtO4Ry5f-0fRjN_gGyS7HEGvFKMkcTnPV3dIwPRm17i0NqsURKfNSWxTsN1qqUX4yNJ9o7eErBM8grjkoRxflnnDE013EVb5Za9-p3S_uhNnNGhqr3VEbXBmo5dSN8SsGJbac8GwEBer7ufIoIzI3r9PoM2-WyJsPRehjibTlaTU",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuADfLBjpfRQMdZIyHZqp_Jhh001v0oUGNHIxvCrKJNgnqyfXpMaVe5MFoqaRkTLLqInkgePrThG0bIOwni_9wVp2FpRLo-K6aUTtO4Ry5f-0fRjN_gGyS7HEGvFKMkcTnPV3dIwPRm17i0NqsURKfNSWxTsN1qqUX4yNJ9o7eErBM8grjkoRxflnnDE013EVb5Za9-p3S_uhNnNGhqr3VEbXBmo5dSN8SsGJbac8GwEBer7ufIoIzI3r9PoM2-WyJsPRehjibTlaTU"],
    pickupLocation: "Graduate Library Group Table B",
    pickupDetail: "Anytime on campus",
    seller: SELLER_ALEX,
    views: 5,
    isSaved: false
  },
  {
    id: "alex_shell",
    title: "Laptop Shell 13\"",
    category: "Tech",
    price: 1650,
    condition: "New",
    postedTime: "5d ago",
    description: "Hardshell shockproof protective shell matching 13 inch laptop dimensions perfectly. Stylish textured finish.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlXSbv-zJ8H-FNq0-suN0r-iOJT4DrtZMAF4tx4aGsSt4aKBVVQqVi75JTP4W1RuFupyb2HDW7MfM1fO6A4FrwH7XRLwNEFpEfrPgyNG8Dak_YXB5IrT12eG3uT0qoyEOJtuVxN52hAHcPdlZk9Wocr5KM24_uSXJcYmOj5u1PKyjGr_kGMMYwut0e8efFNHqQIJ4d0c6O0R7BxD2_hJbm-mfCAeZmztK5-FPnPaG6NpEzNskCh6RubVWnmS2kZSSOpRtkLPAh4mU",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuDlXSbv-zJ8H-FNq0-suN0r-iOJT4DrtZMAF4tx4aGsSt4aKBVVQqVi75JTP4W1RuFupyb2HDW7MfM1fO6A4FrwH7XRLwNEFpEfrPgyNG8Dak_YXB5IrT12eG3uT0qoyEOJtuVxN52hAHcPdlZk9Wocr5KM24_uSXJcYmOj5u1PKyjGr_kGMMYwut0e8efFNHqQIJ4d0c6O0R7BxD2_hJbm-mfCAeZmztK5-FPnPaG6NpEzNskCh6RubVWnmS2kZSSOpRtkLPAh4mU"],
    pickupLocation: "Student Center Lounge Desk",
    pickupDetail: "Immediate pickup",
    seller: SELLER_ALEX,
    views: 3,
    isSaved: false
  }
];

// Initial active chats for messages view
export const INITIAL_CHATS: ActiveChat[] = [
  {
    id: "chat_jordan",
    seller: SELLER_JORDAN,
    listing: {
      id: "calculator",
      title: "TI-84 Plus CE Graphing Calculator",
      thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjcIalRdNzJQo821fDJMKE9dlLtbOMYSrJEvL4JyMZlx2Wsw9sQHjz6hihTCeRkScIMztaP01FeCRCUhUOhbVdxkDlX-Iezs4h-uuorwtQOBYFwQfP9WPWyQ8jbWdaJXboZ0eYG_7pPdT5jwUIVanwVjCvSSFUdBauVuD1auvbrMxMXTtawIdzE8rsIY8kg5Eqo4qVJMIM-XH0GnzDV2B-nJjAv039ScXO99AVfQkkyz2eQI8QxTEVBS1lWufGJLLB3CRonFQn110", // placeholder image for calculator
      price: 90
    },
    lastMessage: "Is the charger included with it? I'm interested!",
    lastMessageTime: "2m ago",
    messages: [
      {
        id: "m1",
        senderId: "alex_rivera",
        senderName: "Alex Rivera",
        senderAvatar: ALEX_HEADSHOT,
        text: "Hey! I saw your listing for the TI-84 CE calculator.",
        timestamp: "2:10 PM",
        isMe: true
      },
      {
        id: "m2",
        senderId: "jordan_miller",
        senderName: "Jordan Miller",
        senderAvatar: JORDAN_AVATAR,
        text: "Hey Alex! Yes, it's still available.",
        timestamp: "2:12 PM",
        isMe: false
      },
      {
        id: "m3",
        senderId: "alex_rivera",
        senderName: "Alex Rivera",
        senderAvatar: ALEX_HEADSHOT,
        text: "Is the charger included with it? I'm interested!",
        timestamp: "2:15 PM",
        isMe: true
      }
    ],
    unread: true,
    active: true
  },
  {
    id: "chat_sophia",
    seller: SELLER_SOPHIA,
    listing: {
      id: "psychology",
      title: "Introduction to Psychology (10th Ed)",
      thumbnail: SOPHIA_AVATAR,
      price: 35
    },
    lastMessage: "I can meet at the library commons tomorrow at 2 PM.",
    lastMessageTime: "45m ago",
    messages: [
      {
        id: "ms1",
        senderId: "sophia_chen",
        senderName: "Sophia Chen",
        senderAvatar: SOPHIA_AVATAR,
        text: "Great book for PSY101. No highlight markings.",
        timestamp: "Yesterday",
        isMe: false
      },
      {
        id: "ms2",
        senderId: "alex_rivera",
        senderName: "Alex Rivera",
        senderAvatar: ALEX_HEADSHOT,
        text: "Awesome, when can you meet up to trade?",
        timestamp: "Today 1:15 PM",
        isMe: true
      },
      {
        id: "ms3",
        senderId: "sophia_chen",
        senderName: "Sophia Chen",
        senderAvatar: SOPHIA_AVATAR,
        text: "I can meet at the library commons tomorrow at 2 PM.",
        timestamp: "Today 1:30 PM",
        isMe: false
      }
    ],
    unread: true,
    active: true
  },
  {
    id: "chat_marcus",
    seller: SELLER_MARCUS,
    listing: {
      id: "desk_lamp",
      title: "Adjustable Desk Lamp",
      thumbnail: MARCUS_AVATAR,
      price: 15
    },
    lastMessage: "Perfect! See you then.",
    lastMessageTime: "2h ago",
    messages: [
      {
        id: "mm1",
        senderId: "alex_rivera",
        senderName: "Alex Rivera",
        senderAvatar: ALEX_HEADSHOT,
        text: "Hey Marcus, can you do $12 for the desk lamp?",
        timestamp: "11:00 AM",
        isMe: true
      },
      {
        id: "mm2",
        senderId: "marcus_wright",
        senderName: "Marcus Wright",
        senderAvatar: MARCUS_AVATAR,
        text: "Sure, $12 sounds good to me. Let's meet at Student Center lobby.",
        timestamp: "11:15 AM",
        isMe: false
      },
      {
        id: "mm3",
        senderId: "alex_rivera",
        senderName: "Alex Rivera",
        senderAvatar: ALEX_HEADSHOT,
        text: "Perfect! See you then.",
        timestamp: "11:20 AM",
        isMe: true
      }
    ],
    unread: true,
    active: true
  },
  {
    id: "chat_elena",
    seller: {
      id: "elena_rodriguez",
      name: "Elena Rodriguez",
      avatar: ELENA_AVATAR,
      level: "Verified Junior",
      major: "Biochemistry",
      email: "e.rodriguez@university.edu",
      rating: 4.9,
      reviewsCount: 17,
      isVerified: true
    },
    listing: {
      id: "model_kit",
      title: "Organic Chemistry Model Kit",
      thumbnail: ELENA_AVATAR,
      price: 20
    },
    lastMessage: "Thanks for the smooth transaction! Good luck with exams.",
    lastMessageTime: "Yesterday",
    messages: [
      {
        id: "me1",
        senderId: "elena_rodriguez",
        senderName: "Elena Rodriguez",
        senderAvatar: ELENA_AVATAR,
        text: "Let me know if you need any extra carbon atoms.",
        timestamp: "Yesterday 9:00 AM",
        isMe: false
      },
      {
        id: "me2",
        senderId: "alex_rivera",
        senderName: "Alex Rivera",
        senderAvatar: ALEX_HEADSHOT,
        text: "Everything was inside and perfect. Thanks Elena!",
        timestamp: "Yesterday 11:30 AM",
        isMe: true
      },
      {
        id: "me3",
        senderId: "elena_rodriguez",
        senderName: "Elena Rodriguez",
        senderAvatar: ELENA_AVATAR,
        text: "Thanks for the smooth transaction! Good luck with exams.",
        timestamp: "Yesterday 11:35 AM",
        isMe: false
      }
    ],
    unread: false,
    active: false
  },
  {
    id: "chat_liam",
    seller: {
      id: "liam_oconnor",
      name: "Liam O'Connor",
      avatar: LIAM_AVATAR,
      level: "Verified Sophomore",
      major: "Business",
      email: "l.oconnor@university.edu",
      rating: 4.8,
      reviewsCount: 9,
      isVerified: true
    },
    listing: {
      id: "fridge",
      title: "Mini Fridge - Black",
      thumbnail: LIAM_AVATAR,
      price: 60
    },
    lastMessage: "Is this still available?",
    lastMessageTime: "Mon",
    messages: [
      {
        id: "ml1",
        senderId: "alex_rivera",
        senderName: "Alex Rivera",
        senderAvatar: ALEX_HEADSHOT,
        text: "Is this still available?",
        timestamp: "Mon 4:00 PM",
        isMe: true
      }
    ],
    unread: false,
    active: false
  }
];

// Roommate Candidates for Alex's Bento card view
export const ROOMMATE_CANDIDATES: RoommateCandidate[] = [
  {
    id: "rc_1",
    name: "Brandon Vance",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuSwv44Dq4UrMKvNP30LFRMKrkn_EOSsFYkZDEzZuQHOG0xoprTfzNuzg50NpJ4blbjBRJ2Nvf9Y3Ccmrh1OWYkA5G1jn0oX_WNwkJnnswQ-1c7_jKl_su2ELwU-XSAimK9tw3jDKA2JDo4esMqSyON72vq8Ze5qChNgFQfIdT-dWKYjW5J-b1nP-GzbHl8-djp5MWRLTbDgglJYulgGIPajlGlZ7fAfDY3BEsv8ojDoVTD2pGOoGNZ44LKXBSvrHUYRqZ3uv7Fdk",
    major: "Computer Science (Junior)",
    matchPercentage: 96,
    lifestyleTags: ["Quiet Study", "No Smoking", "Night Owl", "Likes Gaming"],
    bio: "Hey! CS Major looking for a clean, quiet roommate. I study mostly in the evenings and play PC games on weekends."
  },
  {
    id: "rc_2",
    name: "Clara Zhang",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9W5ALL-0IYvg_zceUNCbFmRwaMP4qqzWXGjEmbtfOBCbMqPVBkFj4HChm1lFu-l0auOWfn5Oqep3QEmzzBIoJ00azJhKjnc9vPySfN58WQbqVfd5JdN0gnPTIFBYz87eDB6iD5kz_tDIjOODSeFpoCDGQHZXepiaP1P387q81g4-0084zx3wwAktXEdXYZQ1pdCag_CZWXP8-gSac4wsvQMxpXDYS8cOUaLRHTYdU-HRFl2yIDGJbdky9ek6Nd1KJPQ29HvZ-hck",
    major: "Data Science (Junior)",
    matchPercentage: 92,
    lifestyleTags: ["Early Bird", "Very Clean", "Studious", "Coffee Lover"],
    bio: "Looking for an apartment match in north campus. I maintain an orderly clean room and wake up around 7 AM. Very clean, quiet lifestyle."
  },
  {
    id: "rc_3",
    name: "Dave Miller",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjcIalRdNzJQo821fDJMKE9dlLtbOMYSrJEvL4JyMZlx2Wsw9sQHjz6hihTCeRkScIMztaP01FeCRCUhUOhbVdxkDlX-Iezs4h-uuorwtQOBYFwQfP9WPWyQ8jbWdaJXboZ0eYG_7pPdT5jwUIVanwVjCvSSFUdBauVuD1auvbrMxMXTtawIdzE8rsIY8kg5Eqo4qVJMIM-XH0GnzDV2B-nJjAv039ScXO99AVfQkkyz2eQI8QxTEVBS1lWufGJLLB3CRonFQn110",
    major: "Electrical Engineering (Junior)",
    matchPercentage: 88,
    lifestyleTags: ["Quiet Study", "No Guests", "Introvert", "No Smoking"],
    bio: "Prefers quiet study conditions. Rarely throw any guests or parties. EE major, spent 80% of days at campus research labs."
  }
];
