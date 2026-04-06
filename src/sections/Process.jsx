import React from 'react';
import { motion } from 'framer-motion';

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Research",
      description: "We deep dive into your industry, competitors, and target audience to uncover unique insights.",
    },
    {
      number: "02",
      title: "Strategy",
      description: "Developing a clear roadmap and concept that aligns with your business goals and vision.",
    },
    {
      number: "03",
      title: "Design",
      description: "Bringing ideas to life through high-end visuals, typography, and interactive elements.",
    },
    {
      number: "04",
      title: "Delivery",
      description: "Finalizing and launching the project while ensuring everything is polished to perfection.",
    },
  ];

  return (
    <section id="process" className="section-padding bg-background relative overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-[0.4em] text-sm mb-4 block"
          >
            Our Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold"
          >
            How We <span className="text-white/40">Work</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -z-10" />
          
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl relative group hover:bg-white/10 transition-colors"
            >
              <div className="text-5xl font-black text-white/5 mb-6 group-hover:text-primary/20 transition-colors">
                {step.number}
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-white/50 leading-relaxed">{step.description}</p>
              
              <div className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full m-8 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
