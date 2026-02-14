import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { Helmet } from "react-helmet-async";
import { Lock, ArrowRight, ShieldCheck, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // 1. Regular User Login via Supabase

        // 2. Regular User Login via Supabase
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;

            if (data.user) {
                // Check if user is an admin based on email
                const ALLOWED_EMAILS = ["mohamedzaki3@icloud.com", "zyiadcom0@gmail.com"];
                if (data.user.email && ALLOWED_EMAILS.includes(data.user.email.toLowerCase())) {
                    toast.success("Welcome, Administrator", {
                        description: "Secure terminal access granted.",
                    });
                    navigate("/zaki-admin");
                } else {
                    toast.success("Welcome back!", {
                        description: "You have successfully logged in.",
                    });
                    navigate("/profile");
                }
            }
        } catch (error: any) {
            console.error("Login error:", error);
            toast.error("Access Denied", {
                description: error.message || "Invalid credentials. Please try again.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white font-montserrat flex flex-col">
            <Helmet>
                <title>Account Login | Zaki Design</title>
            </Helmet>

            <Header />

            <main className="flex-1 flex items-center justify-center pt-32 pb-20 px-4 bg-[#fafafa]">
                <div className="w-full max-w-md bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-neutral-100 rounded-sm overflow-hidden px-8 py-12 md:px-12">
                    <div className="flex justify-center mb-8">
                        <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center ring-1 ring-neutral-100 group">
                            <ShieldCheck size={32} className="text-gold" />
                        </div>
                    </div>

                    <div className="text-center mb-10">
                        <h1 className="text-2xl font-playfair font-bold text-[#111] mb-2">Member Login</h1>
                        <p className="text-neutral-500 text-[10px] font-montserrat tracking-widest uppercase">Zaki Design Global Terminal</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative group">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-neutral-50 border border-neutral-100 px-10 py-4 text-sm focus:outline-none focus:border-gold transition-all placeholder:text-neutral-300"
                                    placeholder="your@email.com"
                                    required
                                />
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-300 w-4 h-4" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Password</label>
                            <div className="relative group">
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-neutral-50 border border-neutral-100 px-10 py-4 text-sm focus:outline-none focus:border-gold transition-all placeholder:text-neutral-300"
                                    placeholder="••••••••"
                                    required
                                />
                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-300 w-4 h-4" />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-[#111] text-white py-4 rounded-sm font-bold uppercase tracking-widest text-[11px] hover:bg-gold transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group disabled:opacity-50"
                        >
                            {isLoading ? (
                                <span className="animate-pulse">Authenticating...</span>
                            ) : (
                                <>
                                    Log In <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center space-y-4">
                        <p className="text-[9px] text-neutral-400 uppercase tracking-[0.2em]">
                            Secure Connection • 256-bit Encryption
                        </p>
                        <p className="text-xs text-neutral-500">
                            Don't have an account? <Link to="/register" className="text-gold font-bold hover:underline ml-1">Register Now</Link>
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Login;
