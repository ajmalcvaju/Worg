import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

const Counter = ({ target, duration = 2, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(target);
      if (start === end) return;

      let totalMiliseconds = duration * 1000;
      let incrementTime = (totalMiliseconds / end);

      let timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, target, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold mb-2">
        {count}+
      </div>
      <div className="text-white/50 text-sm uppercase tracking-widest">{label}</div>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-black relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
      
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden glass-card p-4">
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000" 
                  alt="Workspace" 
                  className="w-full h-full object-cover mix-blend-overlay opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-2xl font-bold">Creative Powerhouse</h3>
                  <p className="text-white/60">Where ideas come to life.</p>
                </div>
              </div>
            </div>
            
            {/* Floating Element */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-40 h-40 glass-card rounded-2xl flex flex-col items-center justify-center p-6 text-center"
            >
              <div className="text-3xl font-bold text-primary mb-1">10+</div>
              <div className="text-[10px] uppercase tracking-widest text-white/50">Global Awards</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm mb-6 block">Who We Are</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              We Craft Digital <br />
              <span className="text-white/40">Masterpieces</span>
            </h2>
            <p className="text-lg text-white/60 mb-10 leading-relaxed">
              Worg Studio is more than just a design agency. We are a collective of dreamers, 
              innovators, and perfectionists. Our mission is to transform brands into 
              extraordinary digital experiences that resonate with people.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <Counter target="250" label="Projects Done" />
              <Counter target="120" label="Happy Clients" />
              <Counter target="8" label="Years Exp." />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
