"use client";

import { motion } from "framer-motion";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import MagneticButton from "@/components/MagneticButton";

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-32 pb-32 px-6 md:px-12 w-full max-w-[1400px] mx-auto flex flex-col justify-center selection:bg-accent selection:text-white">
      
      {/* HEADER: FULL WIDTH TO PREVENT OVERFLOW COLLISION */}
      <div className="w-full mb-16 md:mb-24">
        <h3 className="text-sm font-black uppercase tracking-widest text-[#86868b] mb-4 md:mb-8">Support / Connect</h3>
        <AnimatedTextReveal text="CONTACT" className="text-7xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter leading-none block text-foreground" />
      </div>

      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 w-full border-t-[4px] border-foreground/10 pt-16">
        
        {/* LEFT COLUMN: CONTEXT */}
        <div className="w-full lg:w-5/12 flex flex-col justify-start">
          <p className="text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tighter leading-tight max-w-xl text-foreground">
             We engineer athletic tools for the future. <br/><br/> Have a question, idea, or issue? Let us know.
          </p>
        </div>

        {/* RIGHT COLUMN: REFINED PURE FORM */}
        <div className="w-full lg:w-7/12 flex flex-col justify-center">
          <motion.form 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
            className="flex flex-col gap-12 sm:gap-16 w-full max-w-3xl" 
            onSubmit={(e) => e.preventDefault()}
          >
            
            <div className="flex flex-col gap-4 relative group">
              <label htmlFor="name" className="text-sm font-black uppercase tracking-widest text-[#86868b] transition-colors group-focus-within:text-foreground">Identification</label>
              <input 
                type="text" 
                id="name" 
                autoComplete="off"
                placeholder="YOUR FULL NAME"
                className="bg-transparent border-b-[4px] border-foreground/20 pb-4 text-2xl md:text-4xl font-black uppercase tracking-tight focus:outline-none focus:border-foreground transition-colors placeholder:text-foreground/30 text-foreground w-full"
              />
            </div>

            <div className="flex flex-col gap-4 relative group">
              <label htmlFor="email" className="text-sm font-black uppercase tracking-widest text-[#86868b] transition-colors group-focus-within:text-foreground">Network</label>
              <input 
                type="email" 
                id="email" 
                autoComplete="off"
                placeholder="YOUR EMAIL"
                className="bg-transparent border-b-[4px] border-foreground/20 pb-4 text-2xl md:text-4xl font-black uppercase tracking-tight focus:outline-none focus:border-foreground transition-colors placeholder:text-foreground/30 text-foreground w-full"
              />
            </div>
            
            <div className="flex flex-col gap-4 relative group">
              <label htmlFor="message" className="text-sm font-black uppercase tracking-widest text-[#86868b] transition-colors group-focus-within:text-foreground">Transmission Log</label>
              <textarea 
                id="message" 
                rows={3}
                placeholder="ENTER SECURE MESSAGE..."
                className="bg-transparent border-b-[4px] border-foreground/20 pb-4 text-xl md:text-3xl font-bold uppercase tracking-tight focus:outline-none focus:border-foreground transition-colors resize-none placeholder:text-foreground/30 text-foreground w-full"
              />
            </div>

            <div className="mt-8 flex justify-end">
              <MagneticButton>
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  type="submit" 
                  className="w-full md:w-auto bg-foreground text-background font-black uppercase tracking-widest py-6 px-16 text-xl hover:bg-accent hover:text-white transition-all duration-300 shadow-xl"
                >
                  Confirm Request
                </motion.button>
              </MagneticButton>
            </div>
          </motion.form>
        </div>

      </div>

    </main>
  );
}
