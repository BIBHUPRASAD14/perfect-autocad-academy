"use client"
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Check, Clock, Laptop, BookOpen } from 'lucide-react';

const courses = [
  {
    id: 'c1',
    title: '2D AutoCAD Fundamentals',
    level: 'Beginner',
    duration: '30 Days',
    mode: 'Online / Offline',
    price: '₹4,999',
    popular: false,
    highlights: [
      'Interface and Navigation',
      'Basic Draw and Modify Tools',
      'Layers and Properties',
      'Dimensions and Text',
      'Plotting and PDF Export',
      '2 Mini Projects'
    ]
  },
  {
    id: 'c2',
    title: 'Advanced 2D AutoCAD for Manufacturing',
    level: 'Intermediate',
    duration: '45 Days',
    mode: 'Online / Offline',
    price: '₹7,999',
    popular: false,
    highlights: [
      'Everything in Beginner',
      'Advanced Blocks & Attributes',
      'Parametric Drafting',
      'Engineering Drawings',
      'Manufacturing specific drafting',
      '5 Real-world Projects',
      'Placement Assistance'
    ]
  },
  {
    id: 'c3',
    title: 'EDM Wire Cut Machine Operation',
    level: 'Beginner',
    duration: '30 Days',
    mode: 'Online / Offline',
    price: '₹9,999',
    popular: false,
    highlights: [
      'Machine Setup & Safety',
      'Wire Threading',
      'Workpiece Positioning',
      'Operation Controls',
      'Basic Maintenance',
      'Practical Sessions'
    ]
  },
  {
    id: 'c4',
    title: 'EDM Wire Cut Programming',
    level: 'Advanced',
    duration: '45 Days',
    mode: 'Online / Offline',
    price: '₹14,999',
    popular: true,
    highlights: [
      'CNC Wire EDM Basics',
      'G-Code & M-Code Programming',
      'Toolpath Generation',
      'Cutting Strategies',
      'Optimization & Simulation',
      'Live Programming Projects'
    ]
  },
  {
    id: 'c5',
    title: 'Complete AutoCAD + EDM Wire Cut Professional',
    level: 'Professional',
    duration: '75 Days',
    mode: 'Online / Offline',
    price: '₹19,999',
    popular: false,
    highlights: [
      '2D AutoCAD',
      'Drawing Reading',
      'Wire Cut Operation',
      'Wire Cut Programming',
      'Industrial Projects',
      'Practical Training',
      'Job Ready Portfolio'
    ]
  }
];

export function Courses() {
  return (
    <section className="py-24 bg-[#0F172A]" id="courses">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-blue-400 font-semibold tracking-wide uppercase text-sm mb-4">
            <span className="w-8 h-px bg-[#2563EB]"></span> Training Programs <span className="w-8 h-px bg-[#2563EB]"></span>
          </div>
          <h2 className="text-3xl md:text-5xl font-space font-extrabold text-white mb-6">
            Master AutoCAD from Scratch
          </h2>
          <p className="text-slate-400 text-lg">
            Choose the right program to accelerate your career. All courses include certificate of completion and practical project portfolios.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {courses.map((course, idx) => (
            <motion.div 
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`relative bg-slate-900/50 backdrop-blur-xl rounded-3xl p-8 border ${course.popular ? 'border-[#2563EB] shadow-2xl shadow-blue-500/20 scale-105 z-10' : 'border-slate-800 shadow-sm'} flex flex-col h-full`}
            >
              {course.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-400 to-blue-600 text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg shadow-blue-500/20">
                  Most Popular
                </div>
              )}
              
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-slate-800 text-slate-300 text-[10px] font-bold tracking-wider uppercase rounded-full mb-4 border border-slate-700">
                  {course.level}
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">{course.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-4">
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4"/> {course.duration}</span>
                  <span className="flex items-center gap-1.5"><Laptop className="w-4 h-4"/> {course.mode}</span>
                </div>
                <div className="text-3xl font-black text-white">{course.price}</div>
              </div>

              <div className="border-t border-slate-800 pt-6 mb-8 flex-1">
                <ul className="space-y-4">
                  {course.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 flex-shrink-0 bg-emerald-500/20 rounded-full p-0.5">
                        <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                      </div>
                      <span className="text-slate-300 text-sm leading-tight">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                variant={course.popular ? 'premium' : 'outline'} 
                className={`w-full`}
                size="lg"
              >
                Enroll Now
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
