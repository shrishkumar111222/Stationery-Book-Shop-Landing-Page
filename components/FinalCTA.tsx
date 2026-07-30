"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-20 md:py-24 hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
      </div>

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4 font-['Poppins']">
            Ready to Grow Your
            <br />
            <span className="text-amber-400">Business Online?</span>
          </h2>

          <p className="text-blue-200 text-lg mb-8 max-w-xl mx-auto">
            Get a professional website that works even when your shop is closed.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-amber-400 text-white font-bold text-base hover:bg-amber-500 hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/25"
            >
              Contact Us — It&apos;s Free
            </a>
            <a
              href="https://wa.me/919905429650"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 border border-white/25 text-white font-bold text-base hover:bg-white/20 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5 text-green-400" />
              WhatsApp
            </a>
          </div>

          <p className="text-blue-300/70 text-sm mt-6">
            📞 Call us: +91 9905429650 · No commitment required
          </p>
        </motion.div>
      </div>
    </section>
  );
}
