import { motion } from "framer-motion";
import { User, ArrowLeft, Send } from "lucide-react";

interface Props {
  formData: {
    name: string;
    email: string;
    phone: string;
    message: string;
  };
  onUpdate: (key: string, value: string) => void;
  onPrev: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function BookingStep3({ formData, onUpdate, onPrev, onSubmit }: Props) {
  const inputClasses = "w-full p-6 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-brand-gold/50 transition-all text-white font-grotesk placeholder:text-gray-600 hover:bg-white/[0.07]";

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      <div className="mb-10">
        <h3 className="text-2xl font-clash mb-2 flex items-center gap-3 text-white">
          <User className="text-brand-gold w-6 h-6" /> Your Information
        </h3>
        <p className="text-gray-400 font-grotesk">Please provide your contact details for the consultation.</p>
      </div>
      
      <form id="booking-form" onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2 space-y-2">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1 font-grotesk">Full Name</label>
          <input 
            type="text" 
            placeholder="e.g. John Doe" 
            required
            value={formData.name}
            onChange={(e) => onUpdate("name", e.target.value)}
            className={inputClasses}
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1 font-grotesk">Email Address</label>
          <input 
            type="email" 
            placeholder="e.g. john@example.com" 
            required
            value={formData.email}
            onChange={(e) => onUpdate("email", e.target.value)}
            className={inputClasses}
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1 font-grotesk">Phone Number</label>
          <input 
            type="tel" 
            placeholder="e.g. +27 12 345 6789" 
            required
            value={formData.phone}
            onChange={(e) => onUpdate("phone", e.target.value)}
            className={inputClasses}
          />
        </div>
        <div className="md:col-span-2 space-y-2">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1 font-grotesk">Brief Case Description</label>
          <textarea 
            placeholder="Briefly describe your legal needs..." 
            rows={4}
            value={formData.message}
            onChange={(e) => onUpdate("message", e.target.value)}
            className={`${inputClasses} resize-none`}
          ></textarea>
        </div>
      </form>
      
      <div className="mt-auto pt-12 flex justify-between items-center">
        <button 
          onClick={onPrev}
          className="group px-8 py-4 rounded-full font-bold flex items-center gap-3 text-gray-400 hover:text-white transition-all hover:bg-white/5"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>
        <button 
          form="booking-form"
          type="submit"
          className="bg-brand-gold text-black px-12 py-4 rounded-full font-bold flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-gold/20"
        >
          Confirm Appointment <Send size={18} />
        </button>
      </div>
    </motion.div>
  );
}
