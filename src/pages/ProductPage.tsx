import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Heart, Share2, Ruler, Truck, Shield, X, Plus, Minus, ZoomIn } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";

// Mock product data
const product = {
    id: "prod-001",
    name: "Premium Leather Jacket - Black Edition",
    brand: "Zaki Design",
    price: 12500,
    originalPrice: 15000,
    images: [
        "/images_zaki/jacket-black.jpeg",
        "/images_zaki/shirt-women.jpeg",
        "/images_zaki/jacket-black.jpeg",
        "/images_zaki/shirt-women.jpeg",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Brown", "Tan"],
    description: "Handcrafted from the finest Italian leather, this jacket represents the pinnacle of luxury craftsmanship. Each piece is meticulously constructed to ensure durability while maintaining the supple feel that defines premium leather goods.",
    materials: "100% Premium Italian Leather with silk lining. Brass hardware imported from France.",
    care: "Professional leather cleaning recommended. Store in a cool, dry place away from direct sunlight.",
    shipping: "Free worldwide shipping on orders above 4000 EGP. Express delivery available.",
    inStock: true,
};

const completeTheLook = [
    { id: "cl-1", name: "Leather Briefcase", price: 8500, image: "/images_zaki/bag-1.jpeg" },
    { id: "cl-2", name: "Premium Belt", price: 2500, image: "/images_zaki/bag-2.jpeg" },
    { id: "cl-3", name: "Leather Boots", price: 6500, image: "/images_zaki/bag-1.jpeg" },
];

const ProductPage = () => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState("description");
    const [showSizeGuide, setShowSizeGuide] = useState(false);
    const [isZoomed, setIsZoomed] = useState(false);
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        if (!selectedSize) {
            toast.error("Please select a size");
            return;
        }
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity,
            image: product.images[0],
            size: selectedSize,
            color: selectedColor,
        });
        toast.success("Added to bag", {
            description: `${product.name} - ${selectedSize}`,
            duration: 3000,
        });
    };

    const quickAddToCart = (item: typeof completeTheLook[0]) => {
        addToCart({ ...item, quantity: 1 });
        toast.success("Quick added to bag", { description: item.name, duration: 3000 });
    };

    return (
        <div className="bg-white min-h-screen w-full max-w-[100vw] overflow-x-hidden">
            <Helmet>
                <title>{product.name} | Zaki Design</title>
                <meta name="description" content={product.description} />
            </Helmet>

            <Header />

            <main className="pt-[88px] md:pt-[100px] pb-24 px-4 md:px-10 font-montserrat overflow-x-hidden">
                <div className="container mx-auto max-w-7xl">
                    {/* Product Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
                        {/* Left: Image Gallery */}
                        <div className="space-y-6">
                            {/* Main Image */}
                            <motion.div
                                className="relative aspect-[3/4] bg-secondary/10 overflow-hidden cursor-zoom-in group"
                                onClick={() => setIsZoomed(!isZoomed)}
                                whileHover={{ scale: isZoomed ? 1 : 1.02 }}
                            >
                                <img
                                    src={product.images[selectedImage]}
                                    alt={product.name}
                                    className={`w-full h-full object-cover transition-transform duration-700 ${isZoomed ? 'scale-150' : 'scale-100'}`}
                                />
                                {!isZoomed && (
                                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 text-[10px] tracking-widest uppercase font-black text-primary flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ZoomIn size={14} />
                                        Click to Zoom
                                    </div>
                                )}
                                {product.originalPrice > product.price && (
                                    <div className="absolute top-6 left-6 bg-gold px-4 py-2 text-[10px] tracking-widest uppercase font-black text-white shadow-xl">
                                        SAVE {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                                    </div>
                                )}
                            </motion.div>

                            {/* Thumbnail Grid */}
                            <div className="grid grid-cols-4 gap-4">
                                {product.images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(idx)}
                                        className={`aspect-square overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-gold scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                                            }`}
                                    >
                                        <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Right: Product Info */}
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <p className="text-gold text-[10px] tracking-[0.5em] uppercase font-black">{product.brand}</p>
                                <h1 className="text-4xl md:text-5xl font-playfair font-black italic tracking-tight text-primary leading-tight">
                                    {product.name}
                                </h1>

                                <div className="flex items-center gap-4">
                                    {product.originalPrice > product.price && (
                                        <span className="text-2xl text-primary/40 line-through font-medium">
                                            {product.originalPrice.toLocaleString()} EGP
                                        </span>
                                    )}
                                    <span className="text-4xl font-black text-gold tracking-tight">
                                        {product.price.toLocaleString()} EGP
                                    </span>
                                </div>

                                <div className="flex items-center gap-4 pt-2">
                                    <button className="text-primary/60 hover:text-gold transition-colors flex items-center gap-2 text-sm font-semibold">
                                        <Heart size={20} />
                                        Add to Wishlist
                                    </button>
                                    <button className="text-primary/60 hover:text-gold transition-colors flex items-center gap-2 text-sm font-semibold">
                                        <Share2 size={18} />
                                        Share
                                    </button>
                                </div>
                            </div>

                            <div className="border-t border-primary/10 pt-8 space-y-6">
                                {/* Color Selection */}
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <label className="text-[10px] tracking-[0.4em] uppercase font-black text-primary">Color</label>
                                        <span className="text-sm font-semibold text-primary">{selectedColor}</span>
                                    </div>
                                    <div className="flex gap-3">
                                        {product.colors.map((color) => (
                                            <button
                                                key={color}
                                                onClick={() => setSelectedColor(color)}
                                                className={`px-6 py-3 border-2 transition-all text-sm font-bold ${selectedColor === color
                                                    ? 'border-gold bg-gold text-white'
                                                    : 'border-primary/10 hover:border-gold/50'
                                                    }`}
                                            >
                                                {color}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Size Selection */}
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <label className="text-[10px] tracking-[0.4em] uppercase font-black text-primary">Size</label>
                                        <button
                                            onClick={() => setShowSizeGuide(true)}
                                            className="text-sm text-gold hover:text-gold/80 font-semibold flex items-center gap-2 transition-colors"
                                        >
                                            <Ruler size={16} />
                                            Size Guide
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-6 gap-3">
                                        {product.sizes.map((size) => (
                                            <button
                                                key={size}
                                                onClick={() => setSelectedSize(size)}
                                                className={`py-3 border-2 transition-all text-sm font-bold ${selectedSize === size
                                                    ? 'border-gold bg-gold text-white scale-105'
                                                    : 'border-primary/10 hover:border-gold/50'
                                                    }`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Quantity */}
                                <div>
                                    <label className="text-[10px] tracking-[0.4em] uppercase font-black text-primary mb-4 block">Quantity</label>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-12 h-12 border-2 border-primary/10 hover:border-gold flex items-center justify-center transition-all"
                                        >
                                            <Minus size={18} />
                                        </button>
                                        <span className="text-2xl font-black w-16 text-center">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="w-12 h-12 border-2 border-primary/10 hover:border-gold flex items-center justify-center transition-all"
                                        >
                                            <Plus size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Add to Cart - Desktop */}
                            <div className="hidden md:block space-y-4 pt-6">
                                <button
                                    onClick={handleAddToCart}
                                    className="w-full bg-primary text-white py-6 text-xs tracking-[0.4em] uppercase font-black hover:bg-gold transition-all duration-300 flex items-center justify-center gap-3 shadow-xl"
                                >
                                    <ShoppingBag size={20} />
                                    Add to Bag
                                </button>
                                <div className="grid grid-cols-3 gap-4 text-center text-[10px] text-primary/60">
                                    <div className="flex flex-col items-center gap-2">
                                        <Truck size={24} className="text-gold" />
                                        <span className="uppercase font-bold tracking-wider">Free Shipping</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2">
                                        <Shield size={24} className="text-gold" />
                                        <span className="uppercase font-bold tracking-wider">Authentic</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2">
                                        <Heart size={24} className="text-gold" />
                                        <span className="uppercase font-bold tracking-wider">Handcrafted</span>
                                    </div>
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="border-t border-primary/10 pt-8">
                                <div className="flex gap-8 border-b border-primary/10 mb-6">
                                    {["Description", "Materials & Care", "Shipping"].map((tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'))}
                                            className={`pb-4 text-sm font-bold uppercase tracking-wider transition-all ${activeTab === tab.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')
                                                ? 'text-gold border-b-2 border-gold'
                                                : 'text-primary/40 hover:text-primary'
                                                }`}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>
                                <div className="text-primary/70 text-sm leading-relaxed space-y-4" style={{ lineHeight: '1.8' }}>
                                    {activeTab === 'description' && <p>{product.description}</p>}
                                    {activeTab === 'materials-care' && (
                                        <div className="space-y-4">
                                            <div>
                                                <h4 className="text-primary font-bold mb-2">Materials</h4>
                                                <p>{product.materials}</p>
                                            </div>
                                            <div>
                                                <h4 className="text-primary font-bold mb-2">Care Instructions</h4>
                                                <p>{product.care}</p>
                                            </div>
                                        </div>
                                    )}
                                    {activeTab === 'shipping' && <p>{product.shipping}</p>}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Complete the Look */}
                    <motion.section
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="border-t border-primary/10 pt-24 mb-24"
                    >
                        <div className="flex items-center justify-between mb-12">
                            <div>
                                <h2 className="text-3xl md:text-5xl font-playfair font-black italic text-primary mb-3">Complete the Look</h2>
                                <p className="text-primary/60 text-sm">Curated pieces that complement your style</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {completeTheLook.map((item) => (
                                <div key={item.id} className="group">
                                    <div className="relative aspect-square bg-secondary/10 mb-4 overflow-hidden">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <button
                                            onClick={() => quickAddToCart(item)}
                                            className="absolute bottom-4 right-4 bg-gold text-white w-12 h-12 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-xl"
                                        >
                                            <Plus size={20} strokeWidth={3} />
                                        </button>
                                    </div>
                                    <h3 className="text-sm font-playfair font-bold text-primary mb-2">{item.name}</h3>
                                    <p className="text-lg font-black text-gold">{item.price.toLocaleString()} <span className="text-xs">EGP</span></p>
                                </div>
                            ))}
                        </div>
                    </motion.section>
                </div>
            </main>

            {/* Sticky Add to Cart - Mobile */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-primary/10 p-4 shadow-2xl z-40">
                <button
                    onClick={handleAddToCart}
                    className="w-full bg-gold text-white py-5 text-xs tracking-[0.4em] uppercase font-black flex items-center justify-center gap-3 shadow-xl"
                >
                    <ShoppingBag size={20} />
                    Add to Bag - {product.price.toLocaleString()} EGP
                </button>
            </div>

            {/* Size Guide Modal */}
            <AnimatePresence>
                {showSizeGuide && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setShowSizeGuide(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="bg-white max-w-2xl w-full p-8 relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setShowSizeGuide(false)}
                                className="absolute top-6 right-6 text-primary hover:text-gold transition-colors"
                            >
                                <X size={24} />
                            </button>
                            <h3 className="text-2xl font-playfair font-black mb-6">Size Guide</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b-2 border-primary">
                                            <th className="py-3 text-left font-black text-[10px] tracking-widest uppercase">Size</th>
                                            <th className="py-3 text-left font-black text-[10px] tracking-widest uppercase">Chest (cm)</th>
                                            <th className="py-3 text-left font-black text-[10px] tracking-widest uppercase">Waist (cm)</th>
                                            <th className="py-3 text-left font-black text-[10px] tracking-widest uppercase">Length (cm)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { size: "XS", chest: "86-91", waist: "71-76", length: "68" },
                                            { size: "S", chest: "91-97", waist: "76-81", length: "70" },
                                            { size: "M", chest: "97-102", waist: "81-86", length: "72" },
                                            { size: "L", chest: "102-107", waist: "86-91", length: "74" },
                                            { size: "XL", chest: "107-112", waist: "91-97", length: "76" },
                                            { size: "XXL", chest: "112-117", waist: "97-102", length: "78" },
                                        ].map((row) => (
                                            <tr key={row.size} className="border-b border-primary/10">
                                                <td className="py-3 font-bold">{row.size}</td>
                                                <td className="py-3">{row.chest}</td>
                                                <td className="py-3">{row.waist}</td>
                                                <td className="py-3">{row.length}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
        </div>
    );
};

export default ProductPage;
