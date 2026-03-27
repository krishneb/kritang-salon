import { motion } from "motion/react";
import { ServiceCategory } from "@/src/types";
import { Card, CardContent } from "@/components/ui/card";

interface ServiceSectionProps {
  category: ServiceCategory;
  index: number;
  key?: string | number;
}

export default function ServiceSection({ category, index }: ServiceSectionProps) {
  const isEven = index % 2 === 0;

  return (
    <section
      id={category.id}
      className={`py-24 px-6 ${isEven ? "bg-luxury-black" : "bg-zinc-950"} text-white overflow-hidden`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-16">
          <motion.div
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`flex-1 ${isEven ? "lg:order-1" : "lg:order-2"}`}
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 gold-text">
              {category.title} Services
            </h2>
            <p className="text-luxury-white/60 text-lg leading-relaxed mb-8 max-w-xl">
              {category.description} Our expert team uses cutting-edge techniques and premium products to deliver exceptional results tailored to your unique style and needs.
            </p>
            <div className="w-24 h-1 bg-gold rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`flex-1 relative ${isEven ? "lg:order-2" : "lg:order-1"}`}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gold/10">
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent" />
            </div>
            {/* Decorative Element */}
            <div className={`absolute -bottom-6 ${isEven ? "-right-6" : "-left-6"} w-32 h-32 border-4 border-gold/30 rounded-full -z-10`} />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {category.services.map((service, sIndex) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sIndex * 0.1 }}
            >
              <Card className="bg-zinc-900/50 border border-gold/10 hover:border-gold/40 transition-all duration-300 group rounded-2xl overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gold mb-2 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-luxury-white/60 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  {service.price && (
                    <p className="mt-4 text-gold font-semibold uppercase tracking-widest text-xs">
                      Starting from {service.price}
                    </p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
