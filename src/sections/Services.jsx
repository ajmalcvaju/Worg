import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, PenTool, Layout, Share2, Video, Rocket } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, delay }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      style={{ perspective: 1000 }}
      className="glass-card group p-8 rounded-3xl relative overflow-hidden cursor-pointer"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon size={120} />
      </div>
      
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
        <Icon size={32} className="text-white" />
      </div>
      
      <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-white/50 leading-relaxed mb-6">{description}</p>
      
      <div className="flex items-center text-sm font-bold tracking-widest uppercase text-primary group-hover:translate-x-2 transition-transform">
        Learn More <Rocket size={16} className="ml-2" />
      </div>
      
      <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/20 transition-all rounded-3xl" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      icon: Palette,
      title: "Branding",
      description: "We create cohesive brand identities that resonate with your audience and stand the test of time.",
    },
    {
      icon: PenTool,
      title: "Logo Design",
      description: "Our logo designs are iconic, memorable, and represent the core essence of your business.",
    },
    {
      icon: Layout,
      title: "UI/UX Design",
      description: "User-centric interfaces that are beautiful, intuitive, and designed for maximum engagement.",
    },
    {
      icon: Share2,
      title: "Social Media Design",
      description: "Engage your audience with visually stunning graphics tailored for all social platforms.",
    },
    {
      icon: Video,
      title: "Motion Graphics",
      description: "Bring your brand to life with dynamic animations and high-quality video content.",
    },
    {
      icon: Rocket,
      title: "Digital Strategy",
      description: "Data-driven strategies to grow your digital presence and achieve business goals.",
    },
  ];

  return (
    <section id="services" className="section-padding bg-background relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[150px] rounded-full -z-10" />
      
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-[0.4em] text-sm mb-4 block"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold"
          >
            What We Do <span className="text-white/40">Best</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} {...service} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
