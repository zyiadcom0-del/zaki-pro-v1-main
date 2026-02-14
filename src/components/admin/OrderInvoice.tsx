import React from 'react';

export interface OrderItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    brand?: string;
}

export interface Order {
    id: string;
    created_at: string;
    full_name: string;
    email: string;
    total_price: number;
    status: string;
    address: string;
    phone: string;
    customer_id?: string;
    order_items?: OrderItem[];
}

interface OrderInvoiceProps {
    order: Order | null;
}

export const OrderInvoice = React.forwardRef<HTMLDivElement, OrderInvoiceProps>(({ order }, ref) => {
    if (!order) return <div ref={ref}></div>;

    const formattedDate = new Date(order.created_at).toLocaleDateString("en-US", {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div ref={ref} className="p-8 bg-white font-sans text-black max-w-4xl mx-auto hidden-print">
            <style type="text/css" media="print">
                {`
                    @page { size: auto;  margin: 20mm; }
                    .hidden-print { display: block !important; }
                `}
            </style>

            <div className="flex justify-between items-start mb-12 border-b border-gray-200 pb-8">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-800 bg-clip-text text-transparent mb-2">
                        ZAKI STYLE ELEVATE
                    </h1>
                    <p className="text-gray-500 text-sm">Luxury Fashion & Accessories</p>
                </div>
                <div className="text-right">
                    <h2 className="text-2xl font-bold text-gray-800 mb-1">INVOICE</h2>
                    <p className="text-gray-500 font-mono">#{order.id.slice(0, 8)}</p>
                </div>
            </div>

            <div className="flex justify-between mb-12">
                <div>
                    <h3 className="text-xs font-bold uppercase track-widest text-gray-400 mb-2">Billed To</h3>
                    <p className="font-bold text-lg">{order.full_name}</p>
                    <p className="text-gray-600 max-w-[200px] text-sm leading-relaxed">{order.address}</p>
                    <p className="text-gray-600 text-sm mt-1">{order.phone}</p>
                    <p className="text-gray-600 text-sm">{order.email}</p>
                </div>
                <div className="text-right">
                    <div className="mb-4">
                        <h3 className="text-xs font-bold uppercase track-widest text-gray-400 mb-1">Date</h3>
                        <p className="font-medium">{formattedDate}</p>
                    </div>
                    <div>
                        <h3 className="text-xs font-bold uppercase track-widest text-gray-400 mb-1">Payment Method</h3>
                        <p className="font-medium">Cash on Delivery</p>
                    </div>
                </div>
            </div>

            <table className="w-full mb-12">
                <thead>
                    <tr className="border-b border-gray-200">
                        <th className="text-left py-3 font-bold text-xs uppercase text-gray-400">Item</th>
                        <th className="text-center py-3 font-bold text-xs uppercase text-gray-400">Qty</th>
                        <th className="text-right py-3 font-bold text-xs uppercase text-gray-400">Price</th>
                        <th className="text-right py-3 font-bold text-xs uppercase text-gray-400">Total</th>
                    </tr>
                </thead>
                <tbody>
                    {order.order_items?.map((item, index) => (
                        <tr key={index} className="border-b border-gray-100">
                            <td className="py-4">
                                <p className="font-bold text-gray-800">{item.name}</p>
                                {item.brand && <p className="text-xs text-gray-500">{item.brand}</p>}
                            </td>
                            <td className="text-center py-4 font-medium">{item.quantity}</td>
                            <td className="text-right py-4 font-medium">{item.price.toLocaleString()} EGP</td>
                            <td className="text-right py-4 font-bold">{(item.price * item.quantity).toLocaleString()} EGP</td>
                        </tr>
                    ))}
                    {!order.order_items?.length && (
                        <tr>
                            <td colSpan={4} className="py-8 text-center text-gray-400 italic">No items found in this order.</td>
                        </tr>
                    )}
                </tbody>
            </table>

            <div className="flex justify-end">
                <div className="w-64 space-y-3">
                    <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>{order.total_price.toLocaleString()} EGP</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span>Shipping</span>
                        <span>Included</span>
                    </div>
                    <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
                        <span className="font-bold text-lg">Total</span>
                        <span className="font-black text-2xl text-yellow-700">{order.total_price.toLocaleString()} EGP</span>
                    </div>
                </div>
            </div>

            <div className="mt-16 pt-8 border-t border-gray-100 text-center">
                <p className="text-gray-400 text-xs">Thank you for your business.</p>
                <p className="text-gray-400 text-xs mt-1">If you have any questions about this invoice, please contact us.</p>
            </div>
        </div>
    );
});

OrderInvoice.displayName = "OrderInvoice";
