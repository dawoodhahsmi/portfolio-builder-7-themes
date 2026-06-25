import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Input({
  label, placeholder, value, onChange, type = 'text',
  icon, error, hint, className = '', textarea = false,
  rows = 3, required = false, disabled = false,
}) {
  const [focused, setFocused] = useState(false);

  const inputClass = clsx(
    'w-full bg-white/5 border rounded-xl px-4 py-3 text-white text-sm placeholder-white/30',
    'transition-all duration-200 outline-none',
    icon && 'pl-11',
    focused ? 'border-cyan-500/60 bg-white/8' : 'border-white/10 hover:border-white/20',
    error && 'border-red-500/50',
    disabled && 'opacity-50 cursor-not-allowed',
    className
  );

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="flex items-center gap-1 text-xs font-medium text-white/60 uppercase tracking-wider font-syne">
          {label} {required && <span className="text-cyan-400">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40">
            {icon}
          </div>
        )}
        {textarea ? (
          <textarea
            rows={rows}
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={clsx(inputClass, 'resize-none leading-relaxed')}
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={inputClass}
          />
        )}
        {focused && (
          <motion.div
            layoutId="input-focus"
            className="absolute inset-0 rounded-xl pointer-events-none"
            style={{ boxShadow: '0 0 0 2px rgba(6,182,212,0.25)' }}
            initial={false}
            transition={{ duration: 0.15 }}
          />
        )}
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      {hint && !error && <p className="text-xs text-white/30">{hint}</p>}
    </div>
  );
}
