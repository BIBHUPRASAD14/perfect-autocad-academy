"use client"
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ArrowRight, PencilRuler, Building2, Cog, FileText } from 'lucide-react';

const services = [
  {
    icon: <PencilRuler className="w-8 h-8 text-blue-600" />,
    title: '2D AutoCAD Drafting',
    description: 'Precise 2D technical drawings, manufacturing documentation, and production drawing creation.',
    features: ['Technical Drawings', 'Production Plans', 'DWG Editing']
  },
  {
    icon: <Cog className="w-8 h-8 text-amber-500" />,
    title: 'Wire Cut Programming',
    description: 'Professional CNC Wire EDM programming services with optimized toolpaths and efficient cutting strategies.',
    features: ['CNC Programming', 'Toolpath Optimization', 'G-Code / M-Code']
  },
  {
    icon: <Building2 className="w-8 h-8 text-emerald-500" />,
    title: 'EDM Machine Operation',
    description: 'Expert EDM wire cut machine operation and setup for high-precision industrial manufacturing.',
    features: ['Machine Setup', 'Production Support', 'Wire Threading']
  },
  {
    icon: <FileText className="w-8 h-8 text-purple-500" />,
    title: 'PDF to DWG Conversion',
    description: 'Accurate conversion of PDF blueprints and legacy drawings into fully editable AutoCAD DWG formats.',
    features: ['Legacy Digitization', 'Drawing Interpretation', 'Layer Management']
  }
];

export function Services() {
  return (
    <section className="py-24 bg-[#0F172A] text-white relative overflow-hidden border-t border-slate-800" id="services">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#2563EB]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-blue-400 font-semibold tracking-wide uppercase text-sm mb-4">
              <span className="w-8 h-px bg-[#2563EB]"></span> Freelance Services
            </div>
            <h2 className="text-3xl md:text-5xl font-space font-extrabold mb-6 text-white">
              Professional CAD Drafting Services
            </h2>
            <p className="text-slate-400 text-lg">
              Outsource your drafting needs. I provide accurate, industry-standard CAD drawings with quick turnaround times for businesses and individuals.
            </p>
          </div>
          <Button variant="premium" className="shrink-0 bg-[#2563EB] hover:bg-blue-600 text-white border-0">
            Request a Quote <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl hover:bg-slate-800 transition-colors group"
            >
              <div className="bg-slate-800/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-slate-700 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
