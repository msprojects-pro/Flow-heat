import { motion } from "motion/react";
import { 
  Flame, 
  Wrench, 
  Droplets, 
  Bath, 
  ShieldAlert, 
  ClipboardCheck, 
  Thermometer, 
  Pipette 
} from "lucide-react";

const SERVICES = [
  {
    title: "Boiler Installations",
    description: "Expert installation of energy-efficient boilers from leading brands with full warranties.",
    icon: Flame,
  },
  {
    title: "Boiler Repairs & Servicing",
    description: "Annual maintenance and emergency repairs to keep your heating system running safely.",
    icon: Wrench,
  },
  {
    title: "Full Heating Systems",
    description: "Complete design and installation of central heating systems tailored to your home.",
    icon: Thermometer,
  },
  {
    title: "Bathroom Installations",
    description: "Bespoke bathroom design and plumbing for high-end, luxury domestic bathrooms.",
    icon: Bath,
  },
  {
    title: "Emergency Call Outs",
    description: "Available 24/7 for urgent plumbing and heating issues across the North West.",
    icon: ShieldAlert,
  },
  {
    title: "Landlords Certificates",
    description: "Official Gas Safety inspections and certificates for landlord compliance.",
    icon: ClipboardCheck,
  },
  {
    title: "Gas Services",
    description: "Safe and professional gas engineering for appliances and pipework.",
    icon: Pipette,
  },
  {
    title: "Drains & Waste Pipes",
    description: "Unblocking and repairing waste systems to keep your home flowing smoothly.",
    icon: Droplets,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-black relative">
       <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-bold tracking-[0.2em] uppercase text-sm"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl mt-4 mb-6"
          >
            Specialist Plumbing <br /> & Heating Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            From boiler replacements to luxury bathroom renovations, we deliver high-quality workmanship with a focus on reliability and customer satisfaction.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded glass-card group transition-all duration-300 hover:border-gold/30 hover:glow"
            >
              <div className="w-12 h-12 rounded bg-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl mb-3">{service.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 p-10 rounded border border-gold/15 bg-charcoal flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="text-white">
            <h3 className="text-3xl font-display mb-2 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-gold"></span>
              Need an Emergency Plumber?
            </h3>
            <p className="font-medium opacity-80 text-gray-400">We offer 24/7 fast-response emergency call outs.</p>
          </div>
          <a 
            href="tel:+447934004498" 
            className="px-10 py-4 bg-gold text-black font-bold rounded hover:scale-105 transition-transform duration-300 whitespace-nowrap glow"
          >
            Call Emergency Line
          </a>
        </motion.div>
      </div>
    </section>
  );
}
