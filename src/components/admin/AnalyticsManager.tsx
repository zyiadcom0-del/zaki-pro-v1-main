import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { Loader2, TrendingUp, Users, DollarSign, ShoppingBag } from "lucide-react";

interface AnalyticsData {
    totalRevenue: number;
    totalOrders: number;
    totalCustomers: number;
    salesData: { date: string; revenue: number }[];
}

const AnalyticsManager = () => {
    const [data, setData] = useState<AnalyticsData>({
        totalRevenue: 0,
        totalOrders: 0,
        totalCustomers: 0,
        salesData: []
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            setIsLoading(true);
            try {
                // 1. Fetch Orders for Revenue & Count
                const { data: orders, error: ordersError } = await supabase
                    .from('orders')
                    .select('total_price, created_at');

                if (ordersError) throw ordersError;

                const totalRevenue = orders.reduce((sum, order) => sum + Number(order.total_price || 0), 0);
                const totalOrders = orders.length;

                // Process sales data for chart (group by date)
                const salesMap = new Map<string, number>();
                orders.forEach(order => {
                    const date = new Date(order.created_at).toLocaleDateString();
                    const current = salesMap.get(date) || 0;
                    salesMap.set(date, current + Number(order.total_price || 0));
                });

                // Convert map to array and sort by date
                const salesData = Array.from(salesMap.entries())
                    .map(([date, revenue]) => ({ date, revenue }))
                    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                    .slice(-7); // Last 7 days for readability

                // 2. Fetch Profiles for Customer Count
                const { count, error: profilesError } = await supabase
                    .from('profiles')
                    .select('*', { count: 'exact', head: true });

                if (profilesError) throw profilesError;

                setData({
                    totalRevenue,
                    totalOrders,
                    totalCustomers: count || 0,
                    salesData
                });

            } catch (error) {
                console.error("Error loading analytics:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchAnalytics();
    }, []);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 text-gold animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500 font-inter">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-6 rounded-2xl flex items-center justify-between group hover:border-gold/30 transition-all">
                    <div>
                        <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Total Revenue</p>
                        <h3 className="text-2xl font-bold text-white group-hover:text-gold transition-colors">{data.totalRevenue.toLocaleString()} EGP</h3>
                    </div>
                    <div className="p-3 bg-white/5 rounded-full group-hover:bg-gold/10 group-hover:text-gold transition-colors">
                        <DollarSign size={24} />
                    </div>
                </div>

                <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-6 rounded-2xl flex items-center justify-between group hover:border-gold/30 transition-all">
                    <div>
                        <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Total Orders</p>
                        <h3 className="text-2xl font-bold text-white group-hover:text-gold transition-colors">{data.totalOrders}</h3>
                    </div>
                    <div className="p-3 bg-white/5 rounded-full group-hover:bg-gold/10 group-hover:text-gold transition-colors">
                        <ShoppingBag size={24} />
                    </div>
                </div>

                <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-6 rounded-2xl flex items-center justify-between group hover:border-gold/30 transition-all">
                    <div>
                        <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Total Customers</p>
                        <h3 className="text-2xl font-bold text-white group-hover:text-gold transition-colors">{data.totalCustomers}</h3>
                    </div>
                    <div className="p-3 bg-white/5 rounded-full group-hover:bg-gold/10 group-hover:text-gold transition-colors">
                        <Users size={24} />
                    </div>
                </div>
            </div>

            {/* Revenue Chart */}
            <div className="bg-black/60 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    <TrendingUp className="text-gold" size={20} />
                    Revenue Trend (Last 7 Active Days)
                </h3>

                <div className="h-[300px] w-full">
                    {data.salesData.length > 0 ? (
                        <ChartContainer config={{ revenue: { label: "Revenue", color: "hsl(var(--gold))" } }}>
                            <AreaChart data={data.salesData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--gold))" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="hsl(var(--gold))" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.1)" />
                                <XAxis
                                    dataKey="date"
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{ fill: "#666", fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{ fill: "#666", fontSize: 12 }}
                                    tickFormatter={(value) => `${value}`}
                                />
                                <Tooltip content={<ChartTooltipContent />} />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="hsl(var(--gold))"
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                />
                            </AreaChart>
                        </ChartContainer>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-neutral-500 gap-2">
                            <TrendingUp size={32} className="opacity-20" />
                            <p>No enough sales data to display chart</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AnalyticsManager;
