import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Helmet } from "react-helmet-async";
import Sidebar from "@/components/admin/Sidebar";
import StatsGrid from "@/components/admin/StatsGrid";
import ProductManager from "@/components/admin/ProductManager";
import OrdersManager from "@/components/admin/OrdersManager";
import { motion, AnimatePresence } from "framer-motion";

const Dashboard = () => {
    const navigate = useNavigate();
    const [activeSection, setActiveSection] = useState("dashboard");
    const [isAdmin, setIsAdmin] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkAdmin = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                navigate("/login");
                return;
            }

            const role = user.app_metadata?.role || user.user_metadata?.role;
            const isHardcodedAdmin = sessionStorage.getItem("adminAuth") === "true";

            if (role === 'admin' || isHardcodedAdmin) {
                setIsAdmin(true);
            } else {
                toast.error("Unauthorized Access", { description: "Administrative privileges required." });
                navigate("/");
            }
            setIsLoading(false);
        };

        checkAdmin();
    }, [navigate]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        sessionStorage.removeItem("adminAuth");
        navigate("/login");
    };

    if (isLoading) return <div className="min-h-screen bg-black flex items-center justify-center text-gold">Loading Console...</div>;
    if (!isAdmin) return null;

    return (
        <div className="flex min-h-screen bg-[#050505] text-white font-inter overflow-hidden">
            <Helmet>
                <title>Zaki Admin Console</title>
            </Helmet>

            <Sidebar
                activeSection={activeSection}
                setActiveSection={setActiveSection}
                onLogout={handleLogout}
            />

            <main className="flex-1 md:ml-64 h-screen overflow-y-auto bg-[#050505] p-6 md:p-12 relative">
                {/* Background ambient glow */}
                <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
                    <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px]"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto space-y-8">
                    {/* Dynamic Header */}
                    <div className="flex flex-col gap-2 mb-8">
                        <motion.h2
                            key={activeSection}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-3xl md:text-4xl font-playfair font-black text-white capitalize"
                        >
                            {activeSection} Overview
                        </motion.h2>
                        <p className="text-neutral-500 text-sm">Welcome back to the command center.</p>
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
                                        <div className="bg-[#111] border border-white/5 p-6 rounded-2xl h-96 flex flex-col justify-center items-center text-center">
                                            <p className="text-neutral-500 mb-4">Sales Analytics Graph</p>
                                            <div className="w-full h-full bg-white/5 rounded-xl animate-pulse"></div>
                                        </div>
                                        <div className="bg-[#111] border border-white/5 p-6 rounded-2xl h-96 flex flex-col justify-center items-center text-center">
                                            <p className="text-neutral-500 mb-4">Traffic Sources</p>
                                            <div className="w-full h-full bg-white/5 rounded-xl animate-pulse"></div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeSection === 'products' && <ProductManager />}

                            {activeSection === 'orders' && <OrdersManager />}

                            {activeSection === 'customers' && (
                                <div className="text-center py-20 text-neutral-500">
                                    <p>Customer Management Module coming soon...</p>
                                </div>
                            )}

                            {activeSection === 'analytics' && (
                                <div className="text-center py-20 text-neutral-500">
                                    <p>Advanced Analytics Module coming soon...</p>
                                </div>
                            )}

                            {activeSection === 'settings' && (
                                <div className="text-center py-20 text-neutral-500">
                                    <p>System Settings Module coming soon...</p>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
