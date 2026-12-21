import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";

import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const { text } = useLanguage();

  function handleSectionLink(hash) {
    if (location.pathname !== "/") {
      navigate(`/${hash}`);
      return;
    }

    const element = document.querySelector(hash);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <>
      <section className="bg-slate-950 px-5 py-20 text-center text-white sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl"
        >
          <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
            {text.ctaEyebrow}
          </p>

          <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl lg:text-6xl">
            {text.ctaTitle}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400">
            {text.ctaDescription}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <motion.button
              type="button"
              onClick={() => navigate("/explore")}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-xl bg-orange-500 px-9 py-4 text-xs font-black uppercase tracking-widest hover:bg-orange-600"
            >
              {text.ctaButton}
            </motion.button>

            <motion.button
              type="button"
              onClick={() => navigate("/stays")}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-xl border border-white/20 px-9 py-4 text-xs font-black uppercase tracking-widest text-white hover:bg-white hover:text-slate-950"
            >
              {text.stays}
            </motion.button>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-950 px-5 py-14 text-slate-400">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-xl font-black uppercase text-white">
              Ratnagiri <span className="text-orange-500">Tourism</span>
            </h2>

            <p className="mt-4 text-sm leading-7">{text.footerTagline}</p>
          </div>

          <div>
            <h3 className="font-black uppercase tracking-wider text-white">
              {text.quickLinks}
            </h3>

            <div className="mt-5 flex flex-col items-start gap-3 text-sm">
              <button
                type="button"
                onClick={() => handleSectionLink("#places")}
                className="hover:text-orange-400"
              >
                {text.places}
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink("#hidden-gems")}
                className="hover:text-orange-400"
              >
                {text.hiddenGems}
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink("#food")}
                className="hover:text-orange-400"
              >
                {text.food}
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink("#rentals")}
                className="hover:text-orange-400"
              >
                {text.rentals}
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-black uppercase tracking-wider text-white">
              {text.services}
            </h3>

            <div className="mt-5 flex flex-col items-start gap-3 text-sm">
              <button
                type="button"
                onClick={() => handleSectionLink("#guides")}
                className="hover:text-orange-400"
              >
                {text.guides}
              </button>
              <Link to="/stays" className="hover:text-orange-400">
                {text.stays}
              </Link>
              <Link to="/login" className="hover:text-orange-400">
                {text.signIn}
              </Link>
              <Link to="/signup" className="hover:text-orange-400">
                {text.register}
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-black uppercase tracking-wider text-white">
              {text.safety}
            </h3>

            <div className="mt-5 flex flex-col items-start gap-3 text-sm">
              <button
                type="button"
                onClick={() => handleSectionLink("#emergency")}
                className="hover:text-red-300"
              >
                {text.emergencySupport}
              </button>
              <Link to="/explore?mode=planner" className="hover:text-orange-400">
                {text.planTrip}
              </Link>
              <span>National Emergency: 112</span>
              <span>Ambulance: 108 · Women Safety: 1091</span>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-slate-800 pt-7 text-center">
          <p className="text-xs">
            © {new Date().getFullYear()} Ratnagiri Tourism. Explore the beauty,
            culture and heritage of Konkan.
          </p>

          <Link
            to="/admin/login"
            className="mt-4 inline-block text-[11px] font-medium text-slate-500 transition-colors duration-200 hover:text-orange-400"
          >
            {text.adminLogin}
          </Link>
        </div>
      </footer>
    </>
  );
}

export default Footer;
