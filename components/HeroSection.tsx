"use client";

import { motion } from "framer-motion";
import { MessageCircle, Play, ChevronDown, Phone } from "lucide-react";

const trustPoints = [
  "Mobile Responsive",
  "WhatsApp Inquiry",
  "Google Maps Integration",
  "Fast Loading",
  "Professional Design",
  "Starting From ₹5,000",
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6 },
  }),
};

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden hero-gradient pt-20"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-40 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                Professional Web Solutions for Local Businesses
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 font-['Poppins']"
            >
              Your Shop is Open{" "}
              <span className="text-amber-400">12 Hours</span> a Day.
              <br />
              Your Website Works{" "}
              <span className="relative">
                <span className="text-amber-400">24/7.</span>
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-blue-100 text-lg leading-relaxed mb-8 max-w-xl"
            >
              Customers search online before visiting a stationery store, Xerox center, or
              printing shop. A professional website helps customers find your services, contact
              you instantly, and choose your business over competitors.
            </motion.p>

            {/* Trust Points */}
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 gap-2 mb-8"
            >
              {trustPoints.map((point, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span className="text-white/90 text-sm font-medium">{point}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-white font-bold text-base shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-105 transition-all duration-300"
              >
                <Play className="w-4 h-4" />
                Contact Us
              </a>
              <a
                href="https://wa.me/919905429650"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/30 text-white font-bold text-base hover:bg-white/20 hover:scale-105 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5 text-green-400" />
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Phone number — prominent clickable */}
            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-5"
            >
              <a
                href="tel:+919905429650"
                className="inline-flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-full bg-white/15 border border-white/30 flex items-center justify-center group-hover:bg-white/25 transition-colors">
                  <Phone className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <div className="text-white font-bold text-xl font-['Poppins'] group-hover:text-amber-400 transition-colors">
                    +91 9905429650
                  </div>
                  <div className="text-blue-300 text-xs">Tap to call · Free consultation</div>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Right: Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3,  }}
            className="relative hidden lg:flex justify-center"
          >
            {/* Browser Mockup */}
            <div className="relative w-full max-w-lg animate-float">
              {/* Browser frame */}
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10">
                {/* Browser top bar */}
                <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="flex-1 mx-4 bg-gray-700 rounded-lg px-3 py-1 flex items-center gap-2">
                    <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-400 text-xs">yourshopname.com</span>
                  </div>
                </div>
                {/* Website preview */}
                <div className="bg-gradient-to-br from-blue-900 to-blue-700 p-6 min-h-[340px] relative overflow-hidden">
                  {/* Fake website content */}
                  <div className="space-y-4">
                    {/* Nav */}
                    <div className="flex items-center justify-between bg-white/10 rounded-lg px-4 py-2">
                      <div className="w-20 h-3 bg-white/40 rounded" />
                      <div className="flex gap-3">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="w-10 h-2 bg-white/30 rounded" />
                        ))}
                        <div className="w-16 h-5 bg-amber-400 rounded-lg" />
                      </div>
                    </div>
                    {/* Hero */}
                    <div className="text-center py-6">
                      <div className="w-3/4 h-6 bg-white/50 rounded mx-auto mb-3" />
                      <div className="w-1/2 h-4 bg-white/30 rounded mx-auto mb-6" />
                      <div className="flex justify-center gap-3">
                        <div className="w-24 h-8 bg-amber-400 rounded-xl" />
                        <div className="w-24 h-8 bg-white/20 border border-white/30 rounded-xl" />
                      </div>
                    </div>
                    {/* Services grid */}
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="bg-white/10 rounded-xl p-3 text-center">
                          <div className="w-8 h-8 bg-amber-400/30 rounded-lg mx-auto mb-1" />
                          <div className="w-full h-2 bg-white/30 rounded" />
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Floating badges */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 2.5,  }}
                    className="absolute top-4 right-4 bg-white rounded-xl shadow-lg px-3 py-2"
                  >
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                      <span className="text-xs font-bold text-gray-800">Online 24/7</span>
                    </div>
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
                    className="absolute bottom-4 left-4 bg-amber-400 rounded-xl shadow-lg px-3 py-2"
                  >
                    <span className="text-xs font-bold text-white">✓ Mobile Ready</span>
                  </motion.div>
                </div>
              </div>

              {/* Glow */}
              <div className="absolute -inset-4 bg-blue-400/10 rounded-3xl blur-2xl -z-10" />
            </div>

            {/* Side stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -right-6 top-1/3 bg-white rounded-2xl shadow-2xl p-4 text-center"
            >
              <div className="text-3xl font-black text-blue-900 font-['Poppins']">500+</div>
              <div className="text-xs text-gray-500 font-medium mt-1">Businesses Online</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -left-6 bottom-1/4 bg-white rounded-2xl shadow-2xl p-4 text-center"
            >
              <div className="text-3xl font-black text-amber-500 font-['Poppins']">₹5K</div>
              <div className="text-xs text-gray-500 font-medium mt-1">Starting Price</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
