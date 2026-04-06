import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "CEO, TechNova",
      content: "Worg Studio completely transformed our brand identity. Their attention to detail and creative vision is unmatched.",
      stars: 5,
    },
    {
      id: 2,
      name: "Sarah Miller",
      role: "Marketing Director, Aura",
      content: "The best design agency we've worked with. They truly understand modern aesthetics and user experience.",
      stars: 5,
    },
    {
      id: 3,
      name: "David Chen",
      role: "Founder, Zenith",
      content: "Innovative, professional, and highly creative. Worg Studio delivered beyond our expectations.",
      stars: 5,
    },
  ];

  return (
    <section id="testimonials" className="section-padding bg-black relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-secondary/10 blur-[150px] rounded-full -z-10" />
      
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-[0.4em] text-sm mb-4 block"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold"
          >
            What Clients <span className="text-white/40">Say</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-10 rounded-3xl relative group"
            >
              <div className="absolute top-10 right-10 text-white/5 group-hover:text-primary/20 transition-colors">
                <Quote size={80} />
              </div>
              
              <div className="flex space-x-1 mb-6">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-lg text-white/70 italic mb-8 relative z-10">
                "{t.content}"
              </p>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary p-[2px]">
                  <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.name}`} 
                      alt={t.name} 
                    />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <p className="text-sm text-white/50">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
