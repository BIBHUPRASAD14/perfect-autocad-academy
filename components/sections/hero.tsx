"use client"
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#0F172A]">
      {/* Background decoration */}
      <div className="absolute -inset-4 bg-[#2563EB]/10 blur-3xl rounded-full z-0 opacity-50 translate-x-1/3 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/20 text-blue-400 text-[10px] font-bold uppercase tracking-wider mb-6">
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#F59E0B] animate-pulse"></span>
              2D AutoCAD & EDM Wire Cut Expert
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-space font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
              Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">2D AutoCAD</span> & EDM Wire Cut Training
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-400 mb-8 leading-relaxed">
              Learn industry-focused 2D AutoCAD drafting, EDM Wire Cut machine operation, and CNC Wire Cut programming through practical, hands-on training and real manufacturing projects.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button size="lg" variant="premium" className="gap-2">
                Enroll Now <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline">
                Hire for Technical Drafting
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 text-sm text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span>100% Practical Learning</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span>Placement Assistance</span>
              </div>
            </div>
          </motion.div>

          {/* Image/Visual side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/20 border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-4">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#2563EB 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}></div>
              <Image 
                src="https://picsum.photos/seed/manufacturing/800/600" 
                alt="CNC EDM Wire Cut Training" 
                fill
                className="object-cover rounded-xl"
                referrerPolicy="no-referrer"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 to-transparent rounded-xl"></div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 bg-slate-900/80 backdrop-blur-xl p-4 rounded-xl shadow-lg border border-slate-700 flex items-center gap-4">
                <div className="bg-[#2563EB]/20 p-2 rounded-lg text-blue-400 font-bold text-xl border border-[#2563EB]/30">
                  10+
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Years Experience</p>
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">In Industry</p>
                </div>
              </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute -z-10 top-10 -right-10 w-64 h-64 bg-[#2563EB]/20 rounded-full blur-3xl"></div>
            <div className="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-[#F59E0B]/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
