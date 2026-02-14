import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone, MessageCircle } from "lucide-react";

// Social Links Config
const SOCIAL_LINKS = [
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/zaaki.eg?igsh=YWljcHQ3Z2x1cmw="
  },
  {
    name: "Facebook",
    icon: Facebook,
    href: "https://www.facebook.com/share/1GC7EVuXzP/"
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    href: "https://wa.me/201018085968",
    color: "hover:text-green-500"
  }
];

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] text-white border-t border-white/5" aria-label="Site footer">
      {/* Founder Section */}
      <section className="border-b border-white/5 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24 transition-all duration-700 ease-in-out">

            {/* Image with subtle hover zoom */}
            <div className="relative shrink-0 group perspective-1000">
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl transition-all duration-700 ease-out group-hover:-translate-y-2 group-hover:border-gold/50">
                <img
                  src="/images_zaki/zaki.jpeg"
                  alt="Zaki Design Founder"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-out"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="max-w-xl space-y-8 text-center md:text-left">
              <div className="space-y-4">
                <span className="inline-block py-1 px-3 border border-gold/30 text-gold text-[9px] tracking-[0.3em] uppercase font-montserrat font-bold rounded-full">
                  Since 2026
                </span>
                <h3 className="text-4xl md:text-5xl font-playfair font-bold tracking-tight leading-tighter">
                  The Vision of <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">Zaki Design</span>
                </h3>
              </div>
              <p className="text-white/60 text-base md:text-lg leading-relaxed font-montserrat font-light italic border-l-2 border-gold/20 pl-6">
                "We don't just create fashion; we craft identity. Our mission is to combine technical
                excellence of premium materials with a global aesthetic that transcends boundaries."
              </p>
              <div className="pt-4">
                <p className="text-lg font-playfair font-bold tracking-wide text-white">
                  Zaki Design Founder
                </p>
                <p className="text-gold/80 text-[10px] uppercase tracking-[0.2em] font-montserrat font-bold mt-1">
                  Head of Creative Direction
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Grid */}
      <div className="container mx-auto px-4 md:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="space-y-8">
            <Link to="/" className="inline-block">
              <img
                src="/images_zaki/logo1.png"
                alt="Zaki Design"
                className="h-10 md:h-12 brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-white/40 text-[13px] leading-relaxed max-w-xs font-montserrat font-medium">
              Global luxury standards in technical apparel and premium cotton
              essentials. Proudly crafted for the modern individual.
            </p>
            <div className="flex gap-6">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-white/40 hover:text-white transition-all duration-300 transform hover:scale-110 ${social.color || ''}`}
                  aria-label={`Follow us on ${social.name}`}
                >
                  <social.icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div className="space-y-8">
            <h4 className="text-gold text-[10px] tracking-[0.25em] uppercase font-montserrat font-bold border-b border-white/5 pb-4 inline-block">
              Collections
            </h4>
            <ul className="space-y-4">
              {[
                { label: "Men's Collection", href: "/men" },
                { label: "Women's Collection", href: "/women" },
                { label: "Technical Bags", href: "/bags" },
                { label: "Shawls & Wraps", href: "/shawls" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="group flex items-center gap-2 text-white/50 text-[11px] tracking-[0.15em] uppercase font-montserrat font-bold hover:text-white transition-colors duration-300"
                  >
                    <span className="w-0 overflow-hidden group-hover:w-2 transition-all duration-300 text-gold">•</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h4 className="text-gold text-[10px] tracking-[0.25em] uppercase font-montserrat font-bold border-b border-white/5 pb-4 inline-block">
              Client Services
            </h4>
            <ul className="space-y-5">
              {[
                { icon: MapPin, text: "South Sinai, Egypt" },
                { icon: Phone, text: "+20 10 18085968", href: "tel:+201018085968" },
                { icon: MessageCircle, text: "WhatsApp Support", href: "https://wa.me/201018085968" },
                { icon: Mail, text: "care@zakidesign.global", href: "mailto:care@zakidesign.global" },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-white/50 group">
                  <item.icon size={16} className="text-gold/70 shrink-0 mt-0.5 group-hover:text-gold transition-colors" />
                  {item.href ? (
                    <a href={item.href} className="text-[11px] tracking-[0.1em] uppercase font-montserrat font-semibold hover:text-white transition-colors">
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-[11px] tracking-[0.1em] uppercase font-montserrat font-semibold">
                      {item.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <h4 className="text-gold text-[10px] tracking-[0.25em] uppercase font-montserrat font-bold border-b border-white/5 pb-4 inline-block">
              The Newsletter
            </h4>
            <p className="text-white/40 text-[11px] tracking-[0.1em] font-montserrat font-medium leading-relaxed">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="relative group" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent border-b border-white/20 py-4 text-sm font-montserrat font-medium outline-none focus:border-gold transition-colors tracking-wide placeholder:text-white/20 text-white"
              />
              <button
                type="submit"
                className="absolute right-0 bottom-4 text-gold text-[10px] tracking-[0.25em] uppercase font-montserrat font-bold hover:text-white transition-colors"
                aria-label="Subscribe"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-[10px] tracking-[0.25em] uppercase font-montserrat font-bold">
            © 2026 Zaki Design™ — All Rights Reserved
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service", "Shipment Guide"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/30 text-[9px] tracking-[0.2em] uppercase font-montserrat font-bold hover:text-gold transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
