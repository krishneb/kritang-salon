import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { SERVICE_CATEGORIES } from "@/src/constants";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function ServicesOverview() {
  return (
    <section className="py-24 px-6 bg-luxury-black text-white relative">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold mb-4 gold-text"
          >
            Our Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-luxury-white/60 text-lg max-w-2xl mx-auto"
          >
            From head to toe, we offer a comprehensive range of beauty and wellness treatments.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICE_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/#${category.id}`}>
                <Card className="group relative overflow-hidden h-[450px] border-none rounded-3xl bg-luxury-black/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.2)]">
                  <div className="absolute inset-0 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent" />
                  </div>
                  <CardContent className="absolute bottom-0 left-0 right-0 p-8 flex flex-col items-start">
                    <h3 className="text-3xl font-serif font-bold text-white mb-3 group-hover:text-gold transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-luxury-white/70 mb-6 line-clamp-2">
                      {category.description}
                    </p>
                    <div className="flex items-center text-gold font-semibold uppercase tracking-widest text-sm group-hover:translate-x-2 transition-transform">
                      Explore Details <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
