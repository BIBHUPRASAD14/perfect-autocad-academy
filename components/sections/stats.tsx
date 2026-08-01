"use client"
import { motion } from 'motion/react';

export function Stats() {
  const stats = [
    { value: '2,500+', label: 'Students Trained' },
    { value: '350+', label: 'Projects Completed' },
    { value: '10+', label: 'Years of Experience' },
    { value: '99%', label: 'Client Satisfaction' },
  ];

  return (
    <section className="py-16 bg-[#0F172A] border-y border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-slate-800">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="text-center px-4"
            >
              <div className="text-4xl md:text-5xl font-space font-black text-white mb-2">
                {stat.value}
              </div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
