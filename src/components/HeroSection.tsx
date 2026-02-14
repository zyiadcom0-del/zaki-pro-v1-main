import { useState, useEffect, useCallback } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const slides = [
  {
    image: "/images_zaki/jaket-men-1.jpeg",
    subtitle: "Winter 2026 Collection",
    title: "Men's Premium\nWinter Jackets",
    description:
      "Engineered for excellence. Superior warmth with 100% technical fabrics.",
    cta: "Shop Men",
    href: "/men",
  },
  {
    image: "/images_zaki/shirts-2.jpeg",
    subtitle: "100% Premium Cotton",
    title: "Elegant Women's\nCollection",
    description:
      "Timeless silhouettes crafted from the finest Egyptian cotton.",
    cta: "Shop Women",
    href: "/women",
  },
  {
    image: "/images_zaki/backpack-1.jpeg",
    subtitle: "Waterproof & Genuine Leather",
    title: "Technical Bags\nSeries",
    description:
      "Functional luxury. Waterproof rucksacks and artisan leather pieces.",
    cta: "Shop Bags",
    href: "/bags",
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play logic - Slower interval (8s)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden bg-black group"
      style={{ height: "calc(100vh - 100px)", minHeight: "650px" }}
      aria-label="Hero carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Images — Smooth CSS Fade (2.5s) */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[2500ms] ease-in-out ${i === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
        >
          <img
            src={slide.image}
            alt={slide.title.replace("\n", " ")}
            className={`w-full h-full object-cover transition-transform duration-[10000ms] ease-linear ${i === current ? "scale-110" : "scale-100"
              }`}
            loading={i === 0 ? "eager" : "lazy"}
          />
          {/* Dark Overlay - slightly heavier for better text contrast */}
          <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
        </div>
      ))}

      {/* Content — Z-Index 20 to sit above images */}
      <div className="relative z-20 h-full container mx-auto px-5 md:px-8 flex items-center justify-center md:justify-start text-center md:text-left">
        <div className="max-w-3xl w-full pt-16 md:pt-0">
          {/* Animated Text Content */}
          <div key={`content-${current}`} className="animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-forwards">
            <span className="inline-block py-1.5 px-4 mb-6 border border-white/20 rounded-full bg-white/5 backdrop-blur-md text-gold text-[10px] md:text-[11px] uppercase font-montserrat font-bold tracking-[0.25em] shadow-lg">
              {slides[current].subtitle}
            </span>

            <h1 className="text-white text-4xl md:text-7xl lg:text-8xl font-playfair font-bold tracking-tight whitespace-pre-line mb-6 md:mb-10 leading-[1.05] drop-shadow-2xl">
              {slides[current].title}
            </h1>

            <p className="text-white/80 text-sm md:text-xl max-w-lg font-montserrat font-medium leading-relaxed mb-12 mx-auto md:mx-0 drop-shadow-lg">
              {slides[current].description}
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
              <Link
                to={slides[current].href}
                className="group relative px-10 py-5 bg-white text-black overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all duration-500 w-full sm:w-auto text-center"
              >
                <span className="relative z-10 flex items-center justify-center gap-3 text-[11px] tracking-[0.2em] uppercase font-montserrat font-black group-hover:text-white transition-colors duration-300">
                  {slides[current].cta}
                  <ArrowRight size={16} />
                </span>
                <div className="absolute inset-0 bg-[#111] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]" />
              </Link>

              <Link
                to="/collection"
                className="px-10 py-5 border border-white/30 text-white hover:bg-white hover:text-black transition-all duration-500 w-full sm:w-auto text-center text-[11px] tracking-[0.2em] uppercase font-montserrat font-bold backdrop-blur-sm hover:backdrop-blur-none"
              >
                View Collection
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Navigation Controls (Arrows) */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full border border-white/10 text-white/50 hover:text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 hidden md:flex backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft size={28} strokeWidth={1} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full border border-white/10 text-white/50 hover:text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300 hidden md:flex backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight size={28} strokeWidth={1} />
      </button>

      {/* Slide Indicators (Dots) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-4">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 transition-all duration-700 rounded-full ${i === current ? "w-10 bg-gold shadow-[0_0_15px_#D4AF37]" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
