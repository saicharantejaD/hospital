"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Shield,
  HeartPulse,
  Microscope,
  Users,
  Clock,
  Award,
  BadgeCheck,
  HandHeart,
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "20+ Years of Experience",
    description:
      "Our senior consultants bring over two decades of clinical expertise, handling complex cases with excellent outcomes.",
  },
  {
    icon: Microscope,
    title: "Advanced Diagnostics",
    description:
      "State-of-the-art diagnostic equipment including advanced ultrasound, lab testing, and imaging services at our center.",
  },
  {
    icon: Shield,
    title: "Patient Safety First",
    description:
      "We adhere to the highest standards of patient safety, hygiene protocols, and evidence-based medical practices.",
  },
  {
    icon: HeartPulse,
    title: "Comprehensive Care",
    description:
      "From preventive health checkups to surgical interventions, we provide end-to-end healthcare under one roof.",
  },
  {
    icon: Users,
    title: "Expert Medical Team",
    description:
      "A team of board-certified specialists across multiple disciplines working together for your well-being.",
  },
  {
    icon: Clock,
    title: "Timely Consultations",
    description:
      "We value your time. Efficient appointment scheduling with minimal wait times and punctual consultations.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Assurance",
    description:
      "Regular quality audits, continuous medical education, and adherence to national healthcare standards.",
  },
  {
    icon: HandHeart,
    title: "Compassionate Approach",
    description:
      "We believe in treating every patient with empathy, dignity, and personalized attention they deserve.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-teal-600 font-semibold text-sm tracking-wider uppercase">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 font-[family-name:var(--font-inter)]">
            Why Choose{" "}
            <span className="gradient-text">Sharvex Health Care?</span>
          </h2>
          <p className="text-gray-600 text-lg mt-4 leading-relaxed">
            We are committed to delivering healthcare that is not just
            effective but also compassionate and personalized.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-teal-200 bg-white hover:bg-teal-50/30 transition-all duration-300 hover:shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="w-14 h-14 bg-teal-100 group-hover:bg-teal-600 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-teal-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 font-[family-name:var(--font-inter)] text-sm">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
