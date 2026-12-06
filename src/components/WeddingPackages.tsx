"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Users,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  MessageCircle,
  ShieldAlert,
  Info,
  Sparkle,
  BadgeCheck,
} from "lucide-react";
import {
  WEDDING_PACKAGES_24H,
  WEDDING_PACKAGES_36H,
  WEDDING_VENUES,
  WEDDING_TERMS,
  DECORATION_LINKS,
  WeddingPackage,
  WeddingVenue,
} from "@/data/wedding-data";
import { RESORT_INFO } from "@/data/resort-data";

function VenueImageBanner({ venue }: { venue: WeddingVenue }) {
  const images =
    venue.images && venue.images.length > 0
      ? venue.images
      : venue.image
      ? [venue.image]
      : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (images.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [images.length, isPaused]);

  if (images.length === 0) {
    return (
      <div className="p-4 sm:p-5 bg-[#F1E9DA]/60 border-b border-[#D8C6A8] space-y-2">
        <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-[#FBF8F1] text-[#C99A4A] border border-[#D8C6A8]">
          Venue & Decor
        </span>
        <h4 className="font-serif text-lg sm:text-xl font-bold leading-tight text-[#3E2F24]">
          {venue.name}
        </h4>
        <div className="flex items-center gap-2 text-[11px] text-[#6B5540] font-light">
          <span>{venue.capacity}</span>
          <span>•</span>
          <span>{venue.timing}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Auto-Scrolling Image Track */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {images.map((src, idx) => (
          <div key={src} className="relative w-full h-full shrink-0">
            <Image
              src={src}
              alt={`${venue.name} — view ${idx + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

      {/* Top Badge & Carousel Indicators */}
      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-[#FBF8F1]/90 backdrop-blur-md text-[#3E2F24] border border-[#D8C6A8]">
          Venue & Decor
        </span>

        {images.length > 1 && (
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/40 backdrop-blur-sm pointer-events-auto">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${venue.name} image ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx
                    ? "w-4 bg-[#E5BF77]"
                    : "w-1.5 bg-white/60 hover:bg-white/90"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Prev / Next Controls on Multi-Image Banners */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
            }
            aria-label={`Previous ${venue.name} photo`}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
            aria-label={`Next ${venue.name} photo`}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* Venue Title & Capacity Overlay */}
      <div className="absolute bottom-2.5 left-3 right-3 text-white pointer-events-none">
        <h4 className="font-serif text-lg sm:text-xl font-bold leading-tight">
          {venue.name}
        </h4>
        <div className="flex items-center gap-2 text-[11px] text-white/90 font-light mt-0.5">
          <span>{venue.capacity}</span>
          <span>•</span>
          <span>{venue.timing}</span>
        </div>
      </div>
    </div>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function WeddingPackages() {
  // Main Tab states
  const [selectedDuration, setSelectedDuration] = useState<"24 Hours" | "36 Hours">("24 Hours");
  const [expandedPackage, setExpandedPackage] = useState<string | null>(null);
  const [expandedVenue, setExpandedVenue] = useState<string | null>(null);

  // Terms toggle
  const [showAllTerms, setShowAllTerms] = useState(false);

  const packagesToDisplay: WeddingPackage[] =
    selectedDuration === "24 Hours" ? WEDDING_PACKAGES_24H : WEDDING_PACKAGES_36H;

  const generateWhatsAppLink = (text: string) => {
    return `https://wa.me/${RESORT_INFO.whatsappRaw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="wedding-packages" className="py-20 sm:py-24 md:py-28 bg-[#F7F3EA] relative overflow-hidden scroll-mt-24 sm:scroll-mt-28">
      {/* Background Ambience */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#C99A4A]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -left-48 w-96 h-96 bg-[#D8C6A8]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 relative z-10 space-y-16 sm:space-y-20">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 border-b border-[#C99A4A] pb-1">
            <Sparkles className="w-4 h-4 text-[#C99A4A]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#C99A4A] font-semibold font-sans">
              Destination Celebrations
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#3E2F24] leading-tight font-medium">
            Wedding Packages at <span className="gold-gradient-text font-bold">Nirva</span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#6B5540] leading-relaxed font-light">
            Celebrate your sacred vows amidst the enchanting mist of the Kondeshwar foothills. From
            intimate family ceremonies to grand 500-guest starlit receptions, explore our curated
            all-inclusive packages and scenic venues—with complete culinary menus and accommodation
            details available in our Wedding Brochure PDF.
          </p>

          {/* Quick Section Jump Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
            <a
              href="#pkg-bundles"
              className="px-3.5 py-1.5 rounded-full bg-[#FBF8F1] hover:bg-[#F1E9DA] border border-[#D8C6A8] text-[#3E2F24] font-medium transition-colors shadow-2xs"
            >
              Stay & Packages
            </a>
            <a
              href="#pkg-venues"
              className="px-3.5 py-1.5 rounded-full bg-[#FBF8F1] hover:bg-[#F1E9DA] border border-[#D8C6A8] text-[#3E2F24] font-medium transition-colors shadow-2xs"
            >
              Wedding Venues
            </a>
            <a
              href="#pkg-brochure"
              className="px-3.5 py-1.5 rounded-full bg-[#FBF8F1] hover:bg-[#F1E9DA] border border-[#D8C6A8] text-[#3E2F24] font-medium transition-colors shadow-2xs"
            >
              Menus & Accommodations (PDF)
            </a>
            <a
              href="#pkg-terms"
              className="px-3.5 py-1.5 rounded-full bg-[#FBF8F1] hover:bg-[#F1E9DA] border border-[#D8C6A8] text-[#3E2F24] font-medium transition-colors shadow-2xs"
            >
              Terms & Policies
            </a>
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* 1. ALL-INCLUSIVE WEDDING PACKAGES (24H & 36H)                 */}
        {/* ------------------------------------------------------------- */}
        <div id="pkg-bundles" className="space-y-6 pt-2 scroll-mt-24 sm:scroll-mt-28">
          {/* Subsection Title & Header (Centered) */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] uppercase tracking-wider text-[#C99A4A] font-bold block">
              All-Inclusive Bundles
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#3E2F24] font-medium">
              Curated Wedding Packages
            </h3>
          </div>

          {/* Duration Switcher (Centered) */}
          <div className="flex justify-center border-b border-[#D8C6A8] pb-4">
            <div className="inline-flex p-1 rounded-full bg-[#F1E9DA] border border-[#D8C6A8] shadow-inner">
              <button
                type="button"
                onClick={() => {
                  setSelectedDuration("24 Hours");
                  setExpandedPackage(null);
                }}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedDuration === "24 Hours"
                    ? "bg-[#C99A4A] text-[#2F241C] shadow-sm font-bold"
                    : "text-[#6B5540] hover:text-[#3E2F24]"
                }`}
              >
                24-Hour Celebrations
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedDuration("36 Hours");
                  setExpandedPackage(null);
                }}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedDuration === "36 Hours"
                    ? "bg-[#C99A4A] text-[#2F241C] shadow-sm font-bold"
                    : "text-[#6B5540] hover:text-[#3E2F24]"
                }`}
              >
                36-Hour Grand Weddings
              </button>
            </div>
          </div>

          {/* Compact Package Grid (2x2 on tablet/mobile where applicable, 3-col on desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {packagesToDisplay.map((pkg, idx) => {
              const packageId = `${pkg.duration}-${pkg.guests}`;
              const isExpanded = expandedPackage === packageId;

              // Key summary inclusions (first 3)
              const primaryInclusions = pkg.inclusions.slice(0, 3);
              const remainingInclusions = pkg.inclusions.slice(3);

              return (
                <motion.div
                  key={packageId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.25 }}
                  className="rounded-2xl bg-[#FBF8F1] border border-[#D8C6A8] hover:border-[#C99A4A] hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-2xs"
                >
                  <div className="p-5 sm:p-6 space-y-4">
                    {/* Header: Guest Badge & Duration */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs text-[#3E2F24] font-bold">
                        <Users className="w-3.5 h-3.5 text-[#C99A4A]" />
                        <span>{pkg.guests}</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#C99A4A]/15 text-[#9B7028] border border-[#C99A4A]/30">
                        {pkg.duration}
                      </span>
                    </div>

                    {/* Pricing Box */}
                    <div className="p-3.5 rounded-xl bg-[#F7F3EA] border border-[#D8C6A8]/60 space-y-1">
                      <span className="text-[10px] uppercase tracking-wider text-[#6B5540] block font-medium">
                        Special Package Rate
                      </span>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-serif text-2xl sm:text-3xl font-bold text-[#3E2F24]">
                          {pkg.specialPrice}
                        </span>
                        <span className="text-xs font-sans text-[#A89887] line-through decoration-red-400">
                          {pkg.originalPrice}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#A89887] block font-light">
                        + 18% GST Applicable
                      </span>
                    </div>

                    {/* Key Inclusions (Compact Summary) */}
                    <div className="space-y-2 pt-1">
                      <span className="text-[10px] uppercase tracking-wider text-[#C99A4A] font-bold block">
                        Core Inclusions:
                      </span>
                      <ul className="space-y-1.5">
                        {primaryInclusions.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[#3E2F24]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C99A4A] shrink-0 mt-0.5" />
                            <span className="font-light leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Complimentary Add-ons Summary Badges */}
                    <div className="pt-2 border-t border-[#D8C6A8]/50">
                      <div className="flex flex-wrap gap-1.5">
                        {pkg.addOns.map((addon) => (
                          <span
                            key={addon}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F1E9DA] text-[10px] text-[#6B5540] font-light"
                          >
                            <Sparkle className="w-2 h-2 text-[#C99A4A] shrink-0" />
                            <span>{addon}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Progressive Disclosure: View Complete Details */}
                    <div>
                      <button
                        type="button"
                        onClick={() => setExpandedPackage(isExpanded ? null : packageId)}
                        className="w-full flex items-center justify-between p-2 rounded-lg bg-[#F1E9DA]/70 hover:bg-[#F1E9DA] border border-[#D8C6A8] text-[11px] font-semibold text-[#3E2F24] transition-colors cursor-pointer"
                        aria-expanded={isExpanded}
                      >
                        <span>
                          {isExpanded
                            ? "Hide Complete Details"
                            : `View All ${pkg.inclusions.length} Inclusions & Notes`}
                        </span>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-3.5 h-3.5 text-[#C99A4A]" />
                        </motion.span>
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="pt-3 space-y-2.5 overflow-hidden"
                          >
                            {remainingInclusions.length > 0 && (
                              <ul className="space-y-1.5 border-t border-[#D8C6A8]/50 pt-2">
                                {remainingInclusions.map((item) => (
                                  <li key={item} className="flex items-start gap-2 text-xs text-[#3E2F24]">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C99A4A] shrink-0 mt-0.5" />
                                    <span className="font-light leading-snug">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            <div className="p-2.5 rounded-lg bg-[#F7F3EA] border border-[#D8C6A8]/50 text-[10px] text-[#6B5540] leading-relaxed font-light">
                              {pkg.note}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Card CTA */}
                  <div className="p-3.5 sm:p-4 bg-[#F7F3EA] border-t border-[#D8C6A8]">
                    <a
                      href={generateWhatsAppLink(
                        `Hello Nirva Resort, I want to inquire about the ${pkg.duration} Wedding Package for ${pkg.guests} (${pkg.specialPrice}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#C99A4A] hover:bg-[#b88939] text-[#2F241C] text-xs font-bold transition-all shadow-sm active:scale-95"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Inquire for {pkg.guests}</span>
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* 2. WEDDING VENUES & DECOR (COMPACT EXPANDABLE CARDS)          */}
        {/* ------------------------------------------------------------- */}
        <div id="pkg-venues" className="space-y-6 pt-6 border-t border-[#D8C6A8] scroll-mt-24 sm:scroll-mt-28">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] uppercase tracking-wider text-[#C99A4A] font-bold">
              Celebration Grounds
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#3E2F24] font-medium">
              Signature Wedding Venues
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#6B5540] font-light">
              Outdoor and poolside celebration spaces complete with stages, sound systems, lighting,
              and dedicated cottages.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {WEDDING_VENUES.map((venue) => {
              const isExpanded = expandedVenue === venue.id;

              return (
                <div
                  key={venue.id}
                  className="rounded-2xl bg-[#FBF8F1] border border-[#D8C6A8] hover:border-[#C99A4A] overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-2xs hover:shadow-md"
                >
                  <div>
                    <VenueImageBanner venue={venue} />

                    {/* Venue Body */}
                    <div className="p-4 sm:p-5 space-y-3">
                      {/* Price & Timing */}
                      <div className="flex items-baseline justify-between pb-2 border-b border-[#D8C6A8]/60">
                        <div>
                          <span className="text-[9px] uppercase tracking-wider text-[#6B5540] block">
                            Special Venue Rate
                          </span>
                          <span className="font-serif text-xl font-bold text-[#3E2F24]">
                            {venue.specialPrice}
                          </span>
                        </div>
                        <span className="text-[10px] text-[#A89887] font-light">
                          {venue.timing}
                        </span>
                      </div>

                      {/* Tarpaulin Note */}
                      <div className="p-2 rounded-lg bg-[#F7F3EA] border border-[#D8C6A8]/50 flex items-start gap-1.5 text-[10px] text-[#6B5540] leading-snug">
                        <Info className="w-3 h-3 text-[#C99A4A] shrink-0 mt-0.5" />
                        <span>{venue.tarpaulinNote}</span>
                      </div>

                      {/* Inclusions Summary & Accordion Toggle */}
                      <div>
                        <button
                          type="button"
                          onClick={() => setExpandedVenue(isExpanded ? null : venue.id)}
                          className="w-full flex items-center justify-between p-2 rounded-lg bg-[#F1E9DA]/70 hover:bg-[#F1E9DA] border border-[#D8C6A8] text-xs font-semibold text-[#3E2F24] transition-colors cursor-pointer"
                          aria-expanded={isExpanded}
                        >
                          <span className="flex items-center gap-1.5">
                            <BadgeCheck className="w-3.5 h-3.5 text-[#C99A4A]" />
                            <span>
                              {isExpanded ? "Hide Decor Items" : `View Full Details (${venue.inclusions.length})`}
                            </span>
                          </span>
                          <motion.span
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronDown className="w-3.5 h-3.5 text-[#C99A4A]" />
                          </motion.span>
                        </button>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.25 }}
                              className="pt-2.5 space-y-1.5 overflow-hidden border-t border-[#D8C6A8]/50 mt-2"
                            >
                              {venue.inclusions.map((item) => (
                                <div
                                  key={item}
                                  className="flex items-start gap-2 text-[11px] text-[#6B5540] font-light"
                                >
                                  <CheckCircle2 className="w-3 h-3 text-[#C99A4A] shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  {/* Venue WhatsApp Action */}
                  <div className="p-3.5 sm:px-5 bg-[#F7F3EA] border-t border-[#D8C6A8]">
                    <a
                      href={generateWhatsAppLink(
                        `Hello Nirva Resort, I am interested in booking the ${venue.name} wedding venue (${venue.specialPrice}, ${venue.capacity}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full border border-[#C99A4A] bg-[#FBF8F1] hover:bg-[#C99A4A] text-[#3E2F24] hover:text-[#2F241C] text-xs font-bold transition-all shadow-2xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Book {venue.name}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* 3. MENUS & ACCOMMODATION SCHEDULE (BROCHURE PDF REFERENCE)    */}
        {/* ------------------------------------------------------------- */}
        <div
          id="pkg-brochure"
          className="pt-6 border-t border-[#D8C6A8] scroll-mt-24 sm:scroll-mt-28"
        >
          <div className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl bg-[#FBF8F1] border border-[#D8C6A8] shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="space-y-1.5">
              <span className="text-[11px] uppercase tracking-wider text-[#C99A4A] font-bold block">
                Menus & Guest Lodging
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#3E2F24] font-medium">
                Wedding Menus, Culinary Packages & Accommodation Schedule
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#6B5540] font-light leading-relaxed">
                Complete wedding menus, culinary packages, live counters, and the full
                accommodation schedule are included in our Wedding Brochure PDF.
              </p>
            </div>
            <a
              href={DECORATION_LINKS.fullBrochurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C99A4A] hover:bg-[#b88939] text-[#2F241C] text-xs font-bold transition-all shadow-sm active:scale-95"
            >
              <FileText className="w-4 h-4" />
              <span>View Wedding Brochure (PDF)</span>
            </a>
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* 4. TERMS & CONDITIONS (COMPACT HIGHLIGHTS + EXPANDABLE)       */}
        {/* ------------------------------------------------------------- */}
        <div id="pkg-terms" className="space-y-5 pt-6 border-t border-[#D8C6A8] scroll-mt-24 sm:scroll-mt-28">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] uppercase tracking-wider text-[#C99A4A] font-bold">
              Guest Guidelines
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#3E2F24] font-medium">
              Terms & Conditions
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#6B5540] font-light">
              Official reservation policies, payment schedules, and resort conduct guidelines.
            </p>
          </div>

          {/* 3 Quick Highlight Cards (2-col grid on mobile) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5 max-w-4xl mx-auto">
            <div className="p-2.5 sm:p-3.5 rounded-xl bg-[#FBF8F1] border border-[#D8C6A8] space-y-1">
              <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#C99A4A] font-bold block">
                Advance Deposit
              </span>
              <p className="text-[11px] sm:text-xs text-[#3E2F24] font-medium leading-snug">
                50% advance to confirm booking. Remaining balance settled on check-in. Non-refundable.
              </p>
            </div>
            <div className="p-2.5 sm:p-3.5 rounded-xl bg-[#FBF8F1] border border-[#D8C6A8] space-y-1">
              <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#C99A4A] font-bold block">
                Food Timings
              </span>
              <p className="text-[11px] sm:text-xs text-[#3E2F24] font-medium leading-snug">
                Breakfast: 8:30–10:30 AM | Lunch: 1–3 PM | High Tea: 5–6:30 PM | Dinner: 8:30–11 PM.
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1 p-2.5 sm:p-3.5 rounded-xl bg-[#FBF8F1] border border-[#D8C6A8] space-y-1">
              <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#C99A4A] font-bold block">
                Decor Authorization
              </span>
              <p className="text-[11px] sm:text-xs text-[#3E2F24] font-medium leading-snug">
                Decorations require prior management approval. Unauthorized decor attracts a ₹10,000 fine.
              </p>
            </div>
          </div>

          {/* Complete 26 Terms Accordion */}
          <div className="max-w-4xl mx-auto rounded-2xl bg-[#FBF8F1] border border-[#D8C6A8] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-[#3E2F24]">
                <ShieldAlert className="w-4 h-4 text-[#C99A4A]" />
                <span>Official Booking Terms & Conditions (All 26 Policies)</span>
              </div>
              <button
                type="button"
                onClick={() => setShowAllTerms(!showAllTerms)}
                className="text-xs font-semibold text-[#C99A4A] hover:text-[#9B7028] transition-colors cursor-pointer"
                aria-expanded={showAllTerms}
              >
                {showAllTerms ? "Collapse Terms" : "Expand All 26 Terms"}
              </button>
            </div>

            {/* Upfront 4 key terms */}
            <ul className="space-y-1.5 text-xs text-[#6B5540] font-light leading-relaxed">
              {(showAllTerms ? WEDDING_TERMS : WEDDING_TERMS.slice(0, 4)).map((term, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C99A4A] shrink-0 mt-1.5" />
                  <span>{term}</span>
                </li>
              ))}
            </ul>

            {!showAllTerms && (
              <button
                type="button"
                onClick={() => setShowAllTerms(true)}
                className="w-full py-2 rounded-lg bg-[#F7F3EA] border border-[#D8C6A8] text-xs font-semibold text-[#C99A4A] hover:bg-[#F1E9DA] transition-colors cursor-pointer"
              >
                + View Remaining {WEDDING_TERMS.length - 4} Terms & Policies
              </button>
            )}
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* 6. DECORATION SHOWCASE & APPROVED PDF CTA                     */}
        {/* ------------------------------------------------------------- */}
        <div className="rounded-3xl bg-gradient-to-br from-[#3E2F24] via-[#2F241C] to-[#251A12] text-white p-7 sm:p-10 border border-[#C99A4A]/40 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C99A4A]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C99A4A]/20 border border-[#C99A4A]/40 text-[#E5BF77] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bespoke Event Styling</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight text-[#FBF8F1]">
              Explore Wedding Decoration Designs
            </h3>

            <p className="font-sans text-xs sm:text-sm text-[#D8C6A8] leading-relaxed font-light">
              From ethereal floral mandaps over the valley infinity pool to starlit lawn canopies,
              fairy-lit pathways, and regal stage backdrops—browse our full brochure portfolio and
              live Instagram showcase to visualize your celebration.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* PDF Brochure Button */}
              <a
                href={DECORATION_LINKS.brochurePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C99A4A] hover:bg-[#b88939] text-[#2F241C] text-xs sm:text-sm font-bold transition-all shadow-md active:scale-95"
              >
                <FileText className="w-4 h-4" />
                <span>Explore Wedding Decoration Designs (PDF)</span>
              </a>

              {/* Instagram Showcase Link */}
              <a
                href={DECORATION_LINKS.instagramDecor}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-all active:scale-95"
              >
                <InstagramIcon className="w-4 h-4 text-[#E5BF77]" />
                <span>Instagram Showcase</span>
              </a>

              {/* WhatsApp Specialist */}
              <a
                href={generateWhatsAppLink(
                  "Hello Nirva Resort, I would like to consult with your wedding specialist regarding decor themes and packages."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#E5BF77] hover:text-white transition-colors underline underline-offset-4"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Talk to Wedding Concierge →</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
