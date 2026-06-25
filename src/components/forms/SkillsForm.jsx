import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Zap } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SKILL_SUGGESTIONS, SKILL_CATEGORIES } from '../../data/formSteps';
import { staggerContainer, fadeUp } from '../../animations/variants';

const getLevelLabel = (v) => {
  if (v >= 90) return 'Expert';
  if (v >= 70) return 'Advanced';
  if (v >= 45) return 'Intermediate';
  return 'Beginner';
};

export default function SkillsForm() {
  const { data, addSkill, removeSkill } = usePortfolio();
  const [skillName, setSkillName] = useState('');
  const [skillLevel, setSkillLevel] = useState(80);
  const [skillCategory, setSkillCategory] = useState('Frontend');
  const [search, setSearch] = useState('');

  const filteredSuggestions = SKILL_SUGGESTIONS.filter(
    s => s.toLowerCase().includes(search.toLowerCase()) && !data.skills.find(sk => sk.name === s)
  ).slice(0, 12);

  const handleAdd = (name = skillName) => {
    if (!name.trim()) return;
    addSkill({ name: name.trim(), level: skillLevel, category: skillCategory });
    setSkillName('');
  };

  const levelColor = (level) => {
    if (level >= 90) return 'from-cyan-500 to-blue-400';
    if (level >= 70) return 'from-violet-500 to-purple-400';
    if (level >= 45) return 'from-amber-500 to-yellow-400';
    return 'from-gray-500 to-gray-400';
  };

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={fadeUp}>
        <h2 className="font-syne font-bold text-xl text-white">Skills & Expertise</h2>
        <p className="text-sm text-white/40 font-dm mt-1">Add your technical skills and proficiency levels</p>
      </motion.div>

      {/* Add skill form */}
      <motion.div variants={fadeUp} className="glass border border-white/10 rounded-2xl p-4 space-y-3">
        <div className="flex gap-2">
          <input
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-white/30 outline-none focus:border-cyan-500/50 transition-colors"
            placeholder="Skill name (e.g. React, Python...)"
            value={skillName}
            onChange={e => setSkillName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
          />
          <select
            value={skillCategory}
            onChange={e => setSkillCategory(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm outline-none focus:border-cyan-500/50 transition-colors cursor-pointer"
          >
            {SKILL_CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-white/50 font-dm">Proficiency: <span className="text-cyan-400">{getLevelLabel(skillLevel)}</span></span>
            <span className="text-xs text-white/40 font-mono">{skillLevel}%</span>
          </div>
          <input
            type="range" min="10" max="100" value={skillLevel}
            onChange={e => setSkillLevel(+e.target.value)}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{ background: `linear-gradient(to right, #06B6D4 ${skillLevel}%, rgba(255,255,255,0.1) ${skillLevel}%)` }}
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleAdd()}
          disabled={!skillName.trim()}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white py-2.5 rounded-xl text-sm font-syne font-semibold disabled:opacity-40 transition-all"
        >
          <Plus size={16} /> Add Skill
        </motion.button>
      </motion.div>

      {/* Quick suggestions */}
      <motion.div variants={fadeUp}>
        <div className="flex items-center gap-2 mb-3">
          <Zap size={14} className="text-cyan-400" />
          <span className="text-xs font-syne font-semibold text-white/50 uppercase tracking-wider">Quick Add</span>
          <input
            className="ml-auto bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-white/30 outline-none focus:border-cyan-500/30 w-28"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filteredSuggestions.map(s => (
            <motion.button
              key={s}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => addSkill({ name: s, level: skillLevel, category: skillCategory })}
              className="text-xs px-3 py-1.5 glass border border-white/10 hover:border-cyan-500/40 hover:text-cyan-400 text-white/60 rounded-full font-dm transition-colors flex items-center gap-1"
            >
              <Plus size={10} /> {s}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Skills list */}
      {data.skills.length > 0 && (
        <motion.div variants={fadeUp} className="space-y-2">
          <p className="text-xs font-syne font-semibold text-white/40 uppercase tracking-wider">
            Added Skills ({data.skills.length})
          </p>
          <AnimatePresence>
            {data.skills.map(skill => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3 glass border border-white/8 rounded-xl p-3"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-sm font-dm font-medium text-white truncate">{skill.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/8 text-white/40 border border-white/8">{skill.category}</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className={`h-full rounded-full bg-gradient-to-r ${levelColor(skill.level)}`}
                    />
                  </div>
                </div>
                <span className="text-xs text-white/40 font-mono w-8 text-right">{skill.level}%</span>
                <button onClick={() => removeSkill(skill.id)} className="p-1.5 text-white/30 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors">
                  <X size={13} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.div>
  );
}
