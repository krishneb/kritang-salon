import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-luxury-black text-white py-20 px-6 border-t border-gold/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-salon-orange tracking-wider">
              KRITANG STUDIO
            </h2>
            <p className="text-luxury-white/60 leading-relaxed max-w-xs">
              Luxury Redefined. Experience the pinnacle of beauty and wellness in an environment designed for ultimate relaxation and transformation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-3 rounded-full glass-card border border-gold/20 hover:border-gold transition-all duration-300 text-gold hover:bg-gold hover:text-black">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-3 rounded-full glass-card border border-gold/20 hover:border-gold transition-all duration-300 text-gold hover:bg-gold hover:text-black">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-3 rounded-full glass-card border border-gold/20 hover:border-gold transition-all duration-300 text-gold hover:bg-gold hover:text-black">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-gold mb-8 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-luxury-white/60 hover:text-gold transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/#services" className="text-luxury-white/60 hover:text-gold transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/gallery" className="text-luxury-white/60 hover:text-gold transition-colors">Gallery</Link>
              </li>
              <li>
                <Link to="/#contact" className="text-luxury-white/60 hover:text-gold transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold text-gold mb-8 uppercase tracking-widest">Our Services</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/#hair" className="text-luxury-white/60 hover:text-gold transition-colors">Hair Styling</Link>
              </li>
              <li>
                <Link to="/#skin" className="text-luxury-white/60 hover:text-gold transition-colors">Skin Care</Link>
              </li>
              <li>
                <Link to="/#spa" className="text-luxury-white/60 hover:text-gold transition-colors">Spa & Wellness</Link>
              </li>
              <li>
                <Link to="/#bridal" className="text-luxury-white/60 hover:text-gold transition-colors">Bridal Packages</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-gold mb-8 uppercase tracking-widest">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <MapPin className="text-gold shrink-0 mt-1" size={20} />
                <span className="text-luxury-white/60">123 Luxury Lane, Elite Plaza, New Delhi, India</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone className="text-gold shrink-0" size={20} />
                <span className="text-luxury-white/60">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail className="text-gold shrink-0" size={20} />
                <span className="text-luxury-white/60">info@kritangstudio.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-gold/10 text-center">
          <p className="text-luxury-white/40 text-sm">
            &copy; {new Date().getFullYear()} Kritang Studio Salon & Spa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
