"use client"
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Mechanical Engineering Student',
    content: "The 1-on-1 mentorship completely changed my approach to drafting. I secured an internship immediately after completing the advanced course. The practical projects were exactly what employers look for.",
    rating: 5,
    image: 'https://picsum.photos/seed/t1/100/100'
  },
  {
    name: 'Priya Patel',
    role: 'Junior Design Engineer',
    content: "I needed to upgrade my skills for a promotion in manufacturing. The flexible timing and focus on industry standards rather than just software commands made this the best investment for my career.",
    rating: 5,
    image: 'https://picsum.photos/seed/t2/100/100'
  },
  {
    name: 'Amit Verma',
    role: 'Freelance Client',
    content: "We outsourced a complex set of fabrication drawings. The turnaround was incredible, and the DWG files were perfectly layered and dimensioned. Highly professional service.",
    rating: 5,
    image: 'https://picsum.photos/seed/t3/100/100'
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#0F172A] border-y border-slate-800" id="testimonials">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-space font-extrabold text-white mb-6">
            Trusted by Students & Clients
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-slate-900/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-800 relative shadow-sm"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>
              <p className="text-slate-300 mb-8 italic leading-relaxed">"{t.content}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <Image 
                  src={t.image} 
                  alt={t.name} 
                  width={48} 
                  height={48} 
                  className="rounded-full ring-2 ring-slate-800 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mt-1">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
