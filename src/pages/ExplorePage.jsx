import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Compass,
  HeartPulse,
  Map,
  MapPin,
  Navigation,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  Users,
  X,
  Zap,
} from "lucide-react";

import { DESTINATIONS_LIST } from "../Data/placeDetails";
import { getGoogleMapsDirectionsUrl } from "../utils/maps";

const GUIDE_DEFAULTS = {
  "ratnadurg-fort": {
    name: "Fort Heritage Guide (Sample)",
    experience: "8 Years",
    languages: "Marathi, Hindi",
    fee: 300,
  },
  "jaigad-fort": {
    name: "Coastal History Guide (Sample)",
    experience: "5 Years",
    languages: "Marathi, Hindi",
    fee: 250,
  },
  ganpatipule: {
    name: "Temple & Culture Guide (Sample)",
    experience: "12 Years",
    languages: "Marathi, Hindi, Sanskrit",
    fee: 400,
  },
  "are-ware": {
    name: "Scenic Trail Guide (Sample)",
    experience: "4 Years",
    languages: "Marathi, English, Hindi",
    fee: 350,
  },
  "thiba-palace": {
    name: "Royal History Guide (Sample)",
    experience: "15 Years",
    languages: "English, Marathi, Hindi",
    fee: 500,
  },
  "bhatye-beach": {
    name: "Local Coastal Guide (Sample)",
    experience: "6 Years",
    languages: "Marathi, Hindi",
    fee: 200,
  },
};

const PLACES_DATA = DESTINATIONS_LIST.map((place) => ({
  id: place.id,
  name: place.name,
  category: place.tags?.[0] || place.category,
  displayCategory: place.category,
  tags: place.tags || [place.category],
  isHiddenGem: Boolean(place.isHiddenGem),
  rating: place.rating || 4.6,
  price: 0,
  location: place.location,
  bestTime: place.quickFacts?.bestTime || "October to March",
  description: place.overview,
  image: place.heroImage,
  fallbackImage:
    place.fallbackImage ||
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop",
  mapsUrl: place.mapsUrl,
  guide: GUIDE_DEFAULTS[place.id] || {
    name: "Optional local guide",
    experience: "On request",
    languages: "Marathi, Hindi",
    fee: 0,
  },
}));

const RENTAL_SHOPS = [
  {
    id: "srinath-rentals",
    shopName: "City Two-Wheeler Rentals (Sample)",
    rating: 4.8,
    location: "Ratnagiri City Centre",
    fleet: [
      { bikeId: "s-bullet", name: "Royal Enfield 350", rate: 900, icon: "🏍️" },
      { bikeId: "s-activa", name: "Honda Activa 6G", rate: 400, icon: "🛵" },
    ],
  },
  {
    id: "coastal-rentals",
    shopName: "Coastal Tours & Scooters (Sample)",
    rating: 4.7,
    location: "Thibaw Palace / Station Road",
    fleet: [
      { bikeId: "a-bullet", name: "RE Classic 350", rate: 850, icon: "🏍️" },
      { bikeId: "a-dio", name: "Honda Dio", rate: 380, icon: "🛵" },
    ],
  },
];

const CATEGORIES = [
  "All",
  "Beach",
  "Fort",
  "Temple",
  "Historical",
  "Hidden Gem",
];

const CATEGORY_PARAM_MAP = {
  all: "All",
  "all categories": "All",
  beach: "Beach",
  beaches: "Beach",
  fort: "Fort",
  forts: "Fort",
  "historic forts": "Fort",
  temple: "Temple",
  temples: "Temple",
  "religious places": "Temple",
  spiritual: "Temple",
  historical: "Historical",
  heritage: "Historical",
  "hidden gem": "Hidden Gem",
  "hidden gems": "Hidden Gem",
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

function normalizeCategoryParam(value) {
  if (!value) return "All";
  return CATEGORY_PARAM_MAP[value.trim().toLowerCase()] || "All";
}

function ExplorePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const plannerRef = useRef(null);
  const rentalsRef = useRef(null);

  const searchQuery = searchParams.get("search") || "";
  const selectedCategory = normalizeCategoryParam(searchParams.get("category"));
  const initialTravellers = Math.max(
    1,
    Math.min(10, parseInt(searchParams.get("travellers"), 10) || 1)
  );

  const [expandedShopId, setExpandedShopId] = useState("srinath-rentals");
  const [activeRentalSelection, setActiveRentalSelection] = useState(null);
  const [rentalDays, setRentalDays] = useState(1);
  const [rentalSuccess, setRentalSuccess] = useState(false);
  const [pinnedSpots, setPinnedSpots] = useState([]);
  const [groupSize, setGroupSize] = useState(initialTravellers);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [activeCallNotice, setActiveCallNotice] = useState("");
  const [plannerHighlighted, setPlannerHighlighted] = useState(false);

  // Handle ?mode=planner and #rentals scrolling
  useEffect(() => {
    if (searchParams.get("mode") === "planner" && plannerRef.current) {
      const timer = setTimeout(() => {
        plannerRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        setPlannerHighlighted(true);
        setTimeout(() => setPlannerHighlighted(false), 2200);
      }, 200);
      return () => clearTimeout(timer);
    }

    if (location.hash === "#rentals" && rentalsRef.current) {
      const timer = setTimeout(() => {
        rentalsRef.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [searchParams, location.hash]);

  const hiddenGemCount = useMemo(
    () => PLACES_DATA.filter((place) => place.isHiddenGem).length,
    []
  );

  const filteredPlaces = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PLACES_DATA.filter((place) => {
      const matchText =
        !query ||
        place.name.toLowerCase().includes(query) ||
        place.description.toLowerCase().includes(query) ||
        place.location.toLowerCase().includes(query) ||
        place.tags.some((tag) => tag.toLowerCase().includes(query));

      const matchCategory =
        selectedCategory === "All" ||
        place.tags.includes(selectedCategory) ||
        (selectedCategory === "Hidden Gem" && place.isHiddenGem);

      return matchText && matchCategory;
    });
  }, [searchQuery, selectedCategory]);

  const routeCalculations = useMemo(() => {
    let entryFees = 0;
    let guideFees = 0;

    pinnedSpots.forEach((spot) => {
      entryFees += spot.price;
      guideFees += spot.guide.fee;
    });

    const bikeFees = activeRentalSelection
      ? activeRentalSelection.bike.rate * rentalDays
      : 0;

    const total = entryFees + guideFees + bikeFees;

    return {
      entryTotal: entryFees,
      guideTotal: guideFees,
      bikeTotal: bikeFees,
      grandTotal: total,
      perPersonShare: Math.round(total / Math.max(1, groupSize)),
    };
  }, [pinnedSpots, activeRentalSelection, rentalDays, groupSize]);

  function handleSearchChange(value) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set("search", value);
    } else {
      next.delete("search");
    }
    setSearchParams(next, { replace: true });
  }

  function handleCategoryClick(category) {
    const next = new URLSearchParams(searchParams);
    if (category === "All") {
      next.delete("category");
    } else {
      next.set("category", category);
    }
    setSearchParams(next, { replace: true });
  }

  function handleResetFilters() {
    setSearchParams({}, { replace: true });
  }

  const moveSpot = (index, direction) => {
    const updated = [...pinnedSpots];
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= updated.length) {
      return;
    }

    [updated[index], updated[targetIndex]] = [
      updated[targetIndex],
      updated[index],
    ];

    setPinnedSpots(updated);
  };

  const handleSmartOptimize = () => {
    setIsOptimizing(true);

    setTimeout(() => {
      const categoryOrder = {
        Historical: 1,
        Fort: 2,
        Temple: 3,
        Beach: 4,
      };

      const sorted = [...pinnedSpots].sort(
        (a, b) =>
          (categoryOrder[a.category] || 9) - (categoryOrder[b.category] || 9)
      );

      setPinnedSpots(sorted);
      setIsOptimizing(false);
    }, 500);
  };

  const getWhatsAppShareLink = () => {
    let message = `*📍 My Ratnagiri Tour Plan*\n\n`;

    pinnedSpots.forEach((spot, index) => {
      message += `${index + 1}. ${spot.name} (${spot.displayCategory})\n`;
    });

    if (activeRentalSelection) {
      message += `\n*🛵 Ride:* ${activeRentalSelection.bike.name} (${rentalDays} day(s))`;
    }

    message += `\n*👥 Travellers:* ${groupSize}`;
    message += `\n*💰 Estimated Budget:* ₹${routeCalculations.grandTotal}`;

    return `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
  };

  const triggerCallRouting = (serviceName) => {
    setActiveCallNotice(`Opening phone dialer for ${serviceName}...`);
    setTimeout(() => setActiveCallNotice(""), 4000);
  };

  const openGoogleMaps = (place) => {
    const targetUrl =
      place.mapsUrl || getGoogleMapsDirectionsUrl(`${place.name}, Ratnagiri`);
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  };

  const togglePinnedPlace = (place) => {
    const isPinned = pinnedSpots.some((item) => item.id === place.id);

    if (isPinned) {
      setPinnedSpots((prev) => prev.filter((item) => item.id !== place.id));
    } else {
      setPinnedSpots((prev) => [...prev, place]);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7f9] text-slate-900">
      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky top-0 z-50 border-b border-white/60 bg-white/85 backdrop-blur-2xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
              aria-label="Back to Home"
            >
              <ArrowLeft size={18} />
            </button>

            <Link
              to="/"
              className="flex items-center gap-3 font-black tracking-tight"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg">
                <Compass size={20} />
              </span>

              <span className="text-lg">
                Ratnagiri <span className="text-orange-500">Tourism</span>
              </span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => navigate("/stays")}
            className="group inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.16em] text-white transition hover:bg-orange-500 sm:px-5"
          >
            Reserve Stays
            <ArrowRight
              size={15}
              className="transition group-hover:translate-x-1"
            />
          </button>
        </div>
      </motion.nav>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        {/* HERO */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-2xl shadow-slate-900/10"
        >
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1800&auto=format&fit=crop"
              alt="Ratnagiri coast"
              className="h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/35" />
          </div>

          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="relative grid gap-10 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1.25fr_0.75fr] lg:px-14 lg:py-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-orange-200 backdrop-blur">
                <Sparkles size={14} />
                Explore the Konkan coast
              </div>

              <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Find your next{" "}
                <span className="text-orange-400">Ratnagiri escape.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Discover beaches, sea forts, hidden gems, temples and heritage
                museums. Build a route, estimate your trip and navigate directly
                with Google Maps.
              </p>

              <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
                <HeroStat value={PLACES_DATA.length} label="Destinations" />
                <HeroStat value={hiddenGemCount} label="Hidden gems" />
                <HeroStat value={CATEGORIES.length - 1} label="Categories" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.55 }}
              className="self-end rounded-[1.75rem] border border-white/10 bg-white/10 p-4 backdrop-blur-xl sm:p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                    Quick Discovery
                  </p>
                  <p className="mt-1 text-sm font-bold">
                    Search the coast in seconds
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500 text-white">
                  <Search size={18} />
                </div>
              </div>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => handleSearchChange(event.target.value)}
                  placeholder="Search forts, beaches, temples..."
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/70 py-4 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-orange-400"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryClick(category)}
                    className={`rounded-full px-3 py-2 text-[9px] font-black uppercase tracking-[0.14em] transition ${
                      selectedCategory === category
                        ? "bg-orange-500 text-white"
                        : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* SECTION HEADING */}
        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-orange-500">
              Curated destinations
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              {selectedCategory === "All"
                ? "Places worth the journey"
                : `${selectedCategory} destinations`}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
              Choose a place, add it to your route planner and open detailed
              travel information whenever you are ready.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {(searchQuery || selectedCategory !== "All") && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-slate-600 transition hover:border-orange-300 hover:text-orange-600"
              >
                Reset
              </button>
            )}

            <div className="inline-flex w-fit items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-slate-600 shadow-sm">
              <MapPin size={16} className="text-orange-500" />
              {filteredPlaces.length} destinations found
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* DESTINATIONS */}
          <motion.div
            key={`${selectedCategory}-${searchQuery}`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid gap-6 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredPlaces.map((place, index) => {
                const isPinned = pinnedSpots.some(
                  (item) => item.id === place.id
                );

                const isFeatured = index === 0 && filteredPlaces.length > 2;

                return (
                  <motion.article
                    key={place.id}
                    layout
                    variants={itemVariants}
                    exit={{ opacity: 0, scale: 0.96 }}
                    whileHover={{ y: -6 }}
                    className={`group overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-sm transition hover:border-orange-200 hover:shadow-2xl hover:shadow-slate-900/10 ${
                      isFeatured ? "md:col-span-2" : ""
                    }`}
                  >
                    <div
                      className={
                        isFeatured
                          ? "grid h-full md:grid-cols-[1.1fr_0.9fr]"
                          : "flex h-full flex-col"
                      }
                    >
                      <div
                        className={`relative overflow-hidden bg-slate-200 ${
                          isFeatured ? "min-h-[300px]" : "aspect-[4/3]"
                        }`}
                      >
                        <img
                          src={place.image}
                          alt={place.name}
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = place.fallbackImage;
                          }}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />

                        <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.15em] text-slate-800 backdrop-blur">
                            {place.displayCategory}
                          </span>

                          {place.isHiddenGem && (
                            <span className="rounded-full bg-emerald-600/90 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.15em] text-white backdrop-blur">
                              Hidden Gem
                            </span>
                          )}

                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-3 py-1.5 text-[10px] font-black text-white backdrop-blur">
                            <Star
                              size={12}
                              fill="currentColor"
                              className="text-amber-400"
                            />
                            {place.rating}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => togglePinnedPlace(place)}
                          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur transition ${
                            isPinned
                              ? "border-emerald-400/30 bg-emerald-500 text-white"
                              : "border-white/20 bg-slate-950/35 text-white hover:bg-white hover:text-slate-950"
                          }`}
                          aria-label={
                            isPinned ? "Remove from route" : "Add to route"
                          }
                        >
                          {isPinned ? (
                            <Zap size={17} fill="currentColor" />
                          ) : (
                            <Map size={17} />
                          )}
                        </button>

                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white">
                          <div className="flex items-center gap-1.5 text-xs text-slate-200">
                            <MapPin size={14} />
                            {place.location}
                          </div>

                          {isPinned && (
                            <span className="rounded-full bg-emerald-500 px-3 py-1 text-[9px] font-black uppercase tracking-wider">
                              Added
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-orange-500">
                          <CalendarDays size={14} />
                          Best time: {place.bestTime}
                        </div>

                        <h3
                          className={`mt-3 font-black tracking-tight text-slate-950 ${
                            isFeatured ? "text-2xl sm:text-3xl" : "text-xl"
                          }`}
                        >
                          {place.name}
                        </h3>

                        <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                          {place.description}
                        </p>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => navigate(`/place/${place.id}`)}
                            className="group/button inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[10px] font-black uppercase tracking-[0.13em] text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                          >
                            View Details
                            <ArrowRight
                              size={14}
                              className="transition group-hover/button:translate-x-1"
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => openGoogleMaps(place)}
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-[10px] font-black uppercase tracking-[0.13em] text-white transition hover:bg-orange-500"
                          >
                            <Navigation size={14} />
                            Navigate
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>

            {filteredPlaces.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[1.75rem] border border-dashed border-slate-300 bg-white px-6 py-16 text-center md:col-span-2"
              >
                <Search size={28} className="mx-auto text-slate-300" />
                <p className="mt-4 font-black text-slate-800">
                  No destination found
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Try another place name or category.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 rounded-xl bg-slate-950 px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white"
                >
                  Show All Places
                </button>
              </motion.div>
            )}
          </motion.div>

          {/* SIDEBAR */}
          <motion.aside
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6 lg:sticky lg:top-24"
          >
            {/* ROUTE PLANNER */}
            <motion.section
              ref={plannerRef}
              variants={itemVariants}
              className={`overflow-hidden rounded-[1.75rem] bg-slate-950 text-white shadow-xl shadow-slate-950/10 transition ${
                plannerHighlighted ? "ring-4 ring-orange-400/70" : ""
              }`}
            >
              <div className="border-b border-white/10 bg-gradient-to-r from-orange-500/20 to-transparent p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-orange-300">
                      <Map size={17} />
                      <span className="text-[10px] font-black uppercase tracking-[0.18em]">
                        Route Planner
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-black">Build your day</h3>

                    <p className="mt-2 text-xs leading-6 text-slate-400">
                      Add destinations and arrange them into one simple trip.
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                    <Compass size={20} />
                  </div>
                </div>
              </div>

              <div className="p-5">
                {pinnedSpots.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 px-4 py-8 text-center">
                    <MapPin size={24} className="mx-auto text-slate-600" />
                    <p className="mt-3 text-sm font-bold text-slate-300">
                      Your route is empty
                    </p>
                    <p className="mt-2 text-xs leading-6 text-slate-500">
                      Tap the map icon on any destination card to add it.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pinnedSpots.length > 1 && (
                      <button
                        type="button"
                        onClick={handleSmartOptimize}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-4 py-3 text-[10px] font-black uppercase tracking-[0.14em] transition hover:bg-orange-600"
                      >
                        <Zap size={14} />
                        {isOptimizing
                          ? "Optimizing route..."
                          : "Smart optimize"}
                      </button>
                    )}

                    <div className="max-h-[240px] space-y-2 overflow-y-auto pr-1">
                      {pinnedSpots.map((spot, index) => (
                        <div
                          key={spot.id}
                          className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-xs font-black">
                            {index + 1}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-bold text-white">
                              {spot.name}
                            </p>
                            <p className="mt-1 text-[10px] text-slate-500">
                              {spot.displayCategory}
                            </p>
                          </div>

                          <div className="flex gap-1">
                            <button
                              type="button"
                              onClick={() => moveSpot(index, -1)}
                              disabled={index === 0}
                              className="rounded-lg bg-white/10 p-1.5 text-slate-300 disabled:opacity-20"
                            >
                              <ChevronUp size={13} />
                            </button>

                            <button
                              type="button"
                              onClick={() => moveSpot(index, 1)}
                              disabled={index === pinnedSpots.length - 1}
                              className="rounded-lg bg-white/10 p-1.5 text-slate-300 disabled:opacity-20"
                            >
                              <ChevronDown size={13} />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setPinnedSpots((prev) =>
                                  prev.filter((item) => item.id !== spot.id)
                                )
                              }
                              className="rounded-lg bg-rose-500/15 p-1.5 text-rose-300"
                            >
                              <X size={13} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                          <Users size={15} />
                          Travellers
                        </div>

                        <input
                          type="number"
                          min="1"
                          max="10"
                          value={groupSize}
                          onChange={(event) =>
                            setGroupSize(
                              Math.max(1, parseInt(event.target.value, 10) || 1)
                            )
                          }
                          className="w-14 rounded-xl border border-white/10 bg-slate-950 px-2 py-2 text-center text-xs font-black text-orange-400 outline-none"
                        />
                      </div>

                      <div className="mt-4 border-t border-white/10 pt-4">
                        <div className="flex items-end justify-between">
                          <div>
                            <p className="text-[9px] font-black uppercase tracking-[0.16em] text-slate-500">
                              Estimated total
                            </p>
                            <p className="mt-1 text-2xl font-black">
                              ₹{routeCalculations.grandTotal}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-[9px] font-black uppercase tracking-[0.16em] text-slate-500">
                              Per person
                            </p>
                            <p className="mt-1 text-lg font-black text-emerald-400">
                              ₹{routeCalculations.perPersonShare}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <a
                      href={getWhatsAppShareLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-2xl bg-emerald-500 px-4 py-3 text-center text-[10px] font-black uppercase tracking-[0.14em] text-white transition hover:bg-emerald-600"
                    >
                      Share trip on WhatsApp
                    </a>
                  </div>
                )}
              </div>
            </motion.section>

            {/* SAFETY */}
            <motion.section
              variants={itemVariants}
              className="rounded-[1.75rem] border border-rose-100 bg-gradient-to-br from-rose-50 to-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-rose-600">
                    <ShieldAlert size={17} />
                    <span className="text-[10px] font-black uppercase tracking-[0.18em]">
                      Emergency Help
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-black">
                    Travel with confidence
                  </h3>
                </div>

                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-500" />
              </div>

              {activeCallNotice && (
                <div className="mt-4 rounded-xl bg-slate-950 px-3 py-2 text-center text-[10px] font-bold text-white">
                  {activeCallNotice}
                </div>
              )}

              <div className="mt-5 grid grid-cols-3 gap-2">
                <EmergencyButton
                  href="tel:112"
                  icon={<ShieldAlert size={18} />}
                  label="Emergency"
                  number="112"
                  onClick={() => triggerCallRouting("National Emergency (112)")}
                />

                <EmergencyButton
                  href="tel:108"
                  icon={<HeartPulse size={18} />}
                  label="Ambulance"
                  number="108"
                  onClick={() => triggerCallRouting("Ambulance (108)")}
                />

                <EmergencyButton
                  href="tel:1091"
                  icon={<Zap size={18} />}
                  label="Safety"
                  number="1091"
                  onClick={() => triggerCallRouting("Women Safety (1091)")}
                />
              </div>
            </motion.section>

            {/* RENTALS */}
            <motion.section
              ref={rentalsRef}
              id="rentals"
              variants={itemVariants}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 text-orange-500">
                <Bike size={17} />
                <span className="text-[10px] font-black uppercase tracking-[0.18em]">
                  Vehicle Rentals
                </span>
              </div>

              <h3 className="mt-3 text-lg font-black">Ride around Ratnagiri</h3>
              <p className="mt-1 text-[11px] text-slate-400">
                Indicative daily rates for route budget estimation.
              </p>

              <div className="mt-5 space-y-3">
                {RENTAL_SHOPS.map((shop) => {
                  const isExpanded = expandedShopId === shop.id;

                  return (
                    <div
                      key={shop.id}
                      className="overflow-hidden rounded-2xl border border-slate-200"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedShopId(isExpanded ? null : shop.id)
                        }
                        className="flex w-full items-center justify-between gap-3 bg-slate-50 px-4 py-3 text-left"
                      >
                        <div>
                          <p className="text-xs font-black text-slate-900">
                            {shop.shopName}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            ★ {shop.rating} · {shop.location}
                          </p>
                        </div>

                        {isExpanded ? (
                          <ChevronUp size={16} className="text-slate-400" />
                        ) : (
                          <ChevronDown size={16} className="text-slate-400" />
                        )}
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-2 p-3">
                              {shop.fleet.map((bike) => (
                                <div
                                  key={bike.bikeId}
                                  className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3"
                                >
                                  <div>
                                    <p className="text-xs font-bold text-slate-800">
                                      {bike.icon} {bike.name}
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-400">
                                      ₹{bike.rate}/day
                                    </p>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setActiveRentalSelection({ shop, bike });
                                      setRentalDays(1);
                                      setRentalSuccess(false);
                                    }}
                                    className="rounded-xl bg-slate-950 px-3 py-2 text-[9px] font-black uppercase tracking-wider text-white transition hover:bg-orange-500"
                                  >
                                    Add
                                  </button>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.section>
          </motion.aside>
        </div>
      </main>

      {/* RENTAL MODAL */}
      <AnimatePresence>
        {activeRentalSelection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              className="relative w-full max-w-sm rounded-[1.75rem] bg-white p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveRentalSelection(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200"
              >
                <X size={16} />
              </button>

              {!rentalSuccess ? (
                <>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                    <Bike size={22} />
                  </div>

                  <p className="mt-5 text-[10px] font-black uppercase tracking-[0.18em] text-orange-500">
                    Rental configuration
                  </p>

                  <h2 className="mt-2 text-2xl font-black">
                    {activeRentalSelection.bike.name}
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    {activeRentalSelection.shop.shopName}
                  </p>

                  <label className="mt-6 block text-[10px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Number of days
                  </label>

                  <input
                    type="number"
                    min="1"
                    max="14"
                    value={rentalDays}
                    onChange={(event) =>
                      setRentalDays(
                        Math.max(1, parseInt(event.target.value, 10) || 1)
                      )
                    }
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none focus:border-orange-500"
                  />

                  <div className="mt-4 rounded-2xl bg-slate-950 p-4 text-white">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">
                        Estimated rental
                      </span>
                      <span className="text-lg font-black text-orange-400">
                        ₹{activeRentalSelection.bike.rate * rentalDays}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setRentalSuccess(true)}
                    className="mt-5 w-full rounded-2xl bg-orange-500 px-4 py-3 text-[10px] font-black uppercase tracking-[0.14em] text-white transition hover:bg-orange-600"
                  >
                    Add rental to plan
                  </button>
                </>
              ) : (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                    <Zap size={24} />
                  </div>

                  <h3 className="mt-5 text-xl font-black">Rental added</h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Your route budget has been updated.
                  </p>

                  <button
                    type="button"
                    onClick={() => setActiveRentalSelection(null)}
                    className="mt-6 w-full rounded-2xl bg-slate-950 px-4 py-3 text-[10px] font-black uppercase tracking-[0.14em] text-white"
                  >
                    Continue exploring
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HeroStat({ value, label }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
      <p className="text-2xl font-black text-white">{value}</p>
      <p className="mt-1 text-[9px] font-black uppercase tracking-[0.14em] text-slate-400">
        {label}
      </p>
    </div>
  );
}

function EmergencyButton({ href, icon, label, number, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="rounded-2xl border border-rose-100 bg-white px-2 py-3 text-center transition hover:-translate-y-1 hover:border-rose-200 hover:shadow-md"
    >
      <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
        {icon}
      </span>
      <p className="mt-2 text-[10px] font-black text-slate-800">{label}</p>
      <p className="mt-1 text-[9px] text-slate-400">{number}</p>
    </a>
  );
}

export default ExplorePage;
