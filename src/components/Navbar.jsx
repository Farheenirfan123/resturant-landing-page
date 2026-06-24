import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
 
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "Chef's Special", href: "#special" },
    { label: "Reservations", href: "#reservations" },
    { label: "Contact", href: "#contact" },
  ];
 
  return (
    <header className="sticky top-0 z-50 w-full bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#2B1B17]/5">
      <nav className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl font-serif italic text-[#E65C40] leading-none">
              Bra
            </span>
            <span className="text-2xl font-serif text-[#2B1B17] leading-none">
              ise
            </span>
          </a>
 
          <ul className="hidden md:flex flex-1 items-center justify-center gap-10">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-[15px] tracking-wide text-[#2B1B17]/80 hover:text-[#E65C40] transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
 
          {/* CTA — desktop */}
          <div className="hidden md:flex shrink-0">
            <a
              href="#reservations"
              className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#E65C40] text-[#FDFBF7] text-sm font-medium tracking-wide shadow-[0_8px_20px_-6px_rgba(230,92,64,0.55)] hover:bg-[#F26419] hover:shadow-[0_10px_24px_-6px_rgba(242,100,25,0.6)] transition-all duration-200"
            >
              Book a Table
            </a>
          </div>
 
          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#2B1B17] hover:bg-[#F5EBE0] transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>
 
      {/* Mobile dropdown panel */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 pb-6 pt-2 bg-[#FDFBF7] border-t border-[#2B1B17]/5">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 text-[#2B1B17]/85 hover:text-[#E65C40] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a
              href="#reservations"
              onClick={() => setIsOpen(false)}
              className="block text-center w-full px-6 py-3 rounded-full bg-[#E65C40] text-[#FDFBF7] font-medium shadow-md"
            >
              Book a Table
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
 
