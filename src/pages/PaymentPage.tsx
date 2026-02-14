import { useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { CreditCard, Wallet, CheckCircle2, ShieldCheck, Lock, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "@/hooks/useCart";

const PaymentPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { clearCart } = useCart();
    const { orderId, amount } = location.state || { orderId: "TEMP-123", amount: 0 };

    const [isLoading, setIsLoading] = useState(false);
    const [method, setMethod] = useState("card");

    const handlePay = () => {
        setIsLoading(true);
        // Simulate Paymob processing
        setTimeout(() => {
            toast.success("Payment Verified Successfully!", {
                description: "Your order has been confirmed and moved to processing.",
                duration: 5000
            });
            clearCart();
            navigate("/order-confirmation", {
                state: {
                    orderId: orderId,
                    total: amount,
                    itemsCount: location.state?.itemsCount || 0
                }
            });
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-[#f8f9fb] font-sans text-slate-800 flex flex-col md:flex-row">
            <Helmet>
                <title>Secure Payment | Paymob Terminal</title>
            </Helmet>

            {/* Left Section: Amount Info */}
            <div className="w-full md:w-[45%] bg-white p-12 md:p-24 flex flex-col justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-20">
                        <div className="w-12 h-1 bg-[#1A1F2B]"></div>
                        <h2 className="text-2xl font-black tracking-tighter uppercase italic">Zaki Design</h2>
                    </div>

                    <div className="space-y-4">
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Total Amount</p>
                        <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
                            <span className="text-2xl align-top mr-2">EGP</span>
                            {amount.toLocaleString()}.00
                        </h1>
                    </div>
                </div>

                <div className="mt-20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <img src="https://paymob.com/images/paymob-logo.png" alt="Paymob" className="h-8 opacity-60" />
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <ShieldCheck size={14} className="text-green-500" /> Secure payment
                    </div>
                </div>
            </div>

            {/* Right Section: Form */}
            <div className="flex-1 p-12 md:p-24 bg-[#f8f9fb]">
                <div className="max-w-md mx-auto space-y-12">
                    <header className="flex justify-between items-center">
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Checkout</h2>
                        <button onClick={() => navigate(-1)} className="text-xs font-bold text-slate-400 hover:text-black flex items-center gap-1 transition-colors">
                            <ArrowLeft size={14} /> Back
                        </button>
                    </header>

                    {/* Method Selector */}
                    <div className="space-y-4">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Payment method</p>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setMethod("card")}
                                className={`p-6 border-2 rounded-xl flex flex-col gap-4 transition-all ${method === 'card' ? 'border-[#0070f3] bg-white shadow-xl shadow-blue-500/10' : 'border-slate-200 bg-transparent hover:border-slate-300'}`}
                            >
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${method === 'card' ? 'bg-[#0070f3] text-white' : 'bg-slate-100 text-slate-400'}`}>
                                    <CreditCard size={20} />
                                </div>
                                <span className={`text-sm font-bold ${method === 'card' ? 'text-slate-900' : 'text-slate-500'}`}>Card</span>
                            </button>
                            <button
                                onClick={() => setMethod("wallet")}
                                className={`p-6 border-2 rounded-xl flex flex-col gap-4 transition-all ${method === 'wallet' ? 'border-[#0070f3] bg-white shadow-xl shadow-blue-500/10' : 'border-slate-200 bg-transparent hover:border-slate-300'}`}
                            >
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${method === 'wallet' ? 'bg-[#0070f3] text-white' : 'bg-slate-100 text-slate-400'}`}>
                                    <Wallet size={20} />
                                </div>
                                <span className={`text-sm font-bold ${method === 'wallet' ? 'text-slate-900' : 'text-slate-500'}`}>Wallet</span>
                            </button>
                        </div>
                    </div>

                    {/* Card Details (Dummy) */}
                    <div className="space-y-8 animate-in fade-in duration-500">
                        <div className="space-y-4">
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Card Information</p>
                            <div className="bg-white border-2 border-slate-100 rounded-xl overflow-hidden focus-within:border-[#0070f3] transition-colors">
                                <div className="p-5 flex items-center">
                                    <input type="text" placeholder="1234 1234 1234 1234" className="w-full bg-transparent outline-none font-mono text-lg tracking-[0.2em]" />
                                    <div className="flex gap-1">
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="MC" className="h-4" />
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                                    </div>
                                </div>
                                <div className="border-t-2 border-slate-50 grid grid-cols-2">
                                    <input type="text" placeholder="MM/YY" className="p-5 bg-transparent outline-none text-sm border-r-2 border-slate-50" />
                                    <div className="relative">
                                        <input type="text" placeholder="CVV" className="p-5 bg-transparent outline-none text-sm w-full" />
                                        <Lock size={14} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Cardholder Name</p>
                            <input type="text" placeholder="ex. Abdullah Adel" className="w-full p-5 bg-white border-2 border-slate-100 rounded-xl outline-none focus:border-[#0070f3] font-medium text-sm transition-colors" />
                        </div>

                        <button
                            onClick={handlePay}
                            disabled={isLoading}
                            className="w-full bg-[#0070f3] text-white py-6 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-[#0060d3] hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-blue-500/30 disabled:opacity-50"
                        >
                            {isLoading ? "Verifying Transaction..." : `Pay EGP ${amount.toLocaleString()}.00`}
                        </button>

                        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
                            <Lock size={12} className="text-green-500" /> PCI-DSS Compliant Gate
                        </p>
                    </div>
                </div>
            </div>

            <style>{`
                @font-face {
                    font-family: 'Inter';
                    src: url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
                }
                body { font-family: 'Inter', -apple-system, sans-serif; }
            `}</style>
        </div>
    );
};

export default PaymentPage;
