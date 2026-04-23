import { motion } from "framer-motion";
import { CONTACT_INFO } from "@/constants";
import { ArrowRight, MousePointer2 } from "lucide-react";

export function Hero() {
  const scrollTo = (id: string) => {
    const targetId = id.startsWith("#") ? id.slice(1) : id;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden pt-32 pb-12 bg-[#030303]">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-brand-gold/5 rounded-full blur-[100px]" />
      </div>

      {/* Large Background Text */}
      <motion.h1
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 0.03, x: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute text-[18vw] font-clash text-white left-0 top-1/2 -translate-y-1/2 whitespace-nowrap select-none pointer-events-none uppercase tracking-tighter z-0">
        LEGAL MASTERY
      </motion.h1>

      <div className="max-w-7xl mx-auto w-full px-6 grid lg:grid-cols-2 items-center z-10 gap-16 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-[2px] bg-brand-gold" />
            <p className="text-sm text-brand-gold tracking-[0.4em] font-grotesk uppercase font-bold">
              Pretoria · South Africa
            </p>
          </div>

          <h2 className="font-clash text-6xl md:text-8xl leading-[0.95] mb-10 text-white">
            STRATEGIC <br />
            <span className="text-brand-gold italic">LEGAL</span> FORCE
          </h2>

          <p className="text-gray-400 mb-12 max-w-lg text-xl leading-relaxed font-grotesk">
            A dynamic law firm delivering bespoke legal strategies designed to
            protect your interests and secure a favorable future.
          </p>

          <div className="flex flex-wrap gap-6 items-center">
            <motion.a
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px -10px rgba(197, 165, 114, 0.3)",
              }}
              whileTap={{ scale: 0.98 }}
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
              className="bg-brand-gold text-black px-10 py-5 rounded-full font-bold flex items-center gap-3 transition-all duration-300">
              Consult Now <ArrowRight size={20} />
            </motion.a>
            <motion.button
              whileHover={{ x: 5, color: "#C5A572" }}
              onClick={() => scrollTo("#services")}
              className="group flex items-center gap-3 text-white px-6 py-5 transition-all duration-300 font-bold uppercase tracking-widest text-sm cursor-pointer">
              Explore Services{" "}
              <div className="w-2 h-2 rounded-full bg-brand-gold group-hover:scale-150 transition-transform" />
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="relative hidden lg:block">
          <div className="relative">
            {/* Visual Frame */}
            <div className="absolute -inset-6 border border-brand-gold/20 rounded-[3rem] -z-10 animate-pulse" />
            <div className="absolute -inset-3 border border-brand-gold/10 rounded-[2.5rem] -z-10" />

            <div className="relative overflow-hidden rounded-4xl shadow-2xl border border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800"
                alt="Professional Attorney Office"
                className="h-[70vh] w-full object-cover transition-all duration-1000 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />

              <div className="absolute bottom-8 right-8 flex items-center gap-3 text-white/50 font-grotesk text-xs uppercase tracking-widest">
                <MousePointer2 size={14} className="animate-bounce" />
                <span>Interact</span>
              </div>
            </div>

            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute -bottom-10 -left-10 glass p-8 rounded-4xl z-20 border border-white/10 shadow-2xl">
              <div className="text-brand-gold font-clash text-4xl mb-1">
                15+
              </div>
              <div className="text-gray-400 text-xs tracking-[0.2em] uppercase font-bold font-grotesk">
                Years of
                <br />
                Expertise
              </div>
              <div className="absolute top-0 right-0 w-2 h-2 bg-brand-gold rounded-full m-4 animate-ping" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <div className="w-[2px] h-12 bg-linear-to-b from-brand-gold to-transparent" />
      </motion.div>
    </section>
  );
}
