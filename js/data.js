/* ==========================================================================
   EXPO SALON — ILLUSTRATIVE DEMO DATA & STORAGE HELPERS (data.js)
   NOTE: All prices, durations, team profiles, hours, and testimonials are
   illustrative demo content for client presentation purposes only.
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
      { days: "Monday – Friday", time: "10:00 AM – 6:00 PM", openMin: 600, closeMin: 1080 },
      { days: "Saturday", time: "10:00 AM – 4:00 PM", openMin: 600, closeMin: 960 },
      { days: "Sunday", time: "Closed", openMin: null, closeMin: null }
    ]
  },

  homePreviewCategories: [
    {
      id: "haircuts-styling",
      num: "01",
      title: "Haircuts & Styling",
      description: "Tailored cuts, trims, and effortless blowouts shaped around your natural texture and daily routine.",
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
      link: "services.html?category=haircuts-styling"
    },
    {
      id: "hair-coloring",
      num: "02",
      title: "Hair Coloring",
      description: "Dimensional highlights, seamless root touch-ups, and rich all-over color with a personal consultation.",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
      link: "services.html?category=hair-coloring"
    },
    {
      id: "hair-treatments",
      num: "03",
      title: "Hair Treatments",
      description: "Restorative conditioning, bond-building Olaplex care, and deep moisture repair for healthy shine.",
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=80",
      link: "services.html?category=hair-treatments"
    },
    {
      id: "manicure",
      num: "04",
      title: "Manicure",
      description: "Clean shaping, gentle cuticle care, relaxing hand massage, and polished finishes that last.",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
      link: "services.html?category=nail-services&highlight=manicure"
    },
    {
      id: "pedicure",
      num: "05",
      title: "Pedicure",
      description: "Unrushed classic and gel pedicure treatments in a calm, friendly setting for total refreshment.",
      image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80",
      link: "services.html?category=nail-services&highlight=pedicure"
    },
    {
      id: "eyebrow-waxing",
      num: "06",
      title: "Eyebrow Waxing",
      description: "Gentle, precise brow shaping designed to frame your features naturally and cleanly.",
      image: "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=80",
      link: "services.html?category=waxing-grooming"
    }
  ],

  serviceCategories: [
    {
      id: "haircuts-styling",
      code: "A",
      name: "Haircuts & Styling",
      tagline: "Personalized cuts, clean trims, and polished everyday or occasion styling."
    },
    {
      id: "hair-coloring",
      code: "B",
      name: "Hair Coloring",
      tagline: "Thoughtful color services ranging from subtle root maintenance to dimensional highlights."
    },
    {
      id: "hair-treatments",
      code: "C",
      name: "Hair Treatments",
      tagline: "Nourishing treatments focused on softness, strength, and long-term hair health."
    },
    {
      id: "nail-services",
      code: "D",
      name: "Nail Services",
      tagline: "Attentive hand and foot care featuring classic polish and long-wear gel finishes."
    },
    {
      id: "waxing-grooming",
      code: "E",
      name: "Waxing & Grooming",
      tagline: "Quick, gentle facial grooming for a neat and refreshed look."
    }
  ],

  services: [
    // A. Haircuts & Styling
    {
      id: "womens-haircut",
      categoryId: "haircuts-styling",
      name: "Women's Haircut",
      price: 45,
      duration: 45,
      description: "Includes a personal consultation, relaxing wash, customized cut, and signature blowout finish."
    },
    {
      id: "mens-haircut",
      categoryId: "haircuts-styling",
      name: "Men's Haircut",
      price: 30,
      duration: 30,
      description: "Tailored scissor or clipper cut with clean neckline detailing, rinse, and effortless styling."
    },
    {
      id: "hair-trim",
      categoryId: "haircuts-styling",
      name: "Hair Trim",
      price: 25,
      duration: 30,
      description: "Shape maintenance and split-end refresh to keep your current style looking healthy and neat."
    },
    {
      id: "blowout-styling",
      categoryId: "haircuts-styling",
      name: "Blowout & Styling",
      price: 40,
      duration: 45,
      description: "Cleansing shampoo and conditioning followed by a smooth, voluminous round-brush blowout."
    },

    // B. Hair Coloring
    {
      id: "full-hair-color",
      categoryId: "hair-coloring",
      name: "Full Hair Color",
      price: 95,
      duration: 120,
      description: "Single-process all-over color application from roots to ends for rich, even coverage and shine."
    },
    {
      id: "root-touch-up",
      categoryId: "hair-coloring",
      name: "Root Touch-Up",
      price: 65,
      duration: 90,
      description: "Seamless color matching focused on new regrowth and gray coverage, finished with a gentle style."
    },
    {
      id: "highlights",
      categoryId: "hair-coloring",
      name: "Highlights",
      price: 120,
      duration: 150,
      description: "Custom foil placement to create natural brightness, soft contrast, and multi-tonal dimension."
    },
    {
      id: "color-consultation",
      categoryId: "hair-coloring",
      name: "Color Consultation",
      price: 20,
      duration: 20,
      description: "One-on-one shade planning, hair health assessment, and timing discussion before a major color service."
    },

    // C. Hair Treatments
    {
      id: "deep-conditioning",
      categoryId: "hair-treatments",
      name: "Deep Conditioning",
      price: 45,
      duration: 45,
      description: "Intensive moisture mask infusion designed to restore softness, manageability, and natural luster."
    },
    {
      id: "olaplex-treatment",
      categoryId: "hair-treatments",
      name: "Olaplex Treatment",
      price: 55,
      duration: 45,
      description: "Targeted bond-building care that strengthens fragile or color-treated strands from within."
    },
    {
      id: "hair-repair-treatment",
      categoryId: "hair-treatments",
      name: "Hair Repair Treatment",
      price: 65,
      duration: 60,
      description: "Restorative protein and hydration therapy for dry, heat-stressed, or damaged hair textures."
    },

    // D. Nail Services
    {
      id: "manicure",
      categoryId: "nail-services",
      name: "Manicure",
      price: 25,
      duration: 40,
      description: "Nail shaping, gentle cuticle care, soothing hand massage, and your choice of classic polish."
    },
    {
      id: "pedicure",
      categoryId: "nail-services",
      name: "Pedicure",
      price: 40,
      duration: 50,
      description: "Warm foot soak, exfoliation, nail & cuticle detailing, lower-leg massage, and classic polish."
    },
    {
      id: "gel-pedicure",
      categoryId: "nail-services",
      name: "Gel Pedicure",
      price: 55,
      duration: 60,
      description: "Complete relaxing pedicure paired with a chip-resistant, high-gloss cured gel finish."
    },

    // E. Waxing & Grooming
    {
      id: "eyebrow-waxing",
      categoryId: "waxing-grooming",
      name: "Eyebrow Waxing",
      price: 15,
      duration: 15,
      description: "Gentle warm wax cleanup and shaping tailored to complement your natural brow arch."
    }
  ],

  team: [
    {
      id: "mickey",
      name: "Mickey",
      role: "Hair Stylist",
      sampleBadge: "Sample Profile",
      categories: ["haircuts-styling", "hair-coloring", "hair-treatments"],
      specialties: ["Haircuts & Styling", "Hair Coloring", "Highlights", "Hair Treatments"],
      intro: "Focused on approachable, easy-to-maintain haircuts and natural-looking color tailored to each client's everyday comfort.",
      image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "lily",
      name: "Lily",
      role: "Nail Care Specialist",
      sampleBadge: "Sample Profile",
      categories: ["nail-services", "waxing-grooming"],
      specialties: ["Manicure", "Pedicure", "Gel Pedicure", "Eyebrow Waxing"],
      intro: "Dedicated to attentive nail care and gentle brow grooming in a calm, unrushed, and welcoming chair.",
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "vivian",
      name: "Vivian",
      role: "Hair Stylist",
      sampleBadge: "Sample Profile",
      categories: ["haircuts-styling", "hair-coloring", "hair-treatments"],
      specialties: ["Women's & Men's Cuts", "Blowout & Styling", "Root Touch-Up", "Conditioning Care"],
      intro: "Passionate about thoughtful consultations, smooth blowouts, and helping guests leave feeling refreshed and confident.",
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80"
    }
  ],

  gallery: [
    {
      id: "gal-1",
      category: "hair-styling",
      categoryLabel: "Hair Styling",
      title: "Soft Layered Waves & Blowout",
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-2",
      category: "hair-color",
      categoryLabel: "Hair Color",
      title: "Warm Dimensional Copper & Brunette",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-3",
      category: "salon-interior",
      categoryLabel: "Salon Interior",
      title: "Bright Neighborhood Styling Stations",
      image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-4",
      category: "haircuts",
      categoryLabel: "Haircuts",
      title: "Precision Textured Bob Cut",
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-5",
      category: "nails",
      categoryLabel: "Nails",
      title: "Neutral Editorial Manicure Finish",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-6",
      category: "hair-color",
      categoryLabel: "Hair Color",
      title: "Sunlit Honey Highlights",
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-7",
      category: "haircuts",
      categoryLabel: "Haircuts",
      title: "Tailored Scissor Finish & Trim",
      image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-8",
      category: "nails",
      categoryLabel: "Nails",
      title: "Relaxing Classic & Gel Pedicure",
      image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-9",
      category: "salon-interior",
      categoryLabel: "Salon Interior",
      title: "Warm Mirrors & Welcoming Atmosphere",
      image: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-10",
      category: "hair-styling",
      categoryLabel: "Hair Styling",
      title: "Smooth Volume & Shine Finish",
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-11",
      category: "hair-color",
      categoryLabel: "Hair Color",
      title: "Soft Blend Root Touch-Up & Gloss",
      image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=85"
    },
    {
      id: "gal-12",
      category: "nails",
      categoryLabel: "Nails",
      title: "Clean Cuticle Detailing & Polish",
      image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=85"
    }
  ],

  testimonials: [
    {
      id: "test-1",
      quote: "A warm, relaxed neighborhood space where you never feel rushed. My haircut and blowout looked effortless and held their shape for weeks.",
      author: "Sample Guest Review — Haircut & Styling",
      tag: "Illustrative Demo Testimonial"
    },
    {
      id: "test-2",
      quote: "Having both hair care and a genuinely careful gel pedicure in one friendly spot makes self-care days so simple and comfortable.",
      author: "Sample Guest Review — Nail Care",
      tag: "Illustrative Demo Testimonial"
    },
    {
      id: "test-3",
      quote: "Thoughtful consultation before coloring and honest advice about what would keep my hair healthiest. Friendly faces every single visit.",
      author: "Sample Guest Review — Color & Treatment",
      tag: "Illustrative Demo Testimonial"
    }
  ]
};

/* ── LOCALSTORAGE HELPERS FOR DEMO APPOINTMENTS ── */
const EXPO_STORAGE_KEY = "expo_salon_demo_appointments_v1";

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
    console.error("Could not persist demo appointments:", e);
  }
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
