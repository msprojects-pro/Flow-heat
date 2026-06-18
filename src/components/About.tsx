import { motion } from "motion/react";
import { Award, ShieldCheck, ThumbsUp } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="relative">
              <div className="aspect-[4/5] rounded overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80" 
                  alt="Plumbing work" 
                  className="w-full h-full object-cover grayscale"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 p-8 bg-gold rounded text-black glow">
                <div className="text-4xl font-display font-bold leading-none mb-1">10+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">Years of <br /> Excellence</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6 }}
             className="lg:w-1/2"
          >
            <span className="text-gold font-bold tracking-[0.2em] uppercase text-sm">About Flow Heat Ltd</span>
            <h2 className="text-4xl md:text-6xl mt-4 mb-8">Professional Integrity & Expert Craftsmanship</h2>
            
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Based in the North West, Flow Heat Plumbing & Heating Ltd has built a reputation for providing high-end installation services with a focus on technical precision. As a Gas Safe Registered company, safety and compliance are at the heart of everything we do.
            </p>

            <div className="space-y-6">
              {[
                { title: "Gas Safe Registered", desc: "Fully qualified and insured gas engineers.", icon: ShieldCheck },
                { title: "Bespoke Solutions", desc: "Tailored heating and plumbing systems for your home.", icon: Award },
                { title: "North West Local", desc: "Proudly serving our local community with pride.", icon: ThumbsUp },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-5 rounded border border-gold/15 bg-charcoal">
                   <div className="mt-1">
                     <item.icon className="w-6 h-6 text-gold" />
                   </div>
                   <div>
                     <h3 className="text-lg mb-1">{item.title}</h3>
                     <p className="text-gray-400 text-sm">{item.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
