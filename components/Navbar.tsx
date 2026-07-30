"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Designs", href: "#designs" },
  { label: "Services", href: "#services" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-blue-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Phone number as logo/brand */}
          <a
            href="tel:+919905429650"
            className="flex items-center gap-2.5 group"
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-md transition-all group-hover:scale-105 ${
              scrolled ? "bg-gradient-to-br from-blue-900 to-blue-600" : "bg-white/20 border border-white/30"
            }`}>
              <Phone className="w-4 h-4 text-white" />
            </div>
            <div>
              <span
                className={`font-bold text-base leading-tight block font-['Poppins'] transition-colors ${
                  scrolled ? "text-blue-900" : "text-white"
                }`}
              >
                +91 9905429650
              </span>
              <span
                className={`text-xs font-medium transition-colors ${
                  scrolled ? "text-blue-500" : "text-blue-200"
                }`}
              >
                Tap to Call
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-all duration-200 hover:text-amber-400 ${
                  scrolled ? "text-gray-700" : "text-blue-100"
                }`}
              >
                {link.label}
              </a>
            ))}

            {/* Call button */}
            <a
              href="tel:+919905429650"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105 border ${
                scrolled
                  ? "border-blue-200 text-blue-700 hover:bg-blue-50"
                  : "border-white/30 text-white hover:bg-white/10"
              }`}
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>

            {/* Contact Us / WhatsApp CTA */}
            <a
              href="#contact"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-white font-semibold text-sm shadow-md hover:shadow-amber-300/40 hover:scale-105 transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-blue-900 hover:bg-blue-50" : "text-white hover:bg-white/10"
            }`}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-blue-100 shadow-xl"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 px-4 text-gray-700 font-medium rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {link.label}
                </a>
              ))}

              {/* Divider */}
              <div className="h-px bg-gray-100 my-2" />

              {/* Call button */}
              <a
                href="tel:+919905429650"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-blue-200 text-blue-700 font-semibold"
              >
                <Phone className="w-4 h-4" />
                Call: +91 9905429650
              </a>

              {/* Contact CTA */}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-white font-semibold text-center flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Contact Us
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919905429650"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-green-500 text-white font-semibold text-center flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
