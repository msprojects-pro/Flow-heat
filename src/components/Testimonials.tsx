import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const REVIEWS = [
  {
    name: "John Harrison",
    location: "Wigan",
    text: "Excellent service from Flow Heat. Installed a new boiler for us with zero mess. Highly professional and very reasonably priced. Recommended to all.",
    stars: 5,
  },
  {
    name: "Sarah Miller",
    location: "Manchester",
    text: "Had an emergency leak on a Sunday morning. They arrived within 40 minutes and fixed it immediately. Lifesaver! Professional and polite engineer.",
    stars: 5,
  },
  {
    name: "David Thompson",
    location: "Warrington",
    text: "Brilliant bathroom installation. The finish is amazing. We've used many plumbers before, but the workmanship here is on another level.",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-black overflow-hidden relative">
      {/* Decorative flame */}
      <div className="absolute -right-20 top-0 opacity-10 blur-3xl pointer-events-none">
         <div className="w-96 h-96 bg-gold rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-gold font-bold tracking-[0.2em] uppercase text-sm">Client Satisfaction</span>
          <h2 className="text-4xl md:text-5xl mt-4">Wall of Trust</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-10 rounded bg-charcoal border border-gold/15 flex flex-col justify-between hover:glow transition-all"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: review.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <Quote className="w-10 h-10 text-gold/20 mb-4" />
                <p className="text-gray-300 italic text-lg leading-relaxed mb-8">"{review.text}"</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center font-bold text-gold">
                  {review.name[0]}
                </div>
                <div>
                  <div className="font-bold text-white leading-none">{review.name}</div>
                  <div className="text-sm text-gold mt-1">{review.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
           <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-white/5 border border-white/10">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" 
                alt="Google" 
                className="h-5"
              />
              <span className="text-sm font-medium text-white/50">4.9/5 Rating based on Google Reviews</span>
           </div>
        </div>
      </div>
    </section>
  );
}
