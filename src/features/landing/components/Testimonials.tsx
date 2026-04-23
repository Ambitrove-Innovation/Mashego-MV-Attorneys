import { FadeUp } from "@/components/ui/FadeUp";
import { TESTIMONIALS } from "@/constants";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 px-6 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <div className="text-center mb-20">
            <h2 className="font-clash text-4xl md:text-6xl mb-6 text-white">
              Client <span className="text-brand-gold italic">Stories</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto font-grotesk">
              We take pride in the trust our clients place in us and the results we achieve together.
            </p>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <FadeUp key={testimonial.id} delay={index * 0.15}>
              <div className="glass p-10 rounded-[2rem] h-full flex flex-col border border-white/5 relative group hover:border-brand-gold/20 transition-all duration-500">
                <div className="mb-8">
                  <Quote className="w-10 h-10 text-brand-gold/20 group-hover:text-brand-gold/40 transition-colors" />
                </div>
                
                <p className="text-gray-300 italic mb-10 text-lg leading-relaxed font-grotesk flex-1">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-5 pt-8 border-t border-white/5">
                  {testimonial.image && (
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  )}
                  <div>
                    <h4 className="text-white font-clash text-lg">{testimonial.name}</h4>
                    <p className="text-sm text-brand-gold tracking-widest uppercase font-grotesk">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
