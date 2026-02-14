import { useLocation, Link, useNavigate } from "react-router-dom";
import { CheckCircle2, ShoppingBag, ArrowRight, Package, Truck, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const OrderConfirmation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { orderId, total, itemsCount } = location.state || { orderId: "PENDING", total: 0, itemsCount: 0 };

    return (
        <div className="min-h-screen bg-[#fff] font-montserrat text-[#111]">
            <Helmet>
                <title>Order Confirmed | Zaki Design</title>
            </Helmet>
            <Header />

            <main className="pt-32 pb-24 container mx-auto px-6">
                <div className="max-w-3xl mx-auto">
                    {/* Success Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center space-y-6 mb-16"
                    >
                        <div className="relative inline-block">
                            <div className="absolute inset-0 bg-gold/20 blur-2xl rounded-full scale-150 animate-pulse"></div>
                            <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center relative z-10 border-4 border-white shadow-2xl">
                                <CheckCircle2 size={48} className="text-gold" />
                            </div>
                        </div>
                        <div className="space-y-3">
                            <p className="text-gold text-[10px] font-black uppercase tracking-[0.4em]">Confirmation of Acquisition</p>
                            <h1 className="text-4xl md:text-6xl font-playfair font-black tracking-tighter italic">Thank You for Your Trust</h1>
                            <p className="text-neutral-500 text-sm font-medium">Your order has been officially registered in the Zaki Design archives.</p>
                        </div>
                    </motion.div>

                    {/* Order Details Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-[#f8f9fb] border border-neutral-200 rounded-3xl p-8 md:p-12 mb-12 shadow-sm"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center shrink-0">
                                        <Package size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">Acquisition ID</p>
                                        <p className="text-lg font-black tracking-widest text-gold italic">#{orderId.toString().slice(0, 10).toUpperCase()}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center shrink-0">
                                        <Calendar size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">Order Date</p>
                                        <p className="text-sm font-bold">{new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center shrink-0">
                                        <ShoppingBag size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">Items Confirmed</p>
                                        <p className="text-sm font-bold text-neutral-900">{itemsCount} Products Successfully Secured</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center shrink-0">
                                        <Truck size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">Total Valuation</p>
                                        <p className="text-2xl font-black text-neutral-900 tracking-tighter">{total.toLocaleString()} <span className="text-xs text-neutral-400 ml-1 italic">EGP</span></p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-neutral-200 border-dashed text-center">
                            <p className="text-xs text-neutral-500 font-medium italic">
                                A formal confirmation has been sent to your email. You can track your acquisition profile in real-time.
                            </p>
                        </div>
                    </motion.div>

                    {/* Navigation Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/"
                            className="w-full sm:w-auto px-10 py-5 bg-black text-white text-[11px] font-black uppercase tracking-[0.25em] rounded-full hover:bg-gold hover:text-black transition-all shadow-xl flex items-center justify-center gap-3"
                        >
                            Continue Exploration
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default OrderConfirmation;
