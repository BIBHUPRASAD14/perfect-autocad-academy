"use client"
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

const faqs = [
  { q: 'Do I need prior experience to join the beginner course?', a: 'No prior experience is needed. The beginner course starts from the absolute basics, covering interface navigation before moving on to drawing commands.' },
  { q: 'What software version do you teach?', a: 'I teach using the latest version of AutoCAD, but the core principles apply to any version from 2018 onwards.' },
  { q: 'Is this a recorded course or live training?', a: 'This is 100% live, interactive training. You get real-time feedback and personal attention, unlike pre-recorded video courses.' },
  { q: 'Do you provide software installation support?', a: 'Yes, I guide students on how to access the official Autodesk student version for educational purposes.' },
  { q: 'Will I get a certificate?', a: 'Yes, upon successful completion of the course and assigned projects, you will receive a verifiable certificate of completion.' },
  { q: 'Do you provide CAD drafting and EDM programming services for clients?', a: 'Yes, I work with clients globally, delivering technical drawings and CNC programs according to specific manufacturing standards.' }
];

export function FAQ() {
  return (
    <section className="py-24 bg-[#0F172A]" id="faq">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-space font-extrabold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400">Got questions? We've got answers.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion.Root type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <Accordion.Item 
                key={i} 
                value={`item-${i}`}
                className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl overflow-hidden shadow-sm"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="flex items-center justify-between w-full p-6 text-left font-semibold text-white hover:text-[#2563EB] transition-colors [&[data-state=open]>svg]:rotate-180">
                    {faq.q}
                    <ChevronDown className="w-5 h-5 text-slate-500 transition-transform duration-300" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden text-slate-400 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="p-6 pt-0 leading-relaxed">
                    {faq.a}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </motion.div>
      </div>
    </section>
  );
}
