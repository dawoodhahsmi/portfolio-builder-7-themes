import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Zap, ArrowRight, Sparkles, Globe } from 'lucide-react';
import { staggerContainer, fadeUp } from '../animations/variants';

const FLOATING_CARDS = [
  { icon: '⚡', label: 'Live Preview', x: '-12%', y: '30%', delay: 0 },
  { icon: '🎨', label: '6 Themes', x: '85%', y: '20%', delay: 0.3 },
  { icon: '🤖', label: 'AI Bio', x: '-8%', y: '65%', delay: 0.6 },
  { icon: '📱', label: 'Responsive', x: '88%', y: '60%', delay: 0.9 },
];

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-grid pt-24 pb-16">
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-cyan-500/8 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-violet-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-cyan-500/8 blur-[80px] pointer-events-none" />

      {/* Floating decoration cards */}
      {FLOATING_CARDS.map((card, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:flex items-center gap-2 glass border border-white/10 rounded-2xl px-4 py-3 z-10"
          style={{ left: card.x, top: card.y }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { delay: card.delay + 1.2, duration: 0.6 } }}
          whileHover={{ y: -4, scale: 1.05 }}
        >
          <span className="text-2xl">{card.icon}</span>
          <span className="text-sm text-white/70 font-dm whitespace-nowrap">{card.label}</span>
        </motion.div>
      ))}

      {/* Center orbiting ring */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          style={{ y }}
          className="w-[600px] h-[600px] rounded-full border border-white/4 absolute"
        />
        <div className="w-[450px] h-[450px] rounded-full border border-white/[0.03] absolute" />
      </div>

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-5xl mx-auto px-6"
      >
        {/* Announcement badge */}
        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 glass border border-cyan-500/30 rounded-full px-4 py-2 mb-8">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-dm text-white/70">AI-Powered Portfolio Builder</span>
          <Sparkles size={12} className="text-cyan-400" />
        </motion.div>

        {/* Main headline */}
        <motion.h1 variants={fadeUp} className="font-syne font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-6">
          <span className="text-white">Build Your</span>
          <br />
          <span className="gradient-text">Dream Portfolio</span>
          <br />
          <span className="text-white/80">In Minutes.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p variants={fadeUp} className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 font-dm leading-relaxed">
          Fill in your details. Watch your professional portfolio come alive with stunning themes, AI-generated content, and instant deployment-ready code.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/dashboard">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(6,182,212,0.4)' }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-syne font-semibold px-8 py-4 rounded-2xl text-base"
            >
              <Zap size={18} />
              Start Building Free
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>
          <Link to="/preview">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 glass border border-white/15 hover:border-white/30 text-white/80 hover:text-white px-8 py-4 rounded-2xl text-base font-dm transition-all"
            >
              <Globe size={16} />
              View Live Demo
            </motion.button>
          </Link>
        </motion.div>

        {/* Social proof */}
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-6 mt-12 pt-12 border-t border-white/8">
          {[['500+', 'Portfolios Created'], ['6', 'Beautiful Themes'], ['AI', 'Content Generation']].map(([num, label]) => (
            <div key={label} className="text-center">
              <p className="font-syne font-bold text-2xl text-white">{num}</p>
              <p className="text-xs text-white/40 font-dm mt-0.5">{label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 font-dm">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-cyan-500/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
