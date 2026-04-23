import { FadeUp } from "@/components/ui/FadeUp";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQS } from "@/constants";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 px-6 bg-[#050505] relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-brand-gold rounded-full blur-[150px] opacity-10" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <FadeUp>
          <div className="text-center mb-16">
            <div className="inline-block py-1 px-3 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-6">
              <span className="text-brand-gold text-xs font-grotesk tracking-widest uppercase font-bold">Inquiries</span>
            </div>
            <h2 className="font-clash text-4xl md:text-6xl mb-6 text-white">
              General <span className="text-brand-gold italic">Questions</span>
            </h2>
            <p className="text-gray-400 text-lg font-grotesk max-w-2xl mx-auto">
              Everything you need to know about our legal processes and commitment to your case.
            </p>
          </div>
        </FadeUp>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <FadeUp key={index} delay={index * 0.1}>
                <div className={`border transition-all duration-500 rounded-2xl overflow-hidden glass ${
                  isOpen ? "border-brand-gold/30 ring-1 ring-brand-gold/20" : "border-white/5"
                }`}>
                  <button
                    className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none cursor-pointer hover:bg-white/5 transition-colors group"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-500 ${
                        isOpen ? "bg-brand-gold text-black" : "bg-white/5 text-brand-gold"
                      }`}>
                        <HelpCircle size={18} />
                      </div>
                      <span className={`font-clash text-lg md:text-xl transition-colors duration-500 ${
                        isOpen ? "text-brand-gold" : "text-white"
                      }`}>
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`text-brand-gold transition-transform duration-500 flex-shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      size={24}
                    />
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
                      >
                        <div className="px-8 pb-8 pt-2 text-gray-400 text-lg leading-relaxed border-t border-white/5 font-grotesk ml-12">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeUp>
            );
          })}
        </div>
        
        <FadeUp delay={0.5}>
          <div className="mt-16 p-8 rounded-3xl bg-brand-gold/5 border border-brand-gold/20 text-center">
            <p className="text-white font-grotesk text-lg mb-6">Still have questions? We're here to help.</p>
            <a href="#contact" className="inline-block bg-brand-gold text-black px-8 py-4 rounded-full font-bold shadow-lg shadow-brand-gold/20 hover:scale-105 transition-transform">
              Contact Our Team
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
