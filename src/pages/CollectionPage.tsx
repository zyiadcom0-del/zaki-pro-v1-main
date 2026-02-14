import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductGridSection from "@/components/ProductGridSection";
import { useEffect } from "react";

// Consolidated Data Mock
const ALL_PRODUCTS = [
    // Jackets & Outerwear Group (Priority)
    { id: "m2", name: "Padded Waterproof Jacket", brand: "Zaki Design", price: 4200, category: "Men", type: "Jacket", image: "/images_zaki/woterproof-1.jpeg" },
    { id: "m4", name: "Urban Technical Windbreaker", brand: "Zaki Design", price: 3800, category: "Men", type: "Jacket", image: "/images_zaki/woterproof-2.jpeg" },
    { id: "m7", name: "Storm Shield Parka", brand: "Zaki Design", price: 4800, category: "Men", type: "Jacket", image: "/images_zaki/jaket-men2.jpeg" },
    { id: "m8", name: "Luxe Rainskin Jacket", brand: "Zaki Design", price: 3500, category: "Men", type: "Jacket", image: "/images_zaki/rainskin-1.jpeg" },
    { id: "m9", name: "Technical Rainskin Coat", brand: "Zaki Design", price: 3900, category: "Men", type: "Jacket", image: "/images_zaki/rainskin-2.jpeg" },
    { id: "w3", name: "Padded Winter Parka", brand: "Zaki Design", price: 4500, category: "Women", type: "Jacket", image: "/images_zaki/jaket-1.jpeg" },
    { id: "w4", name: "Sculpted Cotton Trench", brand: "Zaki Design", price: 3900, category: "Women", type: "Jacket", image: "/images_zaki/jaket-2.jpeg" },
    { id: "w8", name: "Structured Cotton Blazer", brand: "Zaki Design", price: 3200, category: "Women", type: "Jacket", image: "/images_zaki/jaket-3.jpeg" },
    { id: "w10", name: "Heritage Wool Jacket", brand: "Zaki Design", price: 4100, category: "Women", type: "Jacket", image: "/images_zaki/jaket-4.jpeg" },

    // Men's Tops
    { id: "m1", name: "100% Premium Cotton Hoodie", brand: "Zaki Design", price: 1200, category: "Men", type: "Top", image: "/images_zaki/hody-1.jpeg" },
    { id: "m3", name: "Luxe Cotton Zip-Up", brand: "Zaki Design", price: 1450, category: "Men", type: "Top", image: "/images_zaki/hody-2.jpeg" },
    { id: "m5", name: "Premium Technical Hoodie", brand: "Zaki Design", price: 1300, category: "Men", type: "Top", image: "/images_zaki/hody-3.jpeg" },
    { id: "m6", name: "Heritage Cotton Pullover", brand: "Zaki Design", price: 1100, category: "Men", type: "Top", image: "/images_zaki/hody-4.jpeg" },
    { id: "m10", name: "Downtown Cotton Hoodie", brand: "Zaki Design", price: 1250, category: "Men", type: "Top", image: "/images_zaki/hody-5.jpeg" },

    // Women's Tops & Bottoms
    { id: "w1", name: "Premium Cotton Shirt", brand: "Zaki Design", price: 1550, category: "Women", type: "Top", image: "/images_zaki/shirts-2.jpeg" },
    { id: "w2", name: "Tailored Technical Pants", brand: "Zaki Design", price: 2100, category: "Women", type: "Bottom", image: "/images_zaki/pants-1.jpeg" },
    { id: "w5", name: "Heritage Cotton Blouse", brand: "Zaki Design", price: 1600, category: "Women", type: "Top", image: "/images_zaki/shirts-3.jpeg" },
    { id: "w6", name: "Classic Linen Shirt", brand: "Zaki Design", price: 1400, category: "Women", type: "Top", image: "/images_zaki/shirts-4.jpeg" },
    { id: "w7", name: "Tailored Slim Pants", brand: "Zaki Design", price: 2200, category: "Women", type: "Bottom", image: "/images_zaki/pants-2.jpeg" },
    { id: "w9", name: "Modern Wrap Shirt", brand: "Zaki Design", price: 1750, category: "Women", type: "Top", image: "/images_zaki/shirts-5.jpeg" },

    // Bags
    { id: "b1", name: "Artisan Leather Rucksack", brand: "Zaki Design", price: 3500, category: "Bags", type: "Bag", image: "/images_zaki/backpack-1.jpeg" },
    { id: "b2", name: "Seam-Sealed Waterproof Bag", brand: "Zaki Design", price: 1950, category: "Bags", type: "Bag", image: "/images_zaki/backpack-2.jpeg" },
    { id: "b3", name: "Technical Commuter Pack", brand: "Zaki Design", price: 2800, category: "Bags", type: "Bag", image: "/images_zaki/backpack-3.jpeg" },
    { id: "b4", name: "Premium Leather Urban Bag", brand: "Zaki Design", price: 3200, category: "Bags", type: "Bag", image: "/images_zaki/backpack-4.jpeg" },
    { id: "b5", name: "Explorer Backpack", brand: "Zaki Design", price: 2600, category: "Bags", type: "Bag", image: "/images_zaki/backpack-5.jpeg" },
    { id: "b6", name: "Adventurer Day Pack", brand: "Zaki Design", price: 2400, category: "Bags", type: "Bag", image: "/images_zaki/backpack-6.jpeg" },

    // Shawls
    { id: "s1", name: "Exquisite Cashmere Shawl", brand: "Zaki Design", price: 2400, category: "Shawls", type: "Accessory", image: "/images_zaki/jaket-5.jpeg" },
    { id: "s2", name: "Embroidered Heritage Piece", brand: "Zaki Design", price: 3100, category: "Shawls", type: "Accessory", image: "/images_zaki/jaket-men-3.jpeg" },
    { id: "s3", name: "Featherlight Cotton Shawl", brand: "Zaki Design", price: 1450, category: "Shawls", type: "Accessory", image: "/images_zaki/shirts-3.jpeg" },
];

const CollectionPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-white min-h-screen w-full overflow-x-hidden">
            <Helmet>
                <title>Full Collection | Zaki Design Global</title>
                <meta name="description" content="Explore the complete Zaki Design collection. Waterproof jackets, premium cotton essentials, artisanal bags, and luxury shawls." />
            </Helmet>

            <Header />

            <main className="pt-[56px] md:pt-[72px]">
                {/* Simple Text Header */}
                <section className="bg-[#111] text-white py-20 md:py-32 text-center px-4">
                    <span className="text-gold text-[10px] tracking-[0.25em] uppercase font-montserrat font-bold">
                        Autumn / Winter 2026
                    </span>
                    <h1 className="text-4xl md:text-6xl font-playfair font-bold mt-4 mb-6 tracking-tight">
                        The Complete Collection
                    </h1>
                    <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base font-light font-montserrat leading-relaxed">
                        A curated selection of technical outerwear, premium cotton, and artisanal accessories.
                        Designed for the global citizen.
                    </p>
                </section>

                {/* All Products Grid */}
                <ProductGridSection
                    title="All Arrivals"
                    subtitle="Discover Excellence"
                    products={ALL_PRODUCTS}
                    viewAllHref="/collection"
                    dark={false}
                />
            </main>

            <Footer />
        </div>
    );
};

export default CollectionPage;
