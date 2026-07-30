"use client";

import { Phone, MapPin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400 py-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-10">

          {/* Brand / Contact */}
          <div className="md:col-span-2">
            <a
              href="tel:+919905429650"
              className="inline-flex items-center gap-3 mb-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center group-hover:bg-blue-500 transition-colors flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <span className="text-white text-xl font-bold font-['Poppins'] group-hover:text-blue-400 transition-colors">
                +91 9905429650
              </span>
            </a>

            <p className="text-sm leading-relaxed max-w-xs mb-5">
              Professional websites for stationery shops, Xerox centers, and printing
              businesses. Starting ₹5,000.
            </p>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin className="w-4 h-4" />
              Bihar, India
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 font-['Poppins']">Services</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                "Stationery Websites",
                "Xerox Center Sites",
                "Printing Shops",
                "School Supply Sites",
                "Office Supply Sites",
                "Computer Centers",
              ].map((item) => (
                <li key={item} className="hover:text-white transition-colors cursor-default">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 font-['Poppins']">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "#home" },
                { label: "Designs", href: "#designs" },
                { label: "Services", href: "#services" },
                { label: "Features", href: "#features" },
                { label: "Pricing", href: "#pricing" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {year} · Web Design Services · Bihar, India</p>
          <a href="tel:+919905429650" className="text-blue-400 hover:text-blue-300 font-medium">
            +91 9905429650
          </a>
        </div>
      </div>
    </footer>
  );
}
