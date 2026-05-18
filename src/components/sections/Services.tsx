"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, Heart, Stethoscope, Syringe } from "lucide-react";

const services = [
  {
    title: "General Medicine & Diagnostics",
    description:
      "Comprehensive health evaluations, diagnostic testing, and personalized treatment plans for a wide range of medical conditions.",
    image: "/images/service-general.png",
    icon: Stethoscope,
    features: [
      "Health Checkups",
      "Lab Diagnostics",
      "Chronic Disease Management",
      "Vaccinations",
    ],
  },
  {
    title: "Preventive Health & Wellness",
    description:
      "Proactive health screening and wellness programs designed to detect potential issues early and keep you in optimal health.",
    image: "/images/service-wellness.png",
    icon: Heart,
    features: [
      "Full Body Checkups",
      "Health Risk Assessment",
      "Nutrition Counseling",
      "Lifestyle Management",
    ],
  },
  {
    title: "Surgical & Emergency Care",
    description:
      "Advanced surgical interventions including minimally invasive procedures with state-of-the-art equipment and experienced surgical teams.",
    image: "/images/service-surgery.png",
    icon: Syringe,
    features: [
      "Minimally Invasive Surgery",
      "Day Care Procedures",
      "Emergency Services",
      "Post-Operative Care",
    ],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-gradient-to-b from-teal-50/50 to-white"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-teal-600 font-semibold text-sm tracking-wider uppercase">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 font-[family-name:var(--font-inter)]">
            Dedicated &{" "}
            <span className="gradient-text">Personalized Care</span>
          </h2>
          <p className="text-gray-600 text-lg mt-4 leading-relaxed">
            We offer a comprehensive range of medical services tailored to meet
            your individual health needs with the highest standard of care.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-teal-200"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/50 to-transparent" />
                {/* Icon overlay */}
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                    <service.icon className="w-6 h-6 text-teal-600" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-gray-900 font-[family-name:var(--font-inter)] group-hover:text-teal-700 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-gray-500"
                    >
                      <div className="w-1.5 h-1.5 bg-teal-500 rounded-full flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.querySelector("#contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 text-teal-600 font-semibold text-sm group/link mt-2 hover:text-teal-700 transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
