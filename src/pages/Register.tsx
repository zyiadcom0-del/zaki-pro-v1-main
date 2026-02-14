
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { Helmet } from "react-helmet-async";
import { User, Mail, Lock, ArrowRight, CheckCircle2, ShieldCheck, Key, RefreshCcw } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { registerUser, verifyEmailToken, resendVerificationCode } from "@/lib/auth";

const Register = () => {
    const [step, setStep] = useState<"register" | "verify">("register");
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [verificationCode, setVerificationCode] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(0);
    const navigate = useNavigate();

    // Handle resend cooldown timer
    useEffect(() => {
        let timer: any;
        if (resendCooldown > 0) {
            timer = setInterval(() => {
                setResendCooldown((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [resendCooldown]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        setIsLoading(true);

        const result = await registerUser(formData.email, formData.password, formData.fullName);

        if (result?.success) {
            if (result.needsVerification) {
                toast.success("Account Created!", {
                    description: "A verification code has been sent to your email.",
                    duration: 6000,
                });
                setStep("verify");
                setResendCooldown(60); // 60 seconds cooldown
            } else {
                toast.success("Welcome to Zaki Design!", {
                    description: "Your account has been created successfully.",
                    duration: 4000,
                });
                navigate("/profile");
            }
        } else {
            toast.error("Registration failed", {
                description: result?.error?.message || "Please check your details and try again.",
            });
        }

        setIsLoading(false);
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!verificationCode) {
            toast.error("Please enter the verification code");
            return;
        }

        setIsLoading(true);

        const result = await verifyEmailToken(formData.email, verificationCode);

        if (result.success) {
            toast.success("Email Verified!", {
                description: "Welcome to Zaki Design. Your account is now active.",
                duration: 4000,
            });
            navigate("/profile");
        } else {
            toast.error("Verification Failed", {
                description: result.error?.message || "Invalid or expired code. Please try again.",
            });
        }

        setIsLoading(false);
    };

    const handleResendCode = async () => {
        if (resendCooldown > 0) return;

        setIsLoading(true);
        const result = await resendVerificationCode(formData.email);

        if (result.success) {
            toast.success("Code Resent", {
                description: "A new verification code has been sent to your email.",
            });
            setResendCooldown(60);
        } else {
            toast.error("Resend Failed", {
                description: result.error?.message || "Could not resend the code. Please try again later.",
            });
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-white font-montserrat flex flex-col">
            <Helmet>
                <title>{step === "register" ? "Join Zaki Design | Create Your Account" : "Verify Your Email | Zaki Design"}</title>
            </Helmet>

            <Header />

            <main className="flex-1 flex items-center justify-center pt-32 pb-20 px-4 bg-[#fafafa]">
                <div className="w-full max-w-xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-neutral-100 rounded-sm overflow-hidden flex flex-col md:flex-row min-h-[500px]">
                    {/* Left Side - Visual/Branding */}
                    <div className="hidden md:flex md:w-5/12 bg-[#111] p-10 flex-col justify-between relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-white text-3xl font-playfair font-bold leading-tight mb-4">The Zaki Circle</h2>
                            <p className="text-white/60 text-xs tracking-widest uppercase mb-8">Exclusive Benefits</p>

                            <ul className="space-y-6">
                                {[
                                    "Early access to limited drops",
                                    "Personalized style recommendations",
                                    "Order tracking & history",
                                    "Priority customer support"
                                ].map((benefit, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                                        <span className="text-white/80 text-[11px] font-medium leading-relaxed">{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="relative z-10 pt-10">
                            <p className="text-[9px] text-white/30 uppercase tracking-[0.3em]">Crafting Identity since 2026</p>
                        </div>

                        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                    </div>

                    {/* Right Side - Form */}
                    <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
                        {step === "register" ? (
                            <>
                                <div className="mb-10 text-center md:text-left">
                                    <h1 className="text-2xl md:text-3xl font-playfair font-bold text-[#111] mb-2">Create Account</h1>
                                    <p className="text-neutral-500 text-xs font-medium tracking-wide">Enter your details to join Zaki Design</p>
                                </div>

                                <form onSubmit={handleRegister} className="space-y-5">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Full Name</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                className="w-full bg-neutral-50 border border-neutral-100 px-10 py-3.5 text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-neutral-300"
                                                placeholder="John Doe"
                                                required
                                            />
                                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-300 w-4 h-4" />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Email Address</label>
                                        <div className="relative">
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full bg-neutral-50 border border-neutral-100 px-10 py-3.5 text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-neutral-300"
                                                placeholder="john@example.com"
                                                required
                                            />
                                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-300 w-4 h-4" />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Password</label>
                                        <div className="relative">
                                            <input
                                                type="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                className="w-full bg-neutral-50 border border-neutral-100 px-10 py-3.5 text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-neutral-300"
                                                placeholder="••••••••"
                                                required
                                            />
                                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-300 w-4 h-4" />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Confirm Password</label>
                                        <div className="relative">
                                            <input
                                                type="password"
                                                name="confirmPassword"
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                className="w-full bg-neutral-50 border border-neutral-100 px-10 py-3.5 text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-neutral-300"
                                                placeholder="••••••••"
                                                required
                                            />
                                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-300 w-4 h-4" />
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full bg-[#111] text-white py-4 font-bold uppercase tracking-widest text-[11px] hover:bg-gold transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50"
                                        >
                                            {isLoading ? (
                                                <span className="animate-pulse">Creating Account...</span>
                                            ) : (
                                                <>
                                                    Join Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>

                                <div className="mt-8 text-center">
                                    <p className="text-xs text-neutral-500">
                                        Already have an account?{" "}
                                        <Link to="/login" className="text-gold font-bold hover:underline ml-1">Log In</Link>
                                    </p>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="mb-10 text-center md:text-left">
                                    <div className="flex justify-center md:justify-start mb-4">
                                        <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                                            <ShieldCheck className="text-gold" size={24} />
                                        </div>
                                    </div>
                                    <h1 className="text-2xl md:text-3xl font-playfair font-bold text-[#111] mb-2">Verify Account</h1>
                                    <p className="text-neutral-500 text-xs font-medium tracking-wide">Enter the 8-digit code sent to your email</p>
                                    <p className="text-gold text-[10px] font-bold mt-1 tracking-wider">{formData.email}</p>
                                </div>

                                <form onSubmit={handleVerify} className="space-y-6">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Verification Code</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                value={verificationCode}
                                                onChange={(e) => setVerificationCode(e.target.value)}
                                                className="w-full bg-neutral-50 border border-neutral-100 px-10 py-3.5 text-lg font-bold tracking-[0.5em] text-center focus:outline-none focus:border-gold transition-colors placeholder:text-neutral-300"
                                                placeholder="00000000"
                                                maxLength={8}
                                                required
                                            />
                                            <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-300 w-4 h-4" />
                                        </div>
                                    </div>

                                    <div className="pt-2">
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full bg-[#111] text-white py-4 font-bold uppercase tracking-widest text-[11px] hover:bg-gold transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50"
                                        >
                                            {isLoading ? (
                                                <span className="animate-pulse">Verifying...</span>
                                            ) : (
                                                <>
                                                    Verify & Continue <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                                </>
                                            )}
                                        </button>

                                        <div className="mt-6 flex flex-col gap-3 items-center">
                                            <button
                                                type="button"
                                                disabled={resendCooldown > 0 || isLoading}
                                                onClick={handleResendCode}
                                                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gold hover:text-[#111] transition-colors disabled:opacity-50 disabled:text-neutral-400"
                                            >
                                                <RefreshCcw size={12} className={isLoading ? "animate-spin" : ""} />
                                                {resendCooldown > 0 ? `Resend code in ${resendCooldown}s` : "Resend Verification Code"}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setStep("register")}
                                                className="text-[10px] text-neutral-400 uppercase font-bold tracking-widest hover:text-black transition-colors"
                                            >
                                                Change details
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Register;
