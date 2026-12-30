"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/appointments", label: "Appointments" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="group flex items-center gap-2" onClick={() => setMenuOpen(false)}>
          {/* Small logo mark with the clinic's initial */}
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-teal-500 to-cyan-500 text-sm font-bold text-white shadow-sm shadow-teal-500/20 transition group-hover:scale-105">
            R
          </span>
          <span className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
            Rana <span className="text-teal-600">Dental Clinic</span>
          </span>
        </Link>

        {/* Links: shown in a row from the "sm" screen size (640px) up */}
        <div className="hidden items-center gap-1 text-sm font-medium sm:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 transition ${
                isActive(link.href)
                  ? "bg-teal-50 text-teal-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Menu button: only on phones */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 sm:hidden"
        >
          {/* Three lines that turn into an X when open */}
          <span className="relative block h-4 w-5">
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition ${menuOpen ? "top-2 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-2 h-0.5 w-5 rounded bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition ${menuOpen ? "top-2 -rotate-45" : "top-4"}`} />
          </span>
        </button>
      </nav>

      {/* Mobile menu: a list under the bar, only on phones and only when open */}
      {menuOpen && (
        <div className="border-t border-slate-200/80 px-4 py-3 sm:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive(link.href)
                  ? "bg-teal-50 text-teal-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
