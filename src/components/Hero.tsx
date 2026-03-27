import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920"
          alt="Salon Hero"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-4 tracking-tight">
            <span className="text-salon-orange">Kritang Studio</span>
            <br />
            <span className="gold-text">Salon & Spa</span>
          </h1>
          <p className="text-xl md:text-2xl text-luxury-white/80 font-light mb-10 tracking-widest uppercase">
            Luxury Redefined
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-salon-orange hover:bg-gold text-white text-lg px-10 py-7 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Explore Services
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gold text-gold hover:bg-gold hover:text-black text-lg px-10 py-7 rounded-full transition-all duration-300"
            >
              Book Appointment
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-gold/60 text-xs uppercase tracking-[0.3em] mb-4">
          Scroll to Explore
        </span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-gold/60 to-transparent" />
      </motion.div>
    </section>
  );
}
