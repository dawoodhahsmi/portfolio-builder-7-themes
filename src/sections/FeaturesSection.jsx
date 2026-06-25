import { motion } from 'framer-motion';
import { Zap, Palette, Bot, Download, Layers, Monitor, Star } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const FEATURES = [
  {
    icon: Bot,
    color: 'from-cyan-500 to-blue-500',
    glow: 'cyan',
    title: 'AI-Powered Content',
    desc: 'Auto-generate compelling bios, taglines, and descriptions based on your skills and experience. Just enter your info.',
  },
  {
    icon: Zap,
    color: 'from-violet-500 to-purple-500',
    glow: 'violet',
    title: 'Real-Time Preview',
    desc: 'Watch your portfolio build itself as you type. Instant visual feedback across desktop, tablet, and mobile.',
  },
  {
    icon: Palette,
    color: 'from-pink-500 to-rose-500',
    glow: 'pink',
    title: '6 Premium Themes',
    desc: 'Choose from Developer Dark, Glassmorphism, Minimal, Futuristic, Luxury Black, or Neon Gradient.',
  },
  {
    icon: Layers,
    color: 'from-amber-500 to-orange-500',
    glow: 'amber',
    title: 'Drag & Drop Sections',
    desc: 'Reorder, hide, or show any portfolio section with fluid drag-and-drop. Full control over your layout.',
  },
  {
    icon: Download,
    color: 'from-green-500 to-emerald-500',
    glow: 'green',
    title: 'Export Anywhere',
    desc: 'Download as PDF, export clean HTML/CSS, or copy the shareable link. One-click portfolio deployment.',
  },
  {
    icon: Monitor,
    color: 'from-cyan-500 to-violet-500',
    glow: 'cyan',
    title: 'Fully Responsive',
    desc: 'Every portfolio looks stunning on all devices. Built with modern CSS grid and flexbox for pixel-perfect layouts.',
  },
];

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="glass border border-white/8 hover:border-white/15 rounded-2xl p-6 group transition-all duration-300"
    >
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
        <Icon size={22} className="text-white" />
      </div>
      <h3 className="font-syne font-semibold text-white text-lg mb-2">{feature.title}</h3>
      <p className="text-white/50 text-sm font-dm leading-relaxed">{feature.desc}</p>
    </motion.div>
  );
}

export default function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="features" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 glass border border-violet-500/30 rounded-full px-4 py-2 mb-6"
          >
            <Star size={12} className="text-violet-400" />
            <span className="text-xs font-dm text-white/60">Everything You Need</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-syne font-bold text-4xl md:text-5xl text-white mb-4"
          >
            Packed with <span className="gradient-text">powerful features</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-xl mx-auto font-dm"
          >
            Everything a modern developer needs to create a stunning online presence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => <FeatureCard key={i} feature={f} index={i} />)}
        </div>
      </div>
    </section>
  );
}
