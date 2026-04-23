import { motion } from "framer-motion";
import { Calendar, ChevronRight, Check } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { SERVICES } from "@/constants";

interface Props {
  selectedService: string;
  onSelect: (service: string) => void;
  onNext: () => void;
}

export function BookingStep1({ selectedService, onSelect, onNext }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      <div className="mb-10">
        <h3 className="text-2xl font-clash mb-2 flex items-center gap-3 text-white">
          <Calendar className="text-brand-gold w-6 h-6" /> Select Service
        </h3>
        <p className="text-gray-400 font-grotesk">Choose the area of law you need assistance with.</p>
      </div>

      <div className="grid gap-4">
        {SERVICES.map((service) => {
          const Icon = (LucideIcons as any)[service.icon] || LucideIcons.Shield;
          const isSelected = selectedService === service.title;

          return (
            <button
              key={service.id}
              onClick={() => onSelect(service.title)}
              className={`p-6 rounded-[1.5rem] border text-left flex items-center gap-5 transition-all duration-500 group relative overflow-hidden ${
                isSelected 
                  ? "border-brand-gold bg-brand-gold/10 shadow-lg shadow-brand-gold/5" 
                  : "border-white/5 hover:border-white/20 bg-white/5"
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${
                isSelected ? "bg-brand-gold text-black scale-110" : "bg-white/5 text-brand-gold group-hover:bg-white/10"
              }`}>
                <Icon size={22} />
              </div>

              <div className="flex-1">
                <span className={`block font-clash text-lg transition-colors ${isSelected ? "text-brand-gold" : "text-white group-hover:text-brand-gold"}`}>
                  {service.title}
                </span>
                <span className="text-xs text-gray-500 font-grotesk uppercase tracking-widest mt-1 block">
                  Legal Expertise
                </span>
              </div>

              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                isSelected ? "border-brand-gold bg-brand-gold scale-110" : "border-white/10 group-hover:border-white/30"
              }`}>
                {isSelected && <Check size={14} className="text-black stroke-[3]" />}
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-brand-gold/0 via-brand-gold/0 to-brand-gold/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </button>
          );
        })}
      </div>
      
      <div className="mt-auto pt-12 flex justify-end">
        <button 
          onClick={onNext}
          disabled={!selectedService}
          className="bg-brand-gold text-black px-10 py-4 rounded-full font-bold flex items-center gap-3 hover:scale-105 active:scale-95 transition-all disabled:opacity-30 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-xl shadow-brand-gold/20"
        >
          Select Schedule <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}
