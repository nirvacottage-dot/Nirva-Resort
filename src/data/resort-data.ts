import { ROOM_IMAGES } from "./rooms";

export interface RoomAddOn {
  name: string;
  price: number;
  priceDisplay: string;
  description: string;
}

export interface RoomColorVariant {
  name: string;
  colorCode?: string;
  images: readonly string[] | string[];
  dayPrice?: number;
  nightPrice?: number;
  dayPriceDisplay?: string;
  nightPriceDisplay?: string;
}

export interface Room {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  images?: readonly string[] | string[];
  colorVariants?: RoomColorVariant[];
  capacity: string;
  capacityNumber: number;
  dayPrice: number;
  nightPrice: number;
  dayPriceDisplay: string;
  nightPriceDisplay: string;
  weekdayDiscount: string;
  foodIncluded: boolean;
  amenities: string[];
  optionalAddOns?: RoomAddOn[];
  featured?: boolean;
}

export interface BuffetMeal {
  id: string;
  name: string;
  time: string;
  items: string[];
}

export interface FoodPackage {
  title: string;
  pricePerPerson: number;
  priceDisplay: string;
  period: string;
  note?: string;
  includes: string[];
}

export interface Experience {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
  badge: string;
}

export interface Trail {
  id: string;
  title: string;
  duration: string;
  difficulty: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "all" | "rooms" | "dining" | "pool" | "nature" | "events" | "reception";
  categoryLabel: string;
  image: string;
  span?: string;
  aspect?: string;
}

export const RESORT_INFO = {
  name: "Nirva The Cottage & Resort",
  shortName: "Nirva",
  tagline: "Escape to Infinite Serenity",
  subtagline: "Where quiet luxury meets the breathtaking stillness of nature.",
  address: "Nirva Resort, Near Dahiwali Gaon Bridge, Kondeshwar Road, Kulgaon, Badlapur East, Maharashtra 421503",
  locationDisplay: "Kondeshwar Road, Badlapur East, Maharashtra",
  phonePrimary: "+91 7770041011",
  phonePrimaryRaw: "+917770041011",
  phoneSecondary: "+91 7770031011",
  phoneSecondaryRaw: "+917770031011",
  whatsapp: "7770041011",
  whatsappRaw: "917770041011",
  email: "nirva.thecottageresort@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/yz8dgavP9kBHSr7RA?g_st=ic",
  instagramUrl: "https://www.instagram.com/nirva_resort?igsi=MW43a3J5bWJoOHI4cQ%3D%3D&utm_source=qr",
  facebookUrl: "https://www.facebook.com/NirvaResort",
  restaurantName: "Bliss Cafe",
  restaurantCapacity: "40 Guests",
};

export const CHECKIN_TIMINGS = [
  {
    type: "One Night",
    badge: "ONE NIGHT",
    hours: "Check-in: 12:00 PM • Check-out: 10:00 AM",
    display: "12 PM → 10 AM",
    description: "Standard overnight retreat with sunset and morning valley views.",
  },
  {
    type: "Evening Stay",
    badge: "EVENING STAY",
    hours: "Check-in: 06:00 PM • Check-out: 04:00 PM",
    display: "6 PM → 4 PM",
    description: "Evening check-in ideal for after-work weekend escapes.",
  },
  {
    type: "One Day",
    badge: "DAY OUTING",
    hours: "Check-in: 09:00 AM • Check-out: 07:00 PM",
    display: "9 AM → 7 PM",
    description: "Full day leisure outing with pool access and resort grounds.",
  },
];

export const OFFICIAL_AMENITIES = [
  "AC",
  "Games",
  "Free Parking",
  "Room Service",
  "Restaurant",
  "Infinity Pool",
  "Rooftop Restaurant",
  "Wi-Fi",
];

const getFirstImage = (list: readonly string[] | string[] | undefined): string => {
  return list && list.length > 0 ? list[0] : "";
};

export const ROOMS_DATA: Room[] = [
  {
    id: "single-cottage",
    name: "Single Cottage",
    category: "Cottage",
    tagline: "Vibrant standalone retreat in cheerful lilac, yellow, orange and blue hues.",
    description:
      "Experience the charm of our colourful single cottages, available in vibrant hues of yellow, orange, lilac, and blue. Each cottage is designed to provide a cosy and unique retreat.",
    image: getFirstImage(ROOM_IMAGES["single-cottage"].blue),
    colorVariants: [
      {
        name: "Blue",
        colorCode: "#3B82F6",
        images: ROOM_IMAGES["single-cottage"].blue,
      },
      {
        name: "Lilac",
        colorCode: "#A855F7",
        images: ROOM_IMAGES["single-cottage"].lilac,
      },
      {
        name: "Orange",
        colorCode: "#F97316",
        images: ROOM_IMAGES["single-cottage"].orange,
      },
      {
        name: "Yellow",
        colorCode: "#EAB308",
        images: ROOM_IMAGES["single-cottage"].yellow,
      },
    ],
    capacity: "For 2 people",
    capacityNumber: 2,
    dayPrice: 2500,
    nightPrice: 4500,
    dayPriceDisplay: "₹2,500",
    nightPriceDisplay: "₹4,500",
    weekdayDiscount: "10% off on weekdays — Monday to Friday.",
    foodIncluded: false,
    amenities: OFFICIAL_AMENITIES,
    featured: true,
  },
  {
    id: "duplex-cottage",
    name: "Duplex Cottage",
    category: "Duplex Cottage",
    tagline: "Spacious split-level comfort balancing luxury with practicality for families.",
    description:
      "Enjoy the ample space and comfort of our duplex cottage, ideal for families and groups. These well-appointed cottages provide a perfect balance of luxury and practicality.",
    image: getFirstImage(ROOM_IMAGES["duplex-cottage"]),
    images: ROOM_IMAGES["duplex-cottage"],
    capacity: "For 5 people",
    capacityNumber: 5,
    dayPrice: 5000,
    nightPrice: 9000,
    dayPriceDisplay: "₹5,000",
    nightPriceDisplay: "₹9,000",
    weekdayDiscount: "10% off on weekdays — Monday to Friday.",
    foodIncluded: false,
    amenities: OFFICIAL_AMENITIES,
    featured: true,
  },
  {
    id: "suite-cottage",
    name: "Suite Cottage",
    category: "Suite Cottage",
    tagline: "Step into the lap of luxury with elegant interiors and indulgent relaxation.",
    description:
      "Step into the lap of luxury with our suite cottage, designed for ultimate relaxation. Enjoy elegant interiors and premium amenities for a truly indulgent stay.",
    image: getFirstImage(ROOM_IMAGES["suite-cottage"]),
    images: ROOM_IMAGES["suite-cottage"],
    capacity: "For 6 people",
    capacityNumber: 6,
    dayPrice: 6000,
    nightPrice: 10000,
    dayPriceDisplay: "₹6,000",
    nightPriceDisplay: "₹10,000",
    weekdayDiscount: "10% off on weekdays — Monday to Friday.",
    foodIncluded: false,
    amenities: OFFICIAL_AMENITIES,
    featured: true,
  },
  {
    id: "bunk-bed-cottage",
    name: "Bunk Bed Cottage",
    category: "Group Cottage",
    tagline: "Playful and practical communal cottage crafted for large group adventures.",
    description:
      "Perfect for large groups, our bunk bed cottage combines fun with comfort. These cottages provide a playful and practical accommodation option.",
    image: getFirstImage(ROOM_IMAGES["bunk-bed-cottage"]),
    images: ROOM_IMAGES["bunk-bed-cottage"],
    capacity: "For 10 people",
    capacityNumber: 10,
    dayPrice: 10000,
    nightPrice: 14000,
    dayPriceDisplay: "₹10,000",
    nightPriceDisplay: "₹14,000",
    weekdayDiscount: "10% off on weekdays — Monday to Friday.",
    foodIncluded: false,
    amenities: OFFICIAL_AMENITIES,
  },
  {
    id: "villa",
    name: "Villa",
    category: "Private Villa",
    tagline: "Spacious private sanctuary with exclusive elegance and premium comforts.",
    description:
      "Our villa offers a luxurious escape with spacious interiors and premium amenities. Enjoy exclusive comfort and elegance in a private setting.",
    image: getFirstImage(ROOM_IMAGES["villa"]),
    images: ROOM_IMAGES["villa"],
    capacity: "For 12 people",
    capacityNumber: 12,
    dayPrice: 11000,
    nightPrice: 16000,
    dayPriceDisplay: "₹11,000",
    nightPriceDisplay: "₹16,000",
    weekdayDiscount: "10% off on weekdays — Monday to Friday.",
    foodIncluded: false,
    amenities: OFFICIAL_AMENITIES,
    featured: true,
  },
  {
    id: "sunset-suite",
    name: "Sunset Suite",
    category: "Signature Suite",
    tagline: "Breathtaking twilight vistas and deluxe comfort with optional bathtub upgrade.",
    description:
      "Experience stunning sunsets and deluxe comfort in our beautifully appointed Sunset Suite. Enjoy a luxurious bathtub and premium room with breathtaking sunset views.",
    image: getFirstImage(ROOM_IMAGES["sunset-suite"]["without-bathtub"]),
    colorVariants: [
      {
        name: "Without Bathtub",
        colorCode: "#C99A4A",
        images: ROOM_IMAGES["sunset-suite"]["without-bathtub"],
        dayPrice: 3500,
        nightPrice: 6500,
        dayPriceDisplay: "₹3,500",
        nightPriceDisplay: "₹6,500",
      },
      {
        name: "With Bathtub",
        colorCode: "#38BDF8",
        images: ROOM_IMAGES["sunset-suite"]["with-bathtub"],
        dayPrice: 4000,
        nightPrice: 7000,
        dayPriceDisplay: "₹4,000",
        nightPriceDisplay: "₹7,000",
      },
    ],
    capacity: "For 2 people",
    capacityNumber: 2,
    dayPrice: 3500,
    nightPrice: 6500,
    dayPriceDisplay: "₹3,500",
    nightPriceDisplay: "₹6,500",
    weekdayDiscount: "10% off on weekdays — Monday to Friday.",
    foodIncluded: false,
    optionalAddOns: [
      {
        name: "Bathtub Suite Add-on",
        price: 500,
        priceDisplay: "+₹500",
        description: "Bathtub available as an optional ₹500 add-on",
      },
    ],
    amenities: OFFICIAL_AMENITIES,
    featured: true,
  },
  {
    id: "dormitory-rooms",
    name: "Dormitory Rooms",
    category: "Group Stay",
    tagline: "Comfortable and convenient group sanctuary for gatherings and squad retreats.",
    description:
      "Ideal for large groups, our dormitory rooms offer comfort and convenience. These spacious accommodations are perfect for gatherings and group stays.",
    image: getFirstImage(ROOM_IMAGES["dormitory-rooms"]),
    images: ROOM_IMAGES["dormitory-rooms"],
    capacity: "For 7 people",
    capacityNumber: 7,
    dayPrice: 6500,
    nightPrice: 11000,
    dayPriceDisplay: "₹6,500",
    nightPriceDisplay: "₹11,000",
    weekdayDiscount: "10% off on weekdays — Monday to Friday.",
    foodIncluded: false,
    amenities: OFFICIAL_AMENITIES,
  },
];

export const STAY_WITH_FOOD_PACKAGES: FoodPackage[] = [
  {
    title: "One Day Food Package",
    pricePerPerson: 1900,
    priceDisplay: "₹1,900",
    period: "per person / day",
    includes: [
      "Stay in Chosen Category",
      "01 Meal (Lunch or Dinner)",
      "Breakfast or Snacks",
    ],
  },
  {
    title: "One Night Food Package",
    pricePerPerson: 2800,
    priceDisplay: "₹2,800",
    period: "per person / night",
    note: "(Group Booking — Minimum 03 people required to apply for ₹2,800 rate)",
    includes: [
      "Overnight Stay in Chosen Category",
      "2 Main Meals (Lunch & Dinner)",
      "Morning Breakfast",
      "Evening High-Tea & Snacks",
      "Veg & Non-Veg Multi-Cuisine Options",
    ],
  },
];

export const SINGLE_COTTAGE_FOOD_PACKAGE = {
  title: "Single Cottage Food Package",
  subtitle: "Inclusive of cottage stay, meals, breakfast and snacks for 2 guests",
  adultRates: {
    dayPrice: "₹4,500",
    nightPrice: "₹6,500",
    capacity: "2 People",
  },
  kidsRates: {
    ageRange: "Kids (5 – 12 Years)",
    dayPrice: "₹1,300",
    nightPrice: "₹1,700",
  },
};

export const FLOATING_BREAKFAST = {
  title: "Floating Breakfast",
  price: 1199,
  priceDisplay: "₹1,199",
  description: "Wake up to a serene morning at our infinity pool with a luxurious floating breakfast.",
  note: "Advance booking required.",
};

export const BOOKING_STAY_GROUPS = [
  {
    label: "Stay Only — Without Food (Couple & Room Bookings)",
    options: [
      "One Night (12:00 PM – 10:00 AM • Without Food)",
      "Evening Stay (06:00 PM – 04:00 PM • Without Food)",
      "Day Outing (09:00 AM – 07:00 PM • Without Food)",
    ],
  },
  {
    label: "Couple / Single Cottage — With Food Package",
    options: [
      "Couple / Single Cottage + Food (Day ₹4,500 • Kids ₹1,300)",
      "Couple / Single Cottage + Food (One Night ₹6,500 • Kids ₹1,700)",
    ],
  },
  {
    label: "Group & Per-Person — Stay With Food Packages",
    options: [
      "Stay + Food Package (Day Outing ₹1,900/p)",
      "Stay + Food Package (One Night ₹2,800/p • Min. 3 Guests)",
      "Floating Breakfast Add-on (₹1,199 — Advance Booking)",
    ],
  },
];

export const BUFFET_TIMINGS: BuffetMeal[] = [
  {
    id: "breakfast",
    name: "Breakfast",
    time: "8:30 AM – 10:30 AM",
    items: [
      "Misal Pav / Kanda Poha / Upma (Any One Daily Specialty)",
      "Egg Bhurji",
      "Bread, Butter & Jam",
      "Freshly Brewed Tea & Coffee",
    ],
  },
  {
    id: "lunch",
    name: "Lunch",
    time: "1:00 PM – 3:00 PM",
    items: [
      "Veg Starter",
      "Chicken Gravy (Non-Veg Specialty)",
      "Vegetable Sabji",
      "Dal Fry & Steamed Rice",
      "Fresh Tandoor Roti",
      "Green Salad, Crispy Papad & Pickle",
      "Traditional Sweet Dish",
    ],
  },
  {
    id: "snacks",
    name: "Evening Snacks",
    time: "5:00 PM – 6:30 PM",
    items: [
      "Vada Pav / Mix Pakoda / Pav Bhaji (Any One Daily Specialty)",
      "Bread, Butter & Jam",
      "Hot Masala Tea & Filter Coffee",
    ],
  },
  {
    id: "dinner",
    name: "Dinner",
    time: "8:30 PM – 11:00 PM",
    items: [
      "Veg Starter",
      "Chicken Gravy (Non-Veg Specialty)",
      "Vegetable Sabji",
      "Dal Fry & Steamed Rice",
      "Fresh Tandoor Roti",
      "Green Salad, Crispy Papad & Pickle",
      "Traditional Sweet Dish",
    ],
  },
];

export const BOOKING_POLICIES = [
  {
    title: "Advance Payment",
    rule: "A minimum advance of ₹3,000 or 50% of the total booking amount is required to secure the reservation.",
  },
  {
    title: "Booking Confirmation",
    rule: "Booking is considered confirmed on payment of 50% of the total amount. The remaining amount is payable on the day of check-in through cash or UPI.",
  },
  {
    title: "Cancellation Policy",
    rule: "The booking amount is non-refundable.",
  },
  {
    title: "Outside Food & Beverages",
    rule: "Outside food and beverages are strictly prohibited on the resort premises.",
  },
  {
    title: "Pet Policy",
    rule: "Pets are strictly prohibited within the resort premises.",
  },
  {
    title: "Swimming Pool Timings",
    rule: "Swimming pool timing is strictly 8:30 AM – 7:00 PM.",
  },
  {
    title: "Smoking Restriction",
    rule: "Smoking is strictly prohibited inside cottages and restaurant dining areas.",
  },
  {
    title: "Taxes & GST",
    rule: "All prices mentioned across accommodations and packages are exclusive of GST.",
  },
  {
    title: "Room & Property Damage",
    rule: "Any damage to room premises, furniture, fittings, or resort property will be strictly chargeable under resort management policies.",
  },
  {
    title: "Lost Material & Belongings",
    rule: "Guests are advised to safeguard their personal belongings and materials; resort management is not responsible for any lost, misplaced, or stolen items.",
  },
];

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: "weddings-events",
    title: "Weddings & Celebrations",
    subtitle: "Magical Milestones",
    description:
      "From intimate engagement ceremonies to grand birthday bashes and retirement celebrations, our open-air event lawns and dedicated team craft bespoke decor, gourmet multi-cuisine catering, and unforgettable ambiance against dramatic valley backdrops.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAFs7Mf_VFSgMtoU85e6o9n2ddRujyqLDyT1Z_IVQS5YZmx1DE9A7k7-CrIPxSupcaujDRWyT3FkZW9aWnIjdyVcvkiuLXMmYvJzfdYNXcMpjD8uqAVgUMF5BJJlvDl5qDXts0L0XTh0GtRMQQOJ5DjjSvof0F0Dig6CDCqyB-KtmrVIqVkUWQy3uzxlyy5XD1Hm1G6TgKLah0WuewWiAb2NC4mi1AD-owPpGfvqEzufnW-CxIOFZZjjA",
    highlights: [
      "Customized Floral & Fairy Light Decor",
      "Multi-Cuisine Buffet by Bliss Cafe",
      "Scenic Valley-View Lawns & Stage",
      "Seamless Event Coordination Staff",
    ],
    badge: "Celebrations",
  },
  {
    id: "nightlife-wellness",
    title: "Nightlife",
    subtitle: "Balance & Rhythm",
    description:
      "Find your equilibrium. Transition seamlessly from high-energy DJ nights and curated pool parties by the illuminated infinity edge, to quiet sunrise yoga sessions and meditative walks through mist-kissed forests.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB2Q9rJOGgO-GClZ3Q8zZ_4ISO9G9Os4xN9PTmdU4Iw3rDxR5UH1ookNbPC0XEs1nlk9tV3ZqpjjU0fLK7tto-Rz0Stv3PIUkyCW5B3au2-oMRW0H4TPocSPwNwdxy3_Zhr9F_CaouEoq1wFVco7P2qv1EiizRJN22rughqTLk14pU1zhl-sWuLr8fRmtGAaGqHcoQE9b0JNbeK3pDcl_AxPYiJroA_tVREaLedkzuWL6zxVIsrIbtw6A",
    highlights: [
      "Exclusive Infinity Pool Parties",
      "Ambient Lighting & Soulful Soundscapes",
      "Cozy Twilight Fire Pit Lounges",
      "Guided Morning Nature Rejuvenation",
    ],
    badge: "Vibe & Rejuvenate",
  },
];

export const TRAILS_DATA: Trail[] = [
  {
    id: "kondeshwar-trail",
    title: "Kondeshwar Waterfall Trail",
    duration: "15 mins",
    difficulty: "Moderate",
    description:
      "A scenic trek through ancient forested hills and seasonal streams, culminating at the revered Kondeshwar temple and breathtaking cascade pools.",
    image: "https://res.cloudinary.com/cx2wca8r/image/upload/v1793642618/kondeshwar.jpg.jpg",
    highlights: ["Misty Forest Canopy", "Natural Waterfall Pool", "Historical Heritage Site"],
  },
  {
    id: "sunset-ridge",
    title: "Sunset Ridge Walk",
    duration: "15 mins",
    difficulty: "Easy",
    description:
      "A gentle, elevated stroll directly accessible from the resort perimeter. Offers sweeping panoramic views of the entire valley during the golden hour.",
    image: "/sunset-ridge-walk-hd.jpg",
    highlights: ["Golden Hour Vistas", "Birdwatching Haven", "Gentle Slopes for All Ages"],
  },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "g-1",
    title: "Sunlit Infinity Pool & Forest Deck",
    category: "pool",
    categoryLabel: "Infinity Pool",
    image:
      "https://res.cloudinary.com/dduwzy2tf/image/upload/v1793649731/file_00000000cb2482109fbea734876755b5_i8uqun.png",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: "g-2",
    title: "Bliss Cafe",
    category: "dining",
    categoryLabel: "Bliss Cafe",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1789504680/Bliss_Cafe_gal.png",
  },
  {
    id: "g-3",
    title: "Sunset Suite",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/dduwzy2tf/image/upload/v1793109771/Gemini_Generated_Image_2ccufy2ccufy2ccu_h2gpmr.png",
  },
  {
    id: "g-4",
    title: "Tropical Sanctuary Foliage",
    category: "nature",
    categoryLabel: "Nature & Views",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1789504687/Tropical_gal.png",
  },
  {
    id: "g-5",
    title: "Weddings & Celebrations",
    category: "events",
    categoryLabel: "Events & Lawns",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1789319261/Wedding_1.jpg",
  },
  {
    id: "g-6",
    title: "Contemporary Dusk Architecture",
    category: "nature",
    categoryLabel: "Nature & Views",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1789505379/Architecture_gal.jpg",
  },
  {
    id: "g-7",
    title: "Colourful Garden Cottage",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1789506335/Color_cottage_gal.png",
  },
  {
    id: "g-9",
    title: "Food & Dining",
    category: "dining",
    categoryLabel: "Bliss Cafe",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1789506381/Food_gal.png",
  },
  {
    id: "g-10",
    title: "Misty Monsoon Retreat",
    category: "nature",
    categoryLabel: "Nature & Views",
    image:
      "https://res.cloudinary.com/dduwzy2tf/image/upload/v1793651991/Gemini_Generated_Image_bj7mwebj7mwebj7m_fo4mh9.png",
  },
  {
    id: "g-11",
    title: "Aerial Resort Panorama",
    category: "nature",
    categoryLabel: "Nature & Views",
    image:
      "https://res.cloudinary.com/dduwzy2tf/image/upload/v1792933433/Copy_of_DJI_0031_ilnmaj.jpg",
  },
  {
    id: "g-12",
    title: "Valley & River Meander",
    category: "nature",
    categoryLabel: "Nature & Views",
    image:
      "https://res.cloudinary.com/dduwzy2tf/image/upload/v1792933428/Copy_of_DJI_0088_xlpa5r.jpg",
  },
  {
    id: "g-13",
    title: "Reception Lounge",
    category: "reception",
    categoryLabel: "Reception",
    image:
      "https://res.cloudinary.com/dduwzy2tf/image/upload/v1792934014/Copy_of_DSC03260_qscoqa.jpg",
  },
  {
    id: "g-14",
    title: "Welcome Reception",
    category: "reception",
    categoryLabel: "Reception",
    image:
      "https://res.cloudinary.com/dduwzy2tf/image/upload/v1792934012/Copy_of_DSC03244_c0nsoo.jpg",
  },

  {
    id: "g-16",
    title: "Poolside Horizon Deck",
    category: "pool",
    categoryLabel: "Infinity Pool",
    image:
      "https://res.cloudinary.com/dduwzy2tf/image/upload/v1793379099/Copy_of_DSC08905_vzcado.jpg",
  },
  {
    id: "g-17",
    title: "Glazed Stir-Fry",
    category: "dining",
    categoryLabel: "Bliss Cafe",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793184690/Glazed_Stir-Fry_on_Black_Plate.png",
  },
  {
    id: "g-18",
    title: "Golden Stir-Fried Noodles",
    category: "dining",
    categoryLabel: "Bliss Cafe",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793184916/Golden_Stir-Fried_Noodles_on_Wood.png",
  },
  {
    id: "g-19",
    title: "Indian-Inspired Feast",
    category: "dining",
    categoryLabel: "Bliss Cafe",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793186223/Indian-Inspired_Feast_Flat_Lay.png",
  },
  {
    id: "g-20",
    title: "Infinity Pool View",
    category: "pool",
    categoryLabel: "Infinity Pool",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793643155/Gemini_Generated_Image_i1snsmi1snsmi1sn.png",
  },
  {
    id: "g-21",
    title: "Poolside Bliss & Fresh Fruit",
    category: "pool",
    categoryLabel: "Infinity Pool",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793186223/Resort_Poolside_Bliss_with_Fresh_Fruit.png",
  },
  {
    id: "g-22",
    title: "Illuminated Tropical Wedding Entrance",
    category: "events",
    categoryLabel: "Events & Lawns",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793134994/Illuminated_Tropical_Wedding_Entrance.png",
  },
  {
    id: "g-23",
    title: "Poolside Floral Mandap Ceremony",
    category: "events",
    categoryLabel: "Events & Lawns",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793185309/Poolside_Floral_Mandap_Ceremony_Setup.png",
  },
  {
    id: "g-24",
    title: "Golden-Hour Floral Mandap",
    category: "events",
    categoryLabel: "Events & Lawns",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793184703/Golden-Hour_Poolside_Floral_Mandap.png",
  },
  {
    id: "g-25",
    title: "Mountain View Poolside Mandap",
    category: "events",
    categoryLabel: "Events & Lawns",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793188610/Poolside_Mandap_with_Mountain_Views.png",
  },
  {
    id: "g-26",
    title: "Festive Floral Wedding Entrance",
    category: "events",
    categoryLabel: "Events & Lawns",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793185315/Festive_Floral_Wedding_Entrance.png",
  },
  {
    id: "g-event-arch-sign",
    title: "Tropical Wedding Arch & Welcome Sign",
    category: "events",
    categoryLabel: "Events & Lawns",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793188189/Tropical_Wedding_Arch_and_Welcome_Sign.png",
  },
  {
    id: "g-event-night-lights",
    title: "Tropical Wedding Entrance Under Night Lights",
    category: "events",
    categoryLabel: "Events & Lawns",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793188191/Tropical_Wedding_Entrance_Under_Night_Lights.png",
  },
  {
    id: "g-event-garden-arch",
    title: "Garden Wedding Entrance with Floral Arch",
    category: "events",
    categoryLabel: "Events & Lawns",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793185549/Garden_Wedding_Entrance_with_Floral_Arch.png",
  },
  {
    id: "g-event-stage-decor",
    title: "Mountain Garden Wedding Stage Decor",
    category: "events",
    categoryLabel: "Events & Lawns",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793188191/Mountain_Garden_Wedding_Stage_Decor.png",
  },
  {
    id: "g-event-sunset-pool",
    title: "Sunset Wedding by the Infinity Pool",
    category: "events",
    categoryLabel: "Events & Lawns",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1793134998/Sunset_Wedding_by_the_Infinity_Pool.png",
  },
  {
    id: "g-27",
    title: "Luxury Sunset Suite",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1790800264/Suite_1_1.jpg",
  },
  {
    id: "g-28",
    title: "Single Garden Cottage",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1790796590/Single_cottage_Blue_1_1.jpg",
  },
  {
    id: "g-room-duplex",
    title: "Duplex Cottage",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1789058334/Duplex_Room_2.jpg",
  },
  {
    id: "g-room-suite",
    title: "Suite Cottage",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1790800263/Suite_2_1.jpg",
  },
  {
    id: "g-room-bunk",
    title: "Bunk Bed Cottage",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1789047618/Bunk-Bed_1.jpg",
  },
  {
    id: "g-room-villa",
    title: "Villa",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1789057325/Villa_1.jpg",
  },
  {
    id: "g-room-dorm",
    title: "Dormitory Rooms",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1789055028/Dormitory_Room_2.jpg",
  },
  {
    id: "g-room-single-lilac",
    title: "Single Cottage (Lilac)",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1790797557/Single_cottage_Lilac_1_1.jpg",
  },
  {
    id: "g-room-single-orange",
    title: "Single Cottage (Orange)",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1790798098/Single_cottage_Orange_1_1.jpg",
  },
  {
    id: "g-room-single-yellow",
    title: "Single Cottage (Yellow)",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/cx2wca8r/image/upload/v1790798784/Single_cottage_Yellow_1_1.jpg",
  },
  {
    id: "g-room-sunset-bathtub",
    title: "Sunset Suite with Bathtub",
    category: "rooms",
    categoryLabel: "Rooms & Villas",
    image:
      "https://res.cloudinary.com/dduwzy2tf/image/upload/v1793112745/Gemini_Generated_Image_h2l6d5h2l6d5h2l6_vpqrtg.png",
  },
  {
    id: "g-29",
    title: "Golden Hour Poolside Horizon",
    category: "pool",
    categoryLabel: "Infinity Pool",
    image:
      "https://res.cloudinary.com/dduwzy2tf/image/upload/v1793649732/file_00000000c56c81f4a5e6a643b619c8c0_omupje.png",
  },
  {
    id: "g-30",
    title: "Valley & Waterfall Infinity Pool",
    category: "pool",
    categoryLabel: "Infinity Pool",
    image:
      "https://res.cloudinary.com/dduwzy2tf/image/upload/v1793649733/file_00000000680081f4b00fa296f9ab128b_su32yv.png",
  },
];

export const AMENITIES_LIST = [
  {
    title: "Infinity Pool with Valley View",
    description: "Horizon water mirror with submerged underwater lighting and tranquil music.",
    icon: "Waves",
  },
  {
    title: "Bliss Cafe Multi-Cuisine",
    description: "40-seat gourmet dining lounge serving Indian, Continental, and local specialties.",
    icon: "UtensilsCrossed",
  },
  {
    title: "Ambient Music Atmosphere",
    description: "Curated acoustic and chillout soundscapes flowing across the pool deck.",
    icon: "Music",
  },
  {
    title: "Grand Event & Wedding Lawns",
    description: "Perfect for intimate weddings, engagements, birthday bashes, and corporate getaways.",
    icon: "Sparkles",
  },
  {
    title: "High-Speed Resort Wi-Fi",
    description: "Seamless wireless internet throughout all cottages, suites, and public areas.",
    icon: "Wifi",
  },
  {
    title: "Nature Trails & Waterfall Treks",
    description: "Direct proximity to Kondeshwar Falls and breathtaking sunset ridge viewpoints.",
    icon: "Compass",
  },
  {
    title: "24/7 Hospitality & Housekeeping",
    description: "Warm, attentive staff catering to your every request with utmost care.",
    icon: "Clock",
  },
  {
    title: "Flexible Stay & Day Packages",
    description: "Day outings (9am-7pm), leisurely weekend nights, and late-checkin options.",
    icon: "CalendarCheck",
  },
  {
    title: "Indoor & Outdoor",
    description: "Engaging indoor games and open-air lawn activities designed for guests of all ages.",
    icon: "Gamepad2",
  },
];
