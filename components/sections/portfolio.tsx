"use client"
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';

const categories = ['All', 'Manufacturing', 'Wire Cut EDM', 'Technical Drawings'];

const projects = [
  { id: 1, title: 'Machine Component Layout', category: 'Manufacturing', image: 'https://picsum.photos/seed/machinecomp/600/400' },
  { id: 2, title: 'CNC Wire EDM Toolpath', category: 'Wire Cut EDM', image: 'https://picsum.photos/seed/edmtoolpath/400/600' },
  { id: 3, title: 'Production Drawing Sheet', category: 'Technical Drawings', image: 'https://picsum.photos/seed/productiondwg/600/600' },
  { id: 4, title: 'Industrial Part Program', category: 'Wire Cut EDM', image: 'https://picsum.photos/seed/partprogram/800/500' },
  { id: 5, title: 'Precision Assembly Draft', category: 'Manufacturing', image: 'https://picsum.photos/seed/assemblydraft/500/500' },
  { id: 6, title: 'Legacy PDF Conversion', category: 'Technical Drawings', image: 'https://picsum.photos/seed/pdfconvert/600/400' },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );

  return (
    <section className="py-24 bg-[#0F172A]" id="portfolio">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-blue-400 font-semibold tracking-wide uppercase text-sm mb-4">
            <span className="w-8 h-px bg-[#2563EB]"></span> Our Work <span className="w-8 h-px bg-[#2563EB]"></span>
          </div>
          <h2 className="text-3xl md:text-5xl font-space font-extrabold text-white mb-6">
            Recent CAD Projects
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold tracking-wide transition-all ${
                activeCategory === cat
                  ? 'bg-[#2563EB] text-white shadow-lg shadow-blue-500/20'
                  : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 border border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-style grid (simplified with CSS grid) */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-3xl overflow-hidden bg-slate-900 shadow-xl border border-slate-800 aspect-[4/3] cursor-pointer"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[#2563EB] text-[10px] font-bold uppercase tracking-widest mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-white font-bold text-xl">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
