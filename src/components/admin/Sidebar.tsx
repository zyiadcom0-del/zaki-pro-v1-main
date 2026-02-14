import { useState } from "react";
import {
    LayoutDashboard,
    ShoppingBag,
    Package,
    Users,
    BarChart3,
    Settings,
    LogOut,
    Menu,
    X
} from "lucide-react";

interface SidebarProps {
    activeSection: string;
    setActiveSection: (section: string) => void;
    onLogout: () => void;
}

const Sidebar = ({ activeSection, setActiveSection, onLogout }: SidebarProps) => {
    const [mobileOpen, setMobileOpen] = useState(false);

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { id: 'orders', label: 'Orders', icon: <ShoppingBag size={20} /> },
        { id: 'products', label: 'Products', icon: <Package size={20} /> },
        { id: 'customers', label: 'Customer Dashboard', icon: <Users size={20} /> },
        { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
        { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
    ];

    const handleNavClick = (id: string) => {
        setActiveSection(id);
        setMobileOpen(false);
    };

    const sidebarContent = (
        <>
            {/* Logo Area */}
            <div className="p-8 border-b border-white/5 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-inter font-extrabold text-white">
                        ZAKI <span className="text-gold">ADMIN</span>
                    </h1>
                    <p className="text-[10px] text-neutral-500 uppercase tracking-widest mt-1">Management Console</p>
                </div>
                {/* Close button - only on mobile */}
                <button
                    onClick={() => setMobileOpen(false)}
                    className="md:hidden text-neutral-400 hover:text-white p-1"
                >
                    <X size={24} />
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-medium ${activeSection === item.id
                            ? 'bg-gold text-black shadow-[0_0_20px_rgba(255,215,0,0.1)]'
                            : 'text-neutral-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>

            {/* Footer / Actions — always visible */}
            <div className="p-4 border-t border-white/5 space-y-2 shrink-0">
                <a
                    href="/"
                    className="w-full flex items-center gap-4 px-4 py-3 bg-white/5 hover:bg-gold hover:text-black text-neutral-400 font-bold rounded-xl transition-all duration-300 text-sm"
                >
                    <ShoppingBag size={20} />
                    <span>View Store</span>
                </a>
                <button
                    onClick={() => {
                        onLogout();
                        setMobileOpen(false);
                    }}
                    className="w-full flex items-center gap-4 px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-all duration-300 text-sm font-medium"
                >
                    <LogOut size={20} />
                    <span>Logout System</span>
                </button>
            </div>
        </>
    );

    return (
        <>
            {/* Mobile Top Bar */}
            <div className="fixed top-0 left-0 right-0 h-16 bg-black/95 backdrop-blur-xl border-b border-white/10 z-50 flex md:hidden items-center justify-between px-6">
                <button
                    onClick={() => setMobileOpen(true)}
                    className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                    <Menu size={24} />
                </button>
                <h1 className="text-xl font-inter font-extrabold text-white">
                    ZAKI <span className="text-gold">ADMIN</span>
                </h1>
                <div className="w-10"></div>
            </div>

            {/* Mobile Sidebar Overlay */}
            {mobileOpen && (
                <div className="fixed inset-0 z-[60] md:hidden">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setMobileOpen(false)}
                    />
                    <aside className="absolute left-0 top-0 h-full w-[280px] bg-black/95 backdrop-blur-xl border-r border-white/10 flex flex-col animate-slideIn font-inter">
                        {sidebarContent}
                    </aside>
                </div>
            )}

            {/* Desktop Sidebar */}
            <aside className="fixed left-0 top-0 h-screen w-64 bg-black/90 backdrop-blur-xl border-r border-white/10 z-50 hidden md:flex flex-col font-inter">
                {sidebarContent}
            </aside>
        </>
    );
};

export default Sidebar;
