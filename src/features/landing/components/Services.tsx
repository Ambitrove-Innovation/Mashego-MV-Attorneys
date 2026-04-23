import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";
import { SERVICES } from "@/constants";

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-[#050505] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-brand-gold rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-1/4 -right-1/4 w-[400px] h-[400px] bg-brand-gold rounded-full blur-[100px] opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <FadeUp>
          <div className="text-center mb-20">
            <div className="inline-block py-1 px-3 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-6">
              <span className="text-brand-gold text-xs font-grotesk tracking-widest uppercase font-bold">Our Expertise</span>
            </div>
            <h2 className="font-clash text-4xl md:text-6xl mb-6 text-white">
              Legal <span className="text-brand-gold">Excellence</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto font-grotesk text-lg leading-relaxed">
              Specialized legal solutions tailored to protect your interests, navigate complex frameworks, and deliver measurable results.
            </p>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = (LucideIcons as any)[service.icon] || LucideIcons.Shield;
            return (
              <FadeUp key={service.id} delay={index * 0.1}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="glass p-8 rounded-3xl h-full border border-white/5 hover:border-brand-gold/30 transition-all duration-500 group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-brand-gold/10 transition-colors" />
                  
                  <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 flex items-center justify-center mb-6 group-hover:bg-brand-gold/20 transition-all duration-500 border border-brand-gold/20 group-hover:scale-110">
                    <Icon className="w-7 h-7 text-brand-gold" />
                  </div>
                  
                  <h3 className="font-clash text-xl mb-4 text-white group-hover:text-brand-gold transition-colors">{service.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-grotesk group-hover:text-gray-300 transition-colors">
                    {service.description}
                  </p>
                  
                  <div className="mt-8 flex items-center gap-2 text-brand-gold text-xs font-bold font-grotesk uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                    Learn More <LucideIcons.ArrowRight size={14} />
                  </div>
                </motion.div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
