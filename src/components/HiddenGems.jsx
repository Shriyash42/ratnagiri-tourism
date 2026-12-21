import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { hiddenGems } from "../Data/homeData";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1200&auto=format&fit=crop";

function HiddenGems() {
  const navigate = useNavigate();

  return (
    <section
      id="hidden-gems"
      className="bg-slate-50 px-5 py-16 sm:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-emerald-600">
              Less Crowded Places
            </p>

            <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-5xl">
              Hidden Gems of Ratnagiri
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
              Explore peaceful bays, quiet sea forts, turtle nesting villages
              and Sahyadri cave waterfalls beyond the usual tourist routes.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/explore?category=Hidden%20Gem")}
            className="w-fit rounded-xl border border-emerald-200 bg-emerald-50 px-6 py-3 text-xs font-black uppercase tracking-widest text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
          >
            All Hidden Gems →
          </button>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {hiddenGems.map((place, index) => (
            <motion.article
              key={place.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -8 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden bg-slate-200">
                <img
                  src={place.image}
                  alt={place.name}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full bg-emerald-600/90 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white backdrop-blur">
                  Hidden Gem
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-black text-slate-900">
                  {place.name}
                </h3>

                {place.description && (
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {place.description}
                  </p>
                )}

                <div className="mt-4 flex-1 space-y-2 text-xs font-medium text-slate-500">
                  <p>📍 {place.distance}</p>
                  <p>📅 Best time: {place.bestTime}</p>
                  <p>🥾 Travel level: {place.level}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      place.id
                        ? `/place/${place.id}`
                        : "/explore?category=Hidden%20Gem"
                    )
                  }
                  className="mt-6 w-full rounded-xl bg-emerald-600 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-emerald-700"
                >
                  Explore Hidden Gem
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HiddenGems;
