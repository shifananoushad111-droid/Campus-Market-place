import React, { useState } from "react";
import { UploadCloud, Camera, Check, Tag, Coins, MapPin, CheckCircle, HelpCircle } from "lucide-react";
import { Listing, Seller } from "../types";
import { SELLER_ALEX } from "../data";

interface SellProps {
  onPublishListing: (newListing: Listing) => void;
  onNavigateToTab: (tabName: string) => void;
}

// Preset visual categories to inject ultra high fidelity templates automatically
const PRESET_COVERS = [
  {
    name: "Textbook",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4_BD2IWGBiOOkRVKNcJwxVnATFjEC5vhVOz5y8v2inY73_09j75KjDvMw2L5N9X2r1632PsdFSBK_olqlPehf219Fv7yII-DCkhSQ5r5nQdZr2dqSRTqV-xKm0K3XHyUPfhF639CB9uC2Jx56E2b89P8tj5v9mtQpcW608Z4XS6oSq0oCWySIY_PBIX7WSl2vAdnzVX6U1c0WwrF-bnKb3B2qtQ6dq8dP-e-oKNWiVDwvcjfXVkbh1m-MuRwzO6wsd1KgJ602XQc",
  },
  {
    name: "Desk Lamp",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuADfLBjpfRQMdZIyHZqp_Jhh001v0oUGNHIxvCrKJNgnqyfXpMaVe5MFoqaRkTLLqInkgePrThG0bIOwni_9wVp2FpRLo-K6aUTtO4Ry5f-0fRjN_gGyS7HEGvFKMkcTnPV3dIwPRm17i0NqsURKfNSWxTsN1qqUX4yNJ9o7eErBM8grjkoRxflnnDE013EVb5Za9-p3S_uhNnNGhqr3VEbXBmo5dSN8SsGJbac8GwEBer7ufIoIzI3r9PoM2-WyJsPRehjibTlaTU",
  },
  {
    name: "Tech Hardshell",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlXSbv-zJ8H-FNq0-suN0r-iOJT4DrtZMAF4tx4aGsSt4aKBVVQqVi75JTP4W1RuFupyb2HDW7MfM1fO6A4FrwH7XRLwNEFpEfrPgyNG8Dak_YXB5IrT12eG3uT0qoyEOJtuVxN52hAHcPdlZk9Wocr5KM24_uSXJcYmOj5u1PKyjGr_kGMMYwut0e8efFNHqQIJ4d0c6O0R7BxD2_hJbm-mfCAeZmztK5-FPnPaG6NpEzNskCh6RubVWnmS2kZSSOpRtkLPAh4mU",
  },
  {
    name: "Headphones",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAN4mH9R94Y_f8o1KAsB06yRyldC-tr5tb3l93Dy9ipmxII7vxL_Wmb1fmVuUAHqI9HNXy5dnvUazblasfCyexYIUa5raT3DzB09d70QJjdWHx-0YHZ9zYfAJenLIPJI6YrKLGVNpAxgwXfz72n_xtura-M1AI3d31t7J5keduiBl892puRYi4dD-1rAMIKrwZalajcB-jSd2aCIXrDVvacawlHbtu_7BE59HXMen_PMfv9w5nSAR1HZaqTGmo0S9xho0Gei6tbIUA",
  },
  {
    name: "College Bike",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKDGWwAAGIajbCwNiKknw0tY-F_H76uECqa-aE1fHK8HXOaPVAbPjsPyMOUtvTxk_oL7WAeeTNPlJrrP3gyMdl4a9CC6Qf3gTeBIF9_ab2DA3Ei5H2Cpg47_Ei6-M483i_X37Sk4ssy5P3zA1uIhddSAeAqGIGlWZqJXiSsBx7EWnqCrNvUWVEGsEFN2FGM29J1YAmFH7vxQA7SwiB7b77NZ4NLOtv003v9sLeQFb4dmJlPpNNL3dqj7K1XYo3UgQmYdRlKxBg0eQ",
  },
  {
    name: "Laptop Screen",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuB43QZU2JUBYPlpv_b1pb8aU91gsUROjqlUKaP3tVqUWesSvc1gw_TrV3Kt5Kq9QavEYiaEtD-eIJTXHzhDi8wQwoRVFBSHp2bFN1NXOs4HhZnqKarR8k66ZzxYmjI3JQSWAb5OrILC6kUrqd5PM0zISQ_hATDMd6wAvFf9rEiLhlsSy20Vnp8kKOUUHB4MoUEJcON2BjphU3-LbTTeKW4cpf4MU6L-ngR-o-zPxQXcF_dioVjZoKxfFne5EPYlzKerpD-9nuAflg0",
  },
];

export default function SellView({ onPublishListing, onNavigateToTab }: SellProps) {
  // Input fields state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Textbooks");
  const [price, setPrice] = useState("");
  const [currency, setPriceUnit] = useState("USD ($)");
  const [condition, setCondition] = useState("Like New");
  const [pickupLocation, setPickupLocation] = useState("Student Union North Lobby");
  const [pickupDetail, setPickupDetail] = useState("Available weekdays after 3:00 PM");
  const [description, setDescription] = useState("");

  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [customPhotoFile, setCustomPhotoFile] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSimulatedPlaceholderFile = (idx: number) => {
    setSelectedPhotoIndex(idx);
    setCustomPhotoFile(null); // Overwrite custom file with preset
  };

  const handleTriggerFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const val = URL.createObjectURL(file);
      setCustomPhotoFile(val);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price || !description.trim()) return;

    setIsLoading(true);

    // Simulate publishing progress
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccessModal(true);

      const activeImage = customPhotoFile || PRESET_COVERS[selectedPhotoIndex].url;

      const newListingObj: Listing = {
        id: `custom_listing_${Date.now()}`,
        title: title.trim(),
        category,
        price: Number(price),
        condition,
        postedTime: "Just now",
        description: description.trim(),
        imageUrl: activeImage,
        images: [activeImage],
        pickupLocation: pickupLocation.trim(),
        pickupDetail: pickupDetail.trim(),
        seller: SELLER_ALEX,
        views: 0,
        isSaved: false,
      };

      onPublishListing(newListingObj);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 mt-1 pb-16 animate-fade-in pr-px text-left">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-gray-900 tracking-tight">Create Listing</h2>
        <p className="text-xs text-gray-500 mt-0.5">List textbooks, tech, bicycles instantly</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Photo Upload segment */}
        <div className="space-y-2">
          <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500">
            Showcase Photo
          </label>

          <div className="aspect-[16/9] bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-4 relative overflow-hidden group">
            {customPhotoFile || PRESET_COVERS[selectedPhotoIndex] ? (
              <img
                src={customPhotoFile || PRESET_COVERS[selectedPhotoIndex].url}
                alt="Selected gear cover"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
              />
            ) : null}

            <div className="absolute inset-0 bg-black/30 backdrop-blur-xs flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-4">
              <Camera className="w-8 h-8 text-white mb-2" />
              <p className="text-xs font-bold text-white">Click or upload custom photo</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleTriggerFileInput}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>

            {!customPhotoFile && !PRESET_COVERS[selectedPhotoIndex] && (
              <div className="text-center text-gray-400 select-none">
                <UploadCloud className="w-10 h-10 mx-auto text-gray-300 mb-2" />
                <p className="text-xs font-bold text-gray-800">Drag or click to choose files</p>
                <p className="text-[10px] mt-1 text-gray-400 font-sans">
                  Accepts JPG, PNG up to 10MB
                </p>
              </div>
            )}
          </div>

          {/* Presets carousel selections */}
          <div className="space-y-1 mt-2">
            <p className="text-[10px] font-bold text-gray-400 font-sans uppercase">
              Or pick high-fidelity preset:
            </p>
            <div className="flex gap-2 overflow-x-auto py-1 scrollbar-none">
              {PRESET_COVERS.map((cov, idx) => {
                const isActive = !customPhotoFile && idx === selectedPhotoIndex;
                return (
                  <button
                    key={cov.name}
                    type="button"
                    onClick={() => handleSimulatedPlaceholderFile(idx)}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide transition-all uppercase select-none ${
                      isActive
                        ? "bg-primary text-white"
                        : "bg-gray-100 hover:bg-gray-200 text-gray-600"
                    }`}
                  >
                    {cov.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500">
            Listing Title
          </label>
          <input
            type="text"
            required
            className="w-full text-xs h-11 px-3 bg-gray-50 border border-gray-150 focus:outline-none focus:ring-1 focus:ring-primary rounded-xl text-gray-800"
            placeholder="e.g. Calculus III stewart 8th edition"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Category & Condition Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5 animate-relative">
            <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500">
              Category
            </label>
            <select
              className="w-full text-xs h-11 px-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary text-gray-800"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Textbooks">Textbooks</option>
              <option value="Tech">Tech</option>
              <option value="Housing">Housing</option>
              <option value="Study Materials">Study Materials</option>
              <option value="Bikes">Bikes</option>
              <option value="Furnishing">Furnishing</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500">
              Condition
            </label>
            <select
              className="w-full text-xs h-11 px-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary text-gray-800"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
            >
              <option value="Like New">Like New</option>
              <option value="New">New</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
            </select>
          </div>
        </div>

        {/* Price & Currency */}
        <div className="grid grid-cols-3 gap-2 align-bottom">
          <div className="col-span-1 space-y-1.5">
            <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500">
              Currency
            </label>
            <select
              className="w-full text-xs h-11 px-2.5 bg-gray-50 border border-gray-150 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary text-gray-800"
              value={currency}
              onChange={(e) => setPriceUnit(e.target.value)}
            >
              <option value="USD ($)">USD ($)</option>
              <option value="INR (₹)">INR (₹)</option>
            </select>
          </div>

          <div className="col-span-2 space-y-1.5">
            <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500">
              Asking Price
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-extrabold text-gray-500 text-xs text-sans">
                {currency.includes("USD") ? "$" : "₹"}
              </span>
              <input
                type="number"
                required
                min="0.5"
                onWheel={(e) => e.preventDefault()}
                className="w-full text-xs h-11 pl-7 pr-3 bg-gray-50 border border-gray-150 focus:outline-none focus:ring-1 focus:ring-primary rounded-xl text-gray-800 font-extrabold"
                placeholder={currency.includes("USD") ? "45" : "3750"}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Pick up location & coordinate detail */}
        <div className="space-y-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
          <h4 className="text-[10px] uppercase font-bold text-primary tracking-widest flex items-center gap-1 leading-none mb-1">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            Pickup Coordinates Configuration
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[9px] uppercase font-bold text-gray-400">Campus dropoff node</label>
              <input
                type="text"
                className="w-full text-xs h-9 px-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary text-gray-800"
                placeholder="Student Union North Lobby"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] uppercase font-bold text-gray-400">Time / coordinate hints</label>
              <input
                type="text"
                className="w-full text-xs h-9 px-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary text-gray-800"
                placeholder="Weekdays after 3 PM"
                value={pickupDetail}
                onChange={(e) => setPickupDetail(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="space-y-1.5">
          <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500">
            Listing Description
          </label>
          <textarea
            required
            rows={3}
            className="w-full text-xs bg-gray-50 border border-gray-150 focus:outline-none focus:ring-1 focus:ring-primary rounded-xl p-3 text-gray-800 font-sans"
            placeholder="Describe the item condition, textbooks' highlighting details, usage age..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-12 bg-primary hover:bg-primary/95 text-white font-bold text-xs tracking-wide rounded-xl shadow-md shadow-primary/10 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin inline-block shrink-0" />
              Verifying Domain Assets...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Tag className="w-4.5 h-4.5" />
              Publish Listing Card
            </span>
          )}
        </button>
      </form>

      {/* Success Modal overlay */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in text-center font-sans">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-gray-150">
            <div className="w-16 h-16 bg-[#e6fcf0] text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce border border-emerald-100/50">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>

            <h3 className="font-extrabold text-sm text-gray-900">Listing Indexed and Published!</h3>
            <p className="text-xs text-on-surface-variant max-w-xs mx-auto mt-2 leading-relaxed">
              Your item is now indexed, authenticated via Alex Rivera student credentials, and rendered on the home catalog feed!
            </p>

            <button
              onClick={() => {
                setShowSuccessModal(false);
                // Clear fields
                setTitle("");
                setPrice("");
                setDescription("");
                // Navigate back home
                onNavigateToTab("Home");
              }}
              className="mt-6 w-full py-3 bg-primary hover:bg-primary/95 text-white font-bold text-xs rounded-xl shadow-md transition-transform"
            >
              Verify on Catalog Feed
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
