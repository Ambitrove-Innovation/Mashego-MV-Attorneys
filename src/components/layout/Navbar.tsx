import { motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { NAV_ITEMS } from "@/constants";

export function Navbar() {
  const scrollTo = (id: string) => {
    const targetId = id.startsWith("#") ? id.slice(1) : id;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, x: "-50%", opacity: 0 }}
      animate={{ y: 0, x: "-50%", opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 left-1/2 z-50 w-[90%] max-w-6xl glass rounded-full px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <Logo className="w-8 h-8 text-white" />
        <h1 className="font-clash text-lg tracking-widest hidden sm:block pt-1 uppercase">
          MASHEGO MV
        </h1>
      </div>

      <div className="hidden md:flex gap-8 text-sm font-grotesk">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            onClick={() => scrollTo(item.href)}
            className="hover:text-brand-gold transition-colors cursor-pointer text-gray-300">
            {item.label}
          </button>
        ))}
      </div>

      <button
        onClick={() => scrollTo("#contact")}
        className="bg-brand-gold text-black px-6 py-2.5 rounded-full text-sm font-semibold hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg shadow-brand-gold/20">
        Book A Consultation
      </button>
    </motion.nav>
  );
}
