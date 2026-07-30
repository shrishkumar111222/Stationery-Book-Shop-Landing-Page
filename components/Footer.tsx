"use client";

import { Printer, Phone, MapPin, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-800 to-blue-600 flex items-center justify-center">
                <Printer className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg text-white font-['Poppins']">PrintCraft</span>
                <span className="block text-xs text-blue-400">Web Solutions</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Professional websites for stationery shops, Xerox centers, printing shops, and local
              businesses. Starting from ₹5,000.
            </p>
            <div className="mt-4 space-y-2">
              <a
                href="https://wa.me/919905429650"
                className="flex items-center gap-2 text-sm hover:text-green-400 transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 9905429650
              </a>
              <a
                href="mailto:contact@printcraft.in"
                className="flex items-center gap-2 text-sm hover:text-blue-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                contact@printcraft.in
              </a>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4" />
                Bihar, India
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-['Poppins']">Services</h4>
            <ul className="space-y-2 text-sm">
              {[
                "Stationery Websites",
                "Xerox Center Sites",
                "Printing Shop Pages",
                "School Supply Sites",
                "Office Supply Sites",
                "Computer Center Sites",
              ].map((item) => (
                <li key={item}>
                  <span className="hover:text-white transition-colors cursor-default">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-['Poppins']">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", href: "#home" },
                { label: "Designs", href: "#designs" },
                { label: "Services", href: "#services" },
                { label: "Features", href: "#features" },
                { label: "Pricing", href: "#pricing" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {year} PrintCraft Web Solutions. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
