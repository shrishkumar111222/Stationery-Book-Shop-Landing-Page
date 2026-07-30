"use client";

import { motion } from "framer-motion";
import { MessageCircle, ChevronDown } from "lucide-react";

const trustPoints = [
  "Mobile Responsive",
  "WhatsApp Inquiry",
  "Google Maps",
  "Fast Loading",
  "Professional Design",
  "Starting ₹5,000",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55 },
  }),
};

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden hero-gradient pt-16"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left — content */}
          <div>
            {/* Pill badge */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-white/85 text-sm">Web Solutions for Local Businesses</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-5 font-['Poppins']"
            >
              Your Shop is Open{" "}
              <span className="text-amber-400">12 Hours</span>.
              <br />
              Your Website Runs{" "}
              <span className="text-amber-400">24/7</span>.
            </motion.h1>

            {/* Subheading */}
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-blue-100/90 text-lg leading-relaxed mb-8 max-w-lg"
            >
              Customers search online before visiting any shop. A professional website
              helps them find you, contact you, and choose you over competitors.
            </motion.p>

            {/* Trust checkmarks */}
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 gap-y-2.5 gap-x-4 mb-9"
            >
              {trustPoints.map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-amber-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white/85 text-sm">{point}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs — clean, two buttons */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-amber-400 text-white font-bold text-base hover:bg-amber-500 hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/25"
              >
                Contact Us
              </a>
              <a
                href="https://wa.me/919905429650"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 border border-white/25 text-white font-bold text-base hover:bg-white/20 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5 text-green-400" />
                WhatsApp Us
              </a>
            </motion.div>

            {/* Phone — clean one-liner */}
            <motion.a
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              href="tel:+919905429650"
              className="inline-flex items-center gap-2 mt-5 text-blue-200 hover:text-white transition-colors text-sm"
            >
              📞{" "}
              <span className="font-semibold text-white">+91 9905429650</span>
              <span className="text-blue-300">· Free call</span>
            </motion.a>
          </div>

          {/* Right — browser mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="relative max-w-md mx-auto animate-float">
              {/* Browser chrome */}
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10">
                <div className="bg-gray-800 px-4 py-2.5 flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  </div>
                  <div className="flex-1 bg-gray-700/80 rounded-md px-3 py-1 text-gray-400 text-xs">
                    yourshopname.com
                  </div>
                </div>

                {/* Fake site content */}
                <div className="bg-gradient-to-br from-blue-900 to-blue-700 p-5 min-h-[300px] relative">
                  {/* Fake nav */}
                  <div className="flex items-center justify-between mb-5 bg-white/10 rounded-lg px-4 py-2">
                    <div className="w-16 h-2.5 bg-white/50 rounded" />
                    <div className="flex gap-2">
                      <div className="w-8 h-2 bg-white/30 rounded" />
                      <div className="w-8 h-2 bg-white/30 rounded" />
                      <div className="w-16 h-5 bg-amber-400 rounded-lg" />
                    </div>
                  </div>
                  {/* Fake hero */}
                  <div className="mb-5">
                    <div className="w-4/5 h-5 bg-white/60 rounded mb-2.5" />
                    <div className="w-3/5 h-3.5 bg-white/35 rounded mb-4" />
                    <div className="flex gap-2">
                      <div className="w-24 h-8 bg-amber-400 rounded-xl" />
                      <div className="w-24 h-8 bg-white/20 border border-white/30 rounded-xl" />
                    </div>
                  </div>
                  {/* Fake services */}
                  <div className="grid grid-cols-3 gap-2">
                    {[1,2,3,4,5,6].map((i) => (
                      <div key={i} className="bg-white/10 rounded-xl p-2.5 text-center">
                        <div className="w-7 h-7 bg-amber-400/30 rounded-lg mx-auto mb-1.5" />
                        <div className="w-full h-1.5 bg-white/25 rounded" />
                      </div>
                    ))}
                  </div>

                  {/* Floating badges */}
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 2.5 }}
                    className="absolute top-4 right-4 bg-white rounded-xl px-3 py-1.5 shadow-lg"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-green-400" />
                      <span className="text-xs font-bold text-gray-800">Online 24/7</span>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Stat chips */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="absolute -right-5 top-1/4 bg-white rounded-2xl shadow-xl px-4 py-3"
              >
                <div className="text-2xl font-black text-blue-900 font-['Poppins']">500+</div>
                <div className="text-xs text-gray-400">Happy Clients</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                className="absolute -left-5 bottom-1/4 bg-amber-400 rounded-2xl shadow-xl px-4 py-3"
              >
                <div className="text-2xl font-black text-white font-['Poppins']">₹5K</div>
                <div className="text-xs text-white/80">Starting Price</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-white/30"
      >
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}
