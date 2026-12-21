import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Waves,
  Castle,
  Trees,
  Utensils,
  MapPinned,
  BedDouble,
  Route,
  ArrowRight,
  Star,
  MapPin,
} from "lucide-react";

import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import PopularPlaces from "../components/PopularPlaces";
import HiddenGems from "../components/HiddenGems";
import FoodSection from "../components/FoodSection";
import RentalsSection from "../components/RentalsSection";
import GuidesSection from "../components/GuidesSection";
import TravelTips from "../components/TravelTips";
import Testimonials from "../components/Testimonials";
import EmergencySection from "../components/EmergencySection";
import Footer from "../components/Footer";
import { STAYS_DATA } from "../Data/staysData";

const discoverItems = [
  {
    title: "Beautiful Beaches",
    description: "Discover peaceful beaches and sweeping coastal views.",
    icon: Waves,
    link: "/explore?category=Beach",
  },
  {
    title: "Historic Forts",
    description: "Explore Maratha sea forts and Konkan coastal heritage.",
    icon: Castle,
    link: "/explore?category=Fort",
  },
  {
    title: "Nature & Hidden Gems",
    description: "Find waterfalls, turtle beaches and quiet coastal bays.",
    icon: Trees,
    link: "/explore?category=Hidden%20Gem",
  },
  {
    title: "Local Food",
    description: "Experience authentic Malvani seafood and Alphonso mango.",
    icon: Utensils,
    link: "#food",
  },
];

const journeyItems = [
  {
    title: "Explore Destinations",
    description: "Browse 15 curated beaches, forts, temples and museums.",
    icon: MapPinned,
    link: "/explore",
    action: "Explore places",
  },
  {
    title: "Find Your Stay",
    description: "Compare 11 beach resorts, heritage villas and city hotels.",
    icon: BedDouble,
    link: "/stays",
    action: "Explore stays",
  },
  {
    title: "Plan Your Route",
    description: "Pin destinations, calculate budgets and share on WhatsApp.",
    icon: Route,
    link: "/explore?mode=planner",
    action: "Plan a trip",
  },
];

const featuredStays = STAYS_DATA.slice(0, 3);

function DiscoverKonkan() {
  return (
    <section className="bg-[#fff8ef] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-600">
              Experience the Konkan
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Discover What Ratnagiri Offers
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              From beautiful coastlines to historic landmarks and local
              flavours, discover the best of Ratnagiri.
            </p>
          </div>

          <Link
            to="/explore"
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition hover:gap-3"
          >
            Explore everything <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {discoverItems.map((item) => {
            const Icon = item.icon;
            const isHash = item.link.startsWith("#");
            const cardClasses =
              "group block rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg";

            const inner = (
              <>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-orange-600">
                  Discover <ArrowRight size={15} />
                </div>
              </>
            );

            return isHash ? (
              <a key={item.title} href={item.link} className={cardClasses}>
                {inner}
              </a>
            ) : (
              <Link key={item.title} to={item.link} className={cardClasses}>
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturedStaysStrip() {
  return (
    <section className="bg-slate-950 px-5 py-16 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.25em] text-orange-400">
              Coastal Accommodation
            </p>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Popular Resorts & Hotels
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
              Top-rated genuine stays across Ganpatipule, Bhatye, Aare-Ware,
              Pawas and central Ratnagiri.
            </p>
          </div>

          <Link
            to="/stays"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-6 py-3 text-xs font-black uppercase tracking-widest text-orange-400 transition hover:bg-orange-500 hover:text-white"
          >
            View All {STAYS_DATA.length} Stays <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredStays.map((stay) => (
            <Link
              key={stay.id}
              to="/stays"
              className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900 transition hover:-translate-y-1 hover:border-orange-400/40"
            >
              <div className="relative h-52 overflow-hidden bg-slate-800">
                <img
                  src={stay.image}
                  alt={stay.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-900">
                  {stay.type}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                  <Star size={12} fill="currentColor" /> {stay.rating}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-black text-white">{stay.name}</h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin size={13} className="text-orange-400" />
                  {stay.location}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-sm font-black text-orange-400">
                    ₹{new Intl.NumberFormat("en-IN").format(stay.price)}{" "}
                    <span className="text-[11px] font-normal text-slate-400">
                      / night*
                    </span>
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-white group-hover:text-orange-400">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-[11px] text-slate-500">
          *Indicative nightly rates shown for frontend preview; confirm exact
          tariffs directly with properties.
        </p>
      </div>
    </section>
  );
}

function PlanJourney() {
  return (
    <section className="bg-slate-50 px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-600">
            Make your trip easier
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Plan Your Journey
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Everything you need to start exploring Ratnagiri.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {journeyItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.link}
                key={item.title}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white transition group-hover:bg-orange-500">
                  <Icon size={23} />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-orange-600">
                  {item.action}
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      return;
    }

    const timer = setTimeout(() => {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800">
      <Hero />

      <main>
        <CategorySection />

        <div id="destinations">
          <PopularPlaces />
        </div>

        <DiscoverKonkan />

        <HiddenGems />

        <FeaturedStaysStrip />

        <FoodSection />

        <RentalsSection />

        <GuidesSection />

        <PlanJourney />

        <TravelTips />

        <Testimonials />

        <EmergencySection />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
