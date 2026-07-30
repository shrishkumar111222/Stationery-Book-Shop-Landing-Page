"use client";

import { Phone, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">

          {/* Contact Info — primary column */}
          <div className="md:col-span-2">
            {/* Big phone number */}
            <a
              href="tel:+919905429650"
              className="inline-flex items-center gap-3 mb-5 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500 transition-colors">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-2xl font-['Poppins'] group-hover:text-blue-400 transition-colors">
                  +91 9905429650
                </div>
                <div className="text-gray-500 text-xs">Tap to call · Available 9am–8pm</div>
              </div>
            </a>

            <p className="text-sm leading-relaxed max-w-xs mb-5">
              Professional websites for stationery shops, Xerox centers, printing shops, and local
              businesses. Starting from ₹5,000.
            </p>

            {/* Contact actions */}
            <div className="flex flex-col gap-2">
              <a
                href="https://wa.me/919905429650"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-green-400 hover:text-green-300 transition-colors font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp: +91 9905429650
              </a>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-gray-500" />
                Bihar, India
              </div>
            </div>

            {/* Quick contact buttons */}
            <div className="flex gap-3 mt-5">
              <a
                href="tel:+919905429650"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600/20 border border-blue-600/30 text-blue-400 text-sm font-semibold hover:bg-blue-600/30 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Now
              </a>
              <a
                href="https://wa.me/919905429650"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-green-600/20 border border-green-600/30 text-green-400 text-sm font-semibold hover:bg-green-600/30 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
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
                { label: "Contact Us", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Contact Us shortcut */}
            <a
              href="#contact"
              className="mt-5 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-400 text-white font-bold text-sm hover:bg-amber-500 transition-colors"
            >
              Request Free Demo
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {year} · Web Design Services · +91 9905429650 · Bihar, India</p>
          <a
            href="tel:+919905429650"
            className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
          >
            Call: +91 9905429650
          </a>
        </div>
      </div>
    </footer>
  );
}
