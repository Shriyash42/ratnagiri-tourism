import { Link, useNavigate, useParams } from "react-router-dom";

import { getPlaceDetails } from "../Data/placeDetails";
import { getGoogleMapsDirectionsUrl } from "../utils/maps";

const DEFAULT_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1400&auto=format&fit=crop";

function PlaceDetails() {
  const navigate = useNavigate();
  const { placeId } = useParams();

  const place = getPlaceDetails(placeId);

  const openMaps = () => {
    const targetUrl =
      place?.mapsUrl ||
      (place?.name
        ? getGoogleMapsDirectionsUrl(`${place.name}, Ratnagiri, Maharashtra`)
        : null);

    if (!targetUrl) {
      return;
    }

    window.open(targetUrl, "_blank", "noopener,noreferrer");
  };

  if (!place) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
        <div className="max-w-lg text-center">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
            Destination Not Found
          </p>

          <h1 className="mt-4 text-4xl font-black">
            This place is not available.
          </h1>

          <p className="mt-4 leading-relaxed text-slate-400">
            The destination link may be incorrect or this place has not been
            added yet.
          </p>

          <Link
            to="/explore"
            className="mt-8 inline-block rounded-xl bg-orange-500 px-6 py-3 text-sm font-black uppercase tracking-wider hover:bg-orange-600"
          >
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800">
      {/* TOP NAVIGATION */}
      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-black uppercase tracking-wider hover:bg-slate-200"
          >
            ← Back
          </button>

          <Link
            to="/"
            className="font-black uppercase tracking-tight text-slate-900"
          >
            Ratnagiri{" "}
            <span className="normal-case text-orange-500">Tourism</span>
          </Link>

          <button
            type="button"
            onClick={openMaps}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-black uppercase tracking-wider text-white hover:bg-orange-500"
          >
            🧭 Navigate
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-[60vh] overflow-hidden bg-slate-950">
        <img
          src={place.heroImage}
          alt={place.name}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src =
              place.fallbackImage || DEFAULT_FALLBACK_IMAGE;
          }}
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/55 to-slate-950" />

        <div className="relative mx-auto flex min-h-[60vh] max-w-7xl flex-col justify-end px-5 pb-14 pt-28 text-white sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-fit rounded-full border border-orange-400/30 bg-orange-500/15 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-orange-300">
              {place.category}
            </span>
            {place.isHiddenGem && (
              <span className="w-fit rounded-full bg-emerald-600/90 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white">
                Hidden Gem
              </span>
            )}
          </div>

          <h1 className="mt-5 max-w-5xl text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">
            {place.name}
          </h1>

          <p className="mt-4 text-sm text-slate-200 sm:text-base">
            📍 {place.location}
          </p>

          <p className="mt-6 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
            {place.overview}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={openMaps}
              className="rounded-xl bg-orange-500 px-7 py-4 text-xs font-black uppercase tracking-wider hover:bg-orange-600"
            >
              🧭 Navigate with Google Maps
            </button>

            <Link
              to="/stays"
              className="rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-center text-xs font-black uppercase tracking-wider hover:bg-white hover:text-slate-950"
            >
              🏨 Find Nearby Stays
            </Link>

            <Link
              to="/explore"
              className="rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-center text-xs font-black uppercase tracking-wider hover:bg-white hover:text-slate-950"
            >
              Explore Other Places
            </Link>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* QUICK FACTS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <QuickFact
            icon="🕒"
            label="Opening Hours"
            value={place.quickFacts.openingHours}
          />
          <QuickFact
            icon="🎟️"
            label="Entry Fee"
            value={place.quickFacts.entryFee}
          />
          <QuickFact
            icon="🌤️"
            label="Best Time"
            value={place.quickFacts.bestTime}
          />
          <QuickFact
            icon="⏳"
            label="Recommended Duration"
            value={place.quickFacts.duration}
          />
        </section>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
          {/* MAIN CONTENT */}
          <div className="space-y-8">
            <ContentCard title={`What is ${place.shortName}?`}>
              <p>{place.overview}</p>
            </ContentCard>

            <ContentCard title={`History of ${place.shortName}`}>
              <p>{place.history}</p>
            </ContentCard>

            <ContentCard title="Surroundings and Local Setting">
              <p>{place.surroundings}</p>
            </ContentCard>

            {place.sections.map((section) => (
              <ContentCard key={section.title} title={section.title}>
                <p>{section.content}</p>
              </ContentCard>
            ))}

            <ContentCard title="How to Reach">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <TravelBox title="By Road" text={place.howToReach.road} />
                <TravelBox title="By Rail" text={place.howToReach.rail} />
                <TravelBox title="Local Travel" text={place.howToReach.local} />
              </div>
            </ContentCard>

            <ContentCard title="Important Visitor Instructions">
              <ul className="space-y-3">
                {place.visitorTips.map((tip) => (
                  <li key={tip} className="flex gap-3">
                    <span className="font-black text-emerald-600">✓</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </ContentCard>

            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-amber-700">
                Timing and Fee Verification
              </p>
              <p className="mt-3 text-sm leading-7 text-amber-900">
                {place.verificationNote}
              </p>
            </section>
          </div>

          {/* SIDEBAR */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <SidebarCard title="Top Highlights">
              <ul className="space-y-3">
                {place.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-semibold"
                  >
                    ✓ {highlight}
                  </li>
                ))}
              </ul>
            </SidebarCard>

            <SidebarCard title="Nearby Places">
              <ul className="space-y-3">
                {place.nearbyPlaces.map((nearby) => (
                  <li
                    key={nearby}
                    className="border-b border-slate-100 pb-3 text-sm font-medium last:border-b-0 last:pb-0"
                  >
                    📍 {nearby}
                  </li>
                ))}
              </ul>
            </SidebarCard>

            <section className="rounded-2xl bg-slate-950 p-6 text-white shadow-lg">
              <h2 className="text-lg font-black">
                Official Information Sources
              </h2>

              <div className="mt-5 space-y-3">
                {place.sources.map((source) => (
                  <a
                    key={source.url}
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-200 hover:bg-white/10"
                  >
                    <span>{source.label}</span>
                    <span>↗</span>
                  </a>
                ))}
              </div>
            </section>

            <div className="grid gap-3">
              <button
                type="button"
                onClick={openMaps}
                className="w-full rounded-xl bg-orange-500 py-4 text-xs font-black uppercase tracking-wider text-white shadow-lg hover:bg-orange-600"
              >
                🧭 Start Navigation
              </button>

              <Link
                to="/explore?mode=planner"
                className="w-full rounded-xl bg-slate-900 py-3.5 text-center text-xs font-black uppercase tracking-wider text-white hover:bg-slate-800"
              >
                🗺️ Open Route Planner
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

function QuickFact({ icon, label, value }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="text-2xl">{icon}</div>
      <p className="mt-4 text-[10px] font-black uppercase tracking-[0.17em] text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-sm font-bold leading-6 text-slate-800">{value}</p>
    </article>
  );
}

function ContentCard({ title, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-black text-slate-900">{title}</h2>
      <div className="mt-5 text-sm leading-8 text-slate-600 sm:text-[15px]">
        {children}
      </div>
    </section>
  );
}

function TravelBox({ title, text }) {
  return (
    <article className="rounded-xl border border-slate-100 bg-slate-50 p-5">
      <h3 className="font-black text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
    </article>
  );
}

function SidebarCard({ title, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-black text-slate-900">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default PlaceDetails;
