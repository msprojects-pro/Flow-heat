import { Flame, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-20 bg-black border-t border-gold/15">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="max-w-xs">
             <div className="flex items-center gap-2 mb-6 pointer-events-none">
                <Flame className="w-8 h-8 text-gold fill-gold" />
                <div className="flex flex-col mt-1">
                  <span className="text-xl font-display font-bold gold-text-gradient tracking-tighter leading-none">
                    FLOW HEAT
                  </span>
                  <span className="text-[10px] text-white/60 tracking-widest uppercase font-medium">
                    PLUMBING & HEATING
                  </span>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Registered in England & Wales. Specialist plumbing and heating engineers providing high-end solutions across the North West.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://web.facebook.com/profile.php?id=61583388540561" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-black transition-all duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
          </div>

          <div className="grid grid-cols-2 gap-12 md:gap-24">
            <div>
              <h4 className="font-display font-bold text-white mb-6 uppercase tracking-widest text-sm">Navigation</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
                <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-white mb-6 uppercase tracking-widest text-sm">Services</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li>Boiler Install</li>
                <li>Emergency Repairs</li>
                <li>Bathrooms</li>
                <li>Safe Safety</li>
              </ul>
            </div>
          </div>

          <div>
             <h4 className="font-display font-bold text-white mb-6 uppercase tracking-widest text-sm">Credentials</h4>
             <div className="p-4 rounded bg-[#F6EE27] flex items-center gap-3 glow">
               <img 
                 src="https://upload.wikimedia.org/wikipedia/en/b/ba/Gas_Safe_Register.png" 
                 alt="Gas Safe Register" 
                 className="h-10 w-auto"
               />
               <div className="text-black leading-tight">
                 <div className="font-bold text-sm">REGISTERED</div>
                 <div className="text-[8px] font-bold tracking-tighter opacity-70 italic">NO: 61583388540561</div>
               </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4 text-[10px] uppercase tracking-widest font-bold text-gray-600">
          <div>© {new Date().getFullYear()} Flow Heat Plumbing & Heating Ltd. All Rights Reserved.</div>
          <div className="flex gap-8">
             <a href="#" className="hover:text-gold">Privacy Policy</a>
             <a href="#" className="hover:text-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
