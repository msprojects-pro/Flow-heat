import { motion } from "motion/react";
import { Star, Clock, Zap, Shield, Heart, PoundSterling } from "lucide-react";

const REASONS = [
  {
    title: "100% Recommended",
    desc: "Over 33+ five-star reviews from satisfied customers.",
    icon: Star,
  },
  {
    title: "24/7 Emergency",
    desc: "Rapid response when you need it most, any time of day.",
    icon: Clock,
  },
  {
    title: "Fast Response",
    desc: "We prioritize emergency call outs to minimize disruption.",
    icon: Zap,
  },
  {
    title: "High Quality",
    desc: "Premium workmanship backed by years of experience.",
    icon: Shield,
  },
  {
    title: "Free Quotations",
    desc: "Transparent pricing with no hidden costs.",
    icon: PoundSterling,
  },
  {
    title: "Expert Advice",
    desc: "We help you choose the best systems for your budget.",
    icon: Heart,
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 pt-10">
            <span className="text-gold font-bold tracking-[0.2em] uppercase text-sm">The Benchmark</span>
            <h2 className="text-4xl md:text-5xl mt-4 mb-6 leading-tight">Why Choose Flow Heat?</h2>
            <p className="text-gray-400 text-lg mb-8">
              We combine corporate-level professionalism with a local, friendly approach to service.
            </p>
            <div className="p-8 rounded bg-gold/10 border border-gold/15 flex items-center gap-6 glow">
               <div className="text-4xl font-display font-bold text-gold">4.9</div>
               <div>
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-3 h-3 fill-gold text-gold" />)}
                  </div>
                  <div className="text-[10px] font-bold text-white uppercase tracking-wider">Trust Score (33 Reviews)</div>
               </div>
            </div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
            {REASONS.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="p-8 rounded bg-charcoal border border-gold/15 hover:border-gold/30 transition-all duration-300 group hover:glow"
              >
                <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-black transition-all duration-300">
                  <reason.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg mb-2">{reason.title}</h3>
                <p className="text-gray-500 text-xs">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
