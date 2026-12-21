import { motion } from "motion/react";
import { testimonials } from "../Data/homeData";

function Testimonials() {
  return (
    <section className="bg-orange-50 px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-500">
            Traveller Experiences
          </p>

          <h2 className="mt-3 text-3xl font-black text-slate-900 md:text-5xl">
            What Visitors Say
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs text-slate-500">
            Illustrative visitor stories showcasing popular Ratnagiri routes.
            Live reviews will connect after backend integration.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -7 }}
              className="flex flex-col rounded-2xl border border-orange-100 bg-white p-8 shadow-sm transition hover:shadow-lg"
            >
              <p className="text-lg text-orange-500">{testimonial.rating}</p>

              <p className="mt-5 flex-1 text-sm leading-7 text-slate-600">
                “{testimonial.review}”
              </p>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 font-black text-orange-600">
                  {testimonial.name.charAt(0)}
                </div>

                <p className="text-sm font-bold text-slate-900">
                  {testimonial.name}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
