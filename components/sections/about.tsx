"use client"
import { motion } from 'motion/react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Medal, GraduationCap, Briefcase } from 'lucide-react';

export function About() {
  return (
    <section className="py-24 bg-[#0F172A] relative overflow-hidden" id="about">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                  <Image src="https://picsum.photos/seed/drafting/400/533" alt="2D Engineering Drawing" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="bg-slate-900/50 p-6 rounded-3xl backdrop-blur-xl shadow-sm border border-slate-800 flex flex-col items-center justify-center text-center">
                  <Medal className="w-8 h-8 text-[#F59E0B] mb-3" />
                  <h4 className="font-bold text-white">Autodesk</h4>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mt-1">Certified Professional</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-[#2563EB] p-6 rounded-3xl text-white flex flex-col items-center justify-center text-center shadow-lg shadow-blue-500/20 border border-blue-500/50">
                  <GraduationCap className="w-8 h-8 text-white mb-3" />
                  <h4 className="font-bold">1-on-1</h4>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-blue-200 mt-1">Mentorship</p>
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                  <Image src="https://picsum.photos/seed/edmwire/400/533" alt="EDM Wire Cut Machine" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-blue-400 font-semibold tracking-wide uppercase text-sm mb-4">
              <span className="w-8 h-px bg-[#2563EB]"></span> About The Academy
            </div>
            <h2 className="text-3xl md:text-4xl font-space font-extrabold text-white mb-6 leading-tight">
              Bridging the Gap Between Academia and Industry
            </h2>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              I am an experienced professional specializing in 2D AutoCAD drafting, engineering drawings, manufacturing documentation, EDM wire cut programming, and machine operation. This is a personalized mentorship program to get you industry-ready.
            </p>
            <p className="text-slate-400 mb-8 leading-relaxed">
              With extensive experience handling real-world manufacturing and industrial projects, I bring the factory floor into the classroom. My students don't just learn tools; they learn how to prepare precise technical drawings, program CNC wire EDM, and deliver results that meet stringent industrial standards.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800">
                Read Full Biography
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
