import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Check, ChevronDown, Zap, Star, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    icon: Zap,
    color: 'from-white/5 to-white/10',
    border: 'border-white/10',
    cta: 'Get Started',
    features: ['1 Portfolio', '3 Themes', 'Live Preview', 'Export PDF', 'Basic Sections'],
  },
  {
    name: 'Pro',
    price: '$9',
    period: 'per month',
    icon: Star,
    color: 'from-cyan-500/20 to-violet-500/20',
    border: 'border-cyan-500/30',
    cta: 'Start Free Trial',
    featured: true,
    features: ['Unlimited Portfolios', 'All 6 Themes', 'AI Bio Generator', 'Custom Domain', 'Analytics', 'Priority Support', 'HTML Export'],
  },
  {
    name: 'Team',
    price: '$29',
    period: 'per month',
    icon: Crown,
    color: 'from-amber-500/15 to-orange-500/15',
    border: 'border-amber-500/30',
    cta: 'Contact Sales',
    features: ['Everything in Pro', '10 Team Members', 'White-label', 'API Access', 'Custom Themes', 'Dedicated Support'],
  },
];

const FAQS = [
  { q: 'Do I need coding skills?', a: 'Zero coding required. Fill in your info, pick a theme, and your portfolio is ready. Export the HTML if you want to host it yourself.' },
  { q: 'Can I use my own domain?', a: 'Yes! With the Pro plan you can connect any custom domain to your portfolio.' },
  { q: 'How does AI content generation work?', a: 'You enter your name, role, skills, and experience. Our AI generates a compelling bio, tagline, and professional descriptions tailored to your profile.' },
  { q: 'Can I export the portfolio?', a: 'Absolutely. Export as PDF, download clean HTML/CSS files, or copy a shareable link to send to recruiters.' },
  { q: 'Is it mobile responsive?', a: 'Every template is fully responsive and tested across all device sizes. Preview desktop, tablet, and mobile directly in the builder.' },
];

export function PricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="pricing" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/4 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="font-syne font-bold text-4xl md:text-5xl text-white mb-4"
          >
            Simple, <span className="gradient-text">transparent</span> pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-white/50 text-lg font-dm"
          >
            Start free. Upgrade when you need more.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 + 0.2 }}
                whileHover={{ y: -8 }}
                className={`relative rounded-2xl p-6 border bg-gradient-to-b ${plan.color} ${plan.border} ${plan.featured ? 'shadow-glow-cyan' : ''}`}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white text-xs font-syne font-semibold px-4 py-1.5 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.color} border ${plan.border} flex items-center justify-center`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <h3 className="font-syne font-bold text-white text-lg">{plan.name}</h3>
                </div>
                <div className="mb-6">
                  <span className="font-syne font-extrabold text-4xl text-white">{plan.price}</span>
                  <span className="text-white/40 text-sm ml-2 font-dm">/{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-white/70 font-dm">
                      <Check size={14} className="text-cyan-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/dashboard">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className={`w-full py-3 rounded-xl font-syne font-semibold text-sm transition-all ${
                      plan.featured
                        ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white'
                        : 'glass border border-white/10 text-white hover:border-white/25'
                    }`}
                  >
                    {plan.cta}
                  </motion.button>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="faq" className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div ref={ref} className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="font-syne font-bold text-4xl text-white mb-3"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
              className="glass border border-white/8 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-syne font-semibold text-white text-sm">{faq.q}</span>
                <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }}>
                  <ChevronDown size={16} className="text-white/40 flex-shrink-0" />
                </motion.div>
              </button>
              <motion.div
                initial={false}
                animate={{ height: openIndex === i ? 'auto' : 0, opacity: openIndex === i ? 1 : 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 text-sm text-white/50 font-dm leading-relaxed">{faq.a}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FooterSection() {
  return (
    <footer className="border-t border-white/8 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center">
            <Zap size={13} className="text-white" />
          </div>
          <span className="font-syne font-bold text-white">portfolio.ai</span>
        </div>
        <p className="text-white/30 text-sm font-dm">
          © 2025 portfolio.ai — Built with ❤️ for developers
        </p>
        <div className="flex items-center gap-6 text-sm text-white/40 font-dm">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
