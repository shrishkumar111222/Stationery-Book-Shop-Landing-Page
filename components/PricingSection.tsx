"use client";

import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";

const includes = [
  "Homepage",
  "Mobile Responsive Design",
  "WhatsApp Integration",
  "Contact Form",
  "Google Maps",
  "Basic SEO",
  "Hosting Guidance",
  "Fast Loading",
  "Social Media Links",
  "1 Month Free Support",
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-sm font-semibold mb-4">
            Simple Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 font-['Poppins']">
            Professional Websites
          </h2>
          <p className="text-gray-500 text-lg">Starting from just</p>
        </motion.div>

        {/* Pricing Card */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative w-full max-w-2xl"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-blue-500/10 rounded-3xl blur-2xl scale-110" />

            <div className="relative bg-white rounded-3xl border-2 border-blue-100 shadow-2xl overflow-hidden">
              {/* Top gradient bar */}
              <div className="h-2 bg-gradient-to-r from-blue-900 via-blue-600 to-amber-400" />

              <div className="p-8 md:p-10">
                {/* Badge */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-1.5 bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full text-sm font-bold">
                    <Zap className="w-4 h-4" />
                    Best Value for Local Businesses
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-7xl font-black text-blue-900 leading-none font-['Poppins']">
                    ₹5,000
                  </span>
                </div>
                <p className="text-gray-500 mb-8">One-time payment · No hidden charges</p>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-8" />

                {/* Includes */}
                <h4 className="font-bold text-gray-800 text-lg mb-5 font-['Poppins']">
                  Everything Included:
                </h4>
                <div className="grid sm:grid-cols-2 gap-3 mb-8">
                  {includes.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3.5 h-3.5 text-green-600 stroke-[3]" />
                      </div>
                      <span className="text-gray-700 text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-blue-900 to-blue-600 text-white font-bold text-lg shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:scale-[1.02] transition-all duration-300"
                >
                  Request Free Demo
                </a>

                <p className="text-center text-gray-400 text-sm mt-4">
                  Free consultation · No commitment required
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-gray-400 text-sm">
            Need more features?{" "}
            <a
              href="https://wa.me/919905429650"
              className="text-blue-600 font-semibold hover:underline"
            >
              Chat with us for custom pricing
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
