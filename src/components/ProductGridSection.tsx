import { ShoppingBag, Eye, ArrowRight, X, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import { useState } from "react";
import { toast } from "sonner";

interface Product {
    id: number | string;
    name: string;
    price: number;
    image: string;
    brand: string;
}

interface ProductGridSectionProps {
    title: string;
    subtitle: string;
    products: Product[];
    viewAllHref: string;
    dark?: boolean;
}

const ProductGridSection = ({
    title,
    subtitle,
    products,
    viewAllHref,
    dark = false,
}: ProductGridSectionProps) => {
    const { addToCart } = useCart();
    const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

    // Helper to generate consistent mock stock
    const getMockStock = (id: string | number) => {
        const num = String(id).charCodeAt(0) % 8 + 2; // Random number between 2 and 9
        return num;
    };

    const handleAddToCart = (product: Product, e: React.MouseEvent) => {
        e.stopPropagation();
        addToCart(product);
        toast.success("Added to Cart", {
            description: product.name,
            duration: 3000,
        });
    };

    return (
        <>
            <section
                className={`py-16 md:py-24 ${dark ? "bg-[#0f0f0f] text-white" : "bg-[#fafafa] text-[#111]"
                    }`}
            >
                <div className="container mx-auto px-4 md:px-8">
                    {/* Section Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-14 gap-4">
                        <div className="space-y-2">
                            <span className="text-gold text-[10px] tracking-[0.25em] uppercase font-montserrat font-bold">
                                {subtitle}
                            </span>
                            <h2 className="text-3xl md:text-5xl font-playfair font-bold tracking-tight">
                                {title}
                            </h2>
                        </div>

                        <Link
                            to={viewAllHref}
                            className="group flex items-center gap-2 text-gold text-[10px] tracking-[0.2em] uppercase font-montserrat font-bold border-b border-gold/30 pb-1.5 hover:border-gold transition-all duration-300"
                        >
                            View All
                            <ArrowRight
                                size={13}
                                className="group-hover:translate-x-1 transition-transform duration-300"
                            />
                        </Link>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                        {products.map((product) => (
                            <article key={product.id} className="group cursor-pointer">
                                {/* Image Container */}
                                <div
                                    className="relative overflow-hidden aspect-[3/4] bg-neutral-100 mb-4 rounded-sm shadow-sm hover:shadow-xl transition-all duration-700 ease-out hover:-translate-y-2"
                                    onClick={() => setQuickViewProduct(product)}
                                >
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110"
                                    />

                                    {/* Stock Indicator - Always visible */}
                                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-2 py-1 flex items-center gap-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                        <span className="text-[8px] font-bold text-white uppercase tracking-wider">
                                            {getMockStock(product.id)} In Stock
                                        </span>
                                    </div>

                                    {/* Desktop Hover Overlay - FADE IN GRADUALLY */}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out flex items-end justify-center p-4 hidden md:flex backdrop-blur-[2px]">
                                        <div className="w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out delay-75 flex gap-2">
                                            <button
                                                onClick={(e) => handleAddToCart(product, e)}
                                                className="flex-1 bg-white text-[#111] py-3 text-[10px] tracking-[0.15em] uppercase font-montserrat font-bold flex items-center justify-center gap-2 hover:bg-gold hover:text-white transition-all duration-300 shadow-xl"
                                            >
                                                <ShoppingBag size={14} strokeWidth={2} />
                                                Add to Cart
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setQuickViewProduct(product);
                                                }}
                                                className="bg-white text-[#111] px-3.5 py-3 hover:bg-gold hover:text-white transition-all duration-300 shadow-xl"
                                                aria-label="Quick view"
                                            >
                                                <Eye size={16} strokeWidth={2} />
                                            </button>
                                        </div>
                                    </div>

                                    {dark && (
                                        <div className="absolute top-3 left-3 bg-gold px-2.5 py-1 text-[8px] tracking-widest uppercase font-montserrat font-bold text-black shadow-lg">
                                            New In
                                        </div>
                                    )}
                                </div>

                                {/* Product Info */}
                                <div className="space-y-1.5 px-1">
                                    <div className="flex justify-between items-center">
                                        <p className="text-[9px] tracking-[0.2em] uppercase font-montserrat font-bold text-gold opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                                            Zaki Design
                                        </p>
                                        <p className={`text-[13px] font-montserrat font-black tracking-tight ${dark ? "text-white" : "text-[#111]"}`}>
                                            {product.price.toLocaleString()} <span className="text-[8px] text-neutral-400">EGP</span>
                                        </p>
                                    </div>

                                    <h3
                                        className={`text-sm md:text-[15px] font-playfair font-semibold leading-tight line-clamp-1 group-hover:text-gold transition-colors duration-300 ${dark ? "text-white/90" : "text-[#111]"
                                            }`}
                                    >
                                        {product.name}
                                    </h3>
                                </div>

                                {/* Mobile — Add to Cart below card */}
                                <button
                                    onClick={(e) => handleAddToCart(product, e)}
                                    className="md:hidden mt-3 w-full bg-[#111] text-white py-3 text-[10px] tracking-[0.15em] uppercase font-montserrat font-bold flex items-center justify-center gap-2 active:bg-gold transition-colors rounded-sm"
                                >
                                    <ShoppingBag size={14} strokeWidth={2} />
                                    Add to Cart
                                </button>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick View / Preview Modal */}
            {quickViewProduct && (
                <div
                    className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-500"
                    onClick={() => setQuickViewProduct(null)}
                >
                    <div
                        className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto relative rounded-sm shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in zoom-in-95 duration-500"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setQuickViewProduct(null)}
                            className="absolute top-4 right-4 z-10 text-[#111] bg-white/50 p-2 rounded-full hover:bg-gold hover:text-white transition-colors"
                            aria-label="Close"
                        >
                            <X size={20} />
                        </button>

                        {/* Modal Image */}
                        <div className="w-full md:w-1/2 aspect-[3/4] md:aspect-auto bg-neutral-100 relative">
                            <img
                                src={quickViewProduct.image}
                                alt={quickViewProduct.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase">
                                In Stock: {getMockStock(quickViewProduct.id)} Units
                            </div>
                        </div>

                        {/* Modal Content */}
                        <div className="p-8 md:p-12 w-full md:w-1/2 flex flex-col justify-center bg-white">
                            <span className="text-gold text-[10px] tracking-[0.25em] uppercase font-montserrat font-bold mb-3">
                                Zaki Design
                            </span>
                            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-[#111] mb-2 leading-tight">
                                {quickViewProduct.name}
                            </h2>
                            <p className="text-2xl font-montserrat font-bold text-[#111] mb-6">
                                {quickViewProduct.price.toLocaleString()}{" "}
                                <span className="text-sm font-bold text-gold">EGP</span>
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-3 text-xs font-montserrat text-neutral-500">
                                    <Package size={16} />
                                    <span>Free shipping on orders above 4,000 EGP</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs font-montserrat text-neutral-500">
                                    <ShoppingBag size={16} />
                                    <span>Secure checkout via credit card or cash</span>
                                </div>
                            </div>

                            <p className="text-sm text-neutral-600 leading-relaxed font-montserrat mb-8 border-t border-neutral-100 pt-6">
                                Expertly crafted with premium materials. This piece embodies the Zaki Design philosophy of tailored elegance and functional luxury.
                            </p>

                            <div className="space-y-3 mt-auto">
                                <button
                                    onClick={(e) => {
                                        handleAddToCart(quickViewProduct, e);
                                        setQuickViewProduct(null);
                                    }}
                                    className="w-full bg-[#111] text-white py-4 text-[11px] tracking-[0.2em] uppercase font-montserrat font-bold hover:bg-gold transition-all duration-300 flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
                                >
                                    <ShoppingBag size={18} />
                                    Add to Cart — {quickViewProduct.price.toLocaleString()} EGP
                                </button>
                                <Link
                                    to={viewAllHref}
                                    onClick={() => setQuickViewProduct(null)}
                                    className="block w-full text-center border border-neutral-200 text-neutral-500 py-4 text-[10px] tracking-[0.2em] uppercase font-montserrat font-bold hover:border-[#111] hover:text-[#111] transition-colors duration-300"
                                >
                                    View Full Details
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProductGridSection;
