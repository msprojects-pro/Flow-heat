import { motion } from "motion/react";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-black relative">
       <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div 
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             className="lg:w-1/3"
          >
            <span className="text-gold font-bold tracking-[0.2em] uppercase text-sm">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl mt-4 mb-8">Ready to Start Your Project?</h2>
            <p className="text-gray-400 mb-10 text-lg">
              Whether it's an emergency repair or a full heating system installation, our team is here to help. Covering the whole of the North West.
            </p>

            <div className="space-y-8">
              <a href="tel:+441942565091" className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:gold-gradient transition-all duration-300">
                  <Phone className="w-6 h-6 group-hover:text-black" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Call Us 24/7</div>
                  <div className="text-xl font-bold group-hover:text-gold transition-colors">01942 565091</div>
                </div>
              </a>

              <a href="https://wa.me/447934004498" className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:gold-gradient transition-all duration-300">
                  <MessageCircle className="w-6 h-6 group-hover:text-black" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">WhatsApp</div>
                  <div className="text-xl font-bold group-hover:text-gold transition-colors">07934 004498</div>
                </div>
              </a>

              <a href="mailto:Info@flowheatplumbing.com" className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:gold-gradient transition-all duration-300">
                  <Mail className="w-6 h-6 group-hover:text-black" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Email Us</div>
                  <div className="text-xl font-bold group-hover:text-gold transition-colors">Info@flowheatplumbing.com</div>
                </div>
              </a>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Service Area</div>
                  <div className="text-xl font-bold">North West, UK</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:w-2/3 p-10 md:p-16 rounded bg-charcoal border border-gold/15 glow"
          >
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-bold uppercase tracking-widest text-gold">Full Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. John Doe"
                  className="w-full bg-black border border-gold/15 rounded px-6 py-4 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold uppercase tracking-widest text-gold">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="e.g. 07123 456789"
                  className="w-full bg-black border border-gold/15 rounded px-6 py-4 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <div className="md:col-span-2 space-y-3">
                <label className="text-sm font-bold uppercase tracking-widest text-gold">Service Required</label>
                <select className="w-full bg-black border border-gold/15 rounded px-6 py-4 focus:outline-none focus:border-gold transition-colors appearance-none text-gray-400">
                  <option>Boiler Installation</option>
                  <option>Boiler Repair / Service</option>
                  <option>Emergency Call Out</option>
                  <option>Luxury Bathroom Installation</option>
                  <option>Landlord Safety Certificate</option>
                  <option>Other / General Enquiry</option>
                </select>
              </div>
              <div className="md:col-span-2 space-y-3">
                <label className="text-sm font-bold uppercase tracking-widest text-gold">Message</label>
                <textarea 
                  rows={4}
                  placeholder="How can we help you today?"
                  className="w-full bg-black border border-gold/15 rounded px-6 py-4 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <div className="md:col-span-2">
                <button className="w-full bg-gold text-black font-bold py-4 rounded flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-100 transition-all glow">
                  <Send className="w-5 h-5" />
                  Send Enquiry
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
