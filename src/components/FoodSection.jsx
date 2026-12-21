import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { foodItems } from "../Data/homeData";

function FoodSection() {
  const navigate = useNavigate();

  return (
    <section
      id="food"
      className="bg-orange-50 px-5 py-16 sm:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-600">
            Taste of Konkan
          </p>

          <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-5xl">
            Local Favourite Food
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600">
            Authentic Malvani coastal seafood, cooling kokum drinks, steamed
            modak and world-famous Ratnagiri Alphonso mangoes.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {foodItems.map((food, index) => (
            <motion.article
              key={food.name}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -8 }}
              className="flex flex-col rounded-2xl border border-orange-100 bg-white p-7 text-center shadow-sm transition hover:border-orange-200 hover:shadow-lg"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                className="text-5xl"
              >
                {food.icon}
              </motion.div>

              <h3 className="mt-5 text-lg font-black text-slate-900">
                {food.name}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
                {food.description}
              </p>

              {food.whereToTry && (
                <p className="mt-4 rounded-xl bg-orange-50 px-3 py-2 text-[11px] font-semibold text-orange-700">
                  📍 {food.whereToTry}
                </p>
              )}

              <button
                type="button"
                onClick={() => navigate("/explore?category=All")}
                className="mt-5 text-xs font-black uppercase tracking-widest text-orange-600 transition hover:text-orange-700"
              >
                Plan Food Stop →
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FoodSection;
