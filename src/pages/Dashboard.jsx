import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Zap, ChevronLeft, ChevronRight, Monitor, Tablet, Smartphone,
  Eye, Download, RotateCcw, RotateCw, Wand2,
  Menu, ExternalLink, Check, Copy
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { FORM_STEPS } from '../data/formSteps';
import PersonalForm from '../components/forms/PersonalForm';
import SkillsForm from '../components/forms/SkillsForm';
import { ProjectsForm, ExperienceForm, EducationForm, SocialForm, SettingsForm } from '../components/forms/OtherForms';
import PortfolioPreview from '../components/PortfolioPreview';
import ThemeSwitcher from '../components/ThemeSwitcher';
import { generatePortfolioHTML } from '../utils/exportPortfolio';

const FORM_MAP = {
  personal: PersonalForm,
  skills: SkillsForm,
  projects: ProjectsForm,
  experience: ExperienceForm,
  education: EducationForm,
  social: SocialForm,
  settings: SettingsForm,
};

const PREVIEW_SIZES = {
  desktop: { width: '100%', label: 'Desktop', icon: Monitor },
  tablet: { width: '768px', maxWidth: '100%', label: 'Tablet', icon: Tablet },
  mobile: { width: '390px', maxWidth: '100%', label: 'Mobile', icon: Smartphone },
};

export default function Dashboard() {
  const { data, currentStep, setCurrentStep, previewMode, setPreviewMode, loadDemo, undo, redo } = usePortfolio();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const previewRef = useRef(null);

  const StepForm = FORM_MAP[FORM_STEPS[currentStep].id];
  const progress = ((currentStep + 1) / FORM_STEPS.length) * 100;

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
    <div className="h-screen flex flex-col bg-[#060A14] overflow-hidden">
      {/* Top Bar */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex-shrink-0 h-14 glass border-b border-white/8 flex items-center justify-between px-4 z-40"
      >
        <div className="flex items-center gap-3">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-white/8 text-white/50 hover:text-white transition-colors">
            <Menu size={18} />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center">
              <Zap size={13} className="text-white" />
            </div>
            <span className="font-syne font-bold text-white text-sm hidden sm:block">portfolio.ai</span>
          </Link>

          {/* Progress bar */}
          <div className="hidden md:flex items-center gap-2 ml-4">
            <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
                className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full"
              />
            </div>
            <span className="text-xs text-white/40 font-mono">{currentStep + 1}/{FORM_STEPS.length}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Undo/Redo */}
          <div className="hidden sm:flex items-center gap-1 border-r border-white/10 pr-2 mr-1">
            <button onClick={undo} title="Undo (Ctrl+Z)" className="p-1.5 rounded-lg hover:bg-white/8 text-white/40 hover:text-white transition-colors"><RotateCcw size={14} /></button>
            <button onClick={redo} title="Redo (Ctrl+Y)" className="p-1.5 rounded-lg hover:bg-white/8 text-white/40 hover:text-white transition-colors"><RotateCw size={14} /></button>
          </div>

          {/* Load demo */}
          <button onClick={loadDemo} className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-dm text-white/60 hover:text-white glass border border-white/10 hover:border-white/20 rounded-lg transition-all">
            <Wand2 size={13} /> Demo
          </button>

          <ThemeSwitcher compact />

          {/* Preview device switcher */}
          <div className="hidden lg:flex items-center glass border border-white/10 rounded-xl p-1 gap-0.5">
            {Object.entries(PREVIEW_SIZES).map(([key, val]) => {
              const Icon = val.icon;
              return (
                <button
                  key={key}
                  onClick={() => setPreviewMode(key)}
                  className={`p-1.5 rounded-lg transition-colors ${previewMode === key ? 'bg-cyan-500/20 text-cyan-400' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
                >
                  <Icon size={14} />
                </button>
              );
            })}
          </div>

          <button onClick={handleCopy} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-dm glass border border-white/10 hover:border-cyan-500/30 text-white/60 hover:text-white rounded-lg transition-all">
            {copied ? <><Check size={12} className="text-green-400" /> Copied!</> : <><Copy size={12} /> Share</>}
          </button>

          <button onClick={handleExport} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-dm bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-lg font-semibold">
            <Download size={12} /> Export
          </button>

          <Link to="/preview" className="p-2 rounded-lg glass border border-white/10 hover:border-white/20 text-white/50 hover:text-white transition-colors hidden sm:flex">
            <ExternalLink size={14} />
          </Link>
        </div>
      </motion.header>

      {/* Main layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Steps */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ x: -260, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -260, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="flex-shrink-0 w-52 glass border-r border-white/8 flex flex-col overflow-y-auto no-scrollbar z-30"
            >
              <div className="p-3 space-y-1">
                <p className="text-xs font-syne font-semibold text-white/30 uppercase tracking-widest px-2 py-2">Sections</p>
                {FORM_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  const isActive = i === currentStep;
                  const isComplete = i < currentStep;
                  return (
                    <motion.button
                      key={step.id}
                      onClick={() => setCurrentStep(i)}
                      whileHover={{ x: 2 }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left ${
                        isActive ? 'bg-cyan-500/15 border border-cyan-500/30' : 'hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isActive ? 'bg-gradient-to-br from-cyan-500 to-violet-500' :
                        isComplete ? 'bg-green-500/20 border border-green-500/30' : 'bg-white/8 border border-white/10'
                      }`}>
                        {isComplete ? <Check size={12} className="text-green-400" /> : <Icon size={13} className={isActive ? 'text-white' : 'text-white/50'} />}
                      </div>
                      <div className="min-w-0">
                        <p className={`text-xs font-syne font-semibold truncate ${isActive ? 'text-white' : 'text-white/60'}`}>{step.label}</p>
                        <p className="text-xs text-white/30 font-dm truncate">{step.desc}</p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Quick stats */}
              <div className="mt-auto p-3 border-t border-white/8 space-y-2">
                {[
                  { label: 'Skills', count: data.skills.length },
                  { label: 'Projects', count: data.projects.length },
                  { label: 'Experience', count: data.experience.length },
                ].map(s => (
                  <div key={s.label} className="flex items-center justify-between px-2 py-1">
                    <span className="text-xs text-white/40 font-dm">{s.label}</span>
                    <span className={`text-xs font-mono font-bold ${s.count > 0 ? 'text-cyan-400' : 'text-white/20'}`}>{s.count}</span>
                  </div>
                ))}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Center - Form */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden border-r border-white/8">
          <div className="flex-1 overflow-y-auto no-scrollbar">
            <div className="max-w-xl mx-auto p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  <StepForm />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation footer */}
          <div className="flex-shrink-0 border-t border-white/8 p-4 flex items-center justify-between glass">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="flex items-center gap-2 px-4 py-2 glass border border-white/10 hover:border-white/20 text-white/70 hover:text-white text-sm font-dm rounded-xl transition-all disabled:opacity-30"
            >
              <ChevronLeft size={16} /> Previous
            </button>

            <div className="flex gap-1.5">
              {FORM_STEPS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentStep(i)}
                  className={`rounded-full transition-all ${i === currentStep ? 'w-6 h-2 bg-cyan-500' : i < currentStep ? 'w-2 h-2 bg-green-500' : 'w-2 h-2 bg-white/20'}`}
                />
              ))}
            </div>

            {currentStep < FORM_STEPS.length - 1 ? (
              <button
                onClick={() => setCurrentStep(Math.min(FORM_STEPS.length - 1, currentStep + 1))}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white text-sm font-dm rounded-xl font-semibold"
              >
                Next <ChevronRight size={16} />
              </button>
            ) : (
              <Link to="/preview">
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white text-sm font-dm rounded-xl font-semibold">
                  <Eye size={16} /> Preview Portfolio
                </button>
              </Link>
            )}
          </div>
        </div>

        {/* Right - Live Preview */}
        <div className="hidden lg:flex flex-col flex-shrink-0 w-[420px] xl:w-[480px] overflow-hidden">
          {/* Preview header */}
          <div className="flex-shrink-0 h-10 border-b border-white/8 flex items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
              <span className="text-xs text-white/30 font-mono ml-2">portfolio-preview</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-white/30 font-dm">Live</span>
            </div>
          </div>

          {/* Preview frame */}
          <div className="flex-1 overflow-hidden bg-[#030508] flex items-start justify-center p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${data.settings.theme}-${previewMode}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                ref={previewRef}
                className="w-full h-full overflow-hidden rounded-xl border border-white/8 shadow-premium"
                style={{
                  maxWidth: previewMode === 'mobile' ? '360px' : previewMode === 'tablet' ? '680px' : '100%',
                  margin: '0 auto',
                }}
              >
                <PortfolioPreview />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

