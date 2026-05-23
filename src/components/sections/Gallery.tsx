"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, MouseEvent } from "react";
import Image from "next/image";
import {
  X,
  Stethoscope,
  Heart,
  Syringe,
  Microscope,
  UserRound,
  Building2,
  Baby,
  ScanEye,
  Clock,
  Award,
  GraduationCap,
  Calendar,
  MapPin,
  Phone,
  Star,
} from "lucide-react";

interface GalleryItem {
  src: string;
  alt: string;
  category: string;
  info: string;
  icon: React.ElementType;
  // Extended detail info
  name?: string;
  specialty?: string;
  qualifications?: string;
  experience?: string;
  description?: string;
  availability?: string;
  location?: string;
  rating?: number;
}

const galleryImages: GalleryItem[] = [
  {
    src: "/images/doctor1.png",
    alt: "Dr. Ramesh Kumar",
    category: "doctors",
    info: "MBBS, MD (General Medicine) | 20+ Years",
    icon: Stethoscope,
    name: "Dr. Ramesh Kumar",
    specialty: "Senior Consultant Physician",
    qualifications: "MBBS, MD (General Medicine)",
    experience: "20+ Years Experience",
    description:
      "Dr. Ramesh Kumar is a highly experienced physician specializing in internal medicine and chronic disease management. He has treated over 50,000 patients and is known for his compassionate care and accurate diagnoses.",
    availability: "Mon - Sat, 9:00 AM - 1:00 PM",
    location: "General Medicine Wing, 2nd Floor",
    rating: 4.9,
  },
  {
    src: "/images/doctor2.png",
    alt: "Dr. Priya Sharma",
    category: "doctors",
    info: "MBBS, MS (OBG) | 15+ Years",
    icon: Heart,
    name: "Dr. Priya Sharma",
    specialty: "Gynecologist & Obstetrician",
    qualifications: "MBBS, MS (Obstetrics & Gynecology)",
    experience: "15+ Years Experience",
    description:
      "Dr. Priya Sharma is a leading gynecologist with expertise in high-risk pregnancies, laparoscopic surgeries, and fertility treatments. She has successfully delivered over 8,000 babies and is passionate about women's health.",
    availability: "Mon - Fri, 10:00 AM - 4:00 PM",
    location: "Women's Health Wing, 3rd Floor",
    rating: 4.8,
  },
  {
    src: "/images/doctor3.png",
    alt: "Dr. Suresh Reddy",
    category: "doctors",
    info: "MBBS, MD (Pediatrics) | 12+ Years",
    icon: Baby,
    name: "Dr. Suresh Reddy",
    specialty: "Pediatrician & Neonatologist",
    qualifications: "MBBS, MD (Pediatrics), Fellowship in Neonatology",
    experience: "12+ Years Experience",
    description:
      "Dr. Suresh Reddy is a dedicated pediatrician who provides comprehensive care for children from newborns to adolescents. His gentle approach and expertise in neonatal care have saved countless premature babies.",
    availability: "Mon - Sat, 9:00 AM - 3:00 PM",
    location: "Pediatric Wing, 1st Floor",
    rating: 4.9,
  },
  {
    src: "/images/doctor4.png",
    alt: "Dr. Anitha Rao",
    category: "doctors",
    info: "MBBS, MS (General Surgery) | 10+ Years",
    icon: Syringe,
    name: "Dr. Anitha Rao",
    specialty: "General & Laparoscopic Surgeon",
    qualifications: "MBBS, MS (General Surgery), FMAS",
    experience: "10+ Years Experience",
    description:
      "Dr. Anitha Rao is a skilled surgeon specializing in minimally invasive laparoscopic procedures. She has performed over 3,000 successful surgeries with a focus on patient safety and faster recovery times.",
    availability: "Tue, Thu, Sat, 10:00 AM - 2:00 PM",
    location: "Surgical Wing, 4th Floor",
    rating: 4.7,
  },
  {
    src: "/images/doctor5.png",
    alt: "Dr. Venkat Prasad",
    category: "doctors",
    info: "MBBS, DNB (Family Medicine) | 18+ Years",
    icon: Stethoscope,
    name: "Dr. Venkat Prasad",
    specialty: "Senior Consultant - Family Medicine",
    qualifications: "MBBS, DNB (Family Medicine)",
    experience: "18+ Years Experience",
    description:
      "Dr. Venkat Prasad brings vast experience in family medicine and holistic healthcare. He focuses on preventive care, lifestyle management, and building long-term doctor-patient relationships for better health outcomes.",
    availability: "Mon - Sat, 8:30 AM - 12:30 PM",
    location: "Family Medicine Wing, 1st Floor",
    rating: 4.8,
  },
  {
    src: "/images/doctor6.png",
    alt: "Dr. Arvind Krishnan",
    category: "doctors",
    info: "MBBS, MD (Dermatology) | 14+ Years",
    icon: ScanEye,
    name: "Dr. Arvind Krishnan",
    specialty: "Dermatologist & Cosmetologist",
    qualifications: "MBBS, MD (Dermatology), Fellowship in Cosmetology",
    experience: "14+ Years Experience",
    description:
      "Dr. Arvind Krishnan is an expert dermatologist specializing in skin disorders, cosmetic procedures, and laser treatments. His clinic offers advanced skincare solutions backed by the latest dermatological research.",
    availability: "Mon, Wed, Fri, 10:00 AM - 5:00 PM",
    location: "Dermatology Wing, 2nd Floor",
    rating: 4.8,
  },
  {
    src: "/images/doctor7.png",
    alt: "Dr. Meena Kumari",
    category: "doctors",
    info: "MBBS, DGO, DNB (OBG) | 16+ Years",
    icon: Heart,
    name: "Dr. Meena Kumari",
    specialty: "Gynecologist & Fertility Specialist",
    qualifications: "MBBS, DGO, DNB (Obstetrics & Gynecology)",
    experience: "16+ Years Experience",
    description:
      "Dr. Meena Kumari is a renowned fertility specialist with exceptional success rates in IVF and reproductive medicine. She provides personalized treatment plans and emotional support throughout the fertility journey.",
    availability: "Mon - Fri, 9:00 AM - 3:00 PM",
    location: "Fertility Center, 3rd Floor",
    rating: 4.9,
  },
  {
    src: "/images/doctor-team.png",
    alt: "Our Expert Medical Team",
    category: "doctors",
    info: "Team of Board-Certified Specialists",
    icon: UserRound,
    name: "Our Expert Medical Team",
    specialty: "Multidisciplinary Healthcare Team",
    qualifications: "Board-Certified Specialists across all departments",
    experience: "Combined 100+ Years of Medical Excellence",
    description:
      "Our team comprises highly qualified and experienced doctors across all specialties. Together, they bring decades of combined medical expertise and a shared commitment to delivering exceptional patient care.",
    availability: "24/7 Emergency Services Available",
    location: "All Departments, Sharvex Health Care",
    rating: 4.9,
  },
  {
    src: "/images/facility1.png",
    alt: "Modern Clinic Reception",
    category: "facility",
    info: "Comfortable & Hygienic Patient Waiting Area",
    icon: Building2,
    name: "Modern Clinic Reception",
    specialty: "Patient Reception & Waiting Area",
    qualifications: "Spacious, Air-Conditioned, Wheelchair Accessible",
    experience: "Designed for Patient Comfort & Safety",
    description:
      "Our reception area is designed to provide a warm, comfortable, and hygienic environment for patients and their families. Equipped with modern amenities, digital queue management, and friendly staff.",
    availability: "Open All Days, 7:00 AM - 10:00 PM",
    location: "Ground Floor, Main Entrance",
    rating: 4.7,
  },
  {
    src: "/images/facility2.png",
    alt: "Advanced Diagnostic Center",
    category: "facility",
    info: "State-of-the-Art Ultrasound & Lab Facility",
    icon: Microscope,
    name: "Advanced Diagnostic Center",
    specialty: "Diagnostic & Imaging Services",
    qualifications: "NABL Accredited Lab, Advanced 4D Ultrasound",
    experience: "Accurate Reports with Quick Turnaround",
    description:
      "Our diagnostic center features the latest ultrasound machines, digital X-ray, and fully automated pathology lab. We ensure accurate and timely reports to support precise medical decision-making.",
    availability: "Mon - Sat, 7:00 AM - 8:00 PM",
    location: "Diagnostics Wing, Ground Floor",
    rating: 4.8,
  },
  {
    src: "/images/service-general.png",
    alt: "General Medicine Consultation",
    category: "facility",
    info: "Well-Equipped Consultation Chambers",
    icon: Building2,
    name: "General Medicine Consultation",
    specialty: "Outpatient Consultation Services",
    qualifications: "Private Chambers with Modern Equipment",
    experience: "Personalized One-on-One Consultations",
    description:
      "Our consultation chambers are equipped with the latest diagnostic tools and designed for patient privacy. Each room ensures a comfortable setting for thorough medical consultations and examinations.",
    availability: "Mon - Sat, By Appointment",
    location: "OPD Wing, 1st Floor",
    rating: 4.6,
  },
  {
    src: "/images/service-surgery.png",
    alt: "Advanced Surgical Theater",
    category: "services",
    info: "Modern Operation Theater with Latest Equipment",
    icon: Syringe,
    name: "Advanced Surgical Theater",
    specialty: "Surgical & Operation Services",
    qualifications: "Class 100 OT, Laminar Flow, Advanced Monitors",
    experience: "Minimally Invasive & Open Surgical Procedures",
    description:
      "Our state-of-the-art operation theaters meet international safety standards with laminar airflow, advanced monitoring systems, and the latest surgical equipment for both routine and complex procedures.",
    availability: "Scheduled Surgeries, 24/7 Emergency OT",
    location: "Surgical Wing, 4th Floor",
    rating: 4.9,
  },
  {
    src: "/images/service-wellness.png",
    alt: "Preventive Health & Wellness",
    category: "services",
    info: "Comprehensive Health Screening Programs",
    icon: Heart,
    name: "Preventive Health & Wellness",
    specialty: "Health Checkup & Wellness Programs",
    qualifications: "Customized Packages for All Age Groups",
    experience: "Early Detection & Preventive Care Focus",
    description:
      "Our wellness programs offer comprehensive health screening packages tailored for different age groups and risk profiles. Early detection and preventive care are at the heart of our approach to long-term health.",
    availability: "Mon - Sat, 7:00 AM - 11:00 AM (Fasting)",
    location: "Wellness Center, Ground Floor",
    rating: 4.7,
  },
  {
    src: "/images/about-image.png",
    alt: "Personalized Patient Consultation",
    category: "services",
    info: "One-on-One Dedicated Medical Consultation",
    icon: Stethoscope,
    name: "Personalized Patient Consultation",
    specialty: "Dedicated Medical Consultation Services",
    qualifications: "Compassionate Care with Individual Attention",
    experience: "Holistic Approach to Treatment Planning",
    description:
      "We believe in providing personalized attention to every patient. Our dedicated consultation sessions ensure that each patient receives thorough evaluation, clear communication, and a tailored treatment plan.",
    availability: "By Appointment, All Weekdays",
    location: "Consultation Wing, 2nd Floor",
    rating: 4.8,
  },
];

const categories = [
  { id: "all", label: "All" },
  { id: "doctors", label: "Our Doctors" },
  { id: "facility", label: "Facility" },
  { id: "services", label: "Services" },
];

function GalleryCard({
  image,
  index,
  isInView,
  onClick,
}: {
  image: GalleryItem;
  index: number;
  isInView: boolean;
  onClick: () => void;
}) {
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 8;
    const rotateX = ((centerY - y) / centerY) * 8;

    setTiltStyle({
      transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
      transition: "transform 0.2s cubic-bezier(0.03, 0.98, 0.52, 0.99)",
      transformStyle: "preserve-3d",
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform:
        "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.5s cubic-bezier(0.03, 0.98, 0.52, 0.99)",
    });
    setIsHovered(false);
  };

  return (
    <motion.div
      key={`gallery-${index}`}
      className="perspective-1000"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <div
        className="group relative rounded-xl overflow-hidden shadow-md cursor-pointer aspect-square shine-3d"
        style={tiltStyle}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-teal-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* 3D floating icon badge */}
        <div
          className="absolute top-2 right-2 w-7 h-7 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md"
          style={{
            transformStyle: "preserve-3d",
            transform: isHovered ? "translateZ(40px)" : "translateZ(0px)",
            transition: "transform 0.3s ease, opacity 0.3s ease",
          }}
        >
          <image.icon className="w-3.5 h-3.5 text-teal-600" />
        </div>

        {/* Info overlay with 3D depth */}
        <div
          className="absolute bottom-0 left-0 right-0 p-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
          style={{ transformStyle: "preserve-3d" }}
        >
          <p
            className="text-white font-semibold text-xs leading-tight"
            style={{
              transform: isHovered ? "translateZ(30px)" : "translateZ(0px)",
              transition: "transform 0.3s ease 0.1s",
            }}
          >
            {image.name || image.alt}
          </p>
          <p
            className="text-teal-200 text-[10px] mt-0.5"
            style={{
              transform: isHovered ? "translateZ(20px)" : "translateZ(0px)",
              transition: "transform 0.3s ease 0.15s",
            }}
          >
            {image.specialty || image.info}
          </p>
        </div>

        {/* 3D border glow on hover */}
        <div className="absolute inset-0 rounded-xl border-2 border-teal-400/0 group-hover:border-teal-400/30 transition-all duration-300 pointer-events-none" />
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <section
      id="gallery"
      className="py-12 sm:py-16 lg:py-28 bg-gray-50"
      ref={ref}
    >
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
            Meet our expert doctors and explore our world-class healthcare
            facility.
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
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-teal-600 text-white shadow-lg shadow-teal-200 scale-105"
                  : "bg-white text-gray-600 hover:bg-teal-50 hover:text-teal-600 border border-gray-200 hover:border-teal-300 hover:scale-105"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid - Smaller thumbnails */}
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 sm:gap-4">
          {filteredImages.map((image, index) => (
            <GalleryCard
              key={`${activeCategory}-${index}`}
              image={image}
              index={index}
              isInView={isInView}
              onClick={() => setSelectedItem(image)}
            />
          ))}
        </div>
      </div>

      {/* Detail Panel - Info Left, Image Right */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden"
              initial={{ scale: 0.85, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.85, y: 40, opacity: 0 }}
              transition={{ duration: 0.4, type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-all duration-200 text-gray-500"
                onClick={() => setSelectedItem(null)}
                aria-label="Close details"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <div className="flex flex-col md:flex-row w-full">
                {/* LEFT SIDE - Information */}
                <div className="flex-1 p-5 sm:p-8 lg:p-10 order-2 md:order-1 overflow-y-auto max-h-[50vh] md:max-h-[90vh]">
                  {/* Category badge */}
                  <div className="flex items-center gap-2 mb-3 sm:mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-medium">
                      <selectedItem.icon className="w-3.5 h-3.5" />
                      {selectedItem.category === "doctors"
                        ? "Our Doctors"
                        : selectedItem.category === "facility"
                          ? "Facility"
                          : "Services"}
                    </span>
                    {selectedItem.rating && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {selectedItem.rating}
                      </span>
                    )}
                  </div>

                  {/* Name */}
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 font-[family-name:var(--font-inter)]">
                    {selectedItem.name || selectedItem.alt}
                  </h2>

                  {/* Specialty */}
                  {selectedItem.specialty && (
                    <p className="text-teal-600 font-semibold text-sm sm:text-base lg:text-lg mt-1 sm:mt-2">
                      {selectedItem.specialty}
                    </p>
                  )}

                  {/* Divider */}
                  <div className="w-16 h-0.5 bg-gradient-to-r from-teal-400 to-teal-600 rounded-full my-4 sm:my-5" />

                  {/* Detail items */}
                  <div className="space-y-3 sm:space-y-4">
                    {/* Qualifications */}
                    {selectedItem.qualifications && (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <GraduationCap className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-teal-600" />
                        </div>
                        <div>
                          <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider font-medium">
                            Qualifications
                          </p>
                          <p className="text-sm sm:text-base text-gray-700 font-medium">
                            {selectedItem.qualifications}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Experience */}
                    {selectedItem.experience && (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Award className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-teal-600" />
                        </div>
                        <div>
                          <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider font-medium">
                            Experience
                          </p>
                          <p className="text-sm sm:text-base text-gray-700 font-medium">
                            {selectedItem.experience}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Availability */}
                    {selectedItem.availability && (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Clock className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-teal-600" />
                        </div>
                        <div>
                          <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider font-medium">
                            Availability
                          </p>
                          <p className="text-sm sm:text-base text-gray-700 font-medium">
                            {selectedItem.availability}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Location */}
                    {selectedItem.location && (
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-teal-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <MapPin className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-teal-600" />
                        </div>
                        <div>
                          <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider font-medium">
                            Location
                          </p>
                          <p className="text-sm sm:text-base text-gray-700 font-medium">
                            {selectedItem.location}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  {selectedItem.description && (
                    <div className="mt-4 sm:mt-6">
                      <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                        {selectedItem.description}
                      </p>
                    </div>
                  )}

                  {/* CTA Buttons */}
                  <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                    <a
                      href="tel:+919876543210"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-teal-600 text-white rounded-xl text-sm font-semibold hover:bg-teal-700 transition-colors shadow-lg shadow-teal-200"
                    >
                      <Phone className="w-4 h-4" />
                      Book Appointment
                    </a>
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-teal-700 border-2 border-teal-200 rounded-xl text-sm font-semibold hover:bg-teal-50 hover:border-teal-300 transition-colors"
                    >
                      <Calendar className="w-4 h-4" />
                      Schedule Visit
                    </a>
                  </div>
                </div>

                {/* RIGHT SIDE - Image */}
                <div className="relative w-full md:w-[45%] lg:w-[50%] h-[45vh] sm:h-[55vh] md:h-auto order-1 md:order-2 flex-shrink-0">
                  {/* Gradient overlay for image */}
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/10 z-10 pointer-events-none" />

                  <Image
                    src={selectedItem.src}
                    alt={selectedItem.alt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />

                  {/* Bottom gradient on image for mobile */}
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-10 md:hidden" />

                  {/* Name overlay on image for mobile */}
                  <div className="absolute bottom-4 left-5 z-20 md:hidden">
                    <h3 className="text-lg font-bold text-gray-900">
                      {selectedItem.name || selectedItem.alt}
                    </h3>
                    {selectedItem.specialty && (
                      <p className="text-teal-600 text-sm font-medium">
                        {selectedItem.specialty}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
