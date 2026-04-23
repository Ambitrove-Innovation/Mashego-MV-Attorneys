import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "@/components/ui/FadeUp";
import { BookingStep1 } from "./booking/BookingStep1";
import { BookingStep2 } from "./booking/BookingStep2";
import { BookingStep3 } from "./booking/BookingStep3";
import { BookingSuccess } from "./booking/BookingSuccess";
import { CheckCircle2 } from "lucide-react";

export function Contact() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const updateForm = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = () => setStep((s) => Math.min(4, s + 1));
  const handlePrev = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setStep(4), 500);
  };

  const resetForm = () => {
    setStep(1);
    setFormData({
      service: "",
      date: "",
      time: "",
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  return (
    <section id="contact" className="py-24 md:py-40 px-6 bg-[#050505] relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <FadeUp>
          <div className="text-center mb-16">
            <h2 className="font-clash text-4xl md:text-6xl mb-6 text-white">
              Secure Your <span className="text-brand-gold italic">Consultation</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto font-grotesk">
              Our experts are ready to provide the legal guidance you need. Book your appointment in minutes.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div className="glass p-8 md:p-14 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden min-h-[600px] flex flex-col">
            
            {/* Custom Progress Stepper */}
            {step < 4 && (
              <div className="flex items-center justify-between mb-16 relative px-4 md:px-10">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-white/10 -z-10" />
                <motion.div 
                  className="absolute left-0 top-1/2 -translate-y-1/2 h-[1px] bg-brand-gold -z-10"
                  animate={{ width: `${((step - 1) / 2) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
                
                {[1, 2, 3].map((num) => (
                  <div key={num} className="relative">
                    <motion.div 
                      animate={{ 
                        scale: step === num ? 1.2 : 1,
                        backgroundColor: step >= num ? "#D4AF37" : "#000",
                        borderColor: step >= num ? "#D4AF37" : "rgba(255,255,255,0.1)"
                      }}
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-clash text-sm border-2 transition-all duration-300 z-10 ${
                        step >= num ? "text-black font-bold" : "text-gray-500"
                      }`}
                    >
                      {step > num ? <CheckCircle2 size={24} /> : num}
                    </motion.div>
                    <span className={`absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-widest uppercase font-bold font-grotesk ${
                      step >= num ? "text-brand-gold" : "text-gray-600"
                    }`}>
                      {num === 1 ? "Service" : num === 2 ? "Schedule" : "Details"}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex-1">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <BookingStep1 
                    key="step1"
                    selectedService={formData.service} 
                    onSelect={(val) => updateForm("service", val)}
                    onNext={handleNext} 
                  />
                )}
                {step === 2 && (
                  <BookingStep2 
                    key="step2"
                    date={formData.date}
                    time={formData.time}
                    service={formData.service}
                    onUpdate={updateForm}
                    onNext={handleNext}
                    onPrev={handlePrev}
                  />
                )}
                {step === 3 && (
                  <BookingStep3 
                    key="step3"
                    formData={formData}
                    onUpdate={updateForm}
                    onPrev={handlePrev}
                    onSubmit={handleSubmit}
                  />
                )}
                {step === 4 && (
                  <BookingSuccess 
                    key="success"
                    name={formData.name}
                    service={formData.service}
                    date={formData.date}
                    time={formData.time}
                    onReset={resetForm}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
