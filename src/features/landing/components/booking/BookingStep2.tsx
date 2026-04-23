import { motion } from "framer-motion";
import { Clock, ArrowLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";

interface Props {
  date: string;
  time: string;
  service: string;
  onUpdate: (key: string, value: string) => void;
  onNext: () => void;
  onPrev: () => void;
}

const TIME_SLOTS = ["09:00 AM", "10:30 AM", "12:00 PM", "01:30 PM", "03:00 PM", "04:30 PM"];

export function BookingStep2({ date, time, service, onUpdate, onNext, onPrev }: Props) {
  const isValid = date !== "" && time !== "";

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      <div className="mb-10">
        <h3 className="text-2xl font-clash mb-2 flex items-center gap-3 text-white">
          <Clock className="text-brand-gold w-6 h-6" /> Choose Schedule
        </h3>
        <p className="text-gray-400 font-grotesk">
          Service: <span className="text-brand-gold font-medium">{service}</span>
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <label className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-[0.2em] font-grotesk">
            <CalendarIcon size={14} className="text-brand-gold" /> Select Date
          </label>
          <div className="relative group">
            <input 
              type="date" 
              min={new Date().toISOString().split('T')[0]}
              value={date}
              onChange={(e) => onUpdate("date", e.target.value)}
              className="w-full p-6 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-brand-gold/50 transition-all text-white font-grotesk appearance-none hover:bg-white/[0.07]"
              style={{ colorScheme: "dark" }}
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 group-hover:text-brand-gold transition-colors">
              <CalendarIcon size={20} />
            </div>
          </div>
          <p className="text-[10px] text-gray-600 font-grotesk italic">
            * Consultations are subject to availability.
          </p>
        </div>

        <div className="space-y-6">
          <label className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-[0.2em] font-grotesk">
            <Clock size={14} className="text-brand-gold" /> Available Slots
          </label>
          <div className="grid grid-cols-2 gap-3">
            {TIME_SLOTS.map((slot) => (
              <button
                key={slot}
                onClick={() => onUpdate("time", slot)}
                className={`p-4 rounded-xl border text-sm font-bold transition-all duration-500 font-grotesk group relative overflow-hidden ${
                  time === slot 
                    ? "border-brand-gold bg-brand-gold text-black shadow-lg shadow-brand-gold/20" 
                    : "border-white/5 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white"
                }`}
              >
                <span className="relative z-10">{slot}</span>
                {time !== slot && (
                  <div className="absolute inset-0 bg-brand-gold/0 group-hover:bg-brand-gold/5 transition-colors" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="mt-auto pt-12 flex justify-between items-center">
        <button 
          onClick={onPrev}
          className="group px-8 py-4 rounded-full font-bold flex items-center gap-3 text-gray-400 hover:text-white transition-all hover:bg-white/5"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>
        <button 
          onClick={onNext}
          disabled={!isValid}
          className="bg-brand-gold text-black px-12 py-4 rounded-full font-bold flex items-center gap-3 hover:scale-105 active:scale-95 transition-all disabled:opacity-30 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-xl shadow-brand-gold/20"
        >
          Your Details <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}
