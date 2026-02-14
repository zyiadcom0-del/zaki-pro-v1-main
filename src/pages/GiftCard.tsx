import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Gift, ShieldCheck, Lock, CheckCircle, Mail, CreditCard, Tag, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/hooks/useCart";

const GIFT_AMOUNTS = [1500, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000];
const DEFAULT_AMOUNT = 5000;

const GiftCard = () => {
    const [selectedAmount, setSelectedAmount] = useState<number>(DEFAULT_AMOUNT);
    const [isGift, setIsGift] = useState(false);
    const [balanceCode, setBalanceCode] = useState("");
    const [checkedBalance, setCheckedBalance] = useState<number | null>(null);
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [giftDetails, setGiftDetails] = useState({
        recipientName: "",
        recipientEmail: "",
        senderName: "",
        message: "",
    });

    const handleAddToCart = () => {
        addToCart({
            id: `gift-card-${selectedAmount}`,
            name: `E-Gift Card - ${selectedAmount} EGP`,
            price: selectedAmount,
            quantity: 1,
            image: "https://placehold.co/600x400/000000/D4AF37?text=Gift+Card",
        });
        toast.success(`E-Gift Card added to cart`, {
            description: `${selectedAmount} EGP Gift Card`,
        });
    };

    const handleBuyNow = () => {
        handleAddToCart();
        navigate('/checkout');
    };

    const handleCheckBalance = () => {
        if (!balanceCode || balanceCode.length < 4) {
            toast.error("Please enter a valid gift card code");
            return;
        }
        // Mock balance check - In production, this would call your backend
        const mockBalance = Math.floor(Math.random() * 5000) + 500;
        setCheckedBalance(mockBalance);
        toast.success(`Balance checked successfully`);
    };

    return (
        <div className="bg-white min-h-screen w-full max-w-[100vw] overflow-x-hidden">
            <Helmet>
                <title>E-Gift Card | Zaki Design — Handcrafted Luxury Gifts</title>
                <meta name="description" content="Give the gift of luxury. Zaki Design E-Gift Cards from 1,000 to 100,000 EGP. Perfect for every occasion." />
            </Helmet>

            <Header />

            <main className="pt-[140px] md:pt-[180px] pb-24 px-4 md:px-10 font-montserrat overflow-x-hidden">
                <div className="container mx-auto max-w-7xl">

                    {/* Hero Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">

                        {/* Left: Gift Card Mockup + Description & Terms */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="relative space-y-12"
                        >
                            <div className="relative group">
                                {/* 3D Card Mockup Effect */}
                                <div className="absolute top-8 left-8 w-full h-full bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] rounded-2xl transform rotate-3 transition-transform group-hover:rotate-6 duration-700" />

                                <div className="relative bg-gradient-to-br from-[#121212] via-[#1A1A1A] to-[#0F0F0F] rounded-2xl p-12 shadow-2xl border border-gold/20 aspect-[1.6/1] flex flex-col justify-between overflow-hidden">
                                    {/* Decorative Pattern */}
                                    <div className="absolute inset-0 opacity-5">
                                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold rounded-full blur-3xl" />
                                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold rounded-full blur-3xl" />
                                    </div>

                                    <div className="absolute top-8 left-8 z-20">
                                        <img
                                            src="/images_zaki/logo1.png"
                                            alt="Zaki Design"
                                            className="h-10 md:h-12 brightness-0 invert opacity-80"
                                        />
                                    </div>

                                    <div className="relative z-10 flex flex-col items-center justify-center h-full space-y-4">
                                        <div className="flex items-end gap-3 justify-center -translate-y-10">
                                            <span className="text-gold text-5xl md:text-9xl font-playfair font-black italic tracking-tighter drop-shadow-2xl">{selectedAmount.toLocaleString()}</span>
                                            <span className="text-white/50 text-2xl font-bold mb-6 font-sans">EGP</span>
                                        </div>

                                        <div className="flex items-center gap-3 text-white/40 text-[10px] tracking-[0.3em] uppercase font-bold border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                                            <Tag size={12} className="text-gold" />
                                            <span>Redeemable Online Only</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p className="mt-8 text-center text-sm text-primary/60 italic font-playfair">
                                "The perfect gift for those who appreciate handcrafted excellence"
                            </p>

                            {/* Description - Under the Card */}
                            <div className="space-y-6">
                                <h3 className="text-2xl md:text-3xl font-playfair font-black italic text-primary leading-tight">
                                    The Gift of Luxury
                                </h3>
                                <p className="text-primary/70 text-sm md:text-base" style={{ lineHeight: '1.8' }}>
                                    Our E-Gift Cards offer the freedom to choose from our curated collection of premium cotton wear,
                                    waterproof technical apparel, and artisan leather goods. Each purchase represents a commitment to
                                    handcrafted excellence and timeless style.
                                </p>
                            </div>

                            {/* Terms & Conditions */}
                            <div className="bg-[#F8F8F8] p-10 border border-primary/5">
                                <h4 className="text-[10px] tracking-[0.5em] uppercase font-black text-primary mb-8">Terms & Conditions</h4>
                                <ul className="space-y-5 text-sm text-primary/70" style={{ lineHeight: '1.8' }}>
                                    <li className="flex items-start gap-4">
                                        <CheckCircle size={20} className="text-gold shrink-0 mt-0.5" />
                                        <span>Select values from <strong>1,000 EGP</strong> to <strong>100,000 EGP</strong></span>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <CheckCircle size={20} className="text-gold shrink-0 mt-0.5" />
                                        <span>Redeemable <strong>online only</strong> at zakistyle.global</span>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <CheckCircle size={20} className="text-gold shrink-0 mt-0.5" />
                                        <span><strong>Non-refundable</strong> and <strong>non-exchangeable</strong> for cash</span>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <CheckCircle size={20} className="text-gold shrink-0 mt-0.5" />
                                        <span>No expiration date — Your gift card balance never expires</span>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <CheckCircle size={20} className="text-gold shrink-0 mt-0.5" />
                                        <span>User is responsible for entering the <strong>correct recipient email address</strong></span>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <CheckCircle size={20} className="text-gold shrink-0 mt-0.5" />
                                        <span>Gift card codes are delivered via email within <strong>24 hours</strong> of purchase</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Backend Integration Note */}
                            <div className="bg-gold/5 border-l-4 border-gold p-6 text-sm text-primary/70" style={{ lineHeight: '1.8' }}>
                                <p className="flex items-start gap-4">
                                    <Mail size={20} className="text-gold shrink-0 mt-0.5" />
                                    <span>
                                        <strong className="text-primary">Email Automation:</strong> Upon purchase, the buyer receives a confirmation email,
                                        and the recipient receives a beautifully designed email featuring the gift card code, sender's message,
                                        and direct link to shop. <em className="text-primary/50">(Backend integration required)</em>
                                    </span>
                                </p>
                            </div>
                        </motion.div>

                        {/* Right: Selection & Purchase */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-10 lg:sticky lg:top-[200px]"
                        >
                            <div className="space-y-4">
                                <h1 className="text-4xl md:text-6xl font-playfair font-black italic tracking-tight text-primary leading-none">
                                    E-Gift Card
                                </h1>
                                <p className="text-primary/60 text-sm font-medium leading-relaxed">
                                    Share the luxury of choice. Perfect for birthdays, celebrations, or simply showing appreciation.
                                </p>
                            </div>

                            {/* Amount Selection Grid */}
                            <div>
                                <label className="block text-[10px] tracking-[0.4em] uppercase font-black text-primary/60 mb-4">
                                    Select Amount (EGP)
                                </label>
                                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                                    {GIFT_AMOUNTS.map((amount) => (
                                        <button
                                            key={amount}
                                            onClick={() => setSelectedAmount(amount)}
                                            className={`py-4 px-3 text-sm font-bold border-2 transition-all duration-300 ${selectedAmount === amount
                                                ? "bg-gold text-white border-gold shadow-xl scale-105"
                                                : "bg-white text-primary border-primary/10 hover:border-gold/50 hover:scale-105"
                                                }`}
                                        >
                                            {amount.toLocaleString()}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Gift Option Checkbox */}
                            <div className="space-y-6">
                                <label className="flex items-center gap-4 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={isGift}
                                        onChange={(e) => setIsGift(e.target.checked)}
                                        className="w-5 h-5 border-2 border-primary/20 checked:bg-gold checked:border-gold transition-all cursor-pointer"
                                    />
                                    <span className="text-sm font-bold text-primary group-hover:text-gold transition-colors flex items-center gap-2">
                                        <Gift size={18} className="text-gold" />
                                        I want to send this as a gift
                                    </span>
                                </label>

                                {/* Gift Details Form */}
                                {isGift && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="space-y-4 pl-0 md:pl-9 border-l-0 md:border-l-2 border-gold/20 pt-2"
                                    >
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-wider text-primary/70">Recipient Name</label>
                                                <input
                                                    type="text"
                                                    placeholder="Enter recipient's name"
                                                    value={giftDetails.recipientName}
                                                    onChange={(e) => setGiftDetails({ ...giftDetails, recipientName: e.target.value })}
                                                    className="w-full px-4 py-3 border border-primary/20 focus:border-gold outline-none text-sm font-medium transition-all bg-white"
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-wider text-primary/70">Recipient Email</label>
                                                <input
                                                    type="email"
                                                    placeholder="Enter recipient's email"
                                                    value={giftDetails.recipientEmail}
                                                    onChange={(e) => setGiftDetails({ ...giftDetails, recipientEmail: e.target.value })}
                                                    className="w-full px-4 py-3 border border-primary/20 focus:border-gold outline-none text-sm font-medium transition-all bg-white"
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-wider text-primary/70">Message</label>
                                                <textarea
                                                    placeholder="Write a short message..."
                                                    value={giftDetails.message}
                                                    onChange={(e) => setGiftDetails({ ...giftDetails, message: e.target.value })}
                                                    rows={3}
                                                    className="w-full px-4 py-3 border border-primary/20 focus:border-gold outline-none text-sm font-medium resize-none transition-all bg-white"
                                                />
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </div>

                            {/* CTA Buttons */}
                            <div className="space-y-4">
                                <button
                                    onClick={handleAddToCart}
                                    className="w-full bg-[#0F0F0F] text-white py-5 text-xs tracking-[0.4em] uppercase font-black hover:bg-[#1A1A1A] transition-all duration-300 shadow-xl flex items-center justify-center gap-3"
                                >
                                    <ShoppingBag size={18} />
                                    Add to Cart
                                </button>
                                <button
                                    onClick={handleBuyNow}
                                    className="w-full bg-gold text-white py-5 text-xs tracking-[0.4em] uppercase font-black hover:bg-gold/90 transition-all duration-300 shadow-xl flex items-center justify-center gap-3"
                                >
                                    <CreditCard size={18} />
                                    Buy it Now
                                </button>
                            </div>

                            {/* Trust Badges */}
                            <div className="flex items-center justify-center gap-6 pt-6 border-t border-primary/5">
                                <div className="flex items-center gap-2 text-primary/40">
                                    <ShieldCheck size={20} className="text-gold" />
                                    <span className="text-[9px] font-bold uppercase tracking-widest">Norton Secured</span>
                                </div>
                                <div className="flex items-center gap-2 text-primary/40">
                                    <Lock size={20} className="text-gold" />
                                    <span className="text-[9px] font-bold uppercase tracking-widest">SSL Encrypted</span>
                                </div>
                                <div className="flex items-center gap-2 text-primary/40">
                                    <CheckCircle size={20} className="text-gold" />
                                    <span className="text-[9px] font-bold uppercase tracking-widest">Trusted</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Balance Checker Section */}
                    <motion.section
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-[#F8F8F8] p-16 md:p-20 border border-primary/5 mb-24"
                    >
                        <div className="max-w-2xl mx-auto text-center space-y-10">
                            <div className="space-y-4">
                                <h2 className="text-3xl md:text-5xl font-playfair font-black italic tracking-tight text-primary leading-tight">
                                    Check Your Balance
                                </h2>
                                <p className="text-primary/60 text-sm font-medium leading-relaxed" style={{ lineHeight: '1.8' }}>
                                    Enter your E-Gift Card code below to check your remaining balance
                                </p>
                            </div>

                            <div className="flex flex-col md:flex-row gap-4 items-stretch">
                                <input
                                    type="text"
                                    placeholder="ZAKI-XXXX-XXXX-XXXX"
                                    value={balanceCode}
                                    onChange={(e) => setBalanceCode(e.target.value.toUpperCase())}
                                    className="flex-1 px-8 py-5 border-2 border-primary/20 focus:border-gold outline-none text-base font-bold tracking-widest uppercase placeholder:text-primary/20 transition-all shadow-sm focus:shadow-md"
                                />
                                <button
                                    onClick={handleCheckBalance}
                                    className="bg-primary text-white px-12 py-5 text-xs tracking-[0.4em] uppercase font-black hover:bg-gold transition-all duration-300 whitespace-nowrap shadow-lg hover:shadow-xl hover:-translate-y-1"
                                >
                                    Check Balance
                                </button>
                            </div>

                            <div className="min-h-[120px] flex items-center justify-center">
                                {checkedBalance !== null ? (
                                    <motion.div
                                        initial={{ scale: 0.9, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="w-full max-w-md bg-white p-8 border border-gold/30 shadow-[0_10px_40px_-10px_rgba(212,175,55,0.2)] rounded-sm"
                                    >
                                        <p className="text-[10px] tracking-[0.4em] uppercase font-black text-primary/60 mb-3">Result</p>
                                        <p className="text-xl md:text-2xl font-serif text-primary/80">
                                            Your remaining balance is: <span className="text-gold font-bold text-3xl md:text-4xl block mt-2">{checkedBalance.toLocaleString()} EGP</span>
                                        </p>
                                    </motion.div>
                                ) : (
                                    <div className="text-primary/20 text-sm font-medium italic">
                                        Result will appear here...
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.section>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default GiftCard;
