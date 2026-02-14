import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/hooks/useCart";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingBag, Info, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { sendGiftCardEmail } from "@/emailService";

const EgyptianGovernorates = [
    "Alexandria", "Aswan", "Asyut", "Beheira", "Beni Suef", "Cairo", "Dakahlia",
    "Damietta", "Faiyum", "Gharbia", "Giza", "Helwan", "Ismailia", "Kafr el-Sheikh",
    "Luxor", "Matrouh", "Minya", "Monufia", "New Valley", "North Sinai", "Port Said",
    "Qalyubia", "Qena", "Red Sea", "Sharqia", "Sohag", "South Sinai", "Suez"
];

const CheckoutPage = () => {
    const { cart, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("card");
    const [promoCode, setPromoCode] = useState("");
    const [discount, setDiscount] = useState(0);
    const [isPromoApplied, setIsPromoApplied] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        governorate: "Cairo",
        postalCode: "",
        phone: "",
    });

    const isGiftCardOnly = cart.length > 0 && cart.every(item => item.id.toString().startsWith('gift-card-'));
    const shippingCost = isGiftCardOnly ? 0 : 90;
    const total = subtotal + shippingCost - discount;

    const handleApplyPromo = () => {
        if (promoCode.toUpperCase() === "ZAKI10") {
            const amount = subtotal * 0.1;
            setDiscount(amount);
            setIsPromoApplied(true);
            toast.success("Promo code applied! 10% discount added.");
        } else if (promoCode.toUpperCase() === "WELCOME") {
            setDiscount(50);
            setIsPromoApplied(true);
            toast.success("Promo code applied! 50 E£ discount added.");
        } else {
            toast.error("Invalid promo code");
        }
    };

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
                setFormData(prev => ({
                    ...prev,
                    email: user.email || "",
                    firstName: profile?.full_name?.split(' ')[0] || "",
                    lastName: profile?.full_name?.split(' ').slice(1).join(' ') || ""
                }));
            }
        };
        checkUser();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCompleteOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const { data: { user } } = await supabase.auth.getUser();

            const itemsSummary = cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                brand: item.brand,
                image: item.image
            }));

            // Save to Supabase first
            const { data: order, error: orderError } = await supabase
                .from('orders')
                .insert([
                    {
                        full_name: `${formData.firstName} ${formData.lastName}`,
                        email: formData.email,

                        phone: formData.phone,
                        address: `${formData.address}, ${formData.governorate}`,
                        city: formData.city,
                        total_price: total,
                        order_items: itemsSummary,
                        user_id: user?.id || null,
                        status: 'pending'
                    }
                ])
                .select()
                .single();

            if (orderError) throw orderError;

            // 📧 Send email if cart contains gift cards
            const giftCardItems = cart.filter(item => item.id.toString().startsWith('gift-card-'));
            if (giftCardItems.length > 0) {
                for (const giftItem of giftCardItems) {
                    const emailResult = await sendGiftCardEmail(
                        formData.email,
                        giftItem.price * giftItem.quantity,
                        order.id.toString()
                    );
                    if (emailResult.success) {
                        toast.success("📧 Gift card email sent!", {
                            description: "A confirmation email has been sent.",
                        });
                    } else {
                        console.error("Email failed:", emailResult.error);
                        toast.error("Email notification failed, but your order was placed.");
                    }
                }
            }

            // If Card, redirect to payment. If COD, finish.
            if (paymentMethod === "card") {
                toast.info("Redirecting to secure payment gate...");
                setTimeout(() => {
                    navigate("/payment", { state: { orderId: order.id, amount: total, itemsCount: cart.length, email: formData.email, giftCardItems } });
                }, 1500);
            } else {
                toast.success("Acquisition Secured!", {
                    description: `Protocol initialized for ${formData.firstName}. Contact will follow.`,
                    duration: 5000,
                });
                clearCart();
                navigate("/order-confirmation", {
                    state: {
                        orderId: order.id,
                        total: total,
                        itemsCount: cart.length
                    }
                });
            }

        } catch (error: any) {
            console.error("Checkout error:", error);
            toast.error("Checkout failed", {
                description: error.message || "Something went wrong. Please try again.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="bg-white min-h-screen">
                <Header />
                <main className="pt-[140px] pb-32 container mx-auto px-4 text-center">
                    <div className="max-w-md mx-auto space-y-6">
                        <div className="w-20 h-20 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <ShoppingBag size={40} className="text-neutral-200" />
                        </div>
                        <h1 className="text-2xl font-playfair font-bold">Your Cart is Empty</h1>
                        <Link to="/" className="inline-block bg-[#111] text-white px-10 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-gold transition-colors">
                            Continue Shopping
                        </Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="bg-[#fff] min-h-screen font-montserrat text-[#333]">
            <Helmet>
                <title>Checkout | Zaki Design</title>
            </Helmet>
            <Header />

            <main className="pt-[100px] lg:pt-[120px] pb-20">
                <div className="container mx-auto max-w-7xl px-4 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-0">

                        {/* Left Side: Forms */}
                        <div className="flex-1 lg:pr-16 pb-12">
                            <div className="flex items-center justify-between mb-8">
                                <span className="text-sm font-medium text-neutral-500">{formData.email || "Checkout as Guest"}</span>
                                <button className="text-xs text-neutral-400 hover:text-black transition-colors underline">Log out</button>
                            </div>

                            <div className="mb-8 flex items-center gap-2">
                                <input type="checkbox" id="signup_updates" className="w-4 h-4 accent-black border-neutral-300 rounded" defaultChecked />
                                <label htmlFor="signup_updates" className="text-xs text-neutral-600 font-medium">Sign up for order updates, exclusive offers and news on WhatsApp and/or Email</label>
                            </div>

                            <form onSubmit={handleCompleteOrder} className="space-y-12">

                                {/* Delivery Section */}
                                <section>
                                    <h2 className="text-[22px] font-bold mb-6">Delivery</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="md:col-span-2">
                                            <div className="relative group">
                                                <label className="absolute left-4 top-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest z-10 transition-colors group-focus-within:text-black">Country/Region</label>
                                                <div className="relative">
                                                    <select className="w-full pt-7 pb-2.5 px-4 bg-white border border-neutral-200 rounded-lg text-sm appearance-none cursor-default font-semibold shadow-sm overflow-hidden">
                                                        <option>Egypt</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" size={16} />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="relative group">
                                            <label className="absolute left-4 top-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest z-10 transition-colors group-focus-within:text-black">First name (optional)</label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                className="w-full pt-7 pb-2.5 px-4 bg-white border border-neutral-200 rounded-lg text-sm outline-none focus:border-black transition-all shadow-sm font-semibold"
                                            />
                                        </div>

                                        <div className="relative group">
                                            <label className="absolute left-4 top-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest z-10 transition-colors group-focus-within:text-black">Last name</label>
                                            <input
                                                type="text"
                                                required
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                className="w-full pt-7 pb-2.5 px-4 bg-white border border-neutral-200 rounded-lg text-sm outline-none focus:border-black transition-all shadow-sm font-semibold"
                                            />
                                        </div>

                                        <div className="md:col-span-2 relative group">
                                            <label className="absolute left-4 top-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest z-10 transition-colors group-focus-within:text-black">Address</label>
                                            <input
                                                type="text"
                                                required
                                                name="address"
                                                value={formData.address}
                                                onChange={handleChange}
                                                className="w-full pt-7 pb-2.5 px-4 bg-white border border-neutral-200 rounded-lg text-sm outline-none focus:border-black transition-all shadow-sm font-semibold"
                                            />
                                        </div>

                                        <div className="relative group">
                                            <label className="absolute left-4 top-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest z-10 transition-colors group-focus-within:text-black">City / Area</label>
                                            <input
                                                type="text"
                                                required
                                                name="city"
                                                value={formData.city}
                                                onChange={handleChange}
                                                placeholder="e.g. New Cairo"
                                                className="w-full pt-7 pb-2.5 px-4 bg-white border border-neutral-200 rounded-lg text-sm outline-none focus:border-black transition-all shadow-sm font-semibold"
                                            />
                                        </div>

                                        <div className="relative group">
                                            <label className="absolute left-4 top-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest z-10 transition-colors group-focus-within:text-black">Governorate</label>
                                            <div className="relative">
                                                <select
                                                    name="governorate"
                                                    value={formData.governorate}
                                                    onChange={handleChange}
                                                    className="w-full pt-7 pb-2.5 px-4 bg-white border border-neutral-200 rounded-lg text-sm appearance-none outline-none focus:border-black shadow-sm font-semibold"
                                                >
                                                    {EgyptianGovernorates.map(gov => (
                                                        <option key={gov} value={gov}>{gov}</option>
                                                    ))}
                                                </select>
                                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" size={16} />
                                            </div>
                                        </div>

                                        <div className="md:col-span-2 relative group">
                                            <label className="absolute left-4 top-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest z-10 transition-colors group-focus-within:text-black">Phone number for order updates</label>
                                            <div className="flex items-center">
                                                <input
                                                    type="tel"
                                                    required
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    className="w-full pt-7 pb-2.5 px-4 bg-white border border-neutral-200 rounded-lg text-sm outline-none focus:border-black transition-all shadow-sm font-semibold"
                                                />
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-60">
                                                    <span className="text-[10px] font-bold">EG</span>
                                                    <img src="https://flagcdn.com/w20/eg.png" alt="Egypt" className="w-4 h-3 rounded-sm shadow-sm" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* Promo Code Section - MOVED FOR BETTER VISIBILITY */}
                                <section>
                                    <h2 className="text-[22px] font-bold mb-6">Discount code</h2>
                                    <div className="flex gap-3">
                                        <div className="flex-1 relative group">
                                            <label className="absolute left-4 top-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest z-10 transition-colors group-focus-within:text-black">Discount code</label>
                                            <input
                                                type="text"
                                                value={promoCode}
                                                onChange={(e) => setPromoCode(e.target.value)}
                                                className="w-full pt-7 pb-2.5 px-4 bg-white border border-neutral-200 rounded-lg text-sm outline-none focus:border-black transition-all shadow-sm font-semibold"
                                                placeholder="ZAKI10 or WELCOME"
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleApplyPromo}
                                            className="px-8 bg-black text-white text-[11px] font-bold uppercase tracking-widest rounded-lg hover:bg-gold transition-all"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                </section>

                                {/* Payment Section */}
                                <section>
                                    <h2 className="text-[22px] font-bold mb-2">Payment</h2>
                                    <p className="text-xs text-neutral-500 mb-6 font-medium">All transactions are secure and encrypted.</p>

                                    <div className="border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
                                        <label className={`flex items-center justify-between p-5 cursor-pointer transition-all ${paymentMethod === 'card' ? 'bg-[#f8f9fb] border-l-4 border-black' : 'bg-white hover:bg-neutral-50'}`}>
                                            <div className="flex items-center gap-4">
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="card"
                                                    checked={paymentMethod === 'card'}
                                                    onChange={() => setPaymentMethod('card')}
                                                    className="w-5 h-5 accent-black shadow-sm"
                                                />
                                                <span className="text-[13px] font-bold tracking-tight">Pay via (Debit/Credit cards/Wallets/Installments)</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
                                                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                                            </div>
                                        </label>
                                        <div className="border-t border-neutral-100"></div>
                                        <label className={`flex items-center gap-4 p-5 cursor-pointer transition-all ${paymentMethod === 'cod' ? 'bg-[#f8f9fb] border-l-4 border-black' : 'bg-white hover:bg-neutral-50'}`}>
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="cod"
                                                checked={paymentMethod === 'cod'}
                                                onChange={() => setPaymentMethod('cod')}
                                                className="w-5 h-5 accent-black shadow-sm"
                                            />
                                            <span className="text-[13px] font-bold tracking-tight">Cash on Delivery (COD)</span>
                                        </label>
                                    </div>
                                </section>

                                {/* Billing Section - SIMPLIFIED as requested */}
                                <section>
                                    <h2 className="text-[22px] font-bold mb-6">Billing address</h2>
                                    <div className="p-5 bg-[#f8f9fb] border border-neutral-200 rounded-xl flex items-center gap-4 shadow-sm">
                                        <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center">
                                            <div className="w-2 h-2 bg-white rounded-full"></div>
                                        </div>
                                        <span className="text-[13px] font-bold">Same as shipping address</span>
                                    </div>
                                </section>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full bg-black text-white py-5 rounded-lg text-[13px] font-black uppercase tracking-[0.2em] hover:bg-neutral-800 transition-all shadow-2xl disabled:opacity-50 overflow-hidden relative group"
                                >
                                    <span className="relative z-10">{isLoading ? "Processing..." : paymentMethod === 'card' ? "Complete Order & Pay" : "Complete Order"}</span>
                                    <div className="absolute inset-0 bg-gold/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                                </button>
                            </form>

                            <footer className="mt-16 flex flex-wrap gap-6 text-[11px] text-neutral-400 font-bold uppercase tracking-widest border-t border-neutral-100 pt-10">
                                <Link to="#" className="hover:text-black transition-colors underline decoration-dotted">Refund policy</Link>
                                <Link to="#" className="hover:text-black transition-colors underline decoration-dotted">Shipping</Link>
                                <Link to="#" className="hover:text-black transition-colors underline decoration-dotted">Privacy policy</Link>
                                <Link to="#" className="hover:text-black transition-colors underline decoration-dotted">Terms of service</Link>
                            </footer>
                        </div>

                        {/* Right Side: Summary Container */}
                        <div className="lg:w-[480px] lg:pl-16 pt-12 lg:pt-0">
                            <div className="sticky top-[140px]">
                                <div className="space-y-8 mb-10 max-h-[400px] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-neutral-100">
                                    {cart.map((item) => (
                                        <div key={item.id} className="flex gap-5 items-center animate-in fade-in slide-in-from-right-4 duration-500">
                                            <div className="w-[72px] h-[96px] bg-[#f4f6f8] rounded-xl relative border border-neutral-100 flex-shrink-0 shadow-sm overflow-hidden group">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                <span className="absolute -top-2 -right-2 w-6 h-6 bg-black text-white text-[10px] rounded-full flex items-center justify-center font-black shadow-lg ring-2 ring-white z-20">{item.quantity}</span>
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-[13px] font-bold text-[#111] leading-tight mb-1.5">{item.name}</h4>
                                                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-gold/40"></span> {item.brand || "Zaki Design"}
                                                </p>
                                            </div>
                                            <div className="text-[14px] font-black text-[#111]">{item.price.toLocaleString()} <span className="text-[10px] text-neutral-400 ml-0.5">E£</span></div>
                                        </div>
                                    ))}
                                </div>

                            </div>

                            <div className="space-y-4 py-8 border-t border-neutral-100 border-dashed">
                                <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                                    <span>Subtotal · {cart.length} items</span>
                                    <span className="text-[#111]">{subtotal.toLocaleString()} E£</span>
                                </div>
                                <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-neutral-400 items-center">
                                    <span className="flex items-center gap-2">Insurance & Shipping <Info size={12} className="text-gold" /></span>
                                    <span className="text-[#111]">{shippingCost.toLocaleString()} E£</span>
                                </div>
                                {isPromoApplied && (
                                    <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-green-600 items-center">
                                        <span>Discount Applied</span>
                                        <span>-{discount.toLocaleString()} E£</span>
                                    </div>
                                )}
                                <div className="flex justify-between items-center pt-8">
                                    <span className="text-xl font-black uppercase tracking-[0.1em]">Total</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">EGP</span>
                                        <span className="text-3xl font-black text-[#111] tracking-tighter">E£{total.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-10 p-5 bg-gold/5 border border-gold/10 rounded-xl flex items-start gap-4">
                                <ShoppingBag size={20} className="text-gold shrink-0" />
                                <p className="text-[11px] leading-relaxed text-neutral-500 font-medium italic">
                                    Your acquisition is protected by our global luxury shipping insurance.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default CheckoutPage;
