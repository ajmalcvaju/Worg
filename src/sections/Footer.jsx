import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin, ArrowUpRight, Github } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Instagram, href: "#", name: "Instagram" },
    { icon: Twitter, href: "#", name: "Twitter" },
    { icon: Linkedin, href: "#", name: "LinkedIn" },
    { icon: Github, href: "#", name: "GitHub" },
  ];

  return (
    <footer className="pt-24 pb-12 px-6 md:px-12 lg:px-24 bg-black border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div>
            <motion.a
              href="#home"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl font-bold tracking-tighter mb-8 block"
            >
              WORG<span className="text-primary">.</span>
            </motion.a>
            <p className="text-xl text-white/50 leading-relaxed max-w-md mb-12">
              We create bold and innovative digital experiences that redefine branding. 
              Let's build something extraordinary together.
            </p>
            <div className="flex space-x-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 lg:justify-items-end">
            <div className="space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary">Explore</h4>
              <ul className="space-y-4">
                {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-lg text-white/60 hover:text-white transition-colors flex items-center group">
                      {item}
                      <ArrowUpRight size={16} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a href="mailto:hello@worgstudio.com" className="text-lg text-white/60 hover:text-white transition-colors">
                    hello@worgstudio.com
                  </a>
                </li>
                <li className="text-lg text-white/60">
                  +91 8714156151
                </li>
                <li className="text-lg text-white/60">
                  New Delhi, India
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-white/30 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} Worg Studio. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
