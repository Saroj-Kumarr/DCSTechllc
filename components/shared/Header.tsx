"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "HOME" },
    { href: "/about", label: "ABOUT" },
    { href: "/services", label: "SERVICES" },
    { href: "/solutions", label: "SOLUTIONS" },
    { href: "/careers", label: "CAREERS" },
    { href: "/contact", label: "CONTACT US" },
  ];

  return (
    <header className="absolute top-0 left-0 px-4 md:px-36 pt-4 w-full z-50 text-white">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Left side logo text */}
        <Link
          href="/"
          className="text-3xl font-bold font-sans tracking-wide text-white hover:text-blue-300 transition"
        >
          DCSTechllc
        </Link>

        {/* Desktop Navigation menu */}
        <nav className="hidden text-xl md:flex space-x-8 font-bold">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                pathname === link.href
                  ? "text-blue-400 underline underline-offset-4"
                  : "hover:text-blue-300 transition"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-white text-black px-6 py-4">
          <div className="flex flex-col space-y-4 font-semibold">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  pathname === link.href
                    ? "text-blue-400 underline underline-offset-4"
                    : "hover:text-blue-300 transition"
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
