import { FadeUp } from "@/components/ui/FadeUp";
import * as LucideIcons from "lucide-react";
import { DIFFERENTIATORS } from "@/constants";

export function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#030303] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-brand-gold rounded-full blur-[150px] opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <FadeUp>
          <div className="text-center mb-20">
            <div className="inline-block py-1 px-3 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-6">
              <span className="text-brand-gold text-xs font-grotesk tracking-widest uppercase font-bold">Why Mashego MV</span>
            </div>
            <h2 className="font-clash text-4xl md:text-6xl mb-6 text-white">
              The <span className="text-brand-gold">Competitive</span> Edge
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto font-grotesk">
              Our firm stands apart through an unwavering commitment to excellence, strategic integrity, and client results.
            </p>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DIFFERENTIATORS.map((item, index) => {
             const Icon = (LucideIcons as any)[item.icon] || LucideIcons.Check;
             return (
              <FadeUp key={item.title} delay={index * 0.15}>
                <div className="glass p-10 rounded-[2.5rem] h-full flex flex-col hover:-translate-y-3 transition-all duration-500 border border-white/5 hover:border-brand-gold/30 group">
                  <div className="w-16 h-16 rounded-2xl bg-brand-gold/10 flex items-center justify-center mb-8 border border-brand-gold/20 group-hover:bg-brand-gold group-hover:scale-110 transition-all duration-500">
                    <Icon className="text-brand-gold group-hover:text-black w-8 h-8 transition-colors duration-500" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-clash text-2xl mb-4 text-white group-hover:text-brand-gold transition-colors">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-grotesk group-hover:text-gray-300 transition-colors">
                    {item.description}
                  </p>
                </div>
              </FadeUp>
             );
          })}
        </div>
      </div>
    </section>
  );
}
