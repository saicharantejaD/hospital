"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Calendar, ArrowRight } from "lucide-react";

export default function Hero() {
  const handleScrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 via-teal-800/80 to-teal-700/50" />
        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-teal-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-teal-300/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-teal-100 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium border border-white/20">
                <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
                Trusted Healthcare Since 2005
              </span>
            </motion.div>

            <motion.h1
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight font-[family-name:var(--font-inter)]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Compassionate Care
              <br />
              <span className="text-teal-300">For Your Health</span>
            </motion.h1>

            <motion.p
              className="text-base sm:text-lg lg:text-xl text-teal-100/90 max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Experience world-class healthcare with personalized attention.
              Our team of expert physicians is dedicated to your well-being with
              over 20 years of clinical excellence.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Button
                onClick={() => handleScrollTo("#contact")}
                size="lg"
                className="bg-white text-teal-700 hover:bg-teal-50 rounded-full px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold shadow-2xl shadow-black/20 group transition-all hover:shadow-3xl"
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:scale-110 transition-transform" />
                Book an Appointment
              </Button>
              <Button
                onClick={() => handleScrollTo("#services")}
                size="lg"
                variant="outline"
                className="border-2 border-white/30 text-white hover:bg-white/10 rounded-full px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold group"
              >
                Our Services
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4 sm:gap-6 pt-2 sm:pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {[
                { value: "20+", label: "Years Experience" },
                { value: "15K+", label: "Happy Patients" },
                { value: "4.9", label: "Google Rating" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white font-[family-name:var(--font-inter)]">
                    {stat.value}
                  </div>
                  <div className="text-[10px] sm:text-xs lg:text-sm text-teal-200/80 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right side - Decorative */}
          <motion.div
            className="hidden lg:flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="relative">
              {/* Main circle */}
              <div className="w-[280px] xl:w-[450px] h-[280px] xl:h-[450px] rounded-full border-2 border-white/10 flex items-center justify-center">
                <div className="w-[240px] xl:w-[380px] h-[240px] xl:h-[380px] rounded-full border border-white/20 flex items-center justify-center">
                  <div className="w-[200px] xl:w-[300px] h-[200px] xl:h-[300px] rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <Phone className="w-10 xl:w-16 h-10 xl:h-16 text-teal-300 mx-auto mb-4 animate-pulse-glow rounded-full p-2 xl:p-3" />
                      <p className="text-white font-semibold text-base xl:text-lg">
                        Call Us Now
                      </p>
                      <a
                        href="tel:+918977507427"
                        className="text-teal-300 text-lg xl:text-xl font-bold hover:text-teal-200 transition-colors"
                      >
                        +91 89775 07427
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating badges */}
              <motion.div
                className="absolute top-8 right-0 bg-white rounded-2xl shadow-2xl p-3 xl:p-4 flex items-center gap-2 xl:gap-3"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-8 xl:w-10 h-8 xl:h-10 bg-teal-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-4 xl:w-5 h-4 xl:h-5 text-teal-600" />
                </div>
                <div>
                  <p className="text-xs xl:text-sm font-semibold text-gray-800">
                    Easy Booking
                  </p>
                  <p className="text-[10px] xl:text-xs text-gray-500">Schedule online</p>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-8 left-0 bg-white rounded-2xl shadow-2xl p-3 xl:p-4 flex items-center gap-2 xl:gap-3"
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <div className="w-8 xl:w-10 h-8 xl:h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 xl:w-5 h-4 xl:h-5 text-amber-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs xl:text-sm font-semibold text-gray-800">
                    4.9 Rating
                  </p>
                  <p className="text-[10px] xl:text-xs text-gray-500">Google Reviews</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 120L48 108C96 96 192 72 288 60C384 48 480 48 576 54C672 60 768 72 864 78C960 84 1056 84 1152 78C1248 72 1344 60 1392 54L1440 48V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
