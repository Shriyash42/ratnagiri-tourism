import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Search,
  MapPin,
  CalendarDays,
  Users,
  ChevronRight,
  PlayCircle,
  Map,
  ShieldCheck,
  Compass,
  Star,
} from "lucide-react";

import Navbar from "./Navbar";
import { useLanguage } from "../context/LanguageContext";

const heroContainerAnimation = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const heroItemAnimation = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function HeroClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(now)
    .toUpperCase();

  const date = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    month: "short",
    day: "2-digit",
  })
    .format(now)
    .toUpperCase();

  return (
    <motion.div
      variants={heroItemAnimation}
      className="mb-5 text-center text-white"
    >
      <p className="text-3xl font-light leading-none tracking-tight sm:text-4xl">
        {time}
      </p>
      <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/75 sm:text-[10px]">
        {date} · Ratnagiri IST
      </p>
    </motion.div>
  );
}

function Hero() {
  const navigate = useNavigate();
  const { text } = useLanguage();

  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("All");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("1");

  const quickStats = [
    { number: "15+", label: text.touristPlacesCount },
    { number: "6+", label: text.hiddenGemsCount },
    { number: "11", label: text.staysCount },
    { number: "24/7", label: text.safetySupportCount },
  ];

  function handleSearch(event) {
    event.preventDefault();

    if (category === "Local Food") {
      const foodSection = document.querySelector("#food");
      if (foodSection) {
        foodSection.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    const query = new URLSearchParams();

    if (destination.trim()) {
      query.set("search", destination.trim());
    }

    if (category !== "All") {
      query.set("category", category);
    }

    if (travelDate) {
      query.set("date", travelDate);
    }

    if (travellers) {
      query.set("travellers", travellers);
    }

    const qs = query.toString();
    navigate(qs ? `/explore?${qs}` : "/explore");
  }

  function scrollToPlaces() {
    const placesSection = document.querySelector("#places");

    if (placesSection) {
      placesSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-slate-950"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/16354184/pexels-photo-16354184.jpeg')",
        }}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: "easeOut" }}
      />

      {/* Background overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/50 to-slate-950" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(249,115,22,0.17),transparent_40%)]" />

      {/* Decorative animated light */}
      <motion.div
        animate={{
          x: [0, 70, 0],
          y: [0, 35, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[-100px] top-1/3 h-80 w-80 rounded-full bg-orange-500/15 blur-[110px]"
      />

      <Navbar />

      {/* Main hero content */}
      <motion.div
        variants={heroContainerAnimation}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-5 pb-14 pt-32 text-center text-white sm:px-8 lg:pt-36"
      >
        <HeroClock />

        {/* Badge */}
        <motion.div
          variants={heroItemAnimation}
          className="mb-6 flex items-center gap-2 rounded-full border border-orange-400/25 bg-slate-950/45 px-4 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-orange-300 shadow-xl backdrop-blur-xl sm:px-5 sm:text-[10px]"
        >
          <Compass size={14} />
          {text.heroBadge}
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={heroItemAnimation}
          className="max-w-6xl text-4xl font-black leading-[0.98] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-[88px]"
        >
          {text.heroLineOne}
          <span className="mt-2 block bg-gradient-to-r from-orange-300 via-orange-400 to-orange-600 bg-clip-text text-transparent">
            {text.heroLineTwo}
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={heroItemAnimation}
          className="mt-7 max-w-3xl text-sm leading-7 text-slate-200 sm:text-base md:text-lg md:leading-8"
        >
          {text.heroDescription}
        </motion.p>

        {/* Trust badges */}
        <motion.div
          variants={heroItemAnimation}
          className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-wider text-slate-200"
        >
          <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2 backdrop-blur">
            <ShieldCheck size={14} className="text-emerald-400" />
            {text.safetySupport}
          </span>

          <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2 backdrop-blur">
            <Map size={14} className="text-cyan-400" />
            {text.mapsDirections}
          </span>

          <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2 backdrop-blur">
            <Star size={14} className="text-yellow-400" />
            {text.localRecommendations}
          </span>
        </motion.div>

        {/* Search panel */}
        <motion.form
          variants={heroItemAnimation}
          onSubmit={handleSearch}
          className="mt-9 w-full max-w-6xl rounded-3xl border border-white/15 bg-white/10 p-3 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
        >
          <div className="grid gap-2 lg:grid-cols-[1.45fr_1fr_1fr_0.85fr_auto]">
            {/* Destination */}
            <label className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left">
              <MapPin size={19} className="shrink-0 text-orange-500" />
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                  {text.destination}
                </span>
                <input
                  type="text"
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                  placeholder={text.destinationPlaceholder}
                  className="mt-1 w-full bg-transparent text-xs font-semibold text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400"
                />
              </span>
            </label>

            {/* Category */}
            <label className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left">
              <Compass size={19} className="shrink-0 text-orange-500" />
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                  {text.category}
                </span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="mt-1 w-full cursor-pointer bg-transparent text-xs font-semibold text-slate-800 outline-none"
                >
                  <option value="All">{text.allCategories}</option>
                  <option value="Beach">{text.beaches}</option>
                  <option value="Fort">{text.historicForts}</option>
                  <option value="Hidden Gem">{text.hiddenGemsCategory}</option>
                  <option value="Temple">{text.religiousPlaces}</option>
                  <option value="Local Food">{text.localFood}</option>
                </select>
              </span>
            </label>

            {/* Date */}
            <label className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left">
              <CalendarDays size={19} className="shrink-0 text-orange-500" />
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                  {text.travelDate}
                </span>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(event) => setTravelDate(event.target.value)}
                  className="mt-1 w-full cursor-pointer bg-transparent text-xs font-semibold text-slate-800 outline-none"
                />
              </span>
            </label>

            {/* Travellers */}
            <label className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left">
              <Users size={19} className="shrink-0 text-orange-500" />
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">
                  {text.travellers}
                </span>
                <select
                  value={travellers}
                  onChange={(event) => setTravellers(event.target.value)}
                  className="mt-1 w-full cursor-pointer bg-transparent text-xs font-semibold text-slate-800 outline-none"
                >
                  <option value="1">{text.oneTraveller}</option>
                  <option value="2">{text.twoTravellers}</option>
                  <option value="3">{text.threeTravellers}</option>
                  <option value="4">{text.fourTravellers}</option>
                  <option value="5">{text.fiveTravellers}</option>
                </select>
              </span>
            </label>

            {/* Search */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-orange-500 px-7 text-xs font-black uppercase tracking-widest text-white shadow-xl shadow-orange-950/25 transition hover:bg-orange-600 lg:min-h-16"
            >
              <Search size={18} />
              {text.search}
            </motion.button>
          </div>
        </motion.form>

        {/* Action buttons */}
        <motion.div
          variants={heroItemAnimation}
          className="mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <motion.button
            type="button"
            onClick={scrollToPlaces}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-4 text-xs font-black uppercase tracking-widest text-white shadow-xl transition hover:bg-orange-600"
          >
            {text.exploreDestinations}
            <ChevronRight size={17} />
          </motion.button>

          <motion.button
            type="button"
            onClick={() => navigate("/explore?mode=planner")}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-xs font-black uppercase tracking-widest text-white backdrop-blur transition hover:bg-white hover:text-slate-950"
          >
            <PlayCircle size={17} />
            {text.planTrip}
          </motion.button>
        </motion.div>

        {/* Statistics */}
        <motion.div
          variants={heroItemAnimation}
          className="mt-12 grid w-full max-w-4xl grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/35 backdrop-blur-xl sm:grid-cols-4"
        >
          {quickStats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-4 py-5 ${
                index !== quickStats.length - 1
                  ? "border-r border-white/10"
                  : ""
              } ${
                index < 2
                  ? "border-b border-white/10 sm:border-b-0"
                  : ""
              }`}
            >
              <p className="text-xl font-black text-orange-400 sm:text-2xl">
                {stat.number}
              </p>
              <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.16em] text-slate-300 sm:text-[9px]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          type="button"
          onClick={scrollToPlaces}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="mt-10 text-slate-300"
        >
          <p className="text-[8px] font-bold uppercase tracking-[0.3em]">
            {text.scrollDiscover}
          </p>
          <p className="mt-1 text-xl">↓</p>
        </motion.button>
      </motion.div>
    </section>
  );
}

export default Hero;
