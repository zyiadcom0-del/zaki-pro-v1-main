import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import categoryMen from "@/assets/category-men.jpg";
import categoryWomen from "@/assets/category-women.jpg";
import categoryAccessories from "@/assets/category-accessories.jpg";

const categories = [
  { name: "Men", slug: "men", image: categoryMen },
  { name: "Women", slug: "women", image: categoryWomen },
  { name: "Accessories", slug: "accessories", image: categoryAccessories },
];

const CategoriesSection = () => {
  return (
    <section className="py-24 bg-secondary" aria-label="Shop by category">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-xs tracking-[0.3em] uppercase">Browse</span>
          <h2 className="text-foreground text-3xl md:text-4xl font-bold mt-3 tracking-wide">
            Shop by Category
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <Link
                to={`/shop?category=${cat.slug}`}
                className="group relative block overflow-hidden aspect-[3/4] transition-all duration-700 ease-out hover:-translate-y-2"
              >
                <img
                  src={cat.image}
                  alt={`${cat.name} collection`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <h3 className="text-primary-foreground text-2xl font-bold tracking-wider uppercase">
                    {cat.name}
                  </h3>
                  <span className="inline-flex items-center gap-2 mt-2 text-gold text-xs tracking-[0.2em] uppercase font-medium group-hover:gap-3 transition-all">
                    Explore <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
