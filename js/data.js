/* ==========================================================================
   EXPO SALON — REAL SERVICE MENU, HOURS & STORAGE HELPERS (data.js)
   5555 N Lamar Blvd # C119, Austin, TX 78751, USA · +1 512-451-0127
   ========================================================================== */

const EXPO_DATA = {
  business: {
    name: "Expo Salon",
    addressLine1: "5555 N Lamar Blvd # C119",
    addressLine2: "Austin, TX 78751, USA",
    fullAddress: "5555 N Lamar Blvd # C119, Austin, TX 78751, USA",
    phoneDisplay: "+1 512-451-0127",
    phoneHref: "tel:+15124510127",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Expo+Salon+5555+N+Lamar+Blvd+C119+Austin+TX+78751",
    rating: "4.8 / 5",
    reviewCount: 49,
    hours: [
      { days: "Monday", time: "10:00 AM – 7:00 PM", openMin: 600, closeMin: 1140 },
      { days: "Tuesday", time: "10:00 AM – 7:00 PM", openMin: 600, closeMin: 1140 },
      { days: "Wednesday", time: "10:00 AM – 7:00 PM", openMin: 600, closeMin: 1140 },
      { days: "Thursday", time: "10:00 AM – 7:00 PM", openMin: 600, closeMin: 1140 },
      { days: "Friday", time: "10:00 AM – 7:00 PM", openMin: 600, closeMin: 1140 },
      { days: "Saturday", time: "10:00 AM – 4:00 PM", openMin: 600, closeMin: 960 },
      { days: "Sunday", time: "Closed", openMin: null, closeMin: null }
    ]
  },

  serviceCategories: [
    {
      id: "hands",
      code: "01",
      name: "Hands",
      tagline: "Manicures, acrylic sets, SNS dipping powder, liquid gel, and colored powder."
    },
    {
      id: "toes",
      code: "02",
      name: "Toes",
      tagline: "Classic and gel pedicures, relaxing spa pedicures, and clean toe polish changes."
    },
    {
      id: "gel-x",
      code: "03",
      name: "Gel X",
      tagline: "Lightweight, natural-looking soft gel extensions and seamless refills."
    },
    {
      id: "waxing",
      code: "04",
      name: "Waxing",
      tagline: "Gentle facial, body, and exotic waxing services in a comfortable setting."
    },
    {
      id: "add-on",
      code: "05",
      name: "Add-On",
      tagline: "French tips, custom nail shapes, extra length, safe take-off, and nail art designs."
    }
  ],

  services: [
    // ── HANDS: Manicure (2) ──
    {
      id: "regular-manicure",
      categoryId: "hands",
      subcategory: "Manicure",
      name: "Regular Manicure",
      price: 25,
      priceLabel: "$25",
      isStartingPrice: false,
      priceVaries: false,
      duration: 30,
      description: "Nail shaping, gentle cuticle detailing, relaxing hand care, and classic polish."
    },
    {
      id: "gel-manicure",
      categoryId: "hands",
      subcategory: "Manicure",
      name: "Gel Manicure",
      price: 35,
      priceLabel: "$35 – $50",
      isStartingPrice: true,
      priceVaries: false,
      duration: 30,
      description: "Clean manicure preparation finished with long-lasting, glossy UV-cured gel polish."
    },

    // ── HANDS: Acrylic Nails (2) ──
    {
      id: "acrylic-full-set",
      categoryId: "hands",
      subcategory: "Acrylic Nails",
      name: "Acrylic Full Set",
      price: 55,
      priceLabel: "$55+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 45,
      description: "Durable, custom-shaped full acrylic nail enhancements tailored to your preferred length."
    },
    {
      id: "acrylic-refill",
      categoryId: "hands",
      subcategory: "Acrylic Nails",
      name: "Acrylic Refill",
      price: 45,
      priceLabel: "$45+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 45,
      description: "Seamless regrowth fill, rebalancing, reshaping, and fresh finish for existing acrylic nails."
    },

    // ── HANDS: Dipping Powder (4) ──
    {
      id: "dipped-powder-sns",
      categoryId: "hands",
      subcategory: "Dipping Powder",
      name: "Dipped Powder (SNS)",
      price: 45,
      priceLabel: "$45+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 45,
      description: "Lightweight, chip-resistant SNS dipping powder application over natural nails."
    },
    {
      id: "dipping-powder-fullset",
      categoryId: "hands",
      subcategory: "Dipping Powder",
      name: "Dipping Powder Full Set",
      price: 55,
      priceLabel: "$55+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 45,
      description: "Full set with tips and dipping powder for added length, strength, and smooth color."
    },
    {
      id: "ombre-dipped",
      categoryId: "hands",
      subcategory: "Dipping Powder",
      name: "Ombré Dipped",
      price: 60,
      priceLabel: "$60+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 45,
      description: "Soft blended two-tone ombré gradient crafted with durable dipping powder."
    },
    {
      id: "french-dipped",
      categoryId: "hands",
      subcategory: "Dipping Powder",
      name: "French Dipped",
      price: 55,
      priceLabel: "$55+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 45,
      description: "Classic crisp French tip look created cleanly with long-wear dipping powder."
    },

    // ── HANDS: Liquid Gel (2) ──
    {
      id: "liquid-gel-fullset",
      categoryId: "hands",
      subcategory: "Liquid Gel",
      name: "Liquid Gel Full Set",
      price: 65,
      priceLabel: "$65+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 45,
      description: "Smooth, flexible hard/liquid gel full set offering natural feel and lasting strength."
    },
    {
      id: "liquid-gel-refill",
      categoryId: "hands",
      subcategory: "Liquid Gel",
      name: "Liquid Gel Refill",
      price: 50,
      priceLabel: "$50+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 45,
      description: "Precision fill and rebalance for existing liquid gel nails with a fresh glossy finish."
    },

    // ── HANDS: Colored Powder (1) ──
    {
      id: "colored-powder-fullset",
      categoryId: "hands",
      subcategory: "Colored Powder",
      name: "Colored Powder Full Set",
      price: 0,
      priceLabel: "In-Salon Quote",
      isStartingPrice: false,
      priceVaries: true,
      duration: 45,
      description: "Full set sculpted directly with pigmented colored powder for rich, even color."
    },

    // ── TOES: Pedicure (2) ──
    {
      id: "regular-pedicure",
      categoryId: "toes",
      subcategory: "Pedicure",
      name: "Regular Pedicure",
      price: 35,
      priceLabel: "$35+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 30,
      description: "Warm foot soak, nail shaping, cuticle grooming, gentle buffing, and classic polish."
    },
    {
      id: "gel-pedicure",
      categoryId: "toes",
      subcategory: "Pedicure",
      name: "Gel Pedicure",
      price: 45,
      priceLabel: "$45+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 30,
      description: "Complete pedicure finished with high-gloss, chip-resistant UV-cured gel polish."
    },

    // ── TOES: Spa Pedicure (3) ──
    {
      id: "spa-pedicure-deluxe",
      categoryId: "toes",
      subcategory: "Spa Pedicure",
      name: "Deluxe Spa Pedicure",
      price: 45,
      priceLabel: "$45+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 30,
      description: "Upgraded pedicure featuring exfoliating scrub, soothing lotion massage, and warm towel wrap."
    },
    {
      id: "spa-pedicure-supreme",
      categoryId: "toes",
      subcategory: "Spa Pedicure",
      name: "Supreme Spa Pedicure",
      price: 55,
      priceLabel: "$55+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 45,
      description: "Extended pampering with callus care, hydrating mask, aromatic scrub, and relaxing leg massage."
    },
    {
      id: "spa-pedicure-royal",
      categoryId: "toes",
      subcategory: "Spa Pedicure",
      name: "Royal Spa Pedicure",
      price: 65,
      priceLabel: "$65+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 60,
      description: "Our full one-hour restorative spa pedicure for maximum relaxation, hydration, and smooth feet."
    },

    // ── TOES: Toes Polish (2) ──
    {
      id: "toes-polish-regular",
      categoryId: "toes",
      subcategory: "Toes Polish",
      name: "Regular Toes Polish",
      price: 20,
      priceLabel: "$20",
      isStartingPrice: false,
      priceVaries: false,
      duration: 15,
      description: "Quick toe nail shaping and fresh regular polish application."
    },
    {
      id: "toes-polish-gel",
      categoryId: "toes",
      subcategory: "Toes Polish",
      name: "Gel Toes Polish",
      price: 0,
      priceLabel: "In-Salon Quote",
      isStartingPrice: false,
      priceVaries: true,
      duration: 30,
      description: "Toe nail shaping and long-lasting cured gel color refresh."
    },

    // ── GEL X (2) ──
    {
      id: "gel-x-full-set",
      categoryId: "gel-x",
      subcategory: "Gel X Full Set",
      name: "Gel X Full Set",
      price: 60,
      priceLabel: "$60 – $85",
      isStartingPrice: true,
      priceVaries: false,
      duration: 60,
      description: "Full-coverage soft gel nail extensions that feel light, flexible, and natural with zero odor."
    },
    {
      id: "gel-x-refill",
      categoryId: "gel-x",
      subcategory: "Gel X Refill",
      name: "Gel X Refill",
      price: 0,
      priceLabel: "In-Salon Quote",
      isStartingPrice: false,
      priceVaries: true,
      duration: 45,
      description: "Maintenance fill and refresh for existing Gel X nail extensions."
    },

    // ── WAXING: Facial Waxing (3) ──
    {
      id: "wax-eyebrows",
      categoryId: "waxing",
      subcategory: "Facial Waxing",
      name: "Eyebrows",
      price: 15,
      priceLabel: "$15",
      isStartingPrice: false,
      priceVaries: false,
      duration: 15,
      description: "Gentle brow shaping and clean-up tailored to naturally frame your features."
    },
    {
      id: "wax-upper-lip",
      categoryId: "waxing",
      subcategory: "Facial Waxing",
      name: "Upper Lip",
      price: 10,
      priceLabel: "$10",
      isStartingPrice: false,
      priceVaries: false,
      duration: 15,
      description: "Quick, gentle warm wax removal for a smooth upper lip."
    },
    {
      id: "wax-chin",
      categoryId: "waxing",
      subcategory: "Facial Waxing",
      name: "Chin",
      price: 15,
      priceLabel: "$15",
      isStartingPrice: false,
      priceVaries: false,
      duration: 15,
      description: "Clean and comfortable warm wax hair removal for the chin area."
    },

    // ── WAXING: Body Waxing (2) ──
    {
      id: "wax-full-legs",
      categoryId: "waxing",
      subcategory: "Body Waxing",
      name: "Full Legs",
      price: 70,
      priceLabel: "$70+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 45,
      description: "Complete upper and lower leg waxing for smooth, lasting results."
    },
    {
      id: "wax-half-leg",
      categoryId: "waxing",
      subcategory: "Body Waxing",
      name: "Half Leg",
      price: 60,
      priceLabel: "$60+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 30,
      description: "Targeted lower or upper half leg waxing performed gently and efficiently."
    },

    // ── WAXING: Exotic Waxing (2) ──
    {
      id: "wax-bikini",
      categoryId: "waxing",
      subcategory: "Exotic Waxing",
      name: "Bikini",
      price: 45,
      priceLabel: "$45",
      isStartingPrice: false,
      priceVaries: false,
      duration: 15,
      description: "Clean bikini-line waxing performed with care in a private, hygienic setting."
    },
    {
      id: "wax-brazilian",
      categoryId: "waxing",
      subcategory: "Exotic Waxing",
      name: "Brazilian",
      price: 0,
      priceLabel: "In-Salon Quote",
      isStartingPrice: false,
      priceVaries: true,
      duration: 30,
      description: "Full Brazilian waxing service performed gently and discreetly."
    },

    // ── ADD-ON: French Tip (1) ──
    {
      id: "addon-french-tip",
      categoryId: "add-on",
      subcategory: "French Tip",
      name: "French Tip",
      price: 10,
      priceLabel: "$10+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 15,
      description: "Crisp classic or colored French tip finish added to any nail service."
    },

    // ── ADD-ON: Nail Shapes (1) ──
    {
      id: "addon-nail-shapes",
      categoryId: "add-on",
      subcategory: "Nail Shapes",
      name: "Almond, Coffin, or Oval Shape",
      price: 5,
      priceLabel: "$5",
      isStartingPrice: false,
      priceVaries: false,
      duration: 15,
      description: "Precision custom filing into Almond, Coffin, or Oval nail silhouette."
    },

    // ── ADD-ON: Length (4) ──
    {
      id: "addon-length-medium",
      categoryId: "add-on",
      subcategory: "Length",
      name: "Medium Length",
      price: 10,
      priceLabel: "$10",
      isStartingPrice: false,
      priceVaries: false,
      duration: 15,
      description: "Medium nail extension length upgrade for acrylic, dipping, or gel sets."
    },
    {
      id: "addon-length-long",
      categoryId: "add-on",
      subcategory: "Length",
      name: "Long Length",
      price: 20,
      priceLabel: "$20+",
      isStartingPrice: true,
      priceVaries: false,
      duration: 15,
      description: "Long nail extension length upgrade shaped for balance and durability."
    },
    {
      id: "addon-length-full",
      categoryId: "add-on",
      subcategory: "Length",
      name: "Full Length",
      price: 30,
      priceLabel: "$30",
      isStartingPrice: false,
      priceVaries: false,
      duration: 15,
      description: "Full-length tip extension upgrade for bold, statement nails."
    },
    {
      id: "addon-length-xxxl",
      categoryId: "add-on",
      subcategory: "Length",
      name: "XXXL Length",
      price: 40,
      priceLabel: "$40",
      isStartingPrice: false,
      priceVaries: false,
      duration: 30,
      description: "Extra-long XXXL extension sculpting with reinforced apex structure."
    },

    // ── ADD-ON: Take Off (2) ──
    {
      id: "addon-gel-takeoff",
      categoryId: "add-on",
      subcategory: "Take Off",
      name: "Gel Take Off (with service)",
      price: 5,
      priceLabel: "$5",
      isStartingPrice: false,
      priceVaries: false,
      duration: 15,
      description: "Gentle soak-off gel polish removal paired with your nail appointment."
    },
    {
      id: "addon-acrylic-takeoff",
      categoryId: "add-on",
      subcategory: "Take Off",
      name: "Acrylic Take Off",
      price: 15,
      priceLabel: "$15",
      isStartingPrice: false,
      priceVaries: false,
      duration: 30,
      description: "Safe, careful removal of existing acrylic enhancements to protect natural nails."
    },

    // ── ADD-ON: Design Art (1) ──
    {
      id: "addon-nail-art",
      categoryId: "add-on",
      subcategory: "Design Art",
      name: "Nails Art",
      price: 0,
      priceLabel: "By Design",
      isStartingPrice: false,
      priceVaries: true,
      duration: 30,
      description: "Custom hand-painted accents, chrome, stones, or seasonal nail art priced by design."
    }
  ],

  team: [
    {
      id: "lily",
      name: "Lily",
      role: "Nail & Waxing Specialist",
      sampleBadge: "Team Profile",
      categories: ["hands", "toes", "gel-x", "waxing", "add-on"],
      specialties: ["Gel & Spa Pedicures", "SNS Dipping Powder", "Gel X", "Facial & Body Waxing"],
      intro: "Dedicated to attentive manicures, relaxing spa pedicures, long-wear Gel X sets, and gentle waxing in a welcoming chair.",
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "mickey",
      name: "Mickey",
      role: "Nail Technician & Stylist",
      sampleBadge: "Team Profile",
      categories: ["hands", "toes", "gel-x", "add-on"],
      specialties: ["Acrylic Full Sets", "Ombré & French Dipped", "Liquid Gel", "Custom Shapes & Art"],
      intro: "Focused on clean structure, smooth finishes, and durable nail enhancements tailored to your everyday style.",
      image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "vivian",
      name: "Vivian",
      role: "Beauty & Care Specialist",
      sampleBadge: "Team Profile",
      categories: ["hands", "toes", "waxing", "add-on"],
      specialties: ["Regular & Gel Manicures", "Royal Spa Pedicure", "Eyebrow & Facial Waxing", "Nail Care"],
      intro: "Passionate about friendly, unhurried care that leaves every guest feeling comfortable, refreshed, and confident.",
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80"
    }
  ],

  gallery: [
    {
      id: "gal-1",
      category: "hands",
      categoryLabel: "Hands & Manicure",
      title: "Clean Neutral Gel Manicure Finish",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-2",
      category: "gel-x",
      categoryLabel: "Gel X & Acrylics",
      title: "Soft Almond Shape Gel X Extensions",
      image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-3",
      category: "toes",
      categoryLabel: "Spa Pedicure",
      title: "Relaxing Deluxe & Royal Spa Pedicure",
      image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-4",
      category: "salon-interior",
      categoryLabel: "Salon Interior",
      title: "Expo Salon Wash Station & Interior",
      image: "assets/expo-interior-wash.jpg"
    },
    {
      id: "gal-5",
      category: "hands",
      categoryLabel: "Dipping Powder",
      title: "Smooth SNS Dipping & Ombré Finish",
      image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-6",
      category: "nail-art",
      categoryLabel: "Nail Art & French Tip",
      title: "Classic French Tips & Custom Detail",
      image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-7",
      category: "waxing",
      categoryLabel: "Waxing & Brow Care",
      title: "Gentle Eyebrow & Facial Waxing",
      image: "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-8",
      category: "salon-interior",
      categoryLabel: "Salon Interior",
      title: "Expo Salon Floor & Product Display",
      image: "assets/expo-interior-floor.jpg"
    },
    {
      id: "gal-9",
      category: "salon-interior",
      categoryLabel: "Salon Interior",
      title: "Expo Salon Storefront — North Lamar Blvd",
      image: "assets/expo-storefront.jpg"
    }
  ]
};

/* ── FORMATTERS & LOCALSTORAGE HELPERS ── */
const EXPO_STORAGE_KEY = "expo_salon_demo_appointments_v2";

function getStoredAppointments() {
  try {
    const raw = localStorage.getItem(EXPO_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveStoredAppointments(list) {
  try {
    localStorage.setItem(EXPO_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("expo:appointments-updated"));
  } catch (e) {
    console.error("Could not persist appointments:", e);
  }
}

function formatDuration(minutes) {
  if (!minutes) return "—";
  if (minutes === 60) return "1 hr";
  if (minutes > 60) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m === 0 ? `${h} hr` : `${h} hr ${m} min`;
  }
  return `${minutes} min`;
}

function formatTotalPriceSummary(services) {
  if (!services || !services.length) return "$0";
  const sum = services.reduce((acc, s) => acc + (s.price || 0), 0);
  const hasPlus = services.some((s) => s.isStartingPrice);
  const hasVaries = services.some((s) => s.priceVaries);

  if (sum === 0 && hasVaries) return "In-Salon Quote";
  if (hasVaries) return `$${sum}+ (varies)`;
  return hasPlus ? `$${sum}+` : `$${sum}`;
}

function formatMinutesToTime(totalMinutes) {
  const hrs24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const period = hrs24 >= 12 ? "PM" : "AM";
  const hrs12 = hrs24 % 12 === 0 ? 12 : hrs24 % 12;
  const minStr = mins < 10 ? "0" + mins : String(mins);
  return `${hrs12}:${minStr} ${period}`;
}

function parseTimeToMinutes(timeStr) {
  if (!timeStr) return 0;
  const parts = timeStr.trim().split(" ");
  if (parts.length < 2) return 0;
  const [hStr, mStr] = parts[0].split(":");
  let h = parseInt(hStr, 10);
  const m = parseInt(mStr, 10) || 0;
  const period = parts[1].toUpperCase();
  if (period === "PM" && h !== 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  return h * 60 + m;
}
