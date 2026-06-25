import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Palette, Check } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PORTFOLIO_THEMES } from './portfolio/themeConfig';

export const THEMES = PORTFOLIO_THEMES;

export default function ThemeSwitcher({ compact = false }) {
  const { data, updateSettings } = usePortfolio();
  const [open, setOpen] = useState(false);
  const current = THEMES.find(t => t.id === data.settings.theme) || THEMES[0];

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 glass border border-white/10 hover:border-white/20 rounded-xl px-3 py-2 text-sm text-white/80 hover:text-white transition-all"
      >
        <div className="flex h-4 w-4 overflow-hidden rounded-full">
          {current.colors.map((color) => <span className="flex-1" style={{ backgroundColor: color }} key={color} />)}
        </div>
        {!compact && <span className="font-dm text-xs">{current.label}</span>}
        <Palette size={14} className="text-white/40" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full mt-2 right-0 z-20 glass-strong border border-white/10 rounded-2xl p-3 w-64 shadow-premium"
            >
              <p className="text-xs font-syne font-semibold text-white/40 uppercase tracking-widest px-2 pb-2">Choose Theme</p>
              <div className="space-y-1">
                {THEMES.map(theme => (
                  <motion.button
                    key={theme.id}
                    whileHover={{ x: 2 }}
                    onClick={() => { updateSettings('theme', theme.id); setOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                      current.id === theme.id ? 'bg-white/10' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="flex h-8 w-8 flex-shrink-0 overflow-hidden rounded-lg">
                      {theme.colors.map((color) => <span className="flex-1" style={{ backgroundColor: color }} key={color} />)}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-dm text-white/90">{theme.label}</p>
                      <p className="text-[10px] text-white/35">{theme.short}</p>
                    </div>
                    {current.id === theme.id && (
                      <div className="w-5 h-5 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0">
                        <Check size={10} className="text-white" />
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
