"use client";

import { motion, type Variants } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";

const designs = [
  {
    id: 1,
    title: "Modern Commerce",
    description: "Clean, professional e-commerce style with product showcase and modern aesthetics.",
    bestFor: ["Stationery Shops", "School Supplies", "Office Supplies", "Gift & Stationery Stores"],
    demoUrl: "https://shrishkumar111222.github.io/Modern-Commerce-GIFT-Website-/",
    badge: null,
    color: "from-blue-600 to-blue-800",
    accent: "#2563EB",
    preview: [
      { type: "bar", w: "60%", h: 4, bg: "bg-blue-600" },
      { type: "bar", w: "40%", h: 3, bg: "bg-blue-400" },
    ],
  },
  {
    id: 2,
    title: "Kids & School Stationery",
    description: "Colorful, playful design that appeals to parents and students with vibrant visuals.",
    bestFor: ["School Stores", "Kids Stationery", "Book Shops", "Educational Supplies"],
    demoUrl: "https://shrishkumar111222.github.io/Demo-2-Kids-Stationery-Store/",
    badge: null,
    color: "from-purple-600 to-pink-600",
    accent: "#9333ea",
    preview: [],
  },
  {
    id: 3,
    title: "Local Stationery + Xerox",
    description: "Trust-focused local business design with services, contact, and maps integration.",
    bestFor: [
      "Photocopy Shops",
      "Printing Centers",
      "Online Service Centers",
      "Xerox & Lamination Shops",
    ],
    demoUrl: "https://shrishkumar111222.github.io/Local-Stationery-Xerox-Printing-Shop/",
    badge: "Most Popular",
    color: "from-amber-500 to-orange-600",
    accent: "#F59E0B",
    preview: [],
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function DesignStyles() {
  return (
    <section id="designs" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
            Website Designs
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 font-['Poppins']">
            Choose a Design That{" "}
            <span className="gradient-text">Matches Your Business</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Most stationery and printing businesses choose one of these three styles.
            We can customize any design according to your business needs.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {designs.map((design) => (
            <motion.div
              key={design.id}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative rounded-2xl overflow-hidden bg-white border-2 transition-all duration-300 shadow-lg hover:shadow-2xl ${
                design.badge
                  ? "border-amber-400 shadow-amber-100"
                  : "border-transparent hover:border-blue-100"
              }`}
            >
              {/* Featured badge */}
              {design.badge && (
                <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-amber-400 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  <Star className="w-3 h-3 fill-white" />
                  {design.badge}
                </div>
              )}

              {/* Preview area */}
              <div
                className={`relative h-52 bg-gradient-to-br ${design.color} overflow-hidden`}
              >
                {/* Fake website preview */}
                <div className="absolute inset-2 bg-white/10 rounded-xl backdrop-blur-sm p-3">
                  {/* Nav */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-16 h-2.5 bg-white/60 rounded" />
                    <div className="flex gap-1.5">
                      <div className="w-8 h-2 bg-white/40 rounded" />
                      <div className="w-8 h-2 bg-white/40 rounded" />
                      <div className="w-14 h-5 bg-white/80 rounded-lg" />
                    </div>
                  </div>
                  {/* Hero content */}
                  <div className="mb-3">
                    <div className="w-4/5 h-4 bg-white/60 rounded mb-2" />
                    <div className="w-3/5 h-3 bg-white/40 rounded mb-3" />
                    <div className="flex gap-2">
                      <div className="w-20 h-6 bg-white rounded-lg" />
                      <div className="w-20 h-6 bg-white/30 border border-white/50 rounded-lg" />
                    </div>
                  </div>
                  {/* Products/services grid */}
                  <div className="grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                      <div key={i} className="bg-white/20 rounded-lg p-2">
                        <div className="w-full h-4 bg-white/30 rounded mb-1" />
                        <div className="w-3/4 h-1.5 bg-white/20 rounded" />
                      </div>
                    ))}
                  </div>
                </div>
                {/* Overlay decoration */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full" />
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-white/5 rounded-full" />
              </div>

              {/* Card content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-['Poppins']">
                  {design.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {design.description}
                </p>

                {/* Best for */}
                <div className="mb-5">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Best For
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {design.bestFor.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href={design.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 ${
                    design.badge
                      ? "bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-md shadow-amber-200 hover:shadow-amber-300"
                      : "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800"
                  }`}
                >
                  View Live Demo
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10 text-gray-400 text-sm"
        >
          All designs can be customized with your logo, colors, and business information.
        </motion.p>
      </div>
    </section>
  );
}
