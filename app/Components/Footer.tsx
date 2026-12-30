import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-sm text-slate-400">
      {/* Thin teal line along the top edge */}
      <div className="h-1 bg-linear-to-r from-teal-500 via-cyan-400 to-teal-500" />

      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:grid-cols-3 sm:gap-10 sm:px-6 sm:py-12">
        <div>
          <p className="text-base font-semibold text-white">Rana Dental Clinic</p>
          <p className="mt-3 leading-relaxed">
            General and cosmetic dental care for the whole family.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">Pages</p>
          <ul className="mt-3 space-y-2">
            <li><Link href="/about" className="transition hover:text-teal-300">About</Link></li>
            <li><Link href="/services" className="transition hover:text-teal-300">Services</Link></li>
            <li><Link href="/appointments" className="transition hover:text-teal-300">Appointments</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">Location</p>
          <p className="mt-3">Jounieh, Lebanon</p>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <p className="mx-auto max-w-5xl px-4 py-5 text-center sm:px-6 text-xs text-slate-500">
          © 2026 Rana Dental Clinic. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
