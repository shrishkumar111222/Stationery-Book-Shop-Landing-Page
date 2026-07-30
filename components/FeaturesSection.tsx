"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  MessageCircle,
  Phone,
  MapPin,
  FileText,
  Image,
  Star,
  Search,
  Zap,
  Palette,
  Share2,
  Edit3,
} from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "Responsive Design",
    desc: "Perfectly adapts to all screen sizes — mobile, tablet, desktop.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Button",
    desc: "One-tap WhatsApp chat button so customers reach you instantly.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Phone,
    title: "Click To Call",
    desc: "Mobile users call your shop with a single tap.",
    color: "bg-amber-100 text-amber-600",
  },
  {
    icon: MapPin,
    title: "Google Maps",
    desc: "Embedded map so customers find your shop location easily.",
    color: "bg-red-100 text-red-600",
  },
  {
    icon: FileText,
    title: "Contact Form",
    desc: "Inquiry form that sends leads directly to your email.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Image,
    title: "Photo Gallery",
    desc: "Showcase your shop, products, and completed work.",
    color: "bg-pink-100 text-pink-600",
  },
  {
    icon: Star,
    title: "Customer Reviews",
    desc: "Display Google reviews and build trust with new visitors.",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    icon: Search,
    title: "SEO Friendly",
    desc: "Optimized to rank in local Google searches.",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    icon: Zap,
    title: "Fast Loading",
    desc: "Optimized for speed — loads in under 2 seconds.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Palette,
    title: "Modern UI",
    desc: "Premium design that impresses customers on first visit.",
    color: "bg-teal-100 text-teal-600",
  },
  {
    icon: Share2,
    title: "Social Media Links",
    desc: "Connect Instagram, Facebook, and YouTube channels.",
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    icon: Edit3,
    title: "Easy Updates",
    desc: "Update your content anytime with our simple process.",
    color: "bg-lime-100 text-lime-600",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-sm font-semibold mb-4">
            Everything Included
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 font-['Poppins']">
            Packed With <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Every feature designed to convert visitors into customers for your local business.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="feature-card group bg-gray-50 border border-gray-100 rounded-2xl p-5 hover:bg-white hover:border-blue-100 hover:shadow-lg transition-all duration-300"
            >
              <div
                className={`feature-icon-wrap w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 transition-all duration-300`}
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5 font-['Poppins']">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
