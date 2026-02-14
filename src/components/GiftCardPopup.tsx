import { useState, useEffect } from "react";
import { X, Gift } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const GiftCardPopup = () => {
    const [isVisible, setIsVisible] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if popup has been shown in this session
        const hasSeenPopup = sessionStorage.getItem("hasSeenGiftPopup");

        if (!hasSeenPopup) {
            // Show after a small delay (e.g., 2 seconds for impact)
            const timer = setTimeout(() => {
                setIsVisible(true);
                sessionStorage.setItem("hasSeenGiftPopup", "true");
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleCardClick = () => {
        setIsVisible(false);
        navigate("/gift-card");
        window.scrollTo(0, 0);
    };

    const handleClose = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent navigation when clicking X
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
                    {/* Backdrop Overlay with heavy blur for focus */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        onClick={() => setIsVisible(false)}
                    />

                    {/* Popup Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 1.1, y: 0 }}
                        transition={{
                            type: "spring",
                            damping: 25,
                            stiffness: 300
                        }}
                        className="relative w-full max-w-[420px] bg-[#0a0a0a] border border-gold/40 shadow-[0_0_50px_rgba(212,175,55,0.2)] overflow-hidden cursor-pointer group"
                        onClick={handleCardClick}
                    >
                        {/* Close Button */}
                        <button
                            onClick={handleClose}
                            className="absolute top-4 right-4 z-20 text-white/30 hover:text-white transition-colors p-2"
                        >
                            <X size={20} />
                        </button>

                        {/* Animated Background Decoration */}
                        <div className="absolute -top-24 -left-24 w-48 h-48 bg-gold/5 rounded-full blur-3xl group-hover:bg-gold/10 transition-colors duration-700" />
                        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-gold/5 rounded-full blur-3xl group-hover:bg-gold/10 transition-colors duration-700" />

                        <div className="relative p-10 flex flex-col items-center text-center">
                            {/* Icon Container with Glow */}
                            <div className="mb-8 relative">
                                <div className="absolute inset-0 bg-gold/20 rounded-full blur-xl animate-pulse" />
                                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-gold to-yellow-200 p-[1px]">
                                    <div className="w-full h-full rounded-full bg-[#0a0a0a] flex items-center justify-center">
                                        <Gift size={36} className="text-gold" />
                                    </div>
                                </div>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-playfair font-black text-white mb-6 tracking-tighter">
                                Zaki Design <span className="text-gold italic">Gift Card</span>
                            </h2>

                            <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-black mb-6">
                                The Ultimate Luxury Gift
                            </p>

                            <p className="text-white/60 text-sm font-medium leading-relaxed mb-10 max-w-[280px]">
                                Delight your inner circle with a legacy of style. Redeemable on all collections.
                            </p>

                            <div className="w-full relative py-4 px-8 border border-gold/50 text-[11px] font-black uppercase tracking-[0.3em] overflow-hidden">
                                <span className="relative z-10 text-white group-hover:text-black transition-colors duration-300">
                                    Acquire Privilege
                                </span>
                                <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                            </div>

                            <p className="mt-6 text-[9px] text-white/30 uppercase tracking-[0.2em]">
                                Click anywhere to explore
                            </p>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default GiftCardPopup;
