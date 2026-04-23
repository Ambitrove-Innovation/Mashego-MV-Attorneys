import { FadeUp } from "@/components/ui/FadeUp";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { CONTACT_INFO } from "@/constants";

export function Location() {
  return (
    <section className="px-6 pb-24 md:pb-32 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Info Card */}
            <div className="lg:col-span-1 glass p-10 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-brand-gold/10 transition-all" />
              
              <h3 className="font-clash text-3xl mb-8 text-white">Visit Our <span className="text-brand-gold">Office</span></h3>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Address</p>
                    <p className="text-gray-300 font-grotesk text-sm leading-relaxed">{CONTACT_INFO.address}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Phone</p>
                    <p className="text-gray-300 font-grotesk text-sm">{CONTACT_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Email</p>
                    <p className="text-gray-300 font-grotesk text-sm">{CONTACT_INFO.email}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Hours</p>
                    <p className="text-gray-300 font-grotesk text-sm">{CONTACT_INFO.officeHours}</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <a 
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONTACT_INFO.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full text-center py-4 rounded-full bg-brand-gold text-black font-bold font-grotesk hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-gold/20"
                >
                  Get Directions
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="lg:col-span-2 h-[500px] lg:h-full min-h-[450px] border border-white/10 rounded-[2.5rem] overflow-hidden bg-white/5 relative group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.689588640376!2d28.338830800000004!3d-25.747776899999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e955f1e043d96a7%3A0x3fb8ccd1242a494e!2sMASHEGO%20MV%20ATTORNEYS!5e0!3m2!1sen!2sza!4v1776949683624!5m2!1sen!2sza"
                className="w-full h-full border-0 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mashego MV Attorneys Location"
              ></iframe>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
