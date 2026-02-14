import { useState, useEffect } from 'react';
import { supabase } from "@/integrations/supabase/client";
import { DollarSign, ShoppingBag, Package, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

const StatsGrid = () => {
    const [stats, setStats] = useState({
        totalSales: 0,
        totalOrders: 0,
        activeProducts: 0,
        lowStock: 0
    });
    const [isLoading, setIsLoading] = useState(true);

    const fetchStats = async () => {
        setIsLoading(true);
        try {
            // Orders Stats
            const { data: orders } = await supabase.from('orders').select('*');
            const totalOrders = orders?.length || 0;
            const totalSales = orders
                ?.filter(o => o.status === 'delivered')
                .reduce((acc, curr) => acc + (Number(curr.total_price) || 0), 0) || 0;

            // Products Stats
            const { data: products } = await supabase.from('products').select('*');
            const activeProducts = products?.length || 0;
            const lowStock = products?.filter((p: any) => (p.stock_quantity || 0) < 5).length || 0;

            setStats({ totalSales, totalOrders, activeProducts, lowStock });
        } catch (error) {
            console.error("Error fetching stats:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();

        // Subscribe to changes
        const ordersChannel = supabase.channel('stats-orders')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, fetchStats)
            .subscribe();

        const productsChannel = supabase.channel('stats-products')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, fetchStats)
            .subscribe();

        return () => {
            supabase.removeChannel(ordersChannel);
            supabase.removeChannel(productsChannel);
        };
    }, []);

    const cards = [
        {
            title: "Total Sales",
            value: `${stats.totalSales.toLocaleString()} EGP`,
            icon: <DollarSign size={24} />,
            color: "text-green-500",
            border: "border-green-500/50",
            bg: "bg-green-500/10"
        },
        {
            title: "Total Orders",
            value: stats.totalOrders,
            icon: <ShoppingBag size={24} />,
            color: "text-blue-500",
            border: "border-blue-500/50",
            bg: "bg-blue-500/10"
        },
        {
            title: "Active Products",
            value: stats.activeProducts,
            icon: <Package size={24} />,
            color: "text-purple-500",
            border: "border-purple-500/50",
            bg: "bg-purple-500/10"
        },
        {
            title: "Low Stock Alerts",
            value: stats.lowStock,
            icon: <AlertTriangle size={24} />,
            color: "text-red-500",
            border: "border-red-500/50",
            bg: "bg-red-500/10"
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 font-inter">
            {cards.map((card, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-black/40 backdrop-blur-lg border border-white/10 p-6 rounded-2xl relative overflow-hidden group hover:border-gold/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,215,0,0.05)]`}
                >
                    <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${card.color}`}>
                        {card.icon}
                    </div>
                    <div className="relative z-10 flex flex-col justify-between h-full">
                        <div>
                            <p className="text-[10px] font-extrabold text-neutral-400 uppercase tracking-widest mb-2">{card.title}</p>
                            <h3 className="text-2xl font-semibold text-white">{isLoading ? "..." : card.value}</h3>
                        </div>
                        <div className={`w-8 h-1 mt-4 rounded-full ${card.color.replace('text-', 'bg-')}`}></div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default StatsGrid;
