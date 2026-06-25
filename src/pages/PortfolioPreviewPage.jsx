import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Download, Share2, ExternalLink, Link2,
  Mail, MapPin, Globe, Star, Code2,
  GraduationCap, Copy, Check
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { staggerContainer, fadeUp, scaleIn } from '../animations/variants';
import { generatePortfolioHTML } from '../utils/exportHTML';

/* ─── theme map ─── */
const THEMES = {
  'developer-dark': { bg:'#060A14', surface:'rgba(255,255,255,0.04)', border:'rgba(255,255,255,0.08)', text:'#fff', muted:'rgba(255,255,255,0.55)', accent:'#06B6D4', accent2:'#8B5CF6', headFont:"'Syne',sans-serif", bodyFont:"'DM Sans',sans-serif", gridLines:true },
  'glassmorphism': { bg:'linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)', surface:'rgba(255,255,255,0.08)', border:'rgba(255,255,255,0.15)', text:'#fff', muted:'rgba(255,255,255,0.55)', accent:'#e94560', accent2:'#a855f7', headFont:"'Outfit',sans-serif", bodyFont:"'Outfit',sans-serif", glass:true },
  'minimal': { bg:'#fafafa', surface:'#fff', border:'#e2e8f0', text:'#0f172a', muted:'#64748b', accent:'#2563eb', accent2:'#7c3aed', headFont:"'Syne',sans-serif", bodyFont:"'DM Sans',sans-serif" },
  'futuristic': { bg:'#000815', surface:'rgba(0,255,136,0.04)', border:'rgba(0,255,136,0.15)', text:'#e2ffe8', muted:'rgba(226,255,232,0.45)', accent:'#00FF88', accent2:'#00ccff', headFont:"'Syne',sans-serif", bodyFont:"'JetBrains Mono',monospace", scan:true },
  'luxury-black': { bg:'#0a0a0a', surface:'rgba(212,175,55,0.05)', border:'rgba(212,175,55,0.15)', text:'#f5f5f0', muted:'rgba(245,245,240,0.45)', accent:'#D4AF37', accent2:'#b8864e', headFont:"'Syne',sans-serif", bodyFont:"'DM Sans',sans-serif" },
  'gradient-neon': { bg:'linear-gradient(160deg,#0d0221 0%,#1a0533 50%,#0d0221 100%)', surface:'rgba(255,16,240,0.06)', border:'rgba(255,16,240,0.2)', text:'#fff0fe', muted:'rgba(255,240,254,0.5)', accent:'#FF10F0', accent2:'#00FFFF', headFont:"'Syne',sans-serif", bodyFont:"'Outfit',sans-serif" },
};

function useTheme() {
  const { data } = usePortfolio();
  return THEMES[data.settings.theme] || THEMES['developer-dark'];
}

/* ── Animated counter ── */
function Counter({ end, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => {
        let start = 0;
        const step = end / 40;
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 30);
      }}
    >
      {count}{suffix}
    </motion.span>
  );
}

/* ── Skill bar ── */
function SkillBar({ skill, theme }) {
  const pct = skill.level;
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span style={{ color: theme.text, fontFamily: theme.bodyFont, fontSize: '14px', fontWeight: 500 }}>{skill.name}</span>
        <span style={{ color: theme.muted, fontFamily: 'monospace', fontSize: '12px' }}><Counter end={pct} suffix="%" /></span>
      </div>
      <div style={{ height: '5px', background: `${theme.accent}18`, borderRadius: '3px', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
          style={{ height: '100%', background: `linear-gradient(90deg,${theme.accent},${theme.accent2})`, borderRadius: '3px' }}
        />
      </div>
    </div>
  );
}

/* ── Section wrapper ── */
function Section({ id, children, theme, className = '' }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      style={{ borderBottom: `1px solid ${theme.border}`, padding: '72px 0' }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function SectionLabel({ children, theme }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
      <div style={{ width: '32px', height: '2px', background: `linear-gradient(90deg,${theme.accent},${theme.accent2})`, borderRadius: '2px', flexShrink: 0 }} />
      <h2 style={{ fontFamily: theme.headFont, fontWeight: 700, fontSize: '28px', color: theme.text }}>{children}</h2>
    </div>
  );
}

/* ── Project Card (real portfolio style) ── */
function ProjectCard({ project, index, theme }) {
  const p = project;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      style={{
        background: theme.surface,
        border: `1px solid ${p.featured ? theme.accent : theme.border}`,
        borderRadius: '20px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: p.featured ? `0 0 0 1px ${theme.accent}20, 0 20px 60px ${theme.accent}10` : 'none',
        transition: 'box-shadow 0.3s',
      }}
    >
      {/* Card Header */}
      <div style={{
        height: '110px',
        background: `linear-gradient(135deg,${theme.accent}18,${theme.accent2}12)`,
        borderBottom: `1px solid ${theme.border}`,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        gap: '14px',
        overflow: 'hidden',
      }}>
        {/* Icon */}
        <div style={{
          width: '44px', height: '44px', borderRadius: '12px', flexShrink: 0,
          background: `linear-gradient(135deg,${theme.accent}30,${theme.accent2}30)`,
          border: `1px solid ${theme.accent}40`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Code2 size={20} style={{ color: theme.accent }} />
        </div>

        {/* Title */}
        <p style={{ fontFamily: theme.headFont, fontWeight: 700, fontSize: '16px', color: theme.text, flex: 1, minWidth: 0 }}>
          {p.name}
        </p>

        {/* Featured badge */}
        {p.featured && (
          <span style={{
            fontSize: '11px', padding: '3px 10px', whiteSpace: 'nowrap',
            background: `${theme.accent}20`, color: theme.accent,
            border: `1px solid ${theme.accent}40`, borderRadius: '20px', fontWeight: 600,
          }}>
            <Star size={10} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
            Featured
          </span>
        )}

        {/* Big background number */}
        <span style={{
          position: 'absolute', right: '14px', bottom: '-10px',
          fontSize: '70px', fontWeight: 800, lineHeight: 1,
          color: `${theme.accent}07`, fontFamily: theme.headFont,
          pointerEvents: 'none', userSelect: 'none',
        }}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Card Body */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
        {p.description && (
          <p style={{ fontSize: '13px', color: theme.muted, lineHeight: 1.7 }}>{p.description}</p>
        )}

        {/* Tech tags */}
        {p.tech?.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {p.tech.map(t => (
              <span key={t} style={{
                fontSize: '11px', padding: '4px 10px',
                background: `${theme.accent}12`, color: theme.accent,
                border: `1px solid ${theme.accent}25`, borderRadius: '6px',
                fontFamily: 'monospace',
              }}>
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Links — spacer pushes to bottom */}
        <div style={{ flex: 1 }} />
        {(p.live || p.github) && (
          <div style={{
            display: 'flex', gap: '10px',
            paddingTop: '14px', borderTop: `1px solid ${theme.border}`,
          }}>
            {p.live && (
              <motion.a
                href={p.live} target="_blank" rel="noreferrer"
                whileHover={{ scale: 1.03 }}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                  padding: '9px', borderRadius: '10px', fontSize: '12px', fontWeight: 600,
                  background: `linear-gradient(135deg,${theme.accent}20,${theme.accent2}20)`,
                  border: `1px solid ${theme.accent}30`, color: theme.accent, textDecoration: 'none',
                }}
              >
                <ExternalLink size={13} /> Live Demo
              </motion.a>
            )}
            {p.github && (
              <motion.a
                href={p.github} target="_blank" rel="noreferrer"
                whileHover={{ scale: 1.03 }}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                  padding: '9px', borderRadius: '10px', fontSize: '12px',
                  background: theme.surface, border: `1px solid ${theme.border}`,
                  color: theme.muted, textDecoration: 'none',
                }}
              >
                <Link2 size={13} /> Source Code
              </motion.a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function PortfolioPreviewPage() {
  const { data } = usePortfolio();
  const theme = useTheme();
  const { personal, skills, projects, experience, education, social } = data;
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const [copied, setCopied] = useState(false);

  const skillsByCategory = skills.reduce((acc, s) => {
    (acc[s.category] = acc[s.category] || []).push(s);
    return acc;
  }, {});

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    const html = generatePortfolioHTML(data);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.personal.name || 'portfolio'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div ref={containerRef} style={{ background: theme.bg, minHeight: '100vh', fontFamily: theme.bodyFont }}>
      {/* Reading progress */}
      <motion.div
        style={{ width: progressWidth, height: '3px', background: `linear-gradient(90deg,${theme.accent},${theme.accent2})`, position: 'fixed', top: 0, left: 0, zIndex: 100, transformOrigin: 'left' }}
      />

      {/* Floating toolbar */}
      <motion.div
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
        style={{ position: 'fixed', top: '12px', right: '16px', zIndex: 99, display: 'flex', gap: '8px', alignItems: 'center' }}
      >
        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{ display:'flex', alignItems:'center', gap:'6px', background:'rgba(255,255,255,0.06)', backdropFilter:'blur(20px)', border:`1px solid ${theme.border}`, borderRadius:'12px', padding:'8px 14px', color: theme.muted, fontSize:'13px', cursor:'pointer' }}
          >
            <ArrowLeft size={14} /> Edit
          </motion.button>
        </Link>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleCopy}
          style={{ display:'flex', alignItems:'center', gap:'6px', background:'rgba(255,255,255,0.06)', backdropFilter:'blur(20px)', border:`1px solid ${theme.border}`, borderRadius:'12px', padding:'8px 14px', color: theme.muted, fontSize:'13px', cursor:'pointer' }}
        >
          {copied ? <><Check size={14} style={{color:'#22c55e'}} /> Copied!</> : <><Copy size={14} /> Share</>}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleExport}
          style={{ display:'flex', alignItems:'center', gap:'6px', background:`linear-gradient(135deg,${theme.accent},${theme.accent2})`, borderRadius:'12px', padding:'8px 14px', color:'#fff', fontSize:'13px', fontWeight:600, cursor:'pointer', border:'none' }}
        >
          <Download size={14} /> Export HTML
        </motion.button>
      </motion.div>

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px' }}>

        {/* ── HERO ── */}
        <section style={{ paddingTop: '100px', paddingBottom: '80px', borderBottom: `1px solid ${theme.border}`, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position:'absolute', top:'-100px', right:'-100px', width:'400px', height:'400px', borderRadius:'50%', background:`${theme.accent}10`, filter:'blur(80px)', pointerEvents:'none' }} />
          {theme.gridLines && (
            <div style={{ position:'absolute', inset:0, backgroundImage:`linear-gradient(${theme.accent}06 1px,transparent 1px),linear-gradient(90deg,${theme.accent}06 1px,transparent 1px)`, backgroundSize:'50px 50px', pointerEvents:'none' }} />
          )}

          <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ position: 'relative', zIndex: 1 }}>
            <motion.div
              variants={scaleIn}
              style={{ width:'80px', height:'80px', borderRadius:'20px', background:`linear-gradient(135deg,${theme.accent},${theme.accent2})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'32px', fontWeight:800, color:'#fff', fontFamily:theme.headFont, marginBottom:'24px', boxShadow:`0 20px 60px ${theme.accent}30` }}
            >
              {personal.name ? personal.name.charAt(0).toUpperCase() : '?'}
            </motion.div>

            <motion.p variants={fadeUp} style={{ fontSize:'13px', letterSpacing:'0.12em', textTransform:'uppercase', color:theme.accent, fontWeight:600, marginBottom:'10px', fontFamily:theme.headFont }}>
              {personal.title || 'Developer Portfolio'}
            </motion.p>

            <motion.h1 variants={fadeUp} style={{ fontFamily:theme.headFont, fontWeight:800, fontSize:'clamp(2.4rem,5vw,3.8rem)', color:theme.text, lineHeight:1.05, marginBottom:'16px' }}>
              {personal.name || 'Your Name'}
            </motion.h1>

            {personal.tagline && (
              <motion.p variants={fadeUp} style={{ fontSize:'18px', color:theme.muted, fontStyle:'italic', marginBottom:'20px', maxWidth:'500px' }}>
                "{personal.tagline}"
              </motion.p>
            )}

            {personal.bio && (
              <motion.p variants={fadeUp} style={{ fontSize:'16px', color:theme.muted, lineHeight:1.8, maxWidth:'560px', marginBottom:'28px' }}>
                {personal.bio}
              </motion.p>
            )}

            <motion.div variants={fadeUp} style={{ display:'flex', flexWrap:'wrap', gap:'16px', marginBottom:'28px' }}>
              {personal.location && <span style={{ display:'flex', alignItems:'center', gap:'5px', fontSize:'13px', color:theme.muted }}><MapPin size={13} /> {personal.location}</span>}
              {personal.email && <a href={`mailto:${personal.email}`} style={{ display:'flex', alignItems:'center', gap:'5px', fontSize:'13px', color:theme.muted, textDecoration:'none' }}><Mail size={13} /> {personal.email}</a>}
              {personal.website && <a href={personal.website} style={{ display:'flex', alignItems:'center', gap:'5px', fontSize:'13px', color:theme.accent, textDecoration:'none' }}><Globe size={13} /> Website</a>}
            </motion.div>

            <motion.div variants={fadeUp} style={{ display:'flex', flexWrap:'wrap', gap:'10px' }}>
              {[
                { key:'github', label:'GitHub' },
                { key:'linkedin', label:'LinkedIn' },
                { key:'twitter', label:'Twitter' },
              ].filter(s => social[s.key]).map(s => (
                <motion.a
                  key={s.key}
                  href={social[s.key]}
                  target="_blank" rel="noreferrer"
                  whileHover={{ y: -2, scale: 1.04 }}
                  style={{ display:'flex', alignItems:'center', gap:'6px', padding:'9px 16px', background:theme.surface, border:`1px solid ${theme.border}`, borderRadius:'10px', color:theme.muted, textDecoration:'none', fontSize:'13px', fontWeight:500 }}
                >
                  <Link2 size={14} /> {s.label}
                </motion.a>
              ))}
              {personal.email && (
                <motion.a
                  href={`mailto:${personal.email}`}
                  whileHover={{ y: -2, scale: 1.04 }}
                  style={{ display:'flex', alignItems:'center', gap:'6px', padding:'9px 16px', background:`linear-gradient(135deg,${theme.accent},${theme.accent2})`, borderRadius:'10px', color:'#fff', textDecoration:'none', fontSize:'13px', fontWeight:600 }}
                >
                  <Mail size={14} /> Get in Touch
                </motion.a>
              )}
            </motion.div>
          </motion.div>
        </section>

        {/* ── STATS ── */}
        {(skills.length > 0 || projects.length > 0 || experience.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'20px', padding:'48px 0', borderBottom:`1px solid ${theme.border}` }}
          >
            {[
              { label:'Skills', value: skills.length, suffix:'+' },
              { label:'Projects', value: projects.length, suffix:'' },
              { label:'Years Exp', value: experience.length > 0 ? experience.length : 0, suffix:'+' },
            ].map(stat => (
              <div key={stat.label} style={{ textAlign:'center' }}>
                <p style={{ fontFamily:theme.headFont, fontWeight:800, fontSize:'2.4rem', color:theme.accent, lineHeight:1 }}>
                  <Counter end={stat.value} suffix={stat.suffix} />
                </p>
                <p style={{ color:theme.muted, fontSize:'13px', marginTop:'4px', fontFamily:theme.bodyFont }}>{stat.label}</p>
              </div>
            ))}
          </motion.div>
        )}

        {/* ── SKILLS ── */}
        {skills.length > 0 && (
          <Section id="skills" theme={theme}>
            <SectionLabel theme={theme}>Skills &amp; Expertise</SectionLabel>
            {Object.keys(skillsByCategory).length > 1 ? (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'32px' }}>
                {Object.entries(skillsByCategory).map(([cat, catSkills]) => (
                  <div key={cat}>
                    <p style={{ fontSize:'11px', color:theme.accent, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'16px' }}>{cat}</p>
                    <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
                      {catSkills.map(s => <SkillBar key={s.id} skill={s} theme={theme} />)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display:'flex', flexDirection:'column', gap:'14px' }}>
                {skills.map(s => <SkillBar key={s.id} skill={s} theme={theme} />)}
              </div>
            )}
            <div style={{ marginTop:'32px', display:'flex', flexWrap:'wrap', gap:'8px' }}>
              {skills.map(s => (
                <motion.span
                  key={s.id}
                  whileHover={{ scale: 1.08, y: -2 }}
                  style={{ padding:'5px 12px', background:theme.surface, border:`1px solid ${theme.border}`, borderRadius:'8px', fontSize:'13px', color:theme.muted, fontFamily:'monospace', cursor:'default' }}
                >
                  {s.name}
                </motion.span>
              ))}
            </div>
          </Section>
        )}

        {/* ── EXPERIENCE ── */}
        {experience.length > 0 && (
          <Section id="experience" theme={theme}>
            <SectionLabel theme={theme}>Work Experience</SectionLabel>
            <div style={{ position:'relative' }}>
              <div style={{ position:'absolute', left:'17px', top:'8px', bottom:'8px', width:'2px', background:`linear-gradient(180deg,${theme.accent},${theme.accent2})`, opacity:0.3 }} />
              <div style={{ display:'flex', flexDirection:'column', gap:'28px' }}>
                {experience.map((exp, i) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    style={{ paddingLeft:'44px', position:'relative' }}
                  >
                    <div style={{ position:'absolute', left:'10px', top:'6px', width:'16px', height:'16px', borderRadius:'50%', background:`linear-gradient(135deg,${theme.accent},${theme.accent2})`, boxShadow:`0 0 12px ${theme.accent}50` }} />
                    <div style={{ background:theme.surface, border:`1px solid ${theme.border}`, borderRadius:'14px', padding:'20px 22px' }}>
                      <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'8px', marginBottom:'6px' }}>
                        <div>
                          <p style={{ fontFamily:theme.headFont, fontWeight:700, fontSize:'17px', color:theme.text }}>{exp.role}</p>
                          <p style={{ fontSize:'14px', color:theme.accent, fontWeight:600, marginTop:'2px' }}>{exp.company}</p>
                        </div>
                        {exp.duration && (
                          <span style={{ fontSize:'12px', color:theme.muted, fontFamily:'monospace', background:`${theme.accent}12`, padding:'4px 10px', borderRadius:'6px', alignSelf:'flex-start' }}>{exp.duration}</span>
                        )}
                      </div>
                      {exp.description && <p style={{ fontSize:'14px', color:theme.muted, lineHeight:1.7, marginTop:'10px' }}>{exp.description}</p>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Section>
        )}

        {/* ── PROJECTS ── */}
        {projects.length > 0 && (
          <Section id="projects" theme={theme}>
            <SectionLabel theme={theme}>Projects</SectionLabel>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'20px' }}>
              {projects.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} theme={theme} />
              ))}
            </div>
          </Section>
        )}

        {/* ── EDUCATION ── */}
        {education.length > 0 && (
          <Section id="education" theme={theme}>
            <SectionLabel theme={theme}>Education</SectionLabel>
            <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
              {education.map((edu, i) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{ background:theme.surface, border:`1px solid ${theme.border}`, borderRadius:'14px', padding:'20px 22px', display:'flex', gap:'16px', alignItems:'flex-start' }}
                >
                  <div style={{ width:'40px', height:'40px', borderRadius:'10px', background:`linear-gradient(135deg,${theme.accent}20,${theme.accent2}20)`, border:`1px solid ${theme.accent}25`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <GraduationCap size={18} style={{ color: theme.accent }} />
                  </div>
                  <div>
                    <p style={{ fontFamily:theme.headFont, fontWeight:700, fontSize:'16px', color:theme.text }}>{edu.degree}</p>
                    <p style={{ fontSize:'14px', color:theme.accent, fontWeight:600, marginTop:'2px' }}>{edu.institution}</p>
                    <div style={{ display:'flex', gap:'12px', marginTop:'6px' }}>
                      {edu.year && <span style={{ fontSize:'12px', color:theme.muted, fontFamily:'monospace' }}>Class of {edu.year}</span>}
                      {edu.gpa && <span style={{ fontSize:'12px', color:theme.muted }}>GPA: {edu.gpa}</span>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>
        )}

        {/* ── CONTACT ── */}
        <section style={{ padding:'72px 0 100px', textAlign:'center' }}>
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p style={{ fontSize:'12px', letterSpacing:'0.15em', textTransform:'uppercase', color:theme.accent, fontWeight:600, marginBottom:'12px' }}>Get In Touch</p>
            <h2 style={{ fontFamily:theme.headFont, fontWeight:800, fontSize:'clamp(2rem,4vw,3rem)', color:theme.text, marginBottom:'16px' }}>Let's Work Together</h2>
            <p style={{ color:theme.muted, fontSize:'16px', marginBottom:'36px', maxWidth:'400px', margin:'0 auto 36px' }}>
              Open to new opportunities and interesting projects. Let's build something great.
            </p>
            {personal.email && (
              <motion.a
                href={`mailto:${personal.email}`}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
                style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'14px 32px', background:`linear-gradient(135deg,${theme.accent},${theme.accent2})`, borderRadius:'14px', color:'#fff', textDecoration:'none', fontWeight:700, fontSize:'16px', fontFamily:theme.headFont, boxShadow:`0 20px 40px ${theme.accent}30` }}
              >
                <Mail size={18} /> {personal.email}
              </motion.a>
            )}
          </motion.div>
        </section>

        {/* Footer */}
        <div style={{ borderTop:`1px solid ${theme.border}`, padding:'24px 0', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px' }}>
          <p style={{ fontSize:'13px', color:theme.muted }}>
            {personal.name && `© ${new Date().getFullYear()} ${personal.name} · `}Built with <span style={{ color:theme.accent }}>portfolio.ai</span>
          </p>
          <div style={{ display:'flex', gap:'12px' }}>
            {social.github && <a href={social.github} target="_blank" rel="noreferrer" style={{ color:theme.muted }}><Link2 size={16} /></a>}
            {social.linkedin && <a href={social.linkedin} target="_blank" rel="noreferrer" style={{ color:theme.muted }}><Share2 size={16} /></a>}
            {social.twitter && <a href={social.twitter} target="_blank" rel="noreferrer" style={{ color:theme.muted }}><Share2 size={16} /></a>}
          </div>
        </div>
      </div>
    </div>
  );
}
