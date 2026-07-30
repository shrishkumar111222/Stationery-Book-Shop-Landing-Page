"use client";

import { motion } from "framer-motion";

const services = [
  { icon: "📎", label: "Stationery Products", desc: "Pens, notebooks, files & more" },
  { icon: "📠", label: "Photocopy / Xerox", desc: "Black & white / color copies" },
  { icon: "🖨️", label: "Color Printing", desc: "Brochures, posters, flyers" },
  { icon: "✂️", label: "Lamination", desc: "A4, A3, ID size lamination" },
  { icon: "📒", label: "Spiral Binding", desc: "Reports, projects, manuals" },
  { icon: "📸", label: "Passport Photos", desc: "Instant passport size photos" },
  { icon: "🪪", label: "ID Card Printing", desc: "School / office ID cards" },
  { icon: "🎒", label: "School Supplies", desc: "Bags, stationery kits, more" },
  { icon: "🗂️", label: "Office Supplies", desc: "Files, folders, desk items" },
  { icon: "💻", label: "Online Form Services", desc: "Government, bank forms" },
  { icon: "📋", label: "Project Printing", desc: "Thesis, reports, binding" },
  { icon: "🖥️", label: "Document Scanning", desc: "PDF, image, email delivery" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5,  } },
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
            Services We Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 font-['Poppins']">
            All Your Services,{" "}
            <span className="gradient-text">Beautifully Displayed</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            We showcase every service your shop offers so customers know exactly what you provide.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {services.map((service) => (
            <motion.div
              key={service.label}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.05 }}
              className="service-card group bg-white border border-gray-100 rounded-2xl p-4 text-center cursor-default hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all duration-300"
            >
              <div className="service-icon text-4xl mb-3 block transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                {service.icon}
              </div>
              <div className="font-semibold text-gray-900 text-sm mb-1 leading-tight font-['Poppins']">
                {service.label}
              </div>
              <div className="text-gray-400 text-xs leading-tight">{service.desc}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 rounded-2xl bg-gradient-to-r from-blue-900 to-blue-700 p-8 md:p-10 text-center text-white"
        >
          <h3 className="text-2xl font-bold mb-2 font-['Poppins']">
            We&apos;ll Showcase All Your Services Online
          </h3>
          <p className="text-blue-200 mb-6 max-w-xl mx-auto">
            Customers will see everything your shop offers — even before they walk through your door.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-amber-400 text-white font-bold hover:bg-amber-500 hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/30"
          >
            Request Free Demo
          </a>
        </motion.div>
      </div>
    </section>
  );
}
