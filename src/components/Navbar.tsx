import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { SERVICE_CATEGORIES } from "@/src/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/#contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-luxury-black/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-2xl font-serif font-bold text-salon-orange tracking-wider">
            KRITANG STUDIO
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            to="/"
            className="text-salon-orange hover:text-gold transition-colors font-medium"
          >
            Home
          </Link>

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-salon-orange hover:text-gold hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent">
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] bg-luxury-black border border-gold/20">
                    {SERVICE_CATEGORIES.map((category) => (
                      <li key={category.id}>
                        <NavigationMenuLink asChild>
                          <Link
                            to={`/#${category.id}`}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gold/10 hover:text-gold"
                          >
                            <div className="text-sm font-medium leading-none text-gold">
                              {category.title}
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              {category.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Link
            to="/gallery"
            className="text-salon-orange hover:text-gold transition-colors font-medium"
          >
            Gallery
          </Link>
          <Link
            to="/#contact"
            className="text-salon-orange hover:text-gold transition-colors font-medium"
          >
            Contact
          </Link>

          <Button className="bg-salon-orange hover:bg-gold text-white border-none rounded-full px-8">
            Book Now
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-salon-orange"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-luxury-black border-t border-gold/10 p-6 md:hidden flex flex-col space-y-4"
          >
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="text-salon-orange text-lg font-medium"
            >
              Home
            </Link>
            <div className="space-y-2">
              <p className="text-gold font-semibold text-sm uppercase tracking-widest">
                Services
              </p>
              <div className="pl-4 flex flex-col space-y-2">
                {SERVICE_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/#${cat.id}`}
                    onClick={() => setIsOpen(false)}
                    className="text-salon-orange/80 hover:text-gold"
                  >
                    {cat.title}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              to="/gallery"
              onClick={() => setIsOpen(false)}
              className="text-salon-orange text-lg font-medium"
            >
              Gallery
            </Link>
            <Link
              to="/#contact"
              onClick={() => setIsOpen(false)}
              className="text-salon-orange text-lg font-medium"
            >
              Contact
            </Link>
            <Button className="bg-salon-orange hover:bg-gold text-white w-full rounded-full">
              Book Now
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
