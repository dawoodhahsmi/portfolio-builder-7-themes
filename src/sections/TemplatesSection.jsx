import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';

const TEMPLATES = [
  // ── Original 3 ──
  {
    id: 'neon-developer',
    name: 'Neon Developer',
    desc: 'Cyan and pink code-first experience',
    tags: ['Neon', 'Dark', 'Code-focused'],
    gradient: 'from-[#050014] via-cyan-950 to-fuchsia-950',
    accent: '#00F0FF',
    popular: true,
  },
  {
    id: 'editorial-orange',
    name: 'Editorial Orange',
    desc: 'Bold typography with warm editorial energy',
    tags: ['Editorial', 'Orange', 'Light'],
    gradient: 'from-orange-50 via-white to-blue-100',
    accent: '#FF6B35',
    popular: false,
  },
  {
    id: 'creative-visionary',
    name: 'Creative Visionary',
    desc: 'Immersive glass, particles and expressive motion',
    tags: ['Creative', 'Particles', 'Glass'],
    gradient: 'from-[#0A0E27] via-blue-950 to-orange-950',
    accent: '#F7B801',
    popular: false,
  },
  // ── 4 new HTML-based themes ──
  {
    id: 'neon-signal',
    name: 'Neon Signal',
    desc: 'Editorial brutalism on a neon grid',
    tags: ['Neon', 'Dark', 'Grid'],
    gradient: 'from-[#050810] via-orange-950 to-cyan-950',
    accent: '#ff5a0a',
    popular: false,
  },
  {
    id: 'cyber-ultimate',
    name: 'Cyber Ultimate',
    desc: '3D hackathon site with cyan + violet glitch',
    tags: ['3D', 'Cyber', 'Glitch'],
    gradient: 'from-[#020510] via-cyan-950 to-fuchsia-950',
    accent: '#00F5FF',
    popular: false,
  },
  {
    id: 'aurora-mesh',
    name: 'Aurora Mesh',
    desc: 'Soft mesh gradients with WebGL hero',
    tags: ['Mesh', 'WebGL', 'Gradient'],
    gradient: 'from-[#0a0a0f] via-orange-950 to-blue-950',
    accent: '#ff6b35',
    popular: false,
  },
  {
    id: 'ember-plasma',
    name: 'Ember Plasma',
    desc: 'Ember + plasma aurora, motion-rich',
    tags: ['Ember', 'Plasma', 'Motion'],
    gradient: 'from-[#0b0a13] via-fuchsia-950 to-orange-950',
    accent: '#ff7a3c',
    popular: false,
  },
];

function TemplateCard({ template, index }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const { updateSettings } = usePortfolio();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative glass border border-white/8 hover:border-white/20 rounded-2xl overflow-hidden cursor-pointer"
    >
      {template.popular && (
        <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-cyan-500 to-violet-500 text-white text-xs px-2.5 py-1 rounded-full font-syne font-semibold">
          Popular
        </div>
      )}

      {/* Preview mockup */}
      <div className={`h-48 bg-gradient-to-br ${template.gradient} relative overflow-hidden`}>
        {/* Fake portfolio mockup lines */}
        <div className="absolute inset-0 p-5 flex flex-col gap-3">
          <div className="h-3 w-24 rounded-full opacity-60" style={{ background: template.accent }} />
          <div className="h-2 w-40 rounded-full bg-white/20" />
          <div className="h-2 w-32 rounded-full bg-white/10" />
          <div className="flex gap-2 mt-2">
            {[40, 55, 35].map((w, i) => (
              <div key={i} className="h-6 rounded-lg bg-white/10" style={{ width: `${w}px` }} />
            ))}
          </div>
          <div className="flex gap-2 mt-auto">
            {[1,2,3].map(i => (
              <div key={i} className="h-16 flex-1 rounded-xl" style={{ background: `${template.accent}15`, border: `1px solid ${template.accent}30` }} />
            ))}
          </div>
        </div>

        {/* Hover overlay */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: `${template.accent}25`, backdropFilter: 'blur(4px)' }}
        >
          <Link to="/dashboard" onClick={() => updateSettings('theme', template.id)}>
            <motion.button
              animate={{ scale: hovered ? 1 : 0.8 }}
              transition={{ type: 'spring', stiffness: 400 }}
              className="flex items-center gap-2 text-white text-sm font-syne font-semibold px-5 py-2.5 rounded-xl"
              style={{ background: template.accent }}
            >
              Use Template <ExternalLink size={14} />
            </motion.button>
          </Link>
        </motion.div>
      </div>

      <div className="p-4">
        <h3 className="font-syne font-semibold text-white mb-1">{template.name}</h3>
        <p className="text-sm text-white/50 font-dm mb-3">{template.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {template.tags.map(tag => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-white/8 text-white/50 font-dm border border-white/8">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function TemplatesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="templates" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 glass border border-cyan-500/30 rounded-full px-4 py-2 mb-6"
          >
            <Sparkles size={12} className="text-cyan-400" />
            <span className="text-xs font-dm text-white/60">Handcrafted Templates</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-syne font-bold text-4xl md:text-5xl text-white mb-4"
          >
            Pick your <span className="gradient-text">perfect style</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-base max-w-lg mx-auto font-dm"
          >
            Three complete layouts, each with its own personality, motion and exported HTML.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEMPLATES.map((t, i) => <TemplateCard key={t.id} template={t} index={i} />)}
        </div>
      </div>
    </section>
  );
}
