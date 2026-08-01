"use client"
import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Valid phone number required'),
  inquiryType: z.enum(['training', 'freelance']),
  message: z.string().min(10, 'Message is too short'),
});

type FormData = z.infer<typeof formSchema>;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      inquiryType: 'training'
    }
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section className="py-24 bg-[#0F172A] border-t border-slate-800" id="contact">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 text-blue-400 font-semibold tracking-wide uppercase text-sm mb-4">
              <span className="w-8 h-px bg-[#2563EB]"></span> Let's Connect
            </div>
            <h2 className="text-3xl md:text-5xl font-space font-extrabold text-white mb-6">
              Start Your Journey Today
            </h2>
            <p className="text-slate-400 text-lg mb-12">
              Whether you want to master AutoCAD or need professional drafting services, I'm here to help. Reach out directly or fill the form.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-800/50 rounded-xl flex items-center justify-center shrink-0 border border-slate-700">
                  <Phone className="w-6 h-6 text-[#2563EB]" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Call Me</h4>
                  <p className="text-slate-400">+91 82917 48035</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mt-1">Mon-Sat, 9am to 6pm</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-800/50 rounded-xl flex items-center justify-center shrink-0 border border-slate-700">
                  <Mail className="w-6 h-6 text-[#2563EB]" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Email Me</h4>
                  <p className="text-slate-400">b.a.bhattacharjee18@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-800/50 rounded-xl flex items-center justify-center shrink-0 border border-slate-700">
                  <MapPin className="w-6 h-6 text-[#2563EB]" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Office Location</h4>
                  <p className="text-slate-400">Kalyan, Maharashtra, India</p>
                </div>
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full sm:w-auto bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20 gap-2 font-bold shadow-lg shadow-emerald-500/10 transition-colors"
              onClick={() => window.open('https://wa.me/918291748035?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20AutoCAD%20and%20EDM%20Wire%20Cut%20training.', '_blank')}
            >
              <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900/50 backdrop-blur-xl p-8 rounded-3xl border border-slate-800 shadow-xl"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
            
            {isSuccess ? (
              <div className="bg-emerald-500/10 text-emerald-400 p-6 rounded-xl border border-emerald-500/20 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                </div>
                <h4 className="font-bold mb-2 text-white">Message Sent!</h4>
                <p className="text-sm">Thank you for reaching out. I'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Name</label>
                    <input 
                      {...register('name')}
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-900/50 text-white ${errors.name ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-700 focus:ring-[#2563EB]'} focus:outline-none focus:ring-2 focus:border-transparent transition-shadow placeholder:text-slate-600`}
                      placeholder="John Doe"
                    />
                    {errors.name && <span className="text-[10px] font-bold text-red-400">{errors.name.message}</span>}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Phone</label>
                    <input 
                      {...register('phone')}
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-900/50 text-white ${errors.phone ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-700 focus:ring-[#2563EB]'} focus:outline-none focus:ring-2 focus:border-transparent transition-shadow placeholder:text-slate-600`}
                      placeholder="+91 98765 43210"
                    />
                    {errors.phone && <span className="text-[10px] font-bold text-red-400">{errors.phone.message}</span>}
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Email</label>
                  <input 
                    {...register('email')}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-900/50 text-white ${errors.email ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-700 focus:ring-[#2563EB]'} focus:outline-none focus:ring-2 focus:border-transparent transition-shadow placeholder:text-slate-600`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className="text-[10px] font-bold text-red-400">{errors.email.message}</span>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">I am interested in</label>
                  <select 
                    {...register('inquiryType')}
                    className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-shadow"
                  >
                    <option value="training">Training / Course Enrollment</option>
                    <option value="freelance">Freelance / Project Work</option>
                  </select>
                </div>

                {watch('inquiryType') === 'training' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Select Course</label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-shadow"
                    >
                      <option value="course_1">2D AutoCAD Fundamentals</option>
                      <option value="course_2">Advanced 2D AutoCAD for Manufacturing</option>
                      <option value="course_3">EDM Wire Cut Machine Operation</option>
                      <option value="course_4">EDM Wire Cut Programming</option>
                      <option value="course_5">Complete AutoCAD + EDM Wire Cut Professional</option>
                    </select>
                  </div>
                )}

                {watch('inquiryType') === 'freelance' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Project Type</label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-shadow"
                    >
                      <option value="drafting">2D AutoCAD Drafting</option>
                      <option value="mfg">Manufacturing Drawings</option>
                      <option value="technical">Technical Drawings</option>
                      <option value="wirecut">Wire Cut Programming</option>
                      <option value="editing">DWG Editing</option>
                      <option value="pdf">PDF to DWG</option>
                      <option value="docs">Engineering Documentation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Message</label>
                  <textarea 
                    {...register('message')}
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-900/50 text-white ${errors.message ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-700 focus:ring-[#2563EB]'} focus:outline-none focus:ring-2 focus:border-transparent transition-shadow resize-none placeholder:text-slate-600`}
                    placeholder="Tell me about your requirements..."
                  ></textarea>
                  {errors.message && <span className="text-[10px] font-bold text-red-400">{errors.message.message}</span>}
                </div>

                <Button type="submit" size="lg" className="w-full bg-[#2563EB] hover:bg-blue-600 text-white font-bold shadow-lg shadow-blue-500/20" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : (
                    <>Send Message <Send className="w-4 h-4 ml-2" /></>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Temporary CheckCircle icon since it wasn't imported at top
function CheckCircle(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
