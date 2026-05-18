"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    date: "2 months ago",
    rating: 5,
    text: "Excellent experience at Sharvex Health Care. The doctors are very patient and thorough in their examination. They explained everything in detail and made me feel comfortable throughout the consultation. Highly recommended!",
  },
  {
    name: "Rajesh Kumar",
    date: "3 months ago",
    rating: 5,
    text: "Very professional and caring team. I visited for a general health checkup and was impressed by the thoroughness of the evaluation. The staff is courteous and the facility is well-maintained. Will definitely visit again.",
  },
  {
    name: "Anita Desai",
    date: "1 month ago",
    rating: 5,
    text: "The best healthcare experience I have had. Dr. took the time to understand my concerns and provided a comprehensive treatment plan. The follow-up care has been exceptional. Truly a patient-first approach!",
  },
  {
    name: "Venkat Rao",
    date: "4 months ago",
    rating: 5,
    text: "I have been a patient at Sharvex Health Care for over 2 years. The quality of care is consistently excellent. The diagnostic services are top-notch and the doctors are very knowledgeable and approachable.",
  },
  {
    name: "Lakshmi Narayana",
    date: "2 weeks ago",
    rating: 5,
    text: "Outstanding medical facility! The team handled my emergency with utmost care and professionalism. The post-treatment follow-up was remarkable. I am grateful for their expertise and compassionate care.",
  },
  {
    name: "Srinivas Reddy",
    date: "1 month ago",
    rating: 4,
    text: "Great medical center with experienced doctors. The consultation was detailed and the treatment plan was effective. The only suggestion would be to reduce the wait time during peak hours. Otherwise, excellent service!",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentPage, setCurrentPage] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const itemsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / itemsPerPage);

  const nextPage = useCallback(() => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  const prevPage = useCallback(() => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(nextPage, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, nextPage]);

  const currentTestimonials = testimonials.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-gradient-to-b from-teal-50 to-white"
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
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 font-[family-name:var(--font-inter)]">
            What Our Patients{" "}
            <span className="gradient-text">Say About Us</span>
          </h2>

          {/* Google Rating */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-amber-400 fill-amber-400"
                />
              ))}
            </div>
            <span className="text-gray-600 font-medium">
              4.8 Rating on Google
            </span>
            <span className="text-gray-400">|</span>
            <span className="text-teal-600 font-semibold">103 Reviews</span>
          </div>
        </motion.div>

        {/* Testimonial Cards */}
        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="grid md:grid-cols-3 gap-6">
            {currentTestimonials.map((testimonial, index) => (
              <motion.div
                key={`${currentPage}-${index}`}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow relative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
              >
                {/* Quote icon */}
                <div className="absolute top-6 right-6">
                  <Quote className="w-8 h-8 text-teal-100" />
                </div>

                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? "text-amber-400 fill-amber-400"
                          : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-4">
                  {testimonial.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                    <span className="text-teal-700 font-bold text-sm">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-gray-400 text-xs">{testimonial.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prevPage}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-teal-50 hover:border-teal-300 transition-colors"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentPage === i
                      ? "bg-teal-600 w-8"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to page ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextPage}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-teal-50 hover:border-teal-300 transition-colors"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
