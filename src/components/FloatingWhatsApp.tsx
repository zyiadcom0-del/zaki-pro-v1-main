import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

const WHATSAPP_NUMBER = "201018085968";
const WHATSAPP_MESSAGE = "Hello Zaki Design, I'd like to know more about your products!";

const FloatingWhatsApp = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);
    const [isPulsing, setIsPulsing] = useState(true);

    useEffect(() => {
        // Show button after a short delay for a smooth entrance
        const timer = setTimeout(() => setIsVisible(true), 1500);
        // Show tooltip after 4 seconds
        const tooltipTimer = setTimeout(() => setShowTooltip(true), 4000);
        // Hide tooltip after 10 seconds
        const hideTooltipTimer = setTimeout(() => setShowTooltip(false), 10000);

        return () => {
            clearTimeout(timer);
            clearTimeout(tooltipTimer);
            clearTimeout(hideTooltipTimer);
        };
    }, []);

    const handleClick = () => {
        setIsPulsing(false);
        setShowTooltip(false);
        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
            "_blank"
        );
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex items-end gap-3">
            {/* Tooltip */}
            {showTooltip && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500 bg-white text-gray-800 px-4 py-3 rounded-xl shadow-2xl border border-gray-100 max-w-[220px] relative mb-2">
                    <button
                        onClick={() => setShowTooltip(false)}
                        className="absolute -top-2 -right-2 bg-gray-100 rounded-full p-0.5 hover:bg-gray-200 transition-colors"
                    >
                        <X size={12} className="text-gray-500" />
                    </button>
                    <p className="text-xs font-semibold leading-relaxed">
                        👋 Need help? Chat with us on WhatsApp!
                    </p>
                    {/* Triangle pointer */}
                    <div className="absolute right-0 bottom-4 translate-x-1/2 w-3 h-3 bg-white border-r border-b border-gray-100 rotate-[-45deg]"></div>
                </div>
            )}

            {/* WhatsApp Button */}
            <button
                onClick={handleClick}
                aria-label="Chat on WhatsApp"
                className="group relative"
            >
                {/* Pulse ring animation */}
                {isPulsing && (
                    <>
                        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>
                        <span className="absolute inset-[-4px] rounded-full bg-[#25D366] animate-pulse opacity-10"></span>
                    </>
                )}

                {/* Main button */}
                <div className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl shadow-[#25D366]/30 hover:shadow-2xl hover:shadow-[#25D366]/40 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer">
                    {/* WhatsApp SVG Icon */}
                    <svg
                        viewBox="0 0 24 24"
                        width="28"
                        height="28"
                        fill="white"
                    >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                </div>
            </button>
        </div>
    );
};

export default FloatingWhatsApp;
