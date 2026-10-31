
import React from "react";
import { Link } from "react-router-dom";
import {
  Waves,
  Castle,
  Trees,
  Utensils,
  MapPinned,
  BedDouble,
  Route,
  ArrowRight,
} from "lucide-react";

import Hero from "../components/Hero";
import PopularPlaces from "../components/PopularPlaces";
import EmergencySection from "../components/EmergencySection";
import Footer from "../components/Footer";

const discoverItems = [
  {
    title: "Beautiful Beaches",
    description: "Discover peaceful beaches and coastal views.",
    icon: Waves,
  },
  {
    title: "Historic Forts",
    description: "Explore the history and heritage of Konkan.",
    icon: Castle,
  },
  {
    title: "Nature & Hidden Gems",
    description: "Find waterfalls, greenery and quiet places.",
    icon: Trees,
  },
  {
    title: "Local Food",
    description: "Experience authentic Konkani flavours.",
    icon: Utensils,
  },
];

const journeyItems = [
  {
    title: "Explore Destinations",
    description: "Find beaches, forts, temples and scenic places.",
    icon: MapPinned,
    link: "/explore",
    action: "Explore places",
  },
  {
    title: "Find Your Stay",
    description: "Discover resorts, hotels and comfortable stays.",
    icon: BedDouble,
    link: "/stays",
    action: "Explore stays",
  },
  {
    title: "Plan Your Route",
    description: "Choose destinations and plan your Konkan journey.",
    icon: Route,
    link: "/explore",
    action: "Plan a trip",
  },
];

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

            return (
              <Link
                to="/explore"
                key={item.title}
                className="group rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
              >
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
              </Link>
            );
          })}
        </div>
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
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800">
      <Hero />

      <main>
        <div id="destinations">
          <PopularPlaces />
        </div>

        <DiscoverKonkan />

        <PlanJourney />

        <EmergencySection />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
