"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Award, Users, Clock } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/about-image.png"
                alt="Sharvex Health Care Medical Team"
                width={600}
                height={800}
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/30 to-transparent" />
            </div>
            {/* Experience badge */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-teal-600 text-white rounded-2xl p-6 shadow-2xl"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="text-4xl font-bold font-[family-name:var(--font-inter)]">
                20+
              </div>
              <div className="text-teal-200 text-sm mt-1">Years of</div>
              <div className="text-teal-200 text-sm">Excellence</div>
            </motion.div>
            {/* Decorative */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-teal-200 rounded-2xl -z-10" />
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div>
              <span className="text-teal-600 font-semibold text-sm tracking-wider uppercase">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 font-[family-name:var(--font-inter)] leading-tight">
                We Are Committed to{" "}
                <span className="gradient-text">Excellence</span>
              </h2>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed">
              Sharvex Health Care is a premier healthcare facility with a team of
              senior consultants bringing over 20 years of clinical experience. We
              specialize in providing comprehensive medical services with a
              patient-first approach, ensuring every individual receives
              personalized care of the highest standard.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Our team has trained at reputed institutions and brings expertise in
              advanced medical procedures, diagnostics, and preventive healthcare.
              We are committed to staying at the forefront of medical innovation
              while maintaining the warmth and compassion that defines our
              practice.
            </p>

            {/* Feature list */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {[
                {
                  icon: Award,
                  text: "Board Certified Specialists",
                },
                {
                  icon: Users,
                  text: "15,000+ Patients Treated",
                },
                {
                  icon: CheckCircle2,
                  text: "Advanced Medical Equipment",
                },
                {
                  icon: Clock,
                  text: "24/7 Emergency Support",
                },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-teal-600" />
                  </div>
                  <span className="text-gray-700 font-medium text-sm">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            <Button
              onClick={() => {
                const el = document.querySelector("#services");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-6 shadow-lg shadow-teal-200 group mt-4"
              size="lg"
            >
              Read More
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
