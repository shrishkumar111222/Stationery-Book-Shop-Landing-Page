"use client";

import { motion } from "framer-motion";
import { Search, TrendingUp, Users, Shield } from "lucide-react";

const searches = [
  "Xerox Near Me",
  "Printing Shop Near Me",
  "Stationery Store Near Me",
  "Lamination Services",
  "ID Card Printing",
  "School Supplies",
];

const stats = [
  { icon: Search, value: "87%", label: "Search online before visiting" },
  { icon: Users, value: "3x", label: "More customers with a website" },
  { icon: TrendingUp, value: "24/7", label: "Your website works non-stop" },
  { icon: Shield, value: "100%", label: "Build trust with customers" },
];

export default function WhyWebsite() {
  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-red-100 text-red-600 text-sm font-semibold mb-4">
              Why You Need a Website
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6 font-['Poppins']">
              Don&apos;t Lose Customers to{" "}
              <span className="text-red-500">Competitors.</span>
            </h2>

            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Every day customers search online for:
            </p>

            {/* Search terms */}
            <div className="space-y-3 mb-8">
              {searches.map((term, i) => (
                <motion.div
                  key={term}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Search className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1 flex items-center gap-3">
                    <span className="text-gray-800 font-medium">&ldquo;{term}&rdquo;</span>
                    <div className="flex-1 h-px bg-gray-100" />
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4].map((s) => (
                        <div
                          key={s}
                          className="w-1.5 rounded-full bg-blue-400"
                          style={{ height: `${8 + s * 4}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-100 rounded-2xl p-6 mb-8">
              <p className="text-gray-700 text-base leading-relaxed">
                <span className="font-bold text-red-600">
                  If your business isn&apos;t visible online, customers choose someone else.
                </span>{" "}
                A website builds trust and helps customers contact you instantly.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-blue-700 to-blue-600 text-white font-bold shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:scale-105 transition-all duration-300"
            >
              Get Your Website Today
            </a>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl p-6 text-white shadow-xl"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                  <stat.icon className="w-6 h-6 text-amber-400" />
                </div>
                <div className="text-4xl font-black mb-1 font-['Poppins']">{stat.value}</div>
                <div className="text-blue-200 text-sm leading-tight">{stat.label}</div>
              </motion.div>
            ))}

            {/* Extra card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="col-span-2 bg-gradient-to-r from-amber-400 to-amber-500 rounded-2xl p-6 text-white"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🏆</span>
                </div>
                <div>
                  <div className="font-bold text-xl mb-1 font-['Poppins']">
                    Be Found First on Google
                  </div>
                  <div className="text-amber-100 text-sm leading-relaxed">
                    Our websites are SEO-optimized so local customers find your shop before your
                    competitors when they search online.
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
