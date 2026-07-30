"use client";

import { motion } from "framer-motion";
import { MessageCircle, Play } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-20 md:py-28 hero-gradient relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Limited Spots Available</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6 font-['Poppins']">
            Ready To{" "}
            <span className="text-amber-400">Grow Your Business</span> Online?
          </h2>

          <p className="text-blue-200 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Get a professional website that works even when your shop is closed.
            Start getting more customers today.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-amber-400 text-white font-bold text-lg shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300"
            >
              <Play className="w-5 h-5" />
              Request Free Demo
            </motion.a>
            <motion.a
              href="https://wa.me/919905429650"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/30 text-white font-bold text-lg hover:bg-white/20 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5 text-green-400" />
              Chat on WhatsApp
            </motion.a>
          </div>

          {/* Trust note */}
          <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2">
            {["Free Consultation", "No Commitment", "Delivered in 3-7 Days", "₹5,000 Starting"].map(
              (item) => (
                <span key={item} className="text-blue-200 text-sm flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {item}
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
