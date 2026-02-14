import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProductGridSection from "@/components/ProductGridSection";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const MENS_PRODUCTS = [
  { id: "m1", name: "100% Premium Cotton Hoodie", brand: "Zaki Design", price: 1200, image: "/images_zaki/hody-1.jpeg" },
  { id: "m2", name: "Padded Waterproof Jacket", brand: "Zaki Design", price: 4200, image: "/images_zaki/woterproof-1.jpeg" },
  { id: "m3", name: "Luxe Cotton Zip-Up", brand: "Zaki Design", price: 1450, image: "/images_zaki/hody-2.jpeg" },
  { id: "m4", name: "Urban Technical Windbreaker", brand: "Zaki Design", price: 3800, image: "/images_zaki/woterproof-2.jpeg" },
];

const WOMENS_PRODUCTS = [
  { id: "w1", name: "Premium Cotton Shirt", brand: "Zaki Design", price: 1550, image: "/images_zaki/shirts-2.jpeg" },
  { id: "w2", name: "Tailored Technical Pants", brand: "Zaki Design", price: 2100, image: "/images_zaki/pants-1.jpeg" },
  { id: "w3", name: "Padded Winter Parka", brand: "Zaki Design", price: 4500, image: "/images_zaki/jaket-1.jpeg" },
  { id: "w4", name: "Sculpted Cotton Trench", brand: "Zaki Design", price: 3900, image: "/images_zaki/jaket-2.jpeg" },
];

const BAGS_PRODUCTS = [
  { id: "b1", name: "Artisan Leather Rucksack", brand: "Zaki Design", price: 3500, image: "/images_zaki/backpack-1.jpeg" },
  { id: "b2", name: "Seam-Sealed Waterproof Bag", brand: "Zaki Design", price: 1950, image: "/images_zaki/backpack-2.jpeg" },
  { id: "b3", name: "Technical Commuter Pack", brand: "Zaki Design", price: 2800, image: "/images_zaki/backpack-3.jpeg" },
  { id: "b4", name: "Premium Leather Urban Bag", brand: "Zaki Design", price: 3200, image: "/images_zaki/backpack-4.jpeg" },
];

const SHAWLS_PRODUCTS = [
  { id: "s1", name: "Exquisite Cashmere Shawl", brand: "Zaki Design", price: 2400, image: "/images_zaki/jaket-5.jpeg" },
  { id: "s2", name: "Embroidered Heritage Piece", brand: "Zaki Design", price: 3100, image: "/images_zaki/jaket-men-3.jpeg" },
  { id: "s3", name: "Featherlight Cotton Shawl", brand: "Zaki Design", price: 1450, image: "/images_zaki/shirts-3.jpeg" },
  { id: "s4", name: "Artisanal Woven Wrap", brand: "Zaki Design", price: 1800, image: "/images_zaki/pants-2.jpeg" },
];

const Index = () => {
  // Header height: announcement(32px) + nav(56px mobile / 68px desktop) = 88px / 100px
  return (
    <div className="bg-white min-h-screen w-full max-w-[100vw] overflow-x-hidden">
      <Helmet>
        <title>Zaki Design — Luxury Fashion Egypt | Premium Cotton & Waterproof Apparel</title>
        <meta
          name="description"
          content="Zaki Design Global: Redefining luxury with 100% premium cotton and technical waterproof apparel. Shop our curated collection."
        />
      </Helmet>

      <Header />

      <main className="w-full overflow-x-hidden pt-[88px] md:pt-[100px]">
        {/* ── Hero Section ── */}
        <HeroSection />

        {/* ── Men's Collection ── */}
        <ProductGridSection
          title="Men's Collection"
          subtitle="Premium Cotton & Waterproof Technicals"
          products={MENS_PRODUCTS}
          viewAllHref="/men"
          dark={true}
        />

        {/* ── Women's Collection ── */}
        <ProductGridSection
          title="Women's Collection"
          subtitle="Artisanal Silhouettes & Egyptian Cotton"
          products={WOMENS_PRODUCTS}
          viewAllHref="/women"
        />

        {/* ── Editorial Banner ── */}
        <section className="relative h-[45vh] md:h-[55vh] overflow-hidden">
          <img
            src="/images_zaki/woterproof-3.jpeg"
            alt="Technical Excellence"
            className="w-full h-full object-cover brightness-[0.35]"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <p className="text-gold text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-montserrat font-semibold mb-4">
              Craftsmanship
            </p>
            <h2 className="text-white text-2xl md:text-4xl lg:text-5xl font-playfair font-bold tracking-tight max-w-2xl leading-tight mb-6">
              Where Technical Precision Meets Timeless Design
            </h2>
            <Link
              to="/bags"
              className="text-white text-[10px] tracking-[0.18em] uppercase font-montserrat font-semibold border-b border-gold/50 pb-1.5 hover:border-gold transition-all duration-300"
            >
              Explore the Collection
            </Link>
          </div>
        </section>

        {/* ── Shawls Collection ── */}
        <ProductGridSection
          title="Shawls & Wraps"
          subtitle="Heritage Weaving & Exquisite Textures"
          products={SHAWLS_PRODUCTS}
          viewAllHref="/shawls"
        />

        {/* ── Section Navigation (1-5) ── */}
        <div className="container mx-auto px-4 py-20 flex flex-col items-center gap-6 border-t border-neutral-100">
          <p className="text-[10px] tracking-[0.3em] uppercase font-montserrat font-bold text-neutral-400">
            Explore Collections
          </p>
          <div className="flex gap-4">
            {[1, 2, 3, 4, 5].map((num) => (
              <Link
                key={num}
                to={num === 1 ? "/" : num === 2 ? "/men" : num === 3 ? "/women" : num === 4 ? "/shawls" : "/gift-card"}
                className="w-10 h-10 flex items-center justify-center border border-neutral-200 text-sm font-bold hover:bg-[#111] hover:text-white transition-all duration-300 rounded-sm"
              >
                {num}
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
