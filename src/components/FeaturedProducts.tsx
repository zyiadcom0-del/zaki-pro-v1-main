import { motion } from "framer-motion";
import { ShoppingBag, Eye } from "lucide-react";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

const products = [
  { id: 1, name: "Noir Bomber Jacket", brand: "Zaki Design", price: 2450, salePrice: null, image: product1 },
  { id: 2, name: "Ivory Silk Blouse", brand: "Zaki Design", price: 1200, salePrice: 980, image: product2 },
  { id: 3, name: "Camel Leather Crossbody", brand: "Zaki Design", price: 1850, salePrice: null, image: product3 },
  { id: 4, name: "Tailored Black Trousers", brand: "Zaki Design", price: 1600, salePrice: 1280, image: product4 },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const FeaturedProducts = () => {
  return (
    <section className="py-24 bg-background" aria-label="Featured products">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-xs tracking-[0.3em] uppercase">Curated Selection</span>
          <h2 className="text-foreground text-3xl md:text-4xl font-bold mt-3 tracking-wide">
            Featured Products
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {products.map((product) => (
            <motion.article key={product.id} variants={item} className="group cursor-pointer">
              <div className="relative overflow-hidden bg-secondary aspect-[3/4]">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {product.salePrice && (
                  <span className="absolute top-3 left-3 bg-gold text-accent-foreground text-[10px] tracking-wider uppercase font-bold px-3 py-1">
                    Sale
                  </span>
                )}
                {/* Hover overlay */}
                <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out">
                  <div className="flex gap-2 p-4">
                    <button className="flex-1 bg-primary text-primary-foreground py-3 text-xs tracking-[0.15em] uppercase font-semibold flex items-center justify-center gap-2 hover:bg-gold hover:text-accent-foreground transition-colors">
                      <ShoppingBag size={14} />
                      Add to Cart
                    </button>
                    <button className="bg-primary text-primary-foreground p-3 hover:bg-gold hover:text-accent-foreground transition-colors" aria-label="Quick view">
                      <Eye size={14} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-1">
                <p className="text-muted-foreground text-xs tracking-[0.15em] uppercase">{product.brand}</p>
                <h3 className="text-foreground text-sm font-medium">{product.name}</h3>
                <div className="flex items-center gap-2">
                  {product.salePrice ? (
                    <>
                      <span className="text-gold text-sm font-semibold">{product.salePrice} EGP</span>
                      <span className="text-muted-foreground text-xs line-through">{product.price} EGP</span>
                    </>
                  ) : (
                    <span className="text-foreground text-sm font-semibold">{product.price} EGP</span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
