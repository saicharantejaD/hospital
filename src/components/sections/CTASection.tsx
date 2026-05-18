"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, Phone } from "lucide-react";

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-teal-700 via-teal-600 to-teal-500" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm border border-white/20">
            <Calendar className="w-4 h-4" />
            Book Your Visit Today
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-[family-name:var(--font-inter)] leading-tight">
            Your Health is Our <br />
            Top Priority
          </h2>

          <p className="text-teal-100 text-lg max-w-2xl mx-auto leading-relaxed">
            Don&apos;t wait for health concerns to escalate. Schedule a
            consultation with our experienced medical team and take the first
            step towards better health.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              onClick={() => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              size="lg"
              className="bg-white text-teal-700 hover:bg-teal-50 rounded-full px-8 py-6 text-base font-semibold shadow-2xl group"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <a
              href="tel:+918977507427"
              className="inline-flex items-center gap-2 text-white hover:text-teal-200 font-semibold text-lg transition-colors"
            >
              <Phone className="w-5 h-5" />
              +91 89775 07427
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
