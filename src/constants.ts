import { ServiceCategory } from "./types";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "hair",
    title: "Hair",
    description: "Expert styling and transformation for your crowning glory.",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    services: [
      { id: "h1", title: "Hair Styling", description: "Classic and modern styles for any occasion.", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=400" },
      { id: "h2", title: "Fantasy Styling", description: "Creative and artistic hair designs.", image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=400" },
      { id: "h3", title: "Advanced Styling", description: "High-end techniques for complex looks.", image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=400" },
      { id: "h4", title: "Wash & Blow Dry", description: "Refreshing wash and professional blow dry.", image: "https://images.unsplash.com/photo-1527799822394-46585d50324b?auto=format&fit=crop&q=80&w=400" },
      { id: "h5", title: "Hair Coloring", description: "Vibrant colors and expert highlights.", image: "https://images.unsplash.com/photo-1519415510236-8559b1985602?auto=format&fit=crop&q=80&w=400" },
      { id: "h6", title: "Hair Transformation", description: "Complete makeover for a new you.", image: "https://images.unsplash.com/photo-1560869713-da86a9ec0744?auto=format&fit=crop&q=80&w=400" },
      { id: "h7", title: "Hair Spa", description: "Deep conditioning and scalp treatments.", image: "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=400" },
    ],
  },
  {
    id: "skin",
    title: "Skin",
    description: "Radiant skin through advanced facial treatments.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
    services: [
      { id: "s1", title: "Clean-up", description: "Quick refresh for glowing skin.", image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=400" },
      { id: "s2", title: "Face Mask", description: "Targeted masks for specific skin needs.", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=400" },
      { id: "s3", title: "Peel Mask", description: "Exfoliating peels for smooth texture.", image: "https://images.unsplash.com/photo-1598440499115-24624911f01d?auto=format&fit=crop&q=80&w=400" },
      { id: "s4", title: "Essential Facial", description: "Foundational skin care for all types.", image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=400" },
      { id: "s5", title: "Premium Facial", description: "Luxury anti-aging and brightening treatments.", image: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?auto=format&fit=crop&q=80&w=400" },
    ],
  },
  {
    id: "hands-feet",
    title: "Hands & Feet",
    description: "Pamper your extremities with our specialized care.",
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800",
    services: [
      { id: "hf1", title: "Manicure", description: "Elegant nail shaping and cuticle care.", image: "https://images.unsplash.com/photo-1604654894610-df490668711a?auto=format&fit=crop&q=80&w=400" },
      { id: "hf2", title: "Pedicure", description: "Relaxing foot soak and nail treatment.", image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=400" },
      { id: "hf3", title: "Nail Care", description: "Strengthening and polishing services.", image: "https://images.unsplash.com/photo-1610992015732-2449b0c26670?auto=format&fit=crop&q=80&w=400" },
      { id: "hf4", title: "Spa Treatments", description: "Luxury hydration for hands and feet.", image: "https://images.unsplash.com/photo-1519415391922-e19752705ef3?auto=format&fit=crop&q=80&w=400" },
    ],
  },
  {
    id: "spa",
    title: "Spa",
    description: "Holistic wellness and deep relaxation therapies.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800",
    services: [
      { id: "sp1", title: "Body Massage", description: "Full body relaxation to melt away stress.", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=400" },
      { id: "sp2", title: "Relaxation Therapies", description: "Mind and body calming sessions.", image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=400" },
      { id: "sp3", title: "Aroma Therapy", description: "Healing through essential oils.", image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&q=80&w=400" },
      { id: "sp4", title: "Wellness Treatments", description: "Detox and rejuvenation packages.", image: "https://images.unsplash.com/photo-1591343395582-99bf4eb46a44?auto=format&fit=crop&q=80&w=400" },
    ],
  },
  {
    id: "bridal",
    title: "Bridal Treatment",
    description: "Exquisite bridal transformations for your special day.",
    image: "https://images.unsplash.com/photo-1486308510493-aa64833637bc?auto=format&fit=crop&q=80&w=800",
    services: [
      { id: "b1", title: "Bridal Makeup", description: "Flawless and long-lasting bridal looks.", image: "https://images.unsplash.com/photo-1486308510493-aa64833637bc?auto=format&fit=crop&q=80&w=400" },
      { id: "b2", title: "Pre-bridal Packages", description: "Complete skin and hair preparation.", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=400" },
      { id: "b3", title: "Bridal Hair Styling", description: "Elegant updos and traditional styles.", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400" },
      { id: "b4", title: "Skin Preparation", description: "Brightening treatments for the big day.", image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=400" },
      { id: "b5", title: "Full Transformation", description: "The ultimate bridal beauty experience.", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400" },
    ],
  },
];
