export type Language = "en" | "ta";

export type MenuCategoryId =
  | "breakfast"
  | "meals"
  | "tiffin"
  | "tea-coffee"
  | "snacks";

export interface MenuItem {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  price: string;
  tag?: Record<Language, string>;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: Record<Language, string>;
  timing: Record<Language, string>;
  items: MenuItem[];
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: Record<Language, string>;
  caption: Record<Language, string>;
  category: Record<Language, string>;
  span?: "wide" | "normal";
}

export interface ReviewItem {
  id: string;
  author: string;
  context: Record<Language, string>;
  rating: number;
  text: Record<Language, string>;
  dishTag: Record<Language, string>;
}

export const BUSINESS = {
  brandName: {
    en: "Nalachitra Restaurant",
    ta: "நளசித்ரா உணவகம்",
  },
  tamilBrand: "நளசித்ரா உணவகம்",
  tamilSub: "சைவம்",
  pureVegLabel: {
    en: "100% Pure Veg",
    ta: "100% சுத்த சைவம்",
  },
  phoneDisplay: "084384 38284",
  phoneHref: "tel:+918438438284",
  whatsappNumber: "918438438284",
  whatsappBase: "https://wa.me/918438438284",
  instagramHandle: "@nalachitra_restaurant",
  instagramUrl: "https://www.instagram.com/nalachitra_restaurant/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Nalachitra+Restaurant+Door+No+175%2F33%2F3+NH+183+Meenakshipuram+Vilakku+Theni+625523",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Nalachitra+Restaurant+NH+183+Meenakshipuram+Vilakku+Theni+625523&output=embed",
  addressGoogle: {
    en: "Door No 175/33/3, NH 183, Dindigul to Theni National Highways Road, Meenakshipuram Vilakku, Theni, Tamil Nadu 625523",
    ta: "கதவு எண் 175/33/3, NH 183, திண்டுக்கல் – தேனி தேசிய நெடுஞ்சாலை, மீனாட்சிபுரம் விலக்கு, தேனி, தமிழ்நாடு 625523",
  },
  addressHighwayNote: {
    en: "Dindigul to Kumily National Highway, Meenatchipuram Vilakku, Lakshmipuram, Theni",
    ta: "திண்டுக்கல் – குமுளி தேசிய நெடுஞ்சாலை, மீனாட்சிபுரம் விலக்கு, லக்ஷ்மிபுரம், தேனி",
  },
  hours: {
    en: "Open Daily · 6:00 AM – 11:00 PM",
    ta: "தினமும் திறந்திருக்கும் · காலை 6:00 – இரவு 11:00",
  },
  priceRange: {
    en: "₹1–200 per person",
    ta: "நபருக்கு ₹1–200",
  },
  rating: "4.9",
  reviewCount: "278",
};

export const NAV_LINKS = [
  { id: "home", label: { en: "Home", ta: "முகப்பு" } },
  { id: "menu", label: { en: "Menu", ta: "மெனு" } },
  { id: "about", label: { en: "About", ta: "அறிமுகம்" } },
  { id: "gallery", label: { en: "Gallery", ta: "கேலரி" } },
  { id: "reviews", label: { en: "Reviews", ta: "மதிப்புரை" } },
  { id: "contact", label: { en: "Contact", ta: "தொடர்பு" } },
];

export const HERO_COPY = {
  scriptTagline: {
    en: "Simple Food... Big Happiness!",
    ta: "எளிய உணவு... நிறைவான மகிழ்ச்சி!",
  },
  headline: {
    en: "Pure Veg. Pure Taste. Theni's Highway Favourite",
    ta: "சுத்த சைவம். பாரம்பரிய சுவை. தேனியின் விருப்ப உணவகம்",
  },
  subcopy: {
    en: "Warm family hospitality on NH 183 at Meenakshipuram Vilakku, Lakshmipuram — serving steaming morning oothappam, traditional banana-leaf meals, and our unforgettable South Indian tea.",
    ta: "NH 183 மீனாட்சிபுரம் விலக்கு, லக்ஷ்மிபுரத்தில் குடும்ப அன்புடன் காலை ஊத்தப்பம், மதிய வாழைஇலை சாப்பாடு & மணம் வீசும் தேநீர்.",
  },
  ctaMenu: { en: "View Menu", ta: "மெனு பார்க்க" },
  ctaDirections: { en: "Get Directions", ta: "வழித்தடம்" },
  ctaCall: { en: "Call Now", ta: "அழைக்க" },
  ctaWhatsapp: { en: "WhatsApp", ta: "வாட்ஸ்அப்" },
};

export const TRUST_BADGES = [
  {
    id: "pure-veg",
    icon: "leaf",
    title: { en: "100% Pure Veg", ta: "100% சுத்த சைவம்" },
    desc: {
      en: "Dedicated vegetarian kitchen",
      ta: "முழு சைவ சமையலறை",
    },
  },
  {
    id: "hygienic",
    icon: "shield",
    title: { en: "Hygienic Kitchen", ta: "சுகாதார சமையல்" },
    desc: {
      en: "Spotless prep & family care",
      ta: "தூய்மையான தயாரிப்பு",
    },
  },
  {
    id: "traditional",
    icon: "flame",
    title: { en: "Traditional Taste", ta: "பாரம்பரிய சுவை" },
    desc: {
      en: "Authentic South Indian recipes",
      ta: "அசல் தென்னிந்திய சமையல்",
    },
  },
  {
    id: "fresh",
    icon: "sprout",
    title: { en: "Fresh Ingredients", ta: "புதிய பொருட்கள்" },
    desc: {
      en: "Farm-fresh produce daily",
      ta: "தினசரி புதிய காய்கறிகள்",
    },
  },
  {
    id: "homemade",
    icon: "heart",
    title: { en: "Homemade with Love", ta: "வீட்டுப் பக்குவம்" },
    desc: {
      en: "Gentle spices, zero shortcuts",
      ta: "அன்பான வீட்டுச் சமையல்",
    },
  },
  {
    id: "authentic",
    icon: "award",
    title: { en: "Authentic Dining", ta: "மக்கள் நம்பிக்கை" },
    desc: {
      en: "Rated 4.9★ by 278 guests",
      ta: "4.9★ Google மதிப்பீடு",
    },
  },
];

export const HIGHLIGHTS = [
  {
    id: "banana-leaf",
    image: "/images/banana-leaf-meal.webp",
    badge: { en: "Afternoon Signature", ta: "மதிய சிறப்பு" },
    title: {
      en: "Traditional South Indian Meal",
      ta: "பாரம்பரிய வாழைஇலை சாப்பாடு",
    },
    quote: {
      en: "Traditional South Indian Meal: a perfect afternoon meal to refresh your soul",
      ta: "ஆத்மாவை புத்துணர்ச்சியாக்கும் பாரம்பரிய மதிய வாழைஇலை விருந்து",
    },
    desc: {
      en: "Served hot on a fresh green banana leaf with rice, flavourful sambar, pepper rasam, kootu, poriyal, appalam, curd, and payasam.",
      ta: "பசுமை வாழைஇலையில் சுடச்சுட சாதம், சாம்பார், ரசம், கூட்டு, பொரியல், அப்பளம், தயிர் மற்றும் பாயசத்துடன் பரிமாறப்படுகிறது.",
    },
  },
  {
    id: "oothappam",
    image: "/images/oothappam-breakfast.webp",
    badge: { en: "From 6:00 AM", ta: "காலை 6 மணி முதல்" },
    title: {
      en: "Oothappam & Morning Breakfast",
      ta: "ஊத்தப்பம் & காலை சிற்றுண்டி",
    },
    quote: {
      en: "Good Food, Good Mood — crisp edges, soft centres, three fresh chutneys",
      ta: "நல்ல உணவு, நல்ல மனநிலை — சூடான ஊத்தப்பம் & மூன்று வகை சட்னி",
    },
    desc: {
      en: "Our highway travellers' favourite onion & podi oothappam, pillowy idli, ghee pongal, and crisp medu vada served bright and early.",
      ta: "பயணிகளின் விருப்பமான வெங்காய ஊத்தப்பம், மல்லிகை இட்லி, நெய் பொங்கல் மற்றும் மொறுமொறு வடை.",
    },
  },
  {
    id: "tea",
    image: "/images/tea-pour.webp",
    badge: { en: "Highway Pit-Stop", ta: "நெடுஞ்சாலை சிறப்பு" },
    title: {
      en: "Authentic South Indian Tea",
      ta: "மணம் வீசும் தென்னிந்திய தேநீர்",
    },
    quote: {
      en: "Tea is not just a drink... It's an Emotion! Same taste... Since forever!",
      ta: "தேநீர் என்பது வெறும் பானம் அல்ல... அது ஒரு உணர்வு! என்றும் மாறாத சுவை!",
    },
    desc: {
      en: "Brewed slow and poured piping hot in classic stainless steel tumblers — the refreshing highway pause every Theni–Dindigul traveller remembers.",
      ta: "எவர்சில்வர் டம்ளரில் நுரை பொங்க ஊற்றப்படும் சூடான தேநீர் — நெடுஞ்சாலைப் பயணத்திற்கு புத்துணர்ச்சி தரும் சுவை.",
    },
  },
  {
    id: "parcel",
    image: "/images/parcel-tiffin.webp",
    badge: { en: "Takeaway & Events", ta: "பார்சல் & நிகழ்வுகள்" },
    title: {
      en: "Hygienic Parcel & Bulk Orders",
      ta: "பார்சல் & மொத்த ஆர்டர்கள்",
    },
    quote: {
      en: "Clean tiffin carriers & sealed food containers packed fresh for your journey",
      ta: "பயணம் மற்றும் குடும்ப நிகழ்வுகளுக்கான சுகாதாரமான பார்சல் சேவை",
    },
    desc: {
      en: "Travelling to Kodaikanal, Kumily, or Madurai? Pre-order family meal boxes, temple trip parcels, or event catering packed hot in hygienic containers.",
      ta: "கொடைக்கானல், குமுளி அல்லது மதுரை பயணத்திற்கும், குடும்ப விசேஷங்களுக்கும் சுகாதாரமான பெட்டிகளில் சூடான உணவுப் பார்சல்கள்.",
    },
  },
];

export const MENU_NOTE: Record<Language, string> = {
  en: "Sample menu & indicative highway pricing (₹1–200 per person). Fresh daily specials and seasonal dishes are served hot — call 084384 38284 for today's counter availability.",
  ta: "இது மாதிரி உணவுப் பட்டியல் மற்றும் உத்தேச விலை (நபருக்கு ₹1–200). அன்றைய சிறப்பு உணவுகள் மற்றும் முழுப் பட்டியலுக்கு 084384 38284 என்ற எண்ணில் அழைக்கவும்.",
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "breakfast",
    label: { en: "Breakfast", ta: "காலை உணவு" },
    timing: { en: "6:00 AM – 11:30 AM", ta: "காலை 6:00 – 11:30" },
    items: [
      {
        id: "onion-oothappam",
        name: { en: "Special Onion Oothappam", ta: "ஸ்பெஷல் வெங்காய ஊத்தப்பம்" },
        description: {
          en: "Thick, golden-crisp rice & lentil pancake topped with caramelised onions, green chillies & curry leaves, served with 3 chutneys & sambar.",
          ta: "சின்ன வெங்காயம், கறிவேப்பிலை சேர்த்து சுட்ட மொறுமொறு ஊத்தப்பம், 3 சட்னி மற்றும் சாம்பாருடன்.",
        },
        price: "₹85",
        tag: { en: "House Favourite", ta: "மக்கள் விருப்பம்" },
      },
      {
        id: "podi-oothappam",
        name: { en: "Ghee Podi Oothappam", ta: "நெய் பொடி ஊத்தப்பம்" },
        description: {
          en: "Roasted sesame-lentil gun powder & pure cow ghee drizzled on a soft-centred oothappam.",
          ta: "சுத்தமான நெய் மற்றும் வீட்டு இட்லிப் பொடி தூவிய சுவையான ஊத்தப்பம்.",
        },
        price: "₹95",
      },
      {
        id: "idli-set",
        name: { en: "Mallipoo Idli (2 Nos)", ta: "மல்லிப்பூ இட்லி (2)" },
        description: {
          en: "Steaming soft idlis paired with aromatic tiffin sambar, fresh coconut & tomato kara chutney.",
          ta: "பஞ்சு போன்ற மென்மையான இட்லி, டிபன் சாம்பார், தேங்காய் மற்றும் கார சட்னியுடன்.",
        },
        price: "₹45",
      },
      {
        id: "ven-pongal",
        name: { en: "Ghee Ven Pongal", ta: "நெய் வெண் பொங்கல்" },
        description: {
          en: "Velvety rice & moong dal tempered with whole black pepper, cumin, cashews & pure ghee.",
          ta: "மிளகு, சீரகம், முந்திரி மற்றும் நெய் தாளித்த சூடான வெண் பொங்கல்.",
        },
        price: "₹70",
      },
      {
        id: "masala-dosa",
        name: { en: "Crispy Masala Dosa", ta: "மொறுமொறு மசாலா தோசை" },
        description: {
          en: "Golden fermented crepe stuffed with mildly spiced turmeric potato masala.",
          ta: "உருளைக்கிழங்கு மசாலா வைத்த பொன்னிற மசாலா தோசை.",
        },
        price: "₹85",
      },
      {
        id: "poori-masala",
        name: { en: "Poori Kilangu (2 Nos)", ta: "பூரி கிழங்கு (2)" },
        description: {
          en: "Fluffy golden whole-wheat pooris served with homestyle onion-potato masala.",
          ta: "உப்பலான கோதுமை பூரி மற்றும் சுவையான உருளைக்கிழங்கு மசாலா.",
        },
        price: "₹75",
      },
    ],
  },
  {
    id: "meals",
    label: { en: "Meals", ta: "மதிய சாப்பாடு" },
    timing: { en: "12:00 PM – 3:30 PM", ta: "மதியம் 12:00 – 3:30" },
    items: [
      {
        id: "banana-leaf-full-meal",
        name: {
          en: "Traditional Banana Leaf Meal",
          ta: "பாரம்பரிய வாழைஇலை முழு சாப்பாடு",
        },
        description: {
          en: "Unlimited steamed rice, drumstick sambar, tamarind vatha kulambu, pepper rasam, kootu, seasonal poriyal, appalam, pickle, buttermilk & sweet payasam.",
          ta: "பசுமை வாழைஇலையில் சாதம், முருங்கைக்காய் சாம்பார், வத்தக்குழம்பு, மிளகு ரசம், கூட்டு, பொரியல், அப்பளம், ஊறுகாய், மோர் & பாயசம்.",
        },
        price: "₹140",
        tag: { en: "Signature Leaf Meal", ta: "சிறப்பு சாப்பாடு" },
      },
      {
        id: "mini-meals",
        name: { en: "Nalachitra Mini Meal", ta: "நளசித்ரா மினி சாப்பாடு" },
        description: {
          en: "Balanced highway lunch with sambar rice, curd rice, one poriyal, appalam & pickle — ideal for quick travellers.",
          ta: "விரைவுப் பயணிகளுக்கான சாம்பார் சாதம், தயிர் சாதம், பொரியல் மற்றும் அப்பளம்.",
        },
        price: "₹95",
      },
      {
        id: "sambar-sadam",
        name: { en: "Homestyle Sambar Sadam", ta: "வீட்டு சாம்பார் சாதம்" },
        description: {
          en: "Comforting lentil-vegetable rice finished with shallots, ghee & crispy potato chips.",
          ta: "சின்ன வெங்காயம் மற்றும் நெய் தாளித்த சுவையான சாம்பார் சாதம்.",
        },
        price: "₹75",
      },
      {
        id: "curd-rice",
        name: { en: "Creamy Thayir Sadam", ta: "தாளித்த தயிர் சாதம்" },
        description: {
          en: "Cool, soothing curd rice tempered with mustard, ginger, green chillies & pomegranate.",
          ta: "மாதுளை, இஞ்சி, கடுகு தாளித்த குளிர்ச்சியான தயிர் சாதம்.",
        },
        price: "₹65",
      },
      {
        id: "veg-biryani",
        name: { en: "Aromatic Veg Pulao / Biryani", ta: "மணக்கும் வெஜ் பிரியாணி" },
        description: {
          en: "Long-grain seeraga samba / basmati cooked with fresh garden vegetables, mint & mild whole spices, served with onion raita.",
          ta: "புதினா, காய்கறிகள் மற்றும் மசாலாவுடன் சமைத்த வெஜ் பிரியாணி & தயிர் பச்சடி.",
        },
        price: "₹130",
      },
    ],
  },
  {
    id: "tiffin",
    label: { en: "Tiffin", ta: "இரவு டிபன்" },
    timing: { en: "6:00 PM – 11:00 PM", ta: "மாலை 6:00 – இரவு 11:00" },
    items: [
      {
        id: "parotta-kurma",
        name: { en: "Flaky Veg Parotta (2 Nos)", ta: "பரோட்டா & வெஜ் குருமா (2)" },
        description: {
          en: "Soft multi-layered parottas served with rich coconut-cashew vegetable kurma & salna.",
          ta: "மென்மையான அடுக்கு பரோட்டா மற்றும் தேங்காய் வெஜ் குருமா.",
        },
        price: "₹70",
        tag: { en: "Evening Popular", ta: "மாலை சிறப்பு" },
      },
      {
        id: "chapathi-kurma",
        name: { en: "Soft Wheat Chapathi (2 Nos)", ta: "கோதுமை சப்பாத்தி (2)" },
        description: {
          en: "Light whole-wheat phulka/chapathi paired with homestyle vegetable kurma or dal.",
          ta: "மென்மையான கோதுமை சப்பாத்தி மற்றும் காய்கறி குருமா.",
        },
        price: "₹65",
      },
      {
        id: "idiyappam",
        name: { en: "Idiyappam with Coconut Milk", ta: "இடியாப்பம் & தேங்காய்ப் பால்" },
        description: {
          en: "Delicate steamed rice string hoppers served with cardamom-infused sweet coconut milk or kurma.",
          ta: "மல்லிகை இடியாப்பம் ஏலக்காய் தேங்காய்ப் பால் அல்லது குருமாவுடன்.",
        },
        price: "₹70",
      },
      {
        id: "ghee-roast",
        name: { en: "Golden Ghee Roast Dosa", ta: "நெய் ரோஸ்ட் தோசை" },
        description: {
          en: "Extra-crisp restaurant-style roast glistening with pure ghee and served with 3 chutneys.",
          ta: "சுத்தமான நெய்யில் சுட்ட மொறுமொறு தோசை 3 வகை சட்னியுடன்.",
        },
        price: "₹95",
      },
      {
        id: "rava-dosa",
        name: { en: "Onion Rava Dosa", ta: "வெங்காய ரவா தோசை" },
        description: {
          en: "Lacy, crisp semolina crepe studded with peppercorns, cumin & finely chopped onions.",
          ta: "மிளகு, சீரகம், வெங்காயம் சேர்த்த மொறுமொறு ரவா தோசை.",
        },
        price: "₹90",
      },
    ],
  },
  {
    id: "tea-coffee",
    label: { en: "Tea & Coffee", ta: "தேநீர் & காபி" },
    timing: { en: "All Day · 6 AM – 11 PM", ta: "நாள் முழுவதும் · 6 AM – 11 PM" },
    items: [
      {
        id: "signature-tea",
        name: { en: "Nalachitra Signature Tea", ta: "நளசித்ரா ஸ்பெஷல் தேநீர்" },
        description: {
          en: "Our beloved frothy milk tea in a classic steel tumbler — same comforting taste since day one.",
          ta: "எவர்சில்வர் டம்ளரில் நுரை பொங்கும் எங்களின் அடையாள தேநீர்.",
        },
        price: "₹25",
        tag: { en: "An Emotion!", ta: "எங்களின் அடையாளம்" },
      },
      {
        id: "ginger-cardamom-tea",
        name: { en: "Inji Elakkai (Ginger Cardamom) Tea", ta: "இஞ்சி ஏலக்காய் தேநீர்" },
        description: {
          en: "Crushed fresh ginger and green cardamom simmered in rich farm milk for tired highway drives.",
          ta: "புதிய இஞ்சி மற்றும் ஏலக்காய் தட்டிப் போட்ட புத்துணர்ச்சி தேநீர்.",
        },
        price: "₹30",
      },
      {
        id: "filter-coffee",
        name: { en: "Degree Filter Coffee", ta: "டிகிரி பில்டர் காபி" },
        description: {
          en: "Traditional brass-decoction South Indian filter coffee poured in steel dabarah-tumbler.",
          ta: "பாரம்பரிய பித்தளை பில்டரில் இறக்கிய நறுமண டிகிரி காபி.",
        },
        price: "₹35",
        tag: { en: "Must Try", ta: "சுவைக்க வேண்டியது" },
      },
      {
        id: "sukku-malli-coffee",
        name: { en: "Sukku Malli Karupatti Kaapi", ta: "சுக்கு மல்லி கருப்பட்டி காபி" },
        description: {
          en: "Soothing herbal dry-ginger & coriander decoction sweetened with palm jaggery.",
          ta: "தொண்டைக்கு இதமான சுக்கு, மல்லி மற்றும் கருப்பட்டி சேர்த்த காபி.",
        },
        price: "₹35",
      },
      {
        id: "badam-milk",
        name: { en: "Hot / Chilled Badam Milk", ta: "சூடான / குளிர்ந்த பாதாம் பால்" },
        description: {
          en: "Saffron and crushed almond milk — a wholesome family favourite for kids & elders.",
          ta: "குங்குமப்பூ மற்றும் பாதாம் சேர்த்த சத்தான பாதாம் பால்.",
        },
        price: "₹50",
      },
    ],
  },
  {
    id: "snacks",
    label: { en: "Snacks", ta: "சிற்றுண்டி" },
    timing: { en: "Morning & Evening", ta: "காலை & மாலை" },
    items: [
      {
        id: "medu-vada",
        name: { en: "Crispy Medu Vada (2 Nos)", ta: "உளுந்து வடை (2)" },
        description: {
          en: "Golden-fried black gram doughnuts crisp outside and airy inside, with coconut chutney.",
          ta: "வெளியே மொறுமொறுப்பாகவும் உள்ளே மென்மையாகவும் இருக்கும் உளுந்து வடை.",
        },
        price: "₹45",
        tag: { en: "Tea-Time Classic", ta: "தேநீர் தோழன்" },
      },
      {
        id: "masala-vada",
        name: { en: "Paruppu Masala Vada (2 Nos)", ta: "பருப்பு மசாலா வடை (2)" },
        description: {
          en: "Crunchy chana dal patties spiced with fennel, shallots & curry leaves.",
          ta: "சோம்பு, வெங்காயம் சேர்த்த மொறுமொறு பருப்பு வடை.",
        },
        price: "₹40",
      },
      {
        id: "onion-pakoda",
        name: { en: "Hot Onion Pakoda / Bajji", ta: "சூடான வெங்காய பக்கோடா / பஜ்ஜி" },
        description: {
          en: "Freshly fried evening tea companions made in clean cold-pressed groundnut oil.",
          ta: "மாலை தேநீருக்கு ஏற்ற சூடான பக்கோடா மற்றும் வாழைக்காய் பஜ்ஜி.",
        },
        price: "₹50",
      },
      {
        id: "rava-kesari",
        name: { en: "Ghee Pineapple Kesari", ta: "நெய் அன்னாசி கேசரி" },
        description: {
          en: "Melt-in-mouth saffron semolina sweet studded with roasted cashews & raisins.",
          ta: "முந்திரி, திராட்சை மற்றும் நெய் மணக்கும் சுவையான கேசரி.",
        },
        price: "₹45",
      },
      {
        id: "parcel-family-pack",
        name: { en: "Travel Tiffin Parcel Combo", ta: "பயண பார்சல் காம்போ" },
        description: {
          en: "Neatly sealed container with idli/oothappam, sambar, 2 chutneys & tissues for the road.",
          ta: "பயணத்திற்காக சுகாதாரமாக பேக் செய்யப்பட்ட சிற்றுண்டி பெட்டி.",
        },
        price: "₹120",
      },
    ],
  },
];

export const STORY_COPY = {
  eyebrow: { en: "Our Story · Family Hospitality", ta: "எங்கள் கதை · குடும்ப விருந்தோம்பல்" },
  title: {
    en: "Born from a Family Dream on the Theni Highway",
    ta: "தேனி நெடுஞ்சாலையில் ஒரு குடும்பக் கனவிலிருந்து பிறந்த உணவகம்",
  },
  scriptQuote: {
    en: "\"Good Food, Good Mood — cooked with the same care we serve at our own home table.\"",
    ta: "\"நல்ல உணவு, நல்ல மனநிலை — எங்கள் வீட்டுப் பந்தியில் பரிமாறும் அதே அன்புடன்.\"",
  },
  paragraphs: {
    en: [
      "Nalachitra Restaurant (Pure Veg) began with a husband-and-wife dream: to give highway travellers, local families from Lakshmipuram and Theni, and pilgrims heading toward Kumily a clean, warm, trustworthy place to pause for real homemade vegetarian food.",
      "Every morning starts before dawn with fresh batter stone-ground for crispy oothappam, handpicked vegetables for afternoon banana-leaf meals, and tea brewed with unhurried care. Whether you stop for a ₹25 tumbler of tea or a celebratory family feast, you are welcomed like family.",
    ],
    ta: [
      "நளசித்ரா சைவ உணவகம் ஒரு குடும்பத் தம்பதியின் கனவில் இருந்து உருவானது: திண்டுக்கல் – தேனி – குமுளி நெடுஞ்சாலையில் பயணிக்கும் குடும்பங்களுக்கும், லக்ஷ்மிபுரம் மற்றும் தேனி மக்களுக்கும் தூய்மையான, நம்பகமான வீட்டுச் சைவ உணவை வழங்க வேண்டும் என்பதே எங்கள் நோக்கம்.",
      "ஒவ்வொரு நாளும் அதிகாலை முதலே ஊத்தப்ப மாவு, புதிய காய்கறிகளுடன் மதிய வாழைஇலை சாப்பாடு, மற்றும் அன்புடன் காய்ச்சப்பட்ட தேநீர் தயாராகிறது. ஒரு டம்ளர் தேநீருக்காக வந்தாலும், குடும்ப விருந்திற்காக வந்தாலும் உங்களை எங்கள் குடும்பத்தினராகவே வரவேற்கிறோம்.",
    ],
  },
  pillars: [
    {
      label: { en: "Owner-Led Kitchen", ta: "உரிமையாளர்களின் நேரடி மேற்பார்வை" },
      value: { en: "Daily quality & hygiene check", ta: "தினசரி தர & சுகாதாரப் பரிசோதனை" },
    },
    {
      label: { en: "Pocket-Friendly Dining", ta: "நியாயமான விலை" },
      value: { en: "₹1–200 per person · Fine dining feel", ta: "நபருக்கு ₹1–200 · சிறந்த உணவு அனுபவம்" },
    },
  ],
};

export const WHY_STOP_FEATURES = [
  {
    id: "highway",
    icon: "navigation",
    title: { en: "Right on NH 183 Highway", ta: "NH 183 நெடுஞ்சாலையிலேயே" },
    desc: {
      en: "Easy pull-in at Meenakshipuram Vilakku, Lakshmipuram — zero detour on the Dindigul–Theni–Kumily route.",
      ta: "திண்டுக்கல்–தேனி–குமுளி சாலையில் மீனாட்சிபுரம் விலக்கில் எளிதில் அணுகும் இடம்.",
    },
  },
  {
    id: "parking",
    icon: "car",
    title: { en: "Spacious Highway Parking", ta: "விசாலமான வாகன நிறுத்துமிடம்" },
    desc: {
      en: "Hassle-free parking for family cars, vans, tour buses, and two-wheelers right outside the restaurant.",
      ta: "கார்கள், வேன்கள் மற்றும் சுற்றுலா பேருந்துகளுக்கு தாராளமான பார்க்கிங் வசதி.",
    },
  },
  {
    id: "outdoor",
    icon: "trees",
    title: { en: "Breezy Outdoor Seating", ta: "திறந்தவெளி இருக்கை வசதி" },
    desc: {
      en: "Enjoy golden evening tea or dinner under the open sky alongside our warm wooden indoor dining hall.",
      ta: "திறந்தவெளி காற்றோட்டமான இருக்கை மற்றும் குளிர்ச்சியான உள் உணவுக்கூடம்.",
    },
  },
  {
    id: "family",
    icon: "users",
    title: { en: "Family-Friendly & Spotless", ta: "குடும்பங்களுக்கு ஏற்ற தூய்மை" },
    desc: {
      en: "Clean dining tables, hygienic kitchen practices, and welcoming service loved by kids, parents, and elders.",
      ta: "குழந்தைகள் முதல் பெரியவர்கள் வரை அனைவரும் விரும்பும் சுத்தமான சூழல்.",
    },
  },
  {
    id: "music",
    icon: "music",
    title: { en: "Live Music & Warm Ambience", ta: "இசை & இனிமையான சூழல்" },
    desc: {
      en: "Fine-dining warmth with soothing live music evenings, brick-and-wood charm, and golden lantern glow.",
      ta: "சில மாலைகளில் இனிமையான நேரடி இசை மற்றும் பாரம்பரிய மர அலங்கார ஒளி.",
    },
  },
  {
    id: "parcel",
    icon: "package",
    title: { en: "Quick Parcels & Bulk Tiffins", ta: "விரைவு பார்சல் & மொத்த ஆர்டர்" },
    desc: {
      en: "Tight schedule? Grab hygienic packed meals & tiffin carriers ready for your onward hill-station drive.",
      ta: "பயண நேரத்தை மிச்சப்படுத்த சுகாதாரமான முறையில் உடனடி பார்சல் வசதி.",
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "banana-leaf",
    src: "/images/banana-leaf-meal.webp",
    alt: {
      en: "Traditional South Indian pure vegetarian meal served on a fresh green banana leaf",
      ta: "பசுமை வாழைஇலையில் பரிமாறப்பட்ட பாரம்பரிய தென்னிந்திய சைவ சாப்பாடு",
    },
    caption: {
      en: "Traditional Banana-Leaf Afternoon Meal",
      ta: "பாரம்பரிய மதிய வாழைஇலை சாப்பாடு",
    },
    category: { en: "Signature Meals", ta: "சிறப்பு உணவு" },
    span: "wide",
  },
  {
    id: "tea-pour",
    src: "/images/tea-pour.webp",
    alt: {
      en: "Freshly brewed hot frothy South Indian tea poured into glasses",
      ta: "சூடான நுரை பொங்கும் தென்னிந்திய தேநீர்",
    },
    caption: {
      en: "Freshly Poured Hot Tea — Same Taste Since Forever",
      ta: "நுரை பொங்கும் சூடான தேநீர் — மாறாத சுவை",
    },
    category: { en: "Tea & Emotion", ta: "தேநீர் நேரம்" },
  },
  {
    id: "oothappam",
    src: "/images/oothappam-breakfast.webp",
    alt: {
      en: "Golden crisp South Indian onion oothappam served on a fresh banana leaf",
      ta: "வாழைஇலையில் பரிமாறப்பட்ட வெங்காய ஊத்தப்பம்",
    },
    caption: {
      en: "Morning Onion Oothappam from 6:00 AM",
      ta: "காலை 6 மணி முதல் சூடான வெங்காய ஊத்தப்பம்",
    },
    category: { en: "Morning Breakfast", ta: "காலை சிற்றுண்டி" },
  },
  {
    id: "dining-hall",
    src: "/images/dining-hall.webp",
    alt: {
      en: "Breezy greenery-lined outdoor seating patio with warm evening lighting",
      ta: "பசுமை சூழ்ந்த திறந்தவெளி குடும்ப இருக்கை வசதி",
    },
    caption: {
      en: "Breezy Outdoor & Family Seating",
      ta: "பசுமை சூழ்ந்த திறந்தவெளி குடும்ப இருக்கை",
    },
    category: { en: "Outdoor Seating", ta: "திறந்தவெளி இருக்கை" },
  },
  {
    id: "exterior-night",
    src: "/images/hero-exterior.webp",
    alt: {
      en: "Warm golden evening string lights along the wooden dining railing",
      ta: "மாலை நேரத்தில் ஒளிரும் மஞ்சள் விளக்குகள் & மர அலங்காரம்",
    },
    caption: {
      en: "Warm Golden Evening Lighting & Live Music Mood",
      ta: "மாலை நேர பொன்னிற ஒளி & இனிமையான சூழல்",
    },
    category: { en: "Night Ambience", ta: "இரவு சூழல்" },
  },
  {
    id: "parcel-tiffin",
    src: "/images/parcel-tiffin.webp",
    alt: {
      en: "Traditional stainless steel tiffin carrier ready for family parcels",
      ta: "குடும்ப பார்சல்களுக்குத் தயாரான எவர்சில்வர் டிபன் கேரியர்",
    },
    caption: {
      en: "Traditional Tiffin Carriers & Hygienic Parcels",
      ta: "பாரம்பரிய டிபன் கேரியர் & சுகாதார பார்சல்கள்",
    },
    category: { en: "Parcels & Catering", ta: "பார்சல் & கேட்டரிங்" },
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Karthik Subramanian",
    context: {
      en: "Family trip · Dindigul to Kumily",
      ta: "குடும்பப் பயணம் · திண்டுக்கல் – குமுளி",
    },
    rating: 5,
    dishTag: { en: "Onion Oothappam & Tea", ta: "வெங்காய ஊத்தப்பம் & தேநீர்" },
    text: {
      en: "Stopped at 7:15 AM with our parents and kids. The oothappam was crisp outside and soft inside, and the kitchen and dining hall were spotless. That steel-tumbler tea refreshed our whole drive!",
      ta: "காலை 7:15 மணிக்கு குடும்பத்துடன் நின்றோம். ஊத்தப்பம் மிக அருமையாக இருந்தது. உணவகமும் சமையலறையும் மிகவும் சுத்தமாக உள்ளது. டம்ளர் தேநீர் பயணத்திற்குப் புத்துணர்ச்சி தந்தது!",
    },
  },
  {
    id: "rev-2",
    author: "Meenakshi Sundaram",
    context: {
      en: "Local family · Theni & Lakshmipuram",
      ta: "உள்ளூர் வாடிக்கையாளர் · தேனி",
    },
    rating: 5,
    dishTag: { en: "Banana Leaf Meal", ta: "வாழைஇலை சாப்பாடு" },
    text: {
      en: "Truly feels like homemade food without heavy oil or artificial colours. The banana-leaf afternoon meal with sambar, kootu, and payasam is unbeatable for ₹140. Very warm owner couple!",
      ta: "எண்ணெய் மற்றும் செயற்கை நிறங்கள் இல்லாத உண்மையான வீட்டுச் சமையல் சுவை. வாழைஇலை சாப்பாடு மிக நிறைவாக உள்ளது. உரிமையாளர்களின் அன்பான உபசரிப்பு சிறப்பு.",
    },
  },
  {
    id: "rev-3",
    author: "Aravindhan R.",
    context: {
      en: "Group travel · 18 parcel packs",
      ta: "குழு பயணம் · 18 பார்சல்கள்",
    },
    rating: 5,
    dishTag: { en: "Bulk Parcels & Outdoor Seating", ta: "மொத்த பார்சல் & வெளிப்புற இருக்கை" },
    text: {
      en: "Called ahead for 18 breakfast parcels on our Kodaikanal trip. Everything was packed neatly in hygienic containers right on time, plus easy highway parking and breezy outdoor tables.",
      ta: "கொடைக்கானல் பயணத்திற்காக 18 காலை உணவு பார்சல்கள் முன் கூட்டியே ஆர்டர் செய்தோம். சரியான நேரத்தில் சுகாதாரமான பெட்டிகளில் பேக் செய்து கொடுத்தார்கள். பார்க்கிங் வசதியும் அருமை.",
    },
  },
];
