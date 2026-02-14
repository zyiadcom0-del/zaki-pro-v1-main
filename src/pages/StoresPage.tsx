import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MapPin, Clock, Phone } from "lucide-react";

const stores = [
    {
        id: 1,
        name: "Sharm El Sheikh",
        location: "South Sinai",
        address: "Naama Bay, Main Boulevard, Sharm El Sheikh, South Sinai, Egypt",
        phone: "+20 69 360 1234",
        hours: "10:00 AM – 11:00 PM",
        image: "/images_zaki/woterproof-1.jpeg",
        mapUrl: "https://maps.google.com/?q=Sharm+El+Sheikh+Naama+Bay",
    },
    {
        id: 2,
        name: "Dahab — Store 1",
        location: "South Sinai",
        address: "Masbat Bay, Lighthouse Road, Dahab, South Sinai, Egypt",
        phone: "+20 69 364 5678",
        hours: "10:00 AM – 10:00 PM",
        image: "/images_zaki/rainskin-3.jpeg",
        mapUrl: "https://maps.google.com/?q=Dahab+Masbat+Bay",
    },
    {
        id: 3,
        name: "Dahab — Store 2",
        location: "South Sinai",
        address: "Assalah Square, Downtown Dahab, South Sinai, Egypt",
        phone: "+20 69 364 9012",
        hours: "11:00 AM – 11:00 PM",
        image: "/images_zaki/rainskin-4.jpeg",
        mapUrl: "https://maps.google.com/?q=Dahab+Assalah+Square",
    },
];

const StoresPage = () => {
    return (
        <div className="bg-white min-h-screen w-full max-w-[100vw] overflow-x-hidden">
            <Helmet>
                <title>Our Stores | Zaki Design Global</title>
                <meta
                    name="description"
                    content="Visit Zaki Design stores in Sharm El Sheikh and Dahab, South Sinai. Experience luxury fashion in person."
                />
            </Helmet>

            <Header />

            <main className="pt-[88px] md:pt-[100px] pb-16 overflow-x-hidden">
                {/* ── Page Hero ── */}
                <section className="relative h-[200px] md:h-[280px] overflow-hidden">
                    <img
                        src="/images_zaki/catogry-wooter-2.jpeg"
                        alt="Our Stores"
                        className="w-full h-full object-cover brightness-[0.3]"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                        <p className="text-gold text-[10px] tracking-[0.25em] uppercase font-montserrat font-semibold mb-2">
                            Visit Us
                        </p>
                        <h1 className="text-white text-3xl md:text-5xl font-playfair font-bold tracking-tight">
                            Our Stores
                        </h1>
                    </div>
                </section>

                {/* ── Intro ── */}
                <div className="container mx-auto px-4 md:px-8 py-12 md:py-16 text-center max-w-2xl">
                    <p className="text-neutral-500 text-sm md:text-base font-montserrat font-light leading-relaxed">
                        Experience Zaki Design in person. Our stores in South Sinai offer the
                        full collection in a setting designed to reflect the same calm,
                        premium atmosphere of the brand.
                    </p>
                </div>

                {/* ── Store Cards ── */}
                <div className="container mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                        {stores.map((store) => (
                            <article
                                key={store.id}
                                className="group border border-neutral-100 overflow-hidden hover:border-gold/20 transition-colors duration-300"
                            >
                                {/* Store Image */}
                                <div className="relative h-[240px] md:h-[280px] overflow-hidden">
                                    <img
                                        src={store.image}
                                        alt={store.name}
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-4 left-4">
                                        <h3 className="text-white text-xl font-playfair font-bold">
                                            {store.name}
                                        </h3>
                                        <p className="text-white/60 text-[11px] font-montserrat font-medium tracking-wide">
                                            {store.location}
                                        </p>
                                    </div>
                                </div>

                                {/* Store Details */}
                                <div className="p-5 md:p-6 space-y-4">
                                    <div className="flex items-start gap-3">
                                        <MapPin
                                            size={16}
                                            className="text-gold mt-0.5 shrink-0"
                                            strokeWidth={1.5}
                                        />
                                        <p className="text-neutral-600 text-sm font-montserrat leading-relaxed">
                                            {store.address}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Clock
                                            size={16}
                                            className="text-gold shrink-0"
                                            strokeWidth={1.5}
                                        />
                                        <p className="text-neutral-600 text-sm font-montserrat">
                                            {store.hours}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Phone
                                            size={16}
                                            className="text-gold shrink-0"
                                            strokeWidth={1.5}
                                        />
                                        <a
                                            href={`tel:${store.phone}`}
                                            className="text-neutral-600 text-sm font-montserrat hover:text-gold transition-colors"
                                        >
                                            {store.phone}
                                        </a>
                                    </div>

                                    {/* Directions Link */}
                                    <a
                                        href={store.mapUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-[10px] tracking-[0.15em] uppercase font-montserrat font-semibold text-gold border-b border-gold/30 pb-1 hover:border-gold transition-all duration-300 mt-2"
                                    >
                                        <MapPin size={12} />
                                        Get Directions
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* ── Map Placeholder ── */}
                <div className="container mx-auto px-4 md:px-8 mt-12 md:mt-16">
                    <div className="bg-neutral-50 border border-neutral-100 p-8 md:p-12 text-center">
                        <p className="text-gold text-[10px] tracking-[0.25em] uppercase font-montserrat font-semibold mb-3">
                            South Sinai, Egypt
                        </p>
                        <h3 className="text-[#111] text-xl md:text-2xl font-playfair font-bold mb-4">
                            All Stores Located in South Sinai
                        </h3>
                        <p className="text-neutral-400 text-sm font-montserrat max-w-md mx-auto leading-relaxed">
                            Our three stores across Sharm El Sheikh and Dahab offer the
                            complete Zaki Design collection. Visit us and experience luxury
                            fashion firsthand.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default StoresPage;
