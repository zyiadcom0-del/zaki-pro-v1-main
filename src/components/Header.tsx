import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, Gift, User, LogOut } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { supabase } from "@/integrations/supabase/client";
import CartDrawer from "./CartDrawer";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Men", href: "/men" },
  { label: "Women", href: "/women" },
  { label: "Shawls", href: "/shawls" },
  { label: "Our Stores", href: "/stores" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [session, setSession] = useState<any>(null);
  const { cart } = useCart();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setCartOpen(false);
  }, [location]);

  useEffect(() => {
    // track auth state
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollTop = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (scrollTop / height) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      <header
        className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500"
        style={{ maxWidth: "100vw" }}
      >
        {/* ── Marquee Announcement Bar ── */}
        <div className="bg-[#111] border-b border-white/5 overflow-hidden">
          <div className="h-9 flex items-center relative overflow-hidden">
            <div className="animate-marquee whitespace-nowrap flex items-center gap-16">
              <span className="text-[10px] md:text-[11px] text-white/80 tracking-[0.2em] uppercase font-montserrat font-semibold">
                Free Shipping on Orders Above 4,000 L.E
              </span>
              <span className="text-[10px] md:text-[11px] text-gold tracking-[0.2em] uppercase font-montserrat font-bold">
                • New Winter Collection 2026 •
              </span>
              <span className="text-[10px] md:text-[11px] text-white/80 tracking-[0.2em] uppercase font-montserrat font-semibold">
                International Luxury Standards
              </span>
              <span className="text-[10px] md:text-[11px] text-gold tracking-[0.2em] uppercase font-montserrat font-bold">
                • Zaki Design •
              </span>
              {/* Duplicate for seamless loop */}
              <span className="text-[10px] md:text-[11px] text-white/80 tracking-[0.2em] uppercase font-montserrat font-semibold">
                Free Shipping on Orders Above 4,000 L.E
              </span>
              <span className="text-[10px] md:text-[11px] text-gold tracking-[0.2em] uppercase font-montserrat font-bold">
                • New Winter Collection 2026 •
              </span>
              <span className="text-[10px] md:text-[11px] text-white/80 tracking-[0.2em] uppercase font-montserrat font-semibold">
                International Luxury Standards
              </span>
              <span className="text-[10px] md:text-[11px] text-gold tracking-[0.2em] uppercase font-montserrat font-bold">
                • Zaki Design •
              </span>
            </div>
          </div>
        </div>

        {/* ── Main Navigation ── */}
        <nav
          className={`transition-all duration-500 ${scrolled
            ? "bg-[#0a0a0a]/90 backdrop-blur-xl shadow-2xl border-b border-white/5 py-1"
            : "bg-[#0a0a0a]"
            }`}
        >
          <div className="container mx-auto px-4 md:px-8">
            <div className="h-[56px] md:h-[72px] flex items-center justify-between">
              {/* LEFT — Mobile hamburger */}
              <button
                className="md:hidden text-white/80 hover:text-gold transition-colors p-1"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={24} strokeWidth={1.5} />
              </button>

              {/* LEFT — Logo (desktop) / CENTER — Logo (mobile via absolute) */}
              <Link
                to="/"
                className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 md:mr-8 lg:mr-12 hover:opacity-80 transition-opacity"
              >
                <img
                  src="/images_zaki/logo1.png"
                  alt="Zaki Design"
                  className="h-9 md:h-12 lg:h-14 brightness-0 invert"
                />
              </Link>

              {/* CENTER — Desktop nav links */}
              <ul className="hidden md:flex items-center gap-6 lg:gap-8 flex-1">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className={`relative text-[11px] lg:text-[12px] tracking-[0.18em] uppercase font-montserrat font-bold transition-colors duration-300 py-5 block group ${isActive(link.href)
                        ? "text-gold"
                        : "text-white/70 hover:text-white"
                        }`}
                    >
                      {link.label}
                      <span
                        className={`absolute bottom-3 left-0 h-[2px] bg-gold rounded-full transition-all duration-500 ease-out ${isActive(link.href)
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                          }`}
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              {/* RIGHT — Actions */}
              <div className="flex items-center gap-4 md:gap-6">
                {/* Account Icon */}
                <Link
                  to={session ? "/profile" : "/login"}
                  className={`flex items-center justify-center transition-all duration-300 transform hover:scale-105 ${session ? "text-gold" : "text-white/70 hover:text-gold"}`}
                  aria-label="Account"
                >
                  <User size={20} strokeWidth={1.5} />
                </Link>

                {/* Gift Card Icon */}
                <Link
                  to="/gift-card"
                  className="hidden md:flex items-center justify-center text-white/70 hover:text-gold transition-all duration-300 transform hover:scale-105"
                  aria-label="Gift Cards"
                >
                  <Gift size={20} strokeWidth={1.5} />
                </Link>

                {/* Cart Icon */}
                <button
                  onClick={() => setCartOpen(true)}
                  className="relative flex items-center justify-center w-10 h-10 text-white/70 hover:text-gold transition-colors duration-300 group"
                  aria-label="Shopping bag"
                >
                  <ShoppingBag size={22} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
                  {totalItems > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-gold text-black text-[9px] font-black w-[18px] h-[18px] rounded-full flex items-center justify-center leading-none shadow-lg animate-pulse">
                      {totalItems}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)}>
          <div
            className="absolute top-0 left-0 w-[280px] h-full bg-[#0a0a0a] flex flex-col animate-slideIn shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <div className="h-[56px] flex items-center justify-between px-5 border-b border-white/5 bg-[#111]">
              <img
                src="/images_zaki/logo1.png"
                alt="Zaki Design"
                className="h-7 brightness-0 invert"
              />
              <button
                onClick={() => setMobileOpen(false)}
                className="text-white/60 hover:text-gold transition-colors p-1"
                aria-label="Close menu"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto py-6 px-5">
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-4 border-b border-white/5 text-[13px] font-montserrat font-bold uppercase tracking-[0.15em] transition-all duration-300 ${isActive(link.href)
                        ? "text-gold pl-2 border-gold/30"
                        : "text-white/70 hover:text-white hover:pl-2"
                        }`}
                    >
                      {link.label}
                      <span className="text-white/10 text-lg">›</span>
                    </Link>
                  </li>
                ))}

                {/* Account / Login Mobile */}
                <li className="pt-4 mt-2">
                  <Link
                    to={session ? "/profile" : "/login"}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 border-b border-white/5 text-[13px] font-montserrat font-bold uppercase tracking-[0.15em] text-gold"
                  >
                    {session ? "My Account" : "Login / Register"}
                    <User size={16} />
                  </Link>
                </li>

                {/* Mobile Extra Links */}
                <li className="mt-4 pt-4 border-t border-white/10">
                  <Link
                    to="/gift-card"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 text-white/50 text-xs font-montserrat font-semibold uppercase tracking-widest hover:text-gold transition-colors py-2"
                  >
                    <Gift size={16} />
                    Gift Cards
                  </Link>
                </li>

                {session && (
                  <li className="mt-2">
                    <button
                      onClick={async () => {
                        await supabase.auth.signOut();
                        setMobileOpen(false);
                      }}
                      className="flex items-center gap-3 text-red-500/70 text-xs font-montserrat font-semibold uppercase tracking-widest hover:text-red-500 transition-colors py-2"
                    >
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </li>
                )}
              </ul>
            </nav>

            {/* Footer */}
            <div className="px-5 py-6 border-t border-white/5 bg-[#050505]">
              <p className="text-[9px] text-white/20 tracking-[0.15em] uppercase font-montserrat">
                © 2026 Zaki Design
              </p>
            </div>
          </div>
        </div>
      )}

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Header;
