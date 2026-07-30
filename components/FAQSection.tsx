"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long will it take?",
    a: "Most websites are completed within 3–7 business days after we receive your content (logo, photos, and business details). We work quickly so you can start getting customers online as soon as possible.",
  },
  {
    q: "Can customers contact me on WhatsApp?",
    a: "Yes! Every website we build includes a WhatsApp chat button. When a customer clicks it, they&apos;re taken directly to your WhatsApp with a pre-filled message. It&apos;s the fastest way for local customers to reach you.",
  },
  {
    q: "Can I update photos later?",
    a: "Absolutely. After your website goes live, you can send us new photos anytime and we&apos;ll update them for you. We also offer simple content management options if you prefer to update it yourself.",
  },
  {
    q: "Will the website work on mobile?",
    a: "Yes — 100% mobile responsive. Your website will look great and work perfectly on all smartphones, tablets, and computers. We test it on multiple devices before delivery.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes! If you already have a website that looks outdated or doesn&apos;t bring in customers, we can redesign it completely. We&apos;ll modernize the design, improve the content, and make it mobile-friendly.",
  },
];

function FAQItem({ faq, index }: { faq: { q: string; a: string }; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
        open ? "border-blue-200 shadow-md shadow-blue-50" : "border-gray-100"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left hover:bg-gray-50 transition-colors"
      >
        <span
          className={`font-semibold text-base md:text-lg leading-snug font-['Poppins'] transition-colors ${
            open ? "text-blue-900" : "text-gray-800"
          }`}
        >
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
            open ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-400"
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35,  }}
          >
            <div className="px-5 md:px-6 pb-5 md:pb-6">
              <div className="h-px bg-gray-100 mb-4" />
              <p
                className="text-gray-600 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: faq.a }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-['Poppins']">
            Got Questions? <span className="gradient-text">We&apos;ve Got Answers.</span>
          </h2>
        </motion.div>

        {/* FAQ List */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* More questions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-gray-500">
            Still have questions?{" "}
            <a
              href="https://wa.me/919905429650"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold hover:underline"
            >
              Chat with us on WhatsApp
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
