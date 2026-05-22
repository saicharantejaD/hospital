"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is the Consultation Fee?",
    answer:
      "Our standard consultation fee is \u20b9500/-. This includes a thorough evaluation by our specialist and a personalized treatment plan.",
  },
  {
    question: "What are the Doctor's available timings?",
    answer:
      "Our clinic operates Monday to Saturday from 8 AM to 8 PM, and on Sundays from 8 AM to 2 PM. We recommend booking an appointment in advance for your convenience.",
  },
  {
    question: "What services are provided at Sharvex Health Care?",
    answer:
      "We provide a comprehensive range of services including General Medicine, Diagnostics & Lab Tests, Preventive Health Checkups, Surgical Care, Wellness Programs, and Emergency Care. Our facility is equipped with advanced diagnostic and treatment equipment.",
  },
  {
    question: "Do I need to make an appointment before my visit?",
    answer:
      "It is preferable to book an appointment in advance to minimize wait times. In case of emergency, please call our reception at +91 89775 07427 to check doctor availability. Walk-ins are also accommodated based on availability.",
  },
  {
    question: "How can I contact the Doctor in case of emergency?",
    answer:
      "Our clinic operating hours are Mon - Sat: 8 AM - 8 PM, Sunday: 8 AM - 2 PM. You can call our reception at +91 89775 07427 during these hours. For patients with previous visits, you can share details via WhatsApp to +91 63091 11009 with your previous prescription.",
  },
  {
    question: "Are Ultrasound and Lab services available at your center?",
    answer:
      "Yes, we offer comprehensive diagnostic services at our center including Ultrasound Scans (Transvaginal Sonography, Early Pregnancy Viability Scans, Pelvic Ultrasound, Follicular Tracking) and a full range of Laboratory Tests.",
  },
  {
    question: "Can I schedule a video consultation?",
    answer:
      "Yes, we offer teleconsultation services. Please email us at sharvexhealthcare@gmail.com to schedule a video consultation. Our team will coordinate a convenient time for your virtual appointment.",
  },
  {
    question: "Are In-patient Services provided at your center?",
    answer:
      "We provide comprehensive Out-Patient services at our clinic. For in-patient care including admissions and surgical interventions, we are affiliated with leading corporate hospitals in the area where our specialists serve as visiting consultants.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-12 sm:py-16 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-teal-600 font-semibold text-xs sm:text-sm tracking-wider uppercase">
            FAQs
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mt-2 sm:mt-3 font-[family-name:var(--font-inter)]">
            Frequently Asked{" "}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base lg:text-lg mt-3 sm:mt-4 leading-relaxed">
            Find answers to common questions about our services, appointments,
            and patient care.
          </p>
        </motion.div>

        {/* FAQ Grid */}
        <div className="grid md:grid-cols-2 gap-3 sm:gap-6 max-w-6xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className={`rounded-xl sm:rounded-2xl border transition-all duration-300 ${
                openIndex === index
                  ? "border-teal-200 bg-teal-50/50 shadow-lg"
                  : "border-gray-100 bg-white hover:border-teal-100 hover:shadow-md"
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-start justify-between gap-3 sm:gap-4 p-4 sm:p-6 text-left"
                aria-expanded={openIndex === index}
              >
                <span
                  className={`font-semibold transition-colors text-sm sm:text-base ${
                    openIndex === index
                      ? "text-teal-700"
                      : "text-gray-800"
                  }`}
                >
                  {faq.question}
                </span>
                <div
                  className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all ${
                    openIndex === index
                      ? "bg-teal-600 text-white rotate-0"
                      : "bg-teal-100 text-teal-600"
                  }`}
                >
                  {openIndex === index ? (
                    <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  )}
                </div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-gray-600 text-xs sm:text-sm leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
