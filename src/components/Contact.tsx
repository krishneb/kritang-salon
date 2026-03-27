import { motion } from "motion/react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-luxury-black text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 blur-[150px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold mb-4 gold-text"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-luxury-white/60 text-lg max-w-2xl mx-auto"
          >
            We'd love to hear from you. Reach out for appointments or inquiries.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-8">
              <div className="flex items-start space-x-6 group">
                <div className="p-4 rounded-2xl glass-card border border-gold/20 group-hover:border-gold/50 transition-all duration-300">
                  <MapPin className="w-8 h-8 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gold mb-2">Our Location</h3>
                  <p className="text-luxury-white/60 text-lg">
                    123 Luxury Lane, Elite Plaza<br />
                    New Delhi, India - 110001
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="p-4 rounded-2xl glass-card border border-gold/20 group-hover:border-gold/50 transition-all duration-300">
                  <Phone className="w-8 h-8 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gold mb-2">Call Us</h3>
                  <p className="text-luxury-white/60 text-lg">
                    +91 98765 43210<br />
                    +91 11 2345 6789
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="p-4 rounded-2xl glass-card border border-gold/20 group-hover:border-gold/50 transition-all duration-300">
                  <Mail className="w-8 h-8 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gold mb-2">Email Us</h3>
                  <p className="text-luxury-white/60 text-lg">
                    info@kritangstudio.com<br />
                    appointments@kritangstudio.com
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 w-full rounded-3xl overflow-hidden border border-gold/10 shadow-2xl relative">
              <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center text-gold/40 text-sm uppercase tracking-widest">
                Google Map Placeholder
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.870425645484!2d77.22732107550085!3d28.63367117566416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd31a7de372f%3A0x69694203393163c0!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi%20110001!5e0!3m2!1sen!2sin!4v1711531234567!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale invert opacity-60"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl glass-card border border-gold/10 shadow-2xl"
          >
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-gold">Full Name</label>
                <Input
                  placeholder="Enter your name"
                  className="bg-zinc-900/50 border-gold/20 focus:border-gold text-white h-14 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-gold">Phone Number</label>
                <Input
                  placeholder="Enter your phone number"
                  className="bg-zinc-900/50 border-gold/20 focus:border-gold text-white h-14 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-gold">Message</label>
                <Textarea
                  placeholder="How can we help you?"
                  className="bg-zinc-900/50 border-gold/20 focus:border-gold text-white min-h-[150px] rounded-xl"
                />
              </div>
              <Button className="w-full bg-salon-orange hover:bg-gold text-white h-14 rounded-xl text-lg font-bold group transition-all duration-300">
                Send Message <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
