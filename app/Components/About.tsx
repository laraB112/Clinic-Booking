import Link from "next/link";

const About = () => {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl border border-teal-100 bg-linear-to-br from-teal-50 via-white to-cyan-50 p-6 shadow-sm sm:p-10 lg:p-12">
        {/* Decorative blurred circle in the corner */}
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-teal-200/40 blur-3xl"
        />

        <div className="relative max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">About us</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Caring for smiles in Jounieh
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:mt-5 sm:text-lg">
            Rana Dental Clinic provides general and cosmetic dental care for the whole family.
          </p>
          <Link
            href="/services"
            className="mt-8 inline-flex items-center gap-2 font-medium text-teal-700 transition hover:gap-3 hover:text-teal-800"
          >
            Explore our services <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
