import { motion } from "framer-motion";
import { CheckCircle2, Calendar, Clock, Briefcase } from "lucide-react";

interface Props {
  name: string;
  service: string;
  date: string;
  time: string;
  onReset: () => void;
}

export function BookingSuccess({ name, service, date, time, onReset }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center h-full text-center py-6"
    >
      <div className="relative mb-10">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 12, delay: 0.2 }}
          className="w-24 h-24 bg-brand-gold text-black rounded-full flex items-center justify-center relative z-10 shadow-2xl shadow-brand-gold/40"
        >
          <CheckCircle2 size={48} strokeWidth={2.5} />
        </motion.div>
        {/* Decorative Rings */}
        <div className="absolute inset-0 w-24 h-24 bg-brand-gold/20 rounded-full animate-ping" />
        <div className="absolute -inset-4 border border-brand-gold/10 rounded-full animate-pulse" />
      </div>

      <h3 className="font-clash text-4xl md:text-5xl mb-4 text-white">Confirmation</h3>
      <p className="text-gray-400 max-w-md mx-auto leading-relaxed mb-12 font-grotesk text-lg">
        Thank you, <span className="text-white font-medium">{name}</span>. Your legal consultation has been successfully scheduled.
      </p>
      
      <div className="grid grid-cols-1 gap-4 w-full max-w-sm mb-12">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 text-left">
          <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
            <Briefcase size={20} />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Service</p>
            <p className="text-white font-medium font-grotesk">{service}</p>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 text-left">
          <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
            <Calendar size={20} />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Date</p>
            <p className="text-white font-medium font-grotesk">{date}</p>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 text-left">
          <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Time</p>
            <p className="text-white font-medium font-grotesk">{time}</p>
          </div>
        </div>
      </div>

      <div className="mb-12">
        <p className="text-sm text-gray-500 font-grotesk mb-2">Check your inbox</p>
        <p className="text-white/60 text-xs font-grotesk">A calendar invite and confirmation email have been sent.</p>
      </div>

      <button 
        onClick={onReset}
        className="text-brand-gold hover:text-white transition-colors font-bold font-grotesk underline underline-offset-8 decoration-brand-gold/30 hover:decoration-white"
      >
        Book another session
      </button>
    </motion.div>
  );
}
