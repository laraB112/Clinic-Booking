import Link from "next/link";
import About from "./Components/About";

// Short highlights, taken from what the site already says about the clinic.
const highlights = [
  {
    title: "General care",
    description: "Check-ups, cleaning and the everyday treatments that keep teeth healthy.",
  },
  {
    title: "Cosmetic care",
    description: "Professional whitening for a brighter, more confident smile.",
  },
  {
    title: "For the whole family",
    description: "Gentle, modern dentistry for patients of every age.",
  },
];

const HomePage = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-linear-to-b from-teal-50 via-white to-white px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        {/* Soft blurred circles in the background (decoration only) */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 -z-10 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-teal-200/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -right-20 top-40 -z-10 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-cyan-100/70 blur-3xl"
        />

        <div className="mx-auto max-w-3xl text-center motion-safe:animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3 py-1 text-xs sm:px-4 sm:py-1.5 sm:text-sm font-medium text-teal-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-teal-500" />
            Dental care in Jounieh
          </span>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:mt-8 sm:text-5xl lg:text-6xl">
            Welcome to{" "}
            <span className="bg-linear-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
              Rana Dental Clinic
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:mt-6 sm:text-xl">
            Gentle, modern dental care for the whole family.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Link
              href="/services"
              className="rounded-full bg-teal-600 px-7 py-3 font-medium text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-xl hover:shadow-teal-600/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              View our services
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-teal-600 bg-white px-7 py-3 font-medium text-teal-700 transition hover:-translate-y-0.5 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              About us
            </Link>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-md sm:last:col-span-2 lg:last:col-span-1"
            >
              <div className="h-1 w-10 rounded-full bg-teal-500" />
              <h2 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h2>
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
