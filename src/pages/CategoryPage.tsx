import { useLocation, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";

interface Product {
    id: string;
    name: string;
    brand: string;
    price: number;
    image: string;
}

interface CategoryPageProps {
    category?: string;
}

const PRODUCTS_PER_PAGE = 8;

const allProducts: Record<string, { title: string; subtitle: string; banner: string; products: Product[] }> = {
    men: {
        title: "Men's Collection",
        subtitle: "Premium Cotton & Waterproof Technicals",
        banner: "/images_zaki/jaket-men-1.jpeg",
        products: [
            { id: "m1", name: "100% Premium Cotton Hoodie", brand: "Zaki Design", price: 1200, image: "/images_zaki/hody-1.jpeg" },
            { id: "m2", name: "Padded Waterproof Jacket", brand: "Zaki Design", price: 4200, image: "/images_zaki/woterproof-1.jpeg" },
            { id: "m3", name: "Luxe Cotton Zip-Up", brand: "Zaki Design", price: 1450, image: "/images_zaki/hody-2.jpeg" },
            { id: "m4", name: "Urban Technical Windbreaker", brand: "Zaki Design", price: 3800, image: "/images_zaki/woterproof-2.jpeg" },
            { id: "m5", name: "Premium Technical Hoodie", brand: "Zaki Design", price: 1300, image: "/images_zaki/hody-3.jpeg" },
            { id: "m6", name: "Heritage Cotton Pullover", brand: "Zaki Design", price: 1100, image: "/images_zaki/hody-4.jpeg" },
            { id: "m7", name: "Storm Shield Parka", brand: "Zaki Design", price: 4800, image: "/images_zaki/jaket-men2.jpeg" },
            { id: "m8", name: "Luxe Rainskin Jacket", brand: "Zaki Design", price: 3500, image: "/images_zaki/rainskin-1.jpeg" },
            { id: "m9", name: "Technical Rainskin Coat", brand: "Zaki Design", price: 3900, image: "/images_zaki/rainskin-2.jpeg" },
            { id: "m10", name: "Downtown Cotton Hoodie", brand: "Zaki Design", price: 1250, image: "/images_zaki/hody-5.jpeg" },
        ],
    },
    women: {
        title: "Women's Collection",
        subtitle: "Artisanal Silhouettes & Egyptian Cotton",
        banner: "/images_zaki/shirts-2.jpeg",
        products: [
            { id: "w1", name: "Premium Cotton Shirt", brand: "Zaki Design", price: 1550, image: "/images_zaki/shirts-2.jpeg" },
            { id: "w2", name: "Tailored Technical Pants", brand: "Zaki Design", price: 2100, image: "/images_zaki/pants-1.jpeg" },
            { id: "w3", name: "Padded Winter Parka", brand: "Zaki Design", price: 4500, image: "/images_zaki/jaket-1.jpeg" },
            { id: "w4", name: "Sculpted Cotton Trench", brand: "Zaki Design", price: 3900, image: "/images_zaki/jaket-2.jpeg" },
            { id: "w5", name: "Heritage Cotton Blouse", brand: "Zaki Design", price: 1600, image: "/images_zaki/shirts-3.jpeg" },
            { id: "w6", name: "Classic Linen Shirt", brand: "Zaki Design", price: 1400, image: "/images_zaki/shirts-4.jpeg" },
            { id: "w7", name: "Tailored Slim Pants", brand: "Zaki Design", price: 2200, image: "/images_zaki/pants-2.jpeg" },
            { id: "w8", name: "Structured Cotton Blazer", brand: "Zaki Design", price: 3200, image: "/images_zaki/jaket-3.jpeg" },
            { id: "w9", name: "Modern Wrap Shirt", brand: "Zaki Design", price: 1750, image: "/images_zaki/shirts-5.jpeg" },
            { id: "w10", name: "Heritage Wool Jacket", brand: "Zaki Design", price: 4100, image: "/images_zaki/jaket-4.jpeg" },
        ],
    },
    bags: {
        title: "Technical Bags",
        subtitle: "Seam-Sealed Precision & Artisan Leather",
        banner: "/images_zaki/backpack-1.jpeg",
        products: [
            { id: "b1", name: "Artisan Leather Rucksack", brand: "Zaki Design", price: 3500, image: "/images_zaki/backpack-1.jpeg" },
            { id: "b2", name: "Seam-Sealed Waterproof Bag", brand: "Zaki Design", price: 1950, image: "/images_zaki/backpack-2.jpeg" },
            { id: "b3", name: "Technical Commuter Pack", brand: "Zaki Design", price: 2800, image: "/images_zaki/backpack-3.jpeg" },
            { id: "b4", name: "Premium Leather Urban Bag", brand: "Zaki Design", price: 3200, image: "/images_zaki/backpack-4.jpeg" },
            { id: "b5", name: "Explorer Backpack", brand: "Zaki Design", price: 2600, image: "/images_zaki/backpack-5.jpeg" },
            { id: "b6", name: "Adventurer Day Pack", brand: "Zaki Design", price: 2400, image: "/images_zaki/backpack-6.jpeg" },
            { id: "b7", name: "Heritage Leather Satchel", brand: "Zaki Design", price: 3800, image: "/images_zaki/backpack-7.jpeg" },
            { id: "b8", name: "Travel Pro Backpack", brand: "Zaki Design", price: 2900, image: "/images_zaki/backpack-8.jpeg" },
            { id: "b9", name: "Compact Urban Pack", brand: "Zaki Design", price: 1800, image: "/images_zaki/backpack-9.jpeg" },
        ],
    },
    shawls: {
        title: "Shawls & Wraps",
        subtitle: "Heritage Weaving & Exquisite Textures",
        banner: "/images_zaki/jaket-5.jpeg",
        products: [
            { id: "s1", name: "Exquisite Cashmere Shawl", brand: "Zaki Design", price: 2400, image: "/images_zaki/jaket-5.jpeg" },
            { id: "s2", name: "Embroidered Heritage Piece", brand: "Zaki Design", price: 3100, image: "/images_zaki/jaket-men-3.jpeg" },
            { id: "s3", name: "Featherlight Cotton Shawl", brand: "Zaki Design", price: 1450, image: "/images_zaki/shirts-3.jpeg" },
            { id: "s4", name: "Artisanal Woven Wrap", brand: "Zaki Design", price: 1800, image: "/images_zaki/pants-2.jpeg" },
            { id: "s5", name: "Winter Heritage Shawl", brand: "Zaki Design", price: 2800, image: "/images_zaki/pants-3.jpeg" },
        ],
    },
};

const CategoryPage = ({ category }: CategoryPageProps) => {
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const path = category || location.pathname.replace("/", "");
    const { addToCart } = useCart();

    const categoryData = allProducts[path] || allProducts.men;
    const products = categoryData.products;

    // Pagination
    const currentPage = parseInt(searchParams.get("page") || "1", 10);
    const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
    const startIdx = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const paginatedProducts = products.slice(startIdx, startIdx + PRODUCTS_PER_PAGE);

    const goToPage = (page: number) => {
        setSearchParams({ page: String(page) });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleAddToCart = (product: Product) => {
        addToCart(product);
        toast.success("Added to Cart", { description: product.name, duration: 3000 });
    };

    const getMockStock = (id: string | number) => {
        const num = String(id).charCodeAt(0) % 8 + 2;
        return num;
    };

    return (
        <div className="bg-white min-h-screen w-full max-w-[100vw] overflow-x-hidden">
            <Helmet>
                <title>{categoryData.title} | Zaki Design Global</title>
                <meta
                    name="description"
                    content={`Shop the ${categoryData.title} from Zaki Design. Technical perfection and premium materials.`}
                />
            </Helmet>

            <Header />

            <main className="pt-[56px] md:pt-[72px] pb-16 overflow-x-hidden">
                {/* ── Category Hero Banner ── */}
                <section className="relative h-[240px] md:h-[350px] overflow-hidden group">
                    <img
                        src={categoryData.banner}
                        alt={categoryData.title}
                        className="w-full h-full object-cover brightness-[0.4] transition-transform duration-[4000ms] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                        <p className="text-gold text-[10px] tracking-[0.25em] uppercase font-montserrat font-bold mb-4 animate-in fade-in slide-in-from-bottom-2 duration-700">
                            {categoryData.subtitle}
                        </p>
                        <h1 className="text-white text-3xl md:text-6xl font-playfair font-bold tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
                            {categoryData.title}
                        </h1>
                    </div>
                </section>

                {/* ── Product count & Top Pagination ── */}
                <div className="container mx-auto px-4 md:px-8 py-6 border-b border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[11px] text-neutral-400 font-montserrat font-medium tracking-wide uppercase">
                        Showing {startIdx + 1}–{Math.min(startIdx + PRODUCTS_PER_PAGE, products.length)} of{" "}
                        {products.length} products
                    </p>

                    {/* Pagination in Header */}
                    {totalPages > 1 && (
                        <nav className="flex items-center gap-2" aria-label="Pagination">
                            <button
                                onClick={() => goToPage(Math.max(1, currentPage - 1))}
                                disabled={currentPage === 1}
                                className="w-8 h-8 flex items-center justify-center text-neutral-400 hover:text-gold disabled:opacity-20 transition-colors"
                            >
                                <ShoppingBag size={14} className="rotate-90" />
                            </button>
                            <div className="flex gap-1.5">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => goToPage(page)}
                                        className={`w-7 h-7 flex items-center justify-center text-[10px] font-bold transition-all duration-300 rounded-sm ${page === currentPage
                                            ? "bg-[#111] text-white"
                                            : "bg-neutral-50 text-neutral-400 hover:bg-neutral-100"
                                            }`}
                                    >
                                        {page}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
                                disabled={currentPage === totalPages}
                                className="w-8 h-8 flex items-center justify-center text-neutral-400 hover:text-gold disabled:opacity-20 transition-colors"
                            >
                                <ShoppingBag size={14} className="-rotate-90" />
                            </button>
                        </nav>
                    )}
                </div>

                {/* ── Product Grid ── */}
                <div className="container mx-auto px-4 md:px-8 py-10 md:py-16">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                        {paginatedProducts.map((product) => (
                            <article key={product.id} className="group cursor-pointer">
                                <div className="relative overflow-hidden aspect-[3/4] bg-neutral-50 mb-4 rounded-sm">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-105"
                                    />

                                    {/* Stock Badge */}
                                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 flex items-center gap-1.5 rounded-sm">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                        <span className="text-[8px] font-bold text-white uppercase tracking-wider">
                                            {getMockStock(product.id)} In Stock
                                        </span>
                                    </div>

                                    {/* Desktop hover action */}
                                    <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] p-3 hidden md:block bg-gradient-to-t from-black/40 to-transparent">
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            className="w-full bg-white text-[#111] py-3.5 text-[10px] tracking-[0.15em] uppercase font-montserrat font-bold flex items-center justify-center gap-2 hover:bg-gold hover:text-white transition-all duration-300 shadow-xl"
                                        >
                                            <ShoppingBag size={14} strokeWidth={2} />
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>

                                {/* Product info */}
                                <div className="space-y-1.5 px-1">
                                    <div className="flex justify-between items-center">
                                        <p className="text-[9px] tracking-[0.2em] uppercase font-montserrat font-bold text-gold">
                                            {product.brand}
                                        </p>
                                        <p className="text-[13px] font-montserrat font-black text-[#111]">
                                            {product.price.toLocaleString()} <span className="text-[8px] text-neutral-400">EGP</span>
                                        </p>
                                    </div>
                                    <h3 className="text-[13px] md:text-[15px] font-playfair font-bold leading-tight text-[#111] line-clamp-2 group-hover:text-gold transition-colors">
                                        {product.name}
                                    </h3>
                                </div>

                                {/* Mobile button */}
                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="md:hidden mt-3 w-full bg-[#111] text-white py-3 text-[10px] tracking-[0.15em] uppercase font-montserrat font-bold flex items-center justify-center gap-2 active:bg-gold transition-colors rounded-sm"
                                >
                                    <ShoppingBag size={14} strokeWidth={2} />
                                    Add to Cart
                                </button>
                            </article>
                        ))}
                    </div>

                    {/* Bottom Pagination Removed */}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CategoryPage;
