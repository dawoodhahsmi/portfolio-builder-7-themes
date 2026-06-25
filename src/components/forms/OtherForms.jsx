import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, ExternalLink, Link2, Link, Share2, Share, Globe, Star, Briefcase, GraduationCap } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import Input from '../ui/Input';
import { staggerContainer, fadeUp } from '../../animations/variants';
import ThemeSwitcher from '../ThemeSwitcher';

/* ====== PROJECTS FORM ====== */
export function ProjectsForm() {
  const { data, addProject, removeProject } = usePortfolio();
  const [form, setForm] = useState({ name: '', category: '', image: '', description: '', tech: '', live: '', github: '', featured: false });
  const set = (f, v) => setForm(p => ({ ...p, [f]: v }));

  const handleAdd = () => {
    if (!form.name.trim()) return;
    addProject({ ...form, tech: form.tech.split(',').map(t => t.trim()).filter(Boolean) });
    setForm({ name: '', category: '', image: '', description: '', tech: '', live: '', github: '', featured: false });
  };

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={fadeUp}>
        <h2 className="font-syne font-bold text-xl text-white">Projects</h2>
        <p className="text-sm text-white/40 font-dm mt-1">Showcase your best work</p>
      </motion.div>

      <motion.div variants={fadeUp} className="glass border border-white/10 rounded-2xl p-4 space-y-3">
        <Input label="Project Name" placeholder="My Awesome App" value={form.name} onChange={v => set('name', v)} required />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Category" placeholder="Web App, Branding..." value={form.category} onChange={v => set('category', v)} />
          <Input label="Image URL (optional)" placeholder="https://..." value={form.image} onChange={v => set('image', v)} />
        </div>
        <Input label="Description" placeholder="What does it do? What problem does it solve?" value={form.description} onChange={v => set('description', v)} textarea rows={2} />
        <Input label="Technologies Used" placeholder="React, Node.js, PostgreSQL" value={form.tech} onChange={v => set('tech', v)} hint="Comma separated" />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Live URL" placeholder="https://..." value={form.live} onChange={v => set('live', v)} icon={<ExternalLink size={14} />} />
          <Input label="GitHub URL" placeholder="https://github.com/..." value={form.github} onChange={v => set('github', v)} icon={<Link2 size={14} />} />
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={form.featured} onChange={e => set('featured', e.target.checked)} className="w-4 h-4 rounded accent-cyan-500" />
          <span className="text-sm text-white/60 font-dm flex items-center gap-1"><Star size={12} className="text-amber-400" /> Mark as featured project</span>
        </label>
        <button onClick={handleAdd} disabled={!form.name.trim()} className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white py-2.5 rounded-xl text-sm font-syne font-semibold disabled:opacity-40">
          <Plus size={14} /> Add Project
        </button>
      </motion.div>

      <AnimatePresence>
        {data.projects.map(p => (
          <motion.div key={p.id} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }} className="glass border border-white/8 rounded-2xl p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-syne font-semibold text-white">{p.name}</h4>
                  {p.featured && <span className="text-xs px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full">Featured</span>}
                </div>
                {p.description && <p className="text-sm text-white/50 font-dm mb-2 line-clamp-2">{p.description}</p>}
                {p.tech?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map(t => <span key={t} className="text-xs px-2 py-0.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full font-mono">{t}</span>)}
                  </div>
                )}
              </div>
              <button onClick={() => removeProject(p.id)} className="p-1.5 text-white/30 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors flex-shrink-0"><X size={14} /></button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

/* ====== EXPERIENCE FORM ====== */
export function ExperienceForm() {
  const { data, addExperience, removeExperience } = usePortfolio();
  const [form, setForm] = useState({ company: '', role: '', duration: '', description: '' });
  const set = (f, v) => setForm(p => ({ ...p, [f]: v }));

  const handleAdd = () => {
    if (!form.company.trim()) return;
    addExperience(form);
    setForm({ company: '', role: '', duration: '', description: '' });
  };

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={fadeUp}>
        <h2 className="font-syne font-bold text-xl text-white">Work Experience</h2>
        <p className="text-sm text-white/40 font-dm mt-1">Your professional journey</p>
      </motion.div>

      <motion.div variants={fadeUp} className="glass border border-white/10 rounded-2xl p-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Input label="Company" placeholder="Google, Startup X..." value={form.company} onChange={v => set('company', v)} icon={<Briefcase size={14} />} required />
          <Input label="Role / Title" placeholder="Senior Engineer" value={form.role} onChange={v => set('role', v)} />
        </div>
        <Input label="Duration" placeholder="Jan 2022 – Present" value={form.duration} onChange={v => set('duration', v)} />
        <Input label="Description" placeholder="What did you accomplish? Key projects, achievements..." value={form.description} onChange={v => set('description', v)} textarea rows={3} />
        <button onClick={handleAdd} disabled={!form.company.trim()} className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white py-2.5 rounded-xl text-sm font-syne font-semibold disabled:opacity-40">
          <Plus size={14} /> Add Experience
        </button>
      </motion.div>

      <div className="space-y-3">
        <AnimatePresence>
          {data.experience.map((exp) => (
            <motion.div key={exp.id} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }} className="glass border border-white/8 rounded-2xl p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500/30 to-violet-500/30 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Briefcase size={13} className="text-cyan-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-syne font-semibold text-white">{exp.role}</p>
                    <p className="text-sm text-cyan-400 font-dm">{exp.company}</p>
                    {exp.duration && <p className="text-xs text-white/40 font-mono mt-0.5">{exp.duration}</p>}
                    {exp.description && <p className="text-sm text-white/50 font-dm mt-2 line-clamp-2">{exp.description}</p>}
                  </div>
                </div>
                <button onClick={() => removeExperience(exp.id)} className="p-1.5 text-white/30 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"><X size={14} /></button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ====== EDUCATION FORM ====== */
export function EducationForm() {
  const { data, addEducation, removeEducation } = usePortfolio();
  const [form, setForm] = useState({ institution: '', degree: '', year: '', gpa: '' });
  const set = (f, v) => setForm(p => ({ ...p, [f]: v }));

  const handleAdd = () => {
    if (!form.institution.trim()) return;
    addEducation(form);
    setForm({ institution: '', degree: '', year: '', gpa: '' });
  };

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={fadeUp}>
        <h2 className="font-syne font-bold text-xl text-white">Education</h2>
        <p className="text-sm text-white/40 font-dm mt-1">Academic background</p>
      </motion.div>

      <motion.div variants={fadeUp} className="glass border border-white/10 rounded-2xl p-4 space-y-3">
        <Input label="Institution" placeholder="MIT, Stanford, UC Berkeley..." value={form.institution} onChange={v => set('institution', v)} icon={<GraduationCap size={14} />} required />
        <Input label="Degree" placeholder="B.S. Computer Science" value={form.degree} onChange={v => set('degree', v)} />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Year" placeholder="2024" value={form.year} onChange={v => set('year', v)} />
          <Input label="GPA" placeholder="3.9/4.0" value={form.gpa} onChange={v => set('gpa', v)} />
        </div>
        <button onClick={handleAdd} disabled={!form.institution.trim()} className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white py-2.5 rounded-xl text-sm font-syne font-semibold disabled:opacity-40">
          <Plus size={14} /> Add Education
        </button>
      </motion.div>

      <AnimatePresence>
        {data.education.map(edu => (
          <motion.div key={edu.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, height: 0 }} className="glass border border-white/8 rounded-2xl p-4 flex items-start justify-between gap-3">
            <div>
              <p className="font-syne font-semibold text-white">{edu.degree}</p>
              <p className="text-sm text-cyan-400 font-dm">{edu.institution}</p>
              <div className="flex items-center gap-3 mt-1">
                {edu.year && <span className="text-xs text-white/40 font-mono">{edu.year}</span>}
                {edu.gpa && <span className="text-xs text-white/40 font-dm">GPA: {edu.gpa}</span>}
              </div>
            </div>
            <button onClick={() => removeEducation(edu.id)} className="p-1.5 text-white/30 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"><X size={14} /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

/* ====== SOCIAL FORM ====== */
export function SocialForm() {
  const { data, updateData } = usePortfolio();
  const updateSocial = (k, v) => updateData('social', { ...data.social, [k]: v });

  const links = [
    { key: 'github', label: 'GitHub', icon: Link2, placeholder: 'https://github.com/username' },
    { key: 'linkedin', label: 'LinkedIn', icon: Link, placeholder: 'https://linkedin.com/in/username' },
    { key: 'twitter', label: 'Share2 / X', icon: Share2, placeholder: 'https://twitter.com/username' },
    { key: 'youtube', label: 'YouTube', icon: Share, placeholder: 'https://youtube.com/@channel' },
    { key: 'website', label: 'Portfolio / Website', icon: Globe, placeholder: 'https://yoursite.com' },
  ];

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={fadeUp}>
        <h2 className="font-syne font-bold text-xl text-white">Social Links</h2>
        <p className="text-sm text-white/40 font-dm mt-1">Connect your online presence</p>
      </motion.div>
      <motion.div variants={fadeUp} className="space-y-3">
        {links.map(({ key, label, icon: Icon, placeholder }) => (
          <Input
            key={key}
            label={label}
            placeholder={placeholder}
            value={data.social[key] || ''}
            onChange={v => updateSocial(key, v)}
            icon={<Icon size={14} />}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}

/* ====== SETTINGS FORM ====== */
export function SettingsForm() {
  const { data, updateSettings } = usePortfolio();
  const FONTS = [
    { id: 'syne', label: 'Syne', class: 'font-syne' },
    { id: 'outfit', label: 'Outfit', class: 'font-outfit' },
    { id: 'dm', label: 'DM Sans', class: 'font-dm' },
    { id: 'mono', label: 'Mono', class: 'font-mono' },
  ];

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={fadeUp}>
        <h2 className="font-syne font-bold text-xl text-white">Design Settings</h2>
        <p className="text-sm text-white/40 font-dm mt-1">Customize your portfolio's look & feel</p>
      </motion.div>

      <motion.div variants={fadeUp} className="glass border border-white/10 rounded-2xl p-5 space-y-5">
        <div>
          <p className="text-xs font-syne font-semibold text-white/50 uppercase tracking-wider mb-3">Theme</p>
          <ThemeSwitcher />
        </div>

        <div>
          <p className="text-xs font-syne font-semibold text-white/50 uppercase tracking-wider mb-3">Font Family</p>
          <div className="grid grid-cols-2 gap-2">
            {FONTS.map(f => (
              <button
                key={f.id}
                onClick={() => updateSettings('font', f.id)}
                className={`p-3 rounded-xl border text-sm transition-all ${data.settings.font === f.id ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400' : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20'}`}
              >
                <span className={f.class}>{f.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-syne font-semibold text-white/50 uppercase tracking-wider mb-3">Primary Color</p>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={data.settings.primaryColor}
              onChange={e => updateSettings('primaryColor', e.target.value)}
              className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0 bg-transparent"
            />
            <input
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm font-mono outline-none focus:border-cyan-500/50"
              value={data.settings.primaryColor}
              onChange={e => updateSettings('primaryColor', e.target.value)}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
