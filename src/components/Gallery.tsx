import { motion } from "motion/react";

const PROJECTS = [
  { url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80", title: "Modern Boiler Install" },
  { url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80", title: "Luxury Bathroom Renovation" },
  { url: "https://images.unsplash.com/photo-1585704032915-c3400ca1f965?auto=format&fit=crop&q=80", title: "Underfloor Heating" },
  { url: "https://images.unsplash.com/photo-1617333282635-1313df219464?auto=format&fit=crop&q=80", title: "Radiator Upgrade" },
  { url: "https://images.unsplash.com/photo-1517646281554-aa6a665a52ee?auto=format&fit=crop&q=80", title: "Full System Maintenance" },
  { url: "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80", title: "Gas Pipeline Services" },
];

export default function Gallery() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-gold font-bold tracking-[0.2em] uppercase text-sm">Portfolio</span>
            <h2 className="text-4xl md:text-5xl mt-4">Our Recent Projects</h2>
          </div>
          <p className="text-gray-400 max-w-sm">
            Take a look at some of our high-quality installations across the North West.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group overflow-hidden rounded aspect-square cursor-pointer border border-gold/15"
            >
              <img 
                src={project.url} 
                alt={project.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-xl font-display">{project.title}</h3>
                  <p className="text-gold text-sm font-medium">Completed Excellence</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
