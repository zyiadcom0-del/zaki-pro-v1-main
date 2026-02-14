import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
    LayoutDashboard, Plus, Package, ShoppingBag,
    DollarSign, Users, ChevronRight, Search, Loader2
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Admin Access Configuration
const ALLOWED_EMAILS = ["marketing.agency.leader@gmail.com", "admin@zakidesign.com"];

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [orders, setOrders] = useState<any[]>([]);
    const [products, setProducts] = useState<any[]>([]);
    const [stats, setStats] = useState({
        totalSales: 0,
        totalOrders: 0,
        totalProducts: 0
    });

    // New Product Form State
    const [newProduct, setNewProduct] = useState({
        name: "",
        price: "",
        category: "men",
        description: "",
        image_url: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        checkAccess();
        fetchData();
    }, []);

    const checkAccess = async () => {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            toast.error("Please login to access admin area");
            navigate("/login");
            return;
        }

        // Check against allowed emails OR admin role
        const isAllowedEmail = user.email && ALLOWED_EMAILS.includes(user.email);
        const role = user.app_metadata?.role || user.user_metadata?.role;
        const isAdmin = role === 'admin' || sessionStorage.getItem("adminAuth") === "true";

        if (!isAllowedEmail && !isAdmin) {
            toast.error("Unauthorized Access", {
                description: "This dashboard is restricted to administrators."
            });
            navigate("/");
            return;
        }
    };

    const fetchData = async () => {
        try {
            // Fetch Orders
            const { data: ordersData, error: ordersError } = await supabase
                .from('orders')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(10);

            if (ordersError && ordersError.code !== 'PGRST116') throw ordersError;

            // Fetch Products
            const { data: productsData, error: productsError } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(5);

            if (productsError && productsError.code !== 'PGRST116') throw productsError;

            // Calculate Stats
            // Note: In a real app, use Supabase .count() or specific RPCs for totals to avoid fetching all rows
            const { count: ordersCount } = await supabase.from('orders').select('*', { count: 'exact', head: true });
            const { count: productsCount } = await supabase.from('products').select('*', { count: 'exact', head: true });

            // Calculate total sales from fetched orders (approximation for now, or use RPC)
            // For better accuracy, we'd need a sum query or fetch all
            const { data: allOrders } = await supabase.from('orders').select('total_price').eq('status', 'delivered');
            const totalRevenue = allOrders?.reduce((sum, order) => sum + (Number(order.total_price) || 0), 0) || 0;

            setOrders(ordersData || []);
            setProducts(productsData || []);
            setStats({
                totalOrders: ordersCount || 0,
                totalProducts: productsCount || 0,
                totalSales: totalRevenue
            });

        } catch (error: any) {
            console.error("Error fetching admin data:", error);
            // Don't block UI mostly, but show toast
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // 1. Validate
            if (!newProduct.name || !newProduct.price) {
                toast.error("Please fill in required fields");
                return;
            }

            // 2. Insert to Supabase
            const { error } = await supabase.from('products').insert([
                {
                    name: newProduct.name,
                    price: parseFloat(newProduct.price),
                    category: newProduct.category,
                    description: newProduct.description,
                    image: newProduct.image_url || '/placeholder.png', // Assuming 'image' column based on ProductPage props
                    // brand: 'Zaki Design' // Optional if table has it
                }
            ]);

            if (error) throw error;

            toast.success("Product Added Successfully");
            setNewProduct({ name: "", price: "", category: "men", description: "", image_url: "" });
            fetchData(); // Refresh list

        } catch (error: any) {
            console.error("Add product error:", error);
            toast.error("Failed to add product", { description: error.message });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-gold animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] text-white font-montserrat">
            <Helmet>
                <title>Admin Dashboard | Zaki Design</title>
            </Helmet>

            <div className="flex h-screen overflow-hidden">
                {/* Sidebar */}
                <aside className="hidden md:flex w-64 flex-col bg-[#0a0a0a] border-r border-white/5">
                    <div className="p-8">
                        <h1 className="text-2xl font-playfair font-black text-white">
                            ZAKI <span className="text-gold">ADMIN</span>
                        </h1>
                    </div>

                    <nav className="flex-1 px-4 space-y-2">
                        <SidebarItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
                        <SidebarItem icon={<ShoppingBag size={18} />} label="Orders" />
                        <SidebarItem icon={<Package size={18} />} label="Products" />
                        <SidebarItem icon={<Users size={18} />} label="Customers" />
                    </nav>

                    <div className="p-8 border-t border-white/5">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-black font-bold">
                                A
                            </div>
                            <div>
                                <p className="text-xs font-bold text-white">Admin User</p>
                                <p className="text-[10px] text-neutral-500">Administrator</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto">
                    {/* Header */}
                    <header className="h-20 bg-[#0a0a0a]/50 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-8 sticky top-0 z-10">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">Dashboard Overview</h2>
                        <div className="flex items-center gap-4">
                            <Button variant="outline" className="border-white/10 text-neutral-400 hover:text-white hover:bg-white/5">
                                <Search size={16} />
                            </Button>
                        </div>
                    </header>

                    <div className="p-8 space-y-8 max-w-7xl mx-auto">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard
                                title="Total Revenue"
                                value={`${stats.totalSales.toLocaleString()} EGP`}
                                icon={<DollarSign className="text-gold" />}
                            />
                            <StatCard
                                title="Orders"
                                value={stats.totalOrders}
                                icon={<ShoppingBag className="text-blue-400" />}
                            />
                            <StatCard
                                title="Products"
                                value={stats.totalProducts}
                                icon={<Package className="text-purple-400" />}
                            />
                        </div>

                        {/* Two Column Layout: Add Product & Recent Orders */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                            {/* Add Product Form */}
                            <div className="lg:col-span-1">
                                <div className="bg-[#0a0a0a] border border-white/5 rounded-xl p-6">
                                    <h3 className="text-lg font-playfair font-bold text-white mb-6 flex items-center gap-2">
                                        <Plus size={18} className="text-gold" />
                                        Add New Product
                                    </h3>

                                    <form onSubmit={handleAddProduct} className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase tracking-wider font-bold text-neutral-500">Product Name</label>
                                            <Input
                                                value={newProduct.name}
                                                onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                                                className="bg-black/50 border-white/10 focus:border-gold"
                                                placeholder="e.g. Luxury Silk Shirt"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase tracking-wider font-bold text-neutral-500">Price (EGP)</label>
                                                <Input
                                                    type="number"
                                                    value={newProduct.price}
                                                    onChange={e => setNewProduct({ ...newProduct, price: e.target.value })}
                                                    className="bg-black/50 border-white/10 focus:border-gold"
                                                    placeholder="0.00"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase tracking-wider font-bold text-neutral-500">Category</label>
                                                <select
                                                    value={newProduct.category}
                                                    onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                                                    className="w-full h-10 px-3 md:text-sm bg-black/50 border border-white/10 rounded-md focus:border-gold outline-none text-white"
                                                >
                                                    <option value="men">Men's Collection</option>
                                                    <option value="women">Women's Collection</option>
                                                    <option value="bags">Bags & Accessories</option>
                                                    <option value="shawls">Shawls</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase tracking-wider font-bold text-neutral-500">Image URL</label>
                                            <Input
                                                value={newProduct.image_url}
                                                onChange={e => setNewProduct({ ...newProduct, image_url: e.target.value })}
                                                className="bg-black/50 border-white/10 focus:border-gold"
                                                placeholder="https://..."
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase tracking-wider font-bold text-neutral-500">Description</label>
                                            <Textarea
                                                value={newProduct.description}
                                                onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                                                className="bg-black/50 border-white/10 focus:border-gold min-h-[100px]"
                                                placeholder="Product details..."
                                            />
                                        </div>

                                        <Button
                                            type="submit"
                                            className="w-full bg-gold text-black hover:bg-white font-bold tracking-widest uppercase"
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? (
                                                <Loader2 className="animate-spin w-4 h-4 mr-2" />
                                            ) : (
                                                <Plus size={16} className="mr-2" />
                                            )}
                                            Add to Catalog
                                        </Button>
                                    </form>
                                </div>
                            </div>

                            {/* Recent Orders List */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Orders */}
                                <div className="bg-[#0a0a0a] border border-white/5 rounded-xl overflow-hidden">
                                    <div className="p-6 border-b border-white/5 flex justify-between items-center">
                                        <h3 className="text-lg font-playfair font-bold text-white">Recent Orders</h3>
                                        <Button variant="ghost" size="sm" className="text-xs text-gold hover:text-white">View All</Button>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead className="bg-white/5 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                                                <tr>
                                                    <th className="px-6 py-4">Order ID</th>
                                                    <th className="px-6 py-4">Customer</th>
                                                    <th className="px-6 py-4">Status</th>
                                                    <th className="px-6 py-4 text-right">Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-white/5">
                                                {orders.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={4} className="px-6 py-8 text-center text-neutral-500 text-sm italic">
                                                            No recent orders found.
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    orders.map((order) => (
                                                        <tr key={order.id} className="hover:bg-white/5 transition-colors">
                                                            <td className="px-6 py-4 font-mono text-xs text-gold">#{order.id.slice(0, 8)}</td>
                                                            <td className="px-6 py-4 text-sm font-medium">{order.full_name || 'Guest'}</td>
                                                            <td className="px-6 py-4">
                                                                <StatusBadge status={order.status} />
                                                            </td>
                                                            <td className="px-6 py-4 text-right text-sm font-bold">
                                                                {Number(order.total_price).toLocaleString()} EGP
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Recent Added Products Preview (Optional, to show it works) */}
                                <div className="bg-[#0a0a0a] border border-white/5 rounded-xl overflow-hidden p-6">
                                    <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-4">LATEST ADDITIONS</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {products.map(p => (
                                            <div key={p.id} className="flex items-center gap-4 bg-white/5 p-3 rounded-lg border border-white/5">
                                                <div className="w-12 h-12 bg-neutral-800 rounded bg-cover bg-center" style={{ backgroundImage: `url(${p.image})` }}></div>
                                                <div>
                                                    <p className="text-sm font-bold text-white line-clamp-1">{p.name}</p>
                                                    <p className="text-xs text-gold font-mono">{p.price} EGP</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

const SidebarItem = ({ icon, label, active = false }: { icon: any, label: string, active?: boolean }) => (
    <div className={`
        flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-300
        ${active ? 'bg-gold text-black font-bold' : 'text-neutral-400 hover:text-white hover:bg-white/5'}
    `}>
        {icon}
        <span className="text-sm tracking-wide">{label}</span>
    </div>
);

const StatCard = ({ title, value, icon }: { title: string, value: string | number, icon: any }) => (
    <div className="bg-[#0a0a0a] p-6 rounded-xl border border-white/5 flex items-start justify-between group hover:border-gold/30 transition-all">
        <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-1">{title}</p>
            <h3 className="text-3xl font-playfair font-black text-white">{value}</h3>
        </div>
        <div className="p-3 bg-white/5 rounded-lg text-neutral-400 group-hover:scale-110 transition-transform">
            {icon}
        </div>
    </div>
);

const StatusBadge = ({ status }: { status: string }) => {
    const styles: Record<string, string> = {
        pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
        delivered: "bg-green-500/10 text-green-500 border-green-500/20",
        shipped: "bg-blue-500/10 text-blue-500 border-blue-500/20",
        cancelled: "bg-red-500/10 text-red-500 border-red-500/20",
    };
    return (
        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border ${styles[status] || styles.pending}`}>
            {status}
        </span>
    );
};

export default AdminDashboard;
