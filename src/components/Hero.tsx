import { motion } from "motion/react";
import { Phone, MessageCircle, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-gold/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-gold/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581094288338-2314dddb7bc3?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20">
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span className="text-xs font-bold text-gold uppercase tracking-widest">Gas Safe Registered 🔥</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold leading-[1] mb-6"
          >
            <span className="block text-white">Flow <span className="text-gold">Heat</span></span>
            <span className="block text-2xl md:text-4xl mt-2 font-bold opacity-80">Plumbing & Heating Ltd</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed"
          >
            Qualified Specialists Providing Expert Boiler Installations, Heating Systems & Emergency Plumbing Services Across The North West.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="tel:+441942565091"
              className="group relative flex items-center justify-center gap-3 px-8 py-4 rounded gold-gradient text-black font-bold text-base transition-all duration-300 glow"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            
            <a
              href="https://wa.me/447934004498"
              className="flex items-center justify-center gap-3 px-8 py-4 rounded border border-gold text-gold font-bold text-base hover:bg-gold/5 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              "Free Quotations",
              "24/7 Emergency",
              "High Quality",
              "Competitive Prices",
            ].map((text) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-gold" />
                </div>
                <span className="text-sm font-medium text-white/70">{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Gas Safe Logo Floating */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-10 right-10 hidden xl:block"
      >
        <div className="p-4 rounded bg-[#F6EE27] flex items-center gap-3 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-300 glow">
           <img 
             src="https://upload.wikimedia.org/wikipedia/en/b/ba/Gas_Safe_Register.png" 
             alt="Gas Safe Register" 
             className="h-16 w-auto"
           />
           <div className="text-black leading-tight">
             <div className="font-bold text-lg">REGISTERED</div>
             <div className="text-[10px] font-bold tracking-tighter opacity-70">PROFESSIONAL STATUS</div>
           </div>
        </div>
      </motion.div>
    </section>
  );
}
