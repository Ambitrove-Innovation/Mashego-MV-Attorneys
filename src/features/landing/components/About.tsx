import { FadeUp } from "@/components/ui/FadeUp";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const highlights = [
    { title: "Family Law", details: "Divorce, Custody, Maintenance" },
    { title: "Litigation", details: "Civil, Labour, Commercial" },
    { title: "Corporate Law", details: "Business & Legal Solutions" },
  ];

  return (
    <section
      id="about"
      className="py-24 md:py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
        <FadeUp>
          <div className="relative">
            <div className="inline-block py-1 px-3 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-6">
              <span className="text-brand-gold text-xs font-grotesk tracking-widest uppercase font-bold">
                About Our Firm
              </span>
            </div>
            <h2 className="font-clash text-4xl md:text-6xl mb-8 leading-tight text-white">
              Dedicated to{" "}
              <span className="text-brand-gold italic">Justice</span> &
              Professional Integrity
            </h2>

            <div className="text-gray-400 text-lg leading-relaxed space-y-6 font-grotesk">
              <p>
                Mashego MV Attorneys is a premier, dynamic law firm based in
                Pretoria, dedicated to delivering expert legal solutions
                tailored to our clients' unique challenges.
              </p>

              <div className="grid sm:grid-cols-1 gap-4 mt-8">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-gold/20 transition-colors group">
                    <div className="mt-1 bg-brand-gold/10 p-2 rounded-lg group-hover:bg-brand-gold/20 transition-colors">
                      <CheckCircle2 className="text-brand-gold w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-clash text-lg mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-500">{item.details}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="pt-4">
                Our approach is client-centric, efficient, and results-driven.
                We strive to build lasting relationships, providing sound advice
                and innovative solutions that secure your future.
              </p>
            </div>
          </div>
        </FadeUp>

        <FadeUp delay={0.2} className="relative">
          <div className="relative group">
            <div className="absolute -inset-4 border border-brand-gold/20 rounded-[2.5rem] group-hover:inset-0 transition-all duration-700" />
            <div className="relative overflow-hidden rounded-4xl border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&q=80&w=1000"
                alt="Legal Excellence Courtroom"
                className="w-full h-[500px] object-cover  transition-all duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-60" />
            </div>

            <div className="absolute -bottom-10 -left-10 glass p-10 rounded-4xl border border-white/10 hidden lg:block shadow-2xl">
              <div className="relative z-10">
                <p className="font-clash text-5xl text-brand-gold mb-1">10+</p>
                <p className="font-grotesk text-sm text-gray-400 font-medium tracking-widest uppercase">
                  Years of
                  <br />
                  Excellence
                </p>
              </div>
              <div className="absolute top-0 right-0 w-20 h-20 bg-brand-gold/5 rounded-full blur-2xl -mr-10 -mt-10" />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
