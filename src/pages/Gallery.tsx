import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const GALLERY_IMAGES = [
  { id: 1, category: "hair", url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800", title: "Luxury Hair Styling" },
  { id: 2, category: "skin", url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800", title: "Radiant Skin Treatment" },
  { id: 3, category: "bridal", url: "https://images.unsplash.com/photo-1486308510493-aa64833637bc?auto=format&fit=crop&q=80&w=800", title: "Exquisite Bridal Makeup" },
  { id: 4, category: "hair", url: "https://images.unsplash.com/photo-1519415510236-8559b1985602?auto=format&fit=crop&q=80&w=800", title: "Vibrant Hair Color" },
  { id: 5, category: "skin", url: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800", title: "Essential Facial" },
  { id: 6, category: "bridal", url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800", title: "Bridal Hair Design" },
  { id: 7, category: "hair", url: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800", title: "Advanced Hair Styling" },
  { id: 8, category: "skin", url: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?auto=format&fit=crop&q=80&w=800", title: "Premium Skin Care" },
  { id: 9, category: "bridal", url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800", title: "Pre-Bridal Preparation" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("all");

  const filteredImages = filter === "all" 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === filter);

  return (
    <section className="py-32 px-6 bg-luxury-black min-h-screen text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-6 gold-text"
          >
            Our Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-luxury-white/60 text-lg max-w-2xl mx-auto"
          >
            A visual journey through our finest transformations and luxury treatments.
          </motion.p>
        </div>

        <div className="flex justify-center mb-12">
          <Tabs defaultValue="all" onValueChange={setFilter} className="w-full max-w-md">
            <TabsList className="grid grid-cols-4 bg-zinc-900/50 border border-gold/10 p-1 rounded-full">
              <TabsTrigger value="all" className="rounded-full data-[state=active]:bg-gold data-[state=active]:text-black">All</TabsTrigger>
              <TabsTrigger value="hair" className="rounded-full data-[state=active]:bg-gold data-[state=active]:text-black">Hair</TabsTrigger>
              <TabsTrigger value="skin" className="rounded-full data-[state=active]:bg-gold data-[state=active]:text-black">Skin</TabsTrigger>
              <TabsTrigger value="bridal" className="rounded-full data-[state=active]:bg-gold data-[state=active]:text-black">Bridal</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative h-80 rounded-3xl overflow-hidden border border-gold/10 shadow-xl"
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <h3 className="text-xl font-bold text-gold">{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
