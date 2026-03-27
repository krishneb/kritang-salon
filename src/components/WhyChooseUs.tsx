import { motion } from "motion/react";
import { Award, ShieldCheck, Sparkles, Users } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Users className="w-10 h-10 text-gold" />,
      title: "Experienced Professionals",
      description: "Our team consists of highly skilled and certified experts dedicated to your beauty.",
    },
    {
      icon: <Sparkles className="w-10 h-10 text-gold" />,
      title: "Premium Products",
      description: "We use only the finest, luxury-grade products to ensure the best results for your skin and hair.",
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-gold" />,
      title: "Hygienic Environment",
      description: "Your safety and comfort are our top priorities. We maintain strict hygiene standards.",
    },
    {
      icon: <Award className="w-10 h-10 text-gold" />,
      title: "Personalized Services",
      description: "Every treatment is tailored to your unique needs and preferences for a bespoke experience.",
    },
  ];

  return (
    <section className="py-24 px-6 bg-luxury-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold mb-4 gold-text"
          >
            Why Choose Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-luxury-white/60 text-lg max-w-2xl mx-auto"
          >
            Experience the pinnacle of luxury and care at Kritang Studio. We redefine beauty through excellence and passion.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl glass-card border border-gold/10 hover:border-gold/30 transition-all duration-300 group"
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gold">{feature.title}</h3>
              <p className="text-luxury-white/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
