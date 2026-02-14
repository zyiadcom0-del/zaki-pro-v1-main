import { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useReactToPrint } from "react-to-print";
import { Clock, CheckCircle2, XCircle, Search, Filter, ShoppingBag, Phone, MapPin, MessageCircle, Printer } from "lucide-react";
import { OrderInvoice, Order as InvoiceOrder } from "./OrderInvoice";

// Use the interface from OrderInvoice to ensure compatibility
interface Order extends InvoiceOrder { }

const OrdersManager = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    // Printing logic
    const [printOrder, setPrintOrder] = useState<Order | null>(null);
    const invoiceRef = useRef<HTMLDivElement>(null);
    const handlePrint = useReactToPrint({
        contentRef: invoiceRef,
        documentTitle: printOrder ? `Invoice-${printOrder.id}` : "Invoice",
        onAfterPrint: () => setPrintOrder(null),
    });

    // Trigger print when printOrder is set
    useEffect(() => {
        if (printOrder) {
            handlePrint();
        }
    }, [printOrder]);

    const handlePrintClick = (order: Order) => {
        setPrintOrder(order);
    };

    const fetchOrders = async () => {
        setIsLoading(true);
        // We use select(*, order_items(*)) if we had defined the relation in TS types, 
        // to simplify we fetch basic order details first.
        const { data, error } = await supabase
            .from('orders')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            toast.error("Failed to load orders", { description: error.message });
        } else {
            setOrders((data as any) || []);
        }
        setIsLoading(false);
    };

    useEffect(() => {
        fetchOrders();

        // Real-time subscription for NEW orders
        const channel = supabase
            .channel('public:orders')
            .on(
                'postgres_changes',
                { event: 'INSERT', schema: 'public', table: 'orders' },
                (payload) => {
                    toast("New Order Received!", {
                        description: `Order #${payload.new.id.slice(0, 8)} placed just now.`,
                        action: { label: "View", onClick: () => fetchOrders() }
                    });
                    fetchOrders(); // Refresh status
                }
            )
            .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, fetchOrders)
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const updateStatus = async (id: string, newStatus: string) => {
        const { error } = await supabase
            .from('orders')
            .update({ status: newStatus })
            .eq('id', id);

        if (error) {
            toast.error("Status update failed", { description: error.message });
        } else {
            toast.success(`Order status updated to ${newStatus}`);
        }
    };

    const handleWhatsApp = (order: Order) => {
        // Format phone number: remove non-digits, ensure country code if Egyptian (mostly +20)
        let phone = order.phone.replace(/\D/g, '');
        if (phone.startsWith('01')) {
            phone = '2' + phone;
        }

        const message = `Hello ${order.full_name}, this is Zaki Style Elevate. We’ve received your order #${order.id.slice(0, 8)}!
Total: ${order.total_price} EGP.
Please confirm your address: ${order.address}.
Thank you for choosing us!`;

        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'delivered':
                return <span className="flex items-center gap-1 text-green-500 bg-green-500/10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase"><CheckCircle2 size={12} /> Delivered</span>;
            case 'cancelled':
                return <span className="flex items-center gap-1 text-red-500 bg-red-500/10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase"><XCircle size={12} /> Cancelled</span>;
            case 'shipped':
                return <span className="flex items-center gap-1 text-blue-500 bg-blue-500/10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase"><Clock size={12} /> Shipped</span>;
            default:
                return <span className="flex items-center gap-1 text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase"><Clock size={12} /> Processing</span>;
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch =
            order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.phone?.includes(searchQuery);

        const matchesFilter = statusFilter === 'all' || order.status === statusFilter;

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="space-y-8 font-inter">
            {/* Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-[#111] p-4 rounded-xl border border-white/5 sticky top-0 z-10 backdrop-blur-md">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
                    <input
                        type="text"
                        placeholder="Search orders..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-black border border-white/10 rounded-lg text-white text-sm focus:border-gold focus:outline-none transition-colors"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Filter size={16} className="text-gold" />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-black border border-white/10 text-white text-sm rounded-lg px-4 py-2 focus:border-gold outline-none cursor-pointer"
                    >
                        <option value="all">All Statuses</option>
                        <option value="pending">Pending</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
            </div>

            {/* Orders Grid (Cards instead of Table for details) */}
            <div className="grid grid-cols-1 gap-6">
                {isLoading ? (
                    <div className="text-center py-20 text-neutral-500">Loading orders...</div>
                ) : filteredOrders.length === 0 ? (
                    <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-20 text-center flex flex-col items-center gap-4 text-neutral-500">
                        <ShoppingBag size={48} className="opacity-20" />
                        <p>No orders found.</p>
                    </div>
                ) : (
                    filteredOrders.map((order) => (
                        <div key={order.id} className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-gold/30 transition-all flex flex-col md:flex-row gap-6 animate-in fade-in duration-300">
                            {/* Left: Info */}
                            <div className="flex-1 space-y-4">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <span className="text-xs font-mono text-gold px-2 py-0.5 bg-gold/10 rounded">#{order.id.slice(0, 8)}</span>
                                            {getStatusBadge(order.status)}
                                            <span className="text-[10px] text-neutral-500 uppercase font-bold">{new Date(order.created_at).toLocaleString()}</span>
                                        </div>
                                        <h3 className="text-lg font-bold text-white">{order.full_name}</h3>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-neutral-400">
                                    <div className="flex items-center gap-2">
                                        <Phone size={14} className="text-gold" />
                                        <span>{order.phone}</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <MapPin size={14} className="text-gold mt-0.5" />
                                        <span className="line-clamp-2">{order.address}</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-white/5 flex gap-3">
                                    <button
                                        onClick={() => handleWhatsApp(order)}
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 rounded-lg text-sm font-bold transition-colors"
                                    >
                                        <MessageCircle size={16} /> WhatsApp
                                    </button>
                                    <button
                                        onClick={() => handlePrintClick(order)}
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 text-white hover:bg-white/10 rounded-lg text-sm font-bold transition-colors"
                                    >
                                        <Printer size={16} /> Invoice
                                    </button>
                                </div>
                            </div>

                            {/* Right: Actions & Total */}
                            <div className="w-full md:w-64 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6 flex flex-col justify-between gap-4">
                                <div>
                                    <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-2 block">Update Status</label>
                                    <select
                                        value={order.status}
                                        onChange={(e) => updateStatus(order.id, e.target.value)}
                                        className="w-full bg-black border border-white/10 text-white text-sm rounded-lg px-3 py-2 outline-none focus:border-gold cursor-pointer"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </div>

                                <div className="bg-white/5 p-4 rounded-xl text-center">
                                    <p className="text-xs text-neutral-500 uppercase tracking-widest font-bold mb-1">Total Amount</p>
                                    <p className="text-2xl font-black text-white">{order.total_price} <span className="text-sm font-normal text-gold">EGP</span></p>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Hidden Printable Invoice */}
            <div style={{ display: "none" }}>
                <OrderInvoice ref={invoiceRef} order={printOrder} />
            </div>
        </div>
    );
};

export default OrdersManager;
