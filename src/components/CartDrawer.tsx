import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight, CreditCard } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { Link } from "react-router-dom";

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
    const { cart, removeFromCart, updateQuantity, subtotal } = useCart();

    // Mock shipping calculation
    const shippingCost = subtotal > 4000 ? 0 : 250;
    const total = subtotal + shippingCost;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col font-montserrat"
                    >
                        {/* Header */}
                        <div className="p-5 md:p-6 border-b border-neutral-100 flex items-center justify-between bg-white z-10">
                            <div className="flex items-center gap-3">
                                <ShoppingBag className="text-gold" size={20} strokeWidth={1.5} />
                                <h2 className="text-sm md:text-base font-bold uppercase tracking-[0.2em] text-[#111]">
                                    Your Cart <span className="text-gold">({cart.reduce((a, c) => a + c.quantity, 0)})</span>
                                </h2>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 text-neutral-400 hover:text-[#111] hover:bg-neutral-50 rounded-full transition-all duration-300"
                            >
                                <X size={22} strokeWidth={1.5} />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-6 md:space-y-8 bg-neutral-50/30">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                                    <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mb-2">
                                        <ShoppingBag className="text-neutral-400" size={32} strokeWidth={1} />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-sm font-bold uppercase tracking-widest text-[#111]">Your cart is empty</p>
                                        <p className="text-xs text-neutral-500 max-w-[200px] mx-auto leading-relaxed">
                                            Looks like you haven't added any luxury items yet.
                                        </p>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="bg-[#111] text-white px-8 py-3.5 text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-gold transition-all duration-300 shadow-lg"
                                    >
                                        Start Shopping
                                    </button>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={item.id} className="group flex gap-4 bg-white p-3 rounded-sm shadow-sm border border-transparent hover:border-gold/10 transition-all duration-300">
                                        {/* Image */}
                                        <div className="w-20 h-28 md:w-24 md:h-32 bg-neutral-100 shrink-0 overflow-hidden relative">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>

                                        {/* Details */}
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <p className="text-[9px] text-gold font-bold uppercase tracking-[0.2em] mb-1.5">{item.brand}</p>
                                                        <h3 className="font-playfair font-bold text-sm md:text-[15px] leading-tight text-[#111] line-clamp-2">
                                                            {item.name}
                                                        </h3>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-neutral-300 hover:text-red-500 transition-colors p-1 -mr-2"
                                                        aria-label="Remove item"
                                                    >
                                                        <Trash2 size={16} strokeWidth={1.5} />
                                                    </button>
                                                </div>
                                                <p className="mt-1.5 text-sm font-bold text-[#111]">
                                                    {item.price.toLocaleString()} <span className="text-[9px] text-neutral-400">EGP</span>
                                                </p>
                                            </div>

                                            {/* Quantity Control */}
                                            <div className="flex items-center gap-4 mt-2">
                                                <div className="flex items-center border border-neutral-200 bg-neutral-50 rounded-sm">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        className="p-1 px-2.5 hover:bg-white hover:text-gold transition-colors text-neutral-500"
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        <Minus size={10} />
                                                    </button>
                                                    <span className="w-6 text-center text-[11px] font-bold text-[#111]">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                        className="p-1 px-2.5 hover:bg-white hover:text-gold transition-colors text-neutral-500"
                                                    >
                                                        <Plus size={10} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer / Summary */}
                        {cart.length > 0 && (
                            <div className="p-6 bg-white border-t border-neutral-100 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-20 space-y-5">
                                {/* Summary Rows */}
                                <div className="space-y-3 pb-4 border-b border-dashed border-neutral-200">
                                    <div className="flex justify-between items-center text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                                        <span>Subtotal</span>
                                        <span className="text-[#111] font-bold">{subtotal.toLocaleString()} EGP</span>
                                    </div>
                                    <div className="flex justify-between items-center text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                                        <span>Shipping</span>
                                        {shippingCost === 0 ? (
                                            <span className="text-green-600 font-bold">Free</span>
                                        ) : (
                                            <span className="text-[#111] font-bold">{shippingCost} EGP</span>
                                        )}
                                    </div>
                                </div>

                                {/* Total */}
                                <div className="flex justify-between items-end">
                                    <div>
                                        <span className="block text-[10px] text-neutral-400 font-bold uppercase tracking-widest mb-1">Total</span>
                                        <span className="text-xl font-playfair font-bold text-[#111]">{total.toLocaleString()} EGP</span>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[9px] text-neutral-400 mb-1">Includes all taxes</p>
                                    </div>
                                </div>

                                {/* Checkout Button */}
                                <Link
                                    to="/checkout"
                                    onClick={onClose}
                                    className="w-full group bg-[#111] text-white py-4 text-[11px] tracking-[0.25em] uppercase font-bold hover:bg-gold transition-all duration-300 shadow-xl flex items-center justify-center gap-3"
                                >
                                    <span>Checkout Securely</span>
                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </Link>

                                {/* Safe Payment Badges */}
                                <div className="flex items-center justify-center gap-2 text-neutral-400 pt-2">
                                    <CreditCard size={14} />
                                    <span className="text-[9px] uppercase tracking-wider">Secure Payment Processing</span>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
