import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { User, LogOut, Package, MapPin, Loader2, Calendar, ChevronRight, XCircle, Edit, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { Helmet } from "react-helmet-async";

interface Profile {
    full_name: string | null;
    avatar_url: string | null;
    email?: string;
}

interface Order {
    id: string;
    created_at: string;
    status: string;
    total_price: number;
    order_items: any[];
}

// ─── Address Types & Helpers ──────────────────────────────────

const EgyptianGovernorates = [
    "Alexandria", "Aswan", "Asyut", "Beheira", "Beni Suef", "Cairo", "Dakahlia",
    "Damietta", "Faiyum", "Gharbia", "Giza", "Helwan", "Ismailia", "Kafr el-Sheikh",
    "Luxor", "Matrouh", "Minya", "Monufia", "New Valley", "North Sinai", "Port Said",
    "Qalyubia", "Qena", "Red Sea", "Sharqia", "Sohag", "South Sinai", "Suez"
];

interface SavedAddress {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    governorate: string;
    postalCode: string;
}

const STORAGE_KEY = "zaki_saved_address";

const loadAddress = (): SavedAddress | null => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : null;
    } catch {
        return null;
    }
};

const persistAddress = (addr: SavedAddress) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(addr));
};

// ─── Address Sidebar with Modal ───────────────────────────────

const AddressSidebar = ({ orders }: { orders: any[] }) => {
    const [showModal, setShowModal] = useState(false);
    const [saved, setSaved] = useState<SavedAddress | null>(loadAddress);

    // Auto-populate from latest order if no saved address
    useEffect(() => {
        if (!saved && orders.length > 0) {
            const latest = orders[0] as any;
            if (latest.address || latest.phone) {
                const autoAddr: SavedAddress = {
                    fullName: latest.full_name || "",
                    phone: latest.phone || "",
                    address: latest.address?.split(",")[0]?.trim() || "",
                    city: latest.city || "",
                    governorate: latest.address?.split(",")[1]?.trim() || "Cairo",
                    postalCode: "",
                };
                setSaved(autoAddr);
                persistAddress(autoAddr);
            }
        }
    }, [orders, saved]);

    const [form, setForm] = useState<SavedAddress>(
        saved || { fullName: "", phone: "", address: "", city: "", governorate: "Cairo", postalCode: "" }
    );

    const openModal = () => {
        setForm(saved || { fullName: "", phone: "", address: "", city: "", governorate: "Cairo", postalCode: "" });
        setShowModal(true);
    };

    const handleSave = () => {
        if (!form.fullName || !form.phone || !form.address || !form.governorate) {
            toast.error("Please fill in all required fields");
            return;
        }
        persistAddress(form);
        setSaved(form);
        setShowModal(false);
        toast.success("Address saved successfully! ✅");
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6 border-b border-black/5 pb-4">
                <MapPin className="text-gold" size={24} />
                <h2 className="text-2xl font-playfair font-bold text-[#111]">Delivery Address</h2>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-8 shadow-sm">
                {saved ? (
                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="bg-gold/10 p-3 rounded-full">
                                <MapPin size={20} className="text-gold" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-gray-900 mb-1">{saved.fullName}</p>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    {saved.address}
                                    {saved.city && <>, {saved.city}</>}
                                    <br />
                                    {saved.governorate}, Egypt
                                    {saved.postalCode && <> — {saved.postalCode}</>}
                                </p>
                                <p className="text-sm text-gray-400 mt-1">{saved.phone}</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <MapPin className="mx-auto h-10 w-10 text-gray-200 mb-3" />
                        <p className="text-gray-400 text-sm font-medium">No address saved yet.</p>
                        <p className="text-gray-300 text-xs mt-1">Add your delivery address for faster checkout.</p>
                    </div>
                )}

                <button
                    onClick={openModal}
                    className="w-full mt-6 py-3 border border-gray-200 text-gray-900 text-xs font-bold uppercase tracking-widest hover:border-black hover:bg-black hover:text-white transition-all rounded-lg"
                >
                    {saved ? "Edit Address" : "Add Address"}
                </button>
            </div>

            {/* WhatsApp Support */}
            <a
                href="https://wa.me/201018085968?text=Hello%20Zaki%20Design%2C%20I%20need%20help%20with%20my%20order"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-[#111] rounded-xl p-8 text-white relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-all duration-300"
            >
                <div className="absolute inset-0 bg-gold/10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                <div className="relative z-10">
                    <h3 className="text-xl font-playfair font-bold mb-2">Need Assistance?</h3>
                    <p className="text-white/60 text-sm mb-6">Contact our luxury concierge for personalized support with your orders.</p>
                    <div className="flex items-center gap-2 text-gold text-sm font-bold uppercase tracking-widest">
                        Contact Support <ChevronRight size={16} />
                    </div>
                </div>
            </a>

            {/* ── Address Modal ── */}
            {showModal && (
                <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />

                    {/* Modal */}
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-300">
                        {/* Header */}
                        <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-6 rounded-t-2xl z-10">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-bold text-[#111]">
                                        {saved ? "Edit Address" : "Add New Address"}
                                    </h3>
                                    <p className="text-xs text-gray-400 mt-1">Your delivery address for future orders</p>
                                </div>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-all"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="px-8 py-6 space-y-5">
                            {/* Full Name */}
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Full Name *</label>
                                <input
                                    type="text"
                                    value={form.fullName}
                                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                                    placeholder="e.g. Ahmed Mohamed"
                                    className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-sm font-medium outline-none focus:border-black transition-all bg-gray-50 focus:bg-white"
                                />
                            </div>

                            {/* Phone */}
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Phone Number *</label>
                                <input
                                    type="tel"
                                    value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    placeholder="e.g. 01012345678"
                                    className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-sm font-medium outline-none focus:border-black transition-all bg-gray-50 focus:bg-white"
                                />
                            </div>

                            {/* Address */}
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Street Address *</label>
                                <input
                                    type="text"
                                    value={form.address}
                                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                                    placeholder="e.g. 15 El-Nile Street, Apt 3B"
                                    className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-sm font-medium outline-none focus:border-black transition-all bg-gray-50 focus:bg-white"
                                />
                            </div>

                            {/* City & Governorate Row */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">City / Area</label>
                                    <input
                                        type="text"
                                        value={form.city}
                                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                                        placeholder="e.g. New Cairo"
                                        className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-sm font-medium outline-none focus:border-black transition-all bg-gray-50 focus:bg-white"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Governorate *</label>
                                    <select
                                        value={form.governorate}
                                        onChange={(e) => setForm({ ...form, governorate: e.target.value })}
                                        className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-sm font-medium outline-none focus:border-black transition-all bg-gray-50 focus:bg-white appearance-none"
                                    >
                                        {EgyptianGovernorates.map(gov => (
                                            <option key={gov} value={gov}>{gov}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Postal Code */}
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Postal Code (optional)</label>
                                <input
                                    type="text"
                                    value={form.postalCode}
                                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                                    placeholder="e.g. 11835"
                                    className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-sm font-medium outline-none focus:border-black transition-all bg-gray-50 focus:bg-white"
                                />
                            </div>
                        </div>

                        {/* Footer Buttons */}
                        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-8 py-5 rounded-b-2xl flex gap-3">
                            <button
                                onClick={() => setShowModal(false)}
                                className="flex-1 py-3.5 border border-gray-200 text-gray-600 text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-gray-50 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                className="flex-1 py-3.5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-gold transition-all shadow-lg"
                            >
                                Save Address
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// ─── Main Profile Page ────────────────────────────────────────

const ProfilePage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        const getProfile = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();

                if (!user) {
                    navigate("/login");
                    return;
                }

                const { data: profileData, error: profileError } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', user.id)
                    .single();

                if (profileError && profileError.code !== 'PGRST116') {
                    throw profileError;
                }

                const { data: ordersData, error: ordersError } = await supabase
                    .from('orders')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false });

                if (ordersError) {
                    throw ordersError;
                }

                setProfile({
                    full_name: profileData?.full_name || user.user_metadata?.full_name || "Valued Customer",
                    avatar_url: profileData?.avatar_url,
                    email: user.email
                });

                setOrders(ordersData as any || []);

            } catch (error: any) {
                toast.error("Error loading profile", {
                    description: error.message
                });
            } finally {
                setLoading(false);
            }
        };

        getProfile();
    }, [navigate]);

    const handleCancelOrder = async (orderId: string) => {
        const confirmed = window.confirm("Are you sure you want to cancel this order? This action cannot be undone.");
        if (!confirmed) return;

        try {
            const { error } = await supabase
                .from('orders')
                .update({ status: 'cancelled' })
                .eq('id', orderId);

            if (error) throw error;

            setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'cancelled' } : o));
            toast.success("Order cancelled successfully", {
                description: "Your order has been cancelled. Refund will be processed if applicable.",
            });
        } catch (error: any) {
            toast.error("Failed to cancel order", { description: error.message });
        }
    };

    const handleModifyOrder = (order: Order) => {
        const itemsList = (Array.isArray(order.order_items) ? order.order_items : []).map(
            (item: any) => `• ${item.name} (x${item.quantity})`
        ).join("\n");

        const message = `Hello Zaki Design,\n\nI would like to modify my order:\n\nOrder #${order.id.slice(0, 8)}\nTotal: ${order.total_price.toLocaleString()} EGP\n\nItems:\n${itemsList}\n\nI would like to change: `;

        window.open(
            `https://wa.me/201018085968?text=${encodeURIComponent(message)}`,
            "_blank"
        );
    };

    const handleSignOut = async () => {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
            navigate("/");
            toast.success("Signed out successfully");
        } catch (error: any) {
            toast.error("Error signing out", {
                description: error.message
            });
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex flex-col">
                <Header />
                <div className="flex-1 flex items-center justify-center">
                    <Loader2 className="h-10 w-10 animate-spin text-gold" />
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen font-sans">
            <Helmet>
                <title>My Profile | Zaki Design</title>
            </Helmet>

            <Header />

            <main className="pt-[100px] pb-20 px-4 md:px-8 max-w-7xl mx-auto">
                {/* Profile Header */}
                <div className="bg-[#111] text-white rounded-2xl p-8 mb-12 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gold rounded-full filter blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>

                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="flex items-center gap-6">
                            <div className="h-20 w-20 md:h-24 md:w-24 rounded-full bg-white/10 border-2 border-gold/50 flex items-center justify-center text-gold shadow-xl">
                                <User size={40} />
                            </div>
                            <div>
                                <h1 className="text-2xl md:text-4xl font-playfair font-bold text-white mb-2">
                                    {profile?.full_name}
                                </h1>
                                <p className="text-white/60 font-medium">{profile?.email}</p>
                                <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-gold/20 border border-gold/30 text-gold text-xs font-bold uppercase tracking-wider">
                                    V.I.P Member
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleSignOut}
                            className="group flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-red-500/20 text-white border border-white/5 hover:border-red-500/50 rounded-xl transition-all duration-300"
                        >
                            <span className="text-sm font-bold uppercase tracking-widest group-hover:text-red-400">Sign Out</span>
                            <LogOut size={18} className="text-white/60 group-hover:text-red-400" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Orders Section */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center gap-3 mb-6 border-b border-black/5 pb-4">
                            <Package className="text-gold" size={24} />
                            <h2 className="text-2xl font-playfair font-bold text-[#111]">Order History</h2>
                        </div>

                        {orders.length === 0 ? (
                            <div className="bg-gray-50 rounded-xl p-12 text-center border-2 border-dashed border-gray-200">
                                <Package className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                                <h3 className="text-lg font-bold text-gray-900 mb-2">No orders yet</h3>
                                <p className="text-gray-500 mb-6 max-w-md mx-auto">Start your collection today with our premium pieces.</p>
                                <button
                                    onClick={() => navigate("/")}
                                    className="px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-gold transition-colors"
                                >
                                    Start Shopping
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {orders.map((order) => (
                                    <div key={order.id} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group">
                                        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-sm font-bold text-gray-400">#{order.id.slice(0, 8)}</span>
                                                    <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                                        order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                                                            order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                                                'bg-yellow-50 text-yellow-700 border border-yellow-200'
                                                        }`}>
                                                        {order.status || 'Pending'}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2 text-gray-500 text-sm">
                                                    <Calendar size={14} />
                                                    {format(new Date(order.created_at), 'MMMM dd, yyyy')}
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-1">Total Amount</p>
                                                <p className="text-xl font-playfair font-bold text-[#111]">{order.total_price.toLocaleString()} EGP</p>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            {(Array.isArray(order.order_items) ? order.order_items : []).map((item: any, idx: number) => (
                                                <div key={idx} className="flex items-center justify-between py-2">
                                                    <div className="flex items-center gap-4">
                                                        <div className="h-12 w-12 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                                                            <img
                                                                src={item.image || "/placeholder.png"}
                                                                alt={item.name}
                                                                className="h-full w-full object-cover"
                                                            />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-bold text-gray-900">{item.name}</p>
                                                            <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                                        </div>
                                                    </div>
                                                    <p className="text-sm font-bold text-gray-900">{(item.price * item.quantity).toLocaleString()} EGP</p>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Action Buttons — only for pending orders */}
                                        {(order.status === 'pending' || !order.status) && (
                                            <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-gray-100">
                                                <button
                                                    onClick={() => handleModifyOrder(order)}
                                                    className="flex items-center gap-2 px-5 py-2.5 bg-gray-50 hover:bg-gold/10 border border-gray-200 hover:border-gold text-gray-700 hover:text-gold rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-300"
                                                >
                                                    <MessageCircle size={14} />
                                                    Modify Order
                                                </button>
                                                <button
                                                    onClick={() => handleCancelOrder(order.id)}
                                                    className="flex items-center gap-2 px-5 py-2.5 bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-300 text-gray-500 hover:text-red-600 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-300"
                                                >
                                                    <XCircle size={14} />
                                                    Cancel Order
                                                </button>
                                            </div>
                                        )}

                                        {order.status === 'cancelled' && (
                                            <div className="mt-5 pt-4 border-t border-red-100">
                                                <p className="text-xs text-red-400 font-medium flex items-center gap-1.5">
                                                    <XCircle size={13} /> This order has been cancelled
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Account Details Sidebar */}
                    <AddressSidebar orders={orders} />
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ProfilePage;
