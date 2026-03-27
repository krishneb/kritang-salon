import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "@/src/components/Hero";
import WhyChooseUs from "@/src/components/WhyChooseUs";
import ServicesOverview from "@/src/components/ServicesOverview";
import ServiceSection from "@/src/components/ServiceSection";
import Contact from "@/src/components/Contact";
import { SERVICE_CATEGORIES } from "@/src/constants";

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [hash]);

  return (
    <main className="bg-luxury-black">
      <Hero />
      <WhyChooseUs />
      <ServicesOverview />
      
      {/* Detailed Service Sections */}
      <div id="services">
        {SERVICE_CATEGORIES.map((category, index) => (
          <ServiceSection key={category.id} category={category} index={index} />
        ))}
      </div>

      <Contact />
    </main>
  );
}
