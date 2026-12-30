import About from "./Components/About";

// Short highlights, taken from what the site already says about the clinic.
// Each one has a small icon, drawn as an SVG path (a line drawing made of coordinates).
const highlights = [
  {
    title: "General care",
    description: "Check-ups, cleaning and the everyday treatments that keep teeth healthy.",
    // Shield with a tick
    icon: "M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z M9 12l2 2 4-4",
  },
  {
    title: "Cosmetic care",
    description: "Professional whitening for a brighter, more confident smile.",
    // Sparkle
    icon: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z",
  },
  {
    title: "For the whole family",
    description: "Gentle, modern dentistry for patients of every age.",
    // Heart
    icon: "M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z",
  },
];

const HomePage = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-linear-to-b from-teal-50 via-white to-white px-4 pb-28 pt-16 sm:px-6 sm:pb-36 sm:pt-24 lg:pb-44 lg:pt-32">
        {/* Dotted pattern that fades out towards the edges (decoration only) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(var(--color-teal-600)_1px,transparent_1px)] bg-size-[22px_22px] opacity-15 mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        />
        {/* Soft blurred circles (decoration only) */}
        <div
          aria-hidden="true"
          className="absolute -left-24 -top-24 -z-10 h-56 w-56 rounded-full bg-teal-200/50 blur-3xl sm:h-72 sm:w-72"
        />
        <div
          aria-hidden="true"
          className="absolute -right-20 top-40 -z-10 h-64 w-64 rounded-full bg-cyan-100/70 blur-3xl sm:h-80 sm:w-80"
        />

        <div className="mx-auto max-w-3xl text-center motion-safe:animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3 py-1 text-xs font-medium text-teal-700 shadow-sm backdrop-blur sm:px-4 sm:py-1.5 sm:text-sm">
            {/* Dot with a gentle "ping" ring around it */}
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
            </span>
            Dental care in Jounieh
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance text-slate-900 sm:mt-8 sm:text-5xl lg:text-6xl">
            Welcome to{" "}
            <span className="bg-linear-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
              Rana Dental Clinic
            </span>
          </h1>

          {/* Short teal line between the heading and the text */}
          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-linear-to-r from-teal-500 to-cyan-400 sm:mt-8" />

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:mt-8 sm:text-xl">
            Gentle, modern dental care for the whole family.
          </p>
        </div>
      </section>

      {/* HIGHLIGHTS: pulled up so the cards overlap the bottom of the hero */}
      <section className="relative z-10 mx-auto -mt-16 max-w-5xl px-4 sm:-mt-20 sm:px-6 lg:-mt-24">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              // Each card starts its fade-in a little later than the one before.
              style={{ animationDelay: `${150 + index * 120}ms` }}
              className="group rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60 backdrop-blur transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-500/10 motion-safe:animate-fade-up sm:p-7 sm:last:col-span-2 lg:last:col-span-1"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-teal-100 transition group-hover:bg-teal-600 group-hover:text-white group-hover:ring-teal-600">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d={item.icon} />
                </svg>
              </span>
              <h2 className="mt-5 text-lg font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <About />
    </>
  );
};

export default HomePage;
