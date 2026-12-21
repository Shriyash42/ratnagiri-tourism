import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { rentals } from "../Data/homeData";

function RentalsSection() {
  const navigate = useNavigate();

  return (
    <section
      id="rentals"
      className="bg-white px-5 py-16 sm:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-500">
              Travel Freely
            </p>

            <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-5xl">
              Bike, Scooter & Car Rentals
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
              Indicative rental options for exploring coastal roads, forts and
              offbeat beaches at your own pace.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/explore#rentals")}
            className="w-fit rounded-xl bg-slate-950 px-6 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-orange-500"
          >
            Compare Shops →
          </button>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {rentals.map((rental, index) => (
            <motion.article
              key={rental.type}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/50 p-8 shadow-sm transition hover:border-orange-200 hover:bg-white hover:shadow-xl"
            >
              <div className="text-5xl">{rental.icon}</div>

              <h3 className="mt-6 text-xl font-black text-slate-900">
                {rental.type}
              </h3>

              <p className="mt-3 font-bold text-orange-600">{rental.price}</p>

              <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">
                {rental.availability}
              </p>

              <div className="mt-7 flex gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/explore#rentals")}
                  className="flex-1 rounded-xl bg-orange-500 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-orange-600"
                >
                  View Fleet
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/explore?mode=planner")}
                  className="flex-1 rounded-xl border border-slate-300 py-3 text-xs font-black uppercase tracking-wider text-slate-800 transition hover:bg-slate-900 hover:text-white"
                >
                  Budget Trip
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RentalsSection;
