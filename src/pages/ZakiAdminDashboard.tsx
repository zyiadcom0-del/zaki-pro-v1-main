import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Helmet } from "react-helmet-async";
import Sidebar from "@/components/admin/Sidebar";
import StatsGrid from "@/components/admin/StatsGrid";
import ProductManager from "@/components/admin/ProductManager";
import OrdersManager from "@/components/admin/OrdersManager";
import AnalyticsManager from "@/components/admin/AnalyticsManager";
import SettingsManager from "@/components/admin/SettingsManager";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, ShieldAlert } from "lucide-react";

const ALLOWED_EMAILS = ["Mohamedzaki3@icloud.com", "zyiadcom0@gmail.com"];

const ZakiAdminDashboard = () => {
    const navigate = useNavigate();
    const [activeSection, setActiveSection] = useState("dashboard");
    const [isAdmin, setIsAdmin] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [userInputPassword, setUserInputPassword] = useState("");
    const [loginError, setLoginError] = useState(false);

    useEffect(() => {
        const checkAccess = async () => {
            const isHardcodedAdmin = sessionStorage.getItem("adminAuth") === "true";
            if (isHardcodedAdmin) {
                setIsAdmin(true);
                setIsLoading(false);
                return;
            }

            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                setIsLoading(false);
                return;
            }

            const role = user.app_metadata?.role || user.user_metadata?.role;
            const userEmail = user.email?.toLowerCase();
            const isAllowedEmail = userEmail && ALLOWED_EMAILS.map(e => e.toLowerCase()).includes(userEmail);

            if (role === 'admin' || isAllowedEmail) {
                setIsAdmin(true);
            }

            setIsLoading(false);
        };

        checkAccess();
    }, [navigate]);

    const handleManualLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (userInputPassword === "habiba80") {
            sessionStorage.setItem("adminAuth", "true");
            setIsAdmin(true);
            toast.success("Admin Access Granted");
        } else {
            setLoginError(true);
            toast.error("Invalid Admin Password");
        }
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        sessionStorage.removeItem("adminAuth");
        navigate("/login");
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-gold animate-spin" />
            </div>
        );
    }

    if (!isAdmin) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center text-gold space-y-6 p-4 text-center">
                <ShieldAlert size={64} className="animate-pulse text-red-500" />
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold font-playfair mb-2 text-white">ACCESS DENIED</h1>
                    <p className="text-neutral-400 font-montserrat mb-8">You do not have permission to view the Zaki Admin Portal.</p>

                    <form onSubmit={handleManualLogin} className="max-w-xs mx-auto space-y-4">
                        <p className="text-xs text-neutral-500 uppercase tracking-widest">Enter Admin Password</p>
                        <input
                            type="password"
                            value={userInputPassword}
                            onChange={(e) => { setUserInputPassword(e.target.value); setLoginError(false); }}
                            className={`w-full bg-[#111] border ${loginError ? 'border-red-500' : 'border-white/10'} p-3 rounded-xl text-white text-center focus:border-gold outline-none transition-colors`}
                            placeholder="••••••••"
                        />
                        <button
                            type="submit"
                            className="w-full bg-gold text-black font-bold py-3 rounded-xl hover:bg-white transition-colors"
                        >
                            Unlock Console
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-[#050505] text-white font-inter overflow-x-hidden">
            <Helmet>
                <title>Zaki Admin Console</title>
            </Helmet>

            <Sidebar
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                onLogout={handleLogout}
            />

            <main className="flex-1 md:ml-64 h-screen overflow-y-auto bg-[#050505] p-6 md:p-12 relative scrollbar-thin scrollbar-thumb-gold/20 scrollbar-track-transparent">
                {/* Background ambient glow */}
                <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
                    <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px]"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto space-y-8 pb-20">
                    {/* Dynamic Header */}
                    <div className="flex flex-col gap-2 mb-8 border-b border-white/5 pb-8">
                        <motion.h2
                            key={activeSection}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-3xl md:text-5xl font-inter font-extrabold text-white capitalize"
                        >
                            {activeSection === 'customers' ? 'Customer Dashboard' : activeSection} Overview
                        </motion.h2>
                        <p className="text-neutral-500 text-sm font-medium tracking-wide">Welcome back to the command center.</p>
                    </div>

                    {/* Section Content */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSection}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {activeSection === 'dashboard' && (
                                <div className="space-y-8">
                                    <StatsGrid />
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                        <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-8 rounded-2xl h-80 flex flex-col justify-center items-center text-center relative overflow-hidden group hover:border-gold/30 transition-colors">
                                            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                            <p className="text-neutral-500 mb-4 text-xs font-bold uppercase tracking-widest">Sales Velocity</p>
                                            <div className="w-full h-full flex items-end justify-center gap-2 px-8 pb-4">
                                                {[40, 70, 45, 90, 65, 85, 95].map((h, i) => (
                                                    <div key={i} className="flex-1 bg-white/5 hover:bg-gold transition-colors rounded-t-sm" style={{ height: `${h}%` }}></div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-8 rounded-2xl h-80 flex flex-col justify-center items-center text-center relative overflow-hidden group hover:border-gold/30 transition-colors">
                                            <div className="absolute inset-0 bg-gradient-to-tl from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                            <p className="text-neutral-500 mb-4 text-xs font-bold uppercase tracking-widest">Traffic Sources</p>
                                            <div className="relative w-40 h-40 rounded-full border-8 border-gold/20 flex items-center justify-center">
                                                <div className="absolute w-full h-full rounded-full border-t-8 border-gold rotate-45"></div>
                                                <span className="text-2xl font-black text-white">Direct</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeSection === 'products' && <ProductManager />}

                            {activeSection === 'orders' && <OrdersManager />}

                            {activeSection === 'customers' && (
                                <div className="text-center py-20 text-neutral-500 bg-black/60 backdrop-blur-xl border border-white/5 rounded-2xl">
                                    <p className="text-sm font-medium">Customer Management Module coming soon...</p>
                                </div>
                            )}

                            {activeSection === 'analytics' && <AnalyticsManager />}

                            {activeSection === 'settings' && <SettingsManager />}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

export default ZakiAdminDashboard;
