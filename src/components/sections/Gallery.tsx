"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { X, Stethoscope, Heart, Syringe, Microscope, UserRound, Building2, Baby, ScanEye } from "lucide-react";

const galleryImages = [
  // Doctors
  {
    src: "/images/doctor1.png",
    alt: "Dr. Ramesh Kumar - Senior Consultant Physician",
    category: "doctors",
    info: "MBBS, MD (General Medicine) | 20+ Years Experience",
    icon: Stethoscope,
  },
  {
    src: "/images/doctor2.png",
    alt: "Dr. Priya Sharma - Gynecologist & Obstetrician",
    category: "doctors",
    info: "MBBS, MS (OBG) | 15+ Years Experience",
    icon: Heart,
  },
  {
    src: "/images/doctor3.png",
    alt: "Dr. Suresh Reddy - Pediatrician",
    category: "doctors",
    info: "MBBS, MD (Pediatrics) | 12+ Years Experience",
    icon: Baby,
  },
  {
    src: "/images/doctor4.png",
    alt: "Dr. Anitha Rao - General & Laparoscopic Surgeon",
    category: "doctors",
    info: "MBBS, MS (General Surgery) | 10+ Years Experience",
    icon: Syringe,
  },
  {
    src: "/images/doctor5.png",
    alt: "Dr. Venkat Prasad - Senior Consultant",
    category: "doctors",
    info: "MBBS, DNB (Family Medicine) | 18+ Years Experience",
    icon: Stethoscope,
  },
  {
    src: "/images/doctor6.png",
    alt: "Dr. Arvind Krishnan - Dermatologist",
    category: "doctors",
    info: "MBBS, MD (Dermatology) | 14+ Years Experience",
    icon: ScanEye,
  },
  {
    src: "/images/doctor7.png",
    alt: "Dr. Meena Kumari - Gynecologist & Fertility Specialist",
    category: "doctors",
    info: "MBBS, DGO, DNB (OBG) | 16+ Years Experience",
    icon: Heart,
  },
  {
    src: "/images/doctor-team.png",
    alt: "Our Expert Medical Team",
    category: "doctors",
    info: "Team of Board-Certified Specialists",
    icon: UserRound,
  },
  // Facility
  {
    src: "/images/facility1.png",
    alt: "Modern Clinic Reception & Waiting Area",
    category: "facility",
    info: "Comfortable & Hygienic Patient Waiting Area",
    icon: Building2,
  },
  {
    src: "/images/facility2.png",
    alt: "Advanced Diagnostic & Ultrasound Center",
    category: "facility",
    info: "State-of-the-Art Ultrasound & Lab Facility",
    icon: Microscope,
  },
  {
    src: "/images/service-general.png",
    alt: "General Medicine Consultation Room",
    category: "facility",
    info: "Well-Equipped Consultation Chambers",
    icon: Building2,
  },
  // Services
  {
    src: "/images/service-surgery.png",
    alt: "Advanced Surgical & Operation Theater",
    category: "services",
    info: "Modern Operation Theater with Latest Equipment",
    icon: Syringe,
  },
  {
    src: "/images/service-wellness.png",
    alt: "Preventive Health & Wellness Checkup",
    category: "services",
    info: "Comprehensive Health Screening Programs",
    icon: Heart,
  },
  {
    src: "/images/about-image.png",
    alt: "Personalized Patient Consultation",
    category: "services",
    info: "One-on-One Dedicated Medical Consultation",
    icon: Stethoscope,
  },
];

const categories = [
  { id: "all", label: "All" },
  { id: "doctors", label: "Our Doctors" },
  { id: "facility", label: "Facility" },
  { id: "services", label: "Services" },
];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <section id="gallery" className="py-12 sm:py-16 lg:py-28 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-teal-600 font-semibold text-xs sm:text-sm tracking-wider uppercase">
            Gallery
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mt-2 sm:mt-3 font-[family-name:var(--font-inter)]">
            Our <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base lg:text-lg mt-3 sm:mt-4 leading-relaxed">
            Meet our expert doctors and explore our world-class healthcare facility.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 flex-wrap"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-teal-600 text-white shadow-lg shadow-teal-200"
                  : "bg-white text-gray-600 hover:bg-teal-50 hover:text-teal-600 border border-gray-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {filteredImages.map((image, index) => (
            <motion.div
              key={`${activeCategory}-${index}`}
              className="group relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg cursor-pointer aspect-[4/3]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              onClick={() => setSelectedImage(image.src)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/70 via-teal-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Icon badge */}
              <div className="absolute top-2 sm:top-3 right-2 sm:right-3 w-7 h-7 sm:w-9 sm:h-9 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                <image.icon className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 text-teal-600" />
              </div>
              {/* Info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-semibold text-[10px] sm:text-sm leading-tight">{image.alt}</p>
                <p className="text-teal-200 text-[8px] sm:text-xs mt-0.5 sm:mt-1">{image.info}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>
          <motion.div
            className="relative max-w-4xl max-h-[80vh] w-full"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Gallery image"
              width={1200}
              height={800}
              className="w-full h-full object-contain rounded-lg"
            />
            {/* Show image info in lightbox */}
            {galleryImages.find((img) => img.src === selectedImage) && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 sm:p-6 rounded-b-lg">
                <p className="text-white font-semibold text-sm sm:text-lg">
                  {galleryImages.find((img) => img.src === selectedImage)?.alt}
                </p>
                <p className="text-teal-300 text-xs sm:text-sm mt-1">
                  {galleryImages.find((img) => img.src === selectedImage)?.info}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
