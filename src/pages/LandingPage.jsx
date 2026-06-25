import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import HeroSection from '../sections/HeroSection';
import FeaturesSection from '../sections/FeaturesSection';
import TemplatesSection from '../sections/TemplatesSection';
import { PricingSection, FAQSection, FooterSection } from '../sections/PricingSection';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#060A14] noise">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TemplatesSection />
        <PricingSection />
        <FAQSection />

        {/* CTA Section */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-radial from-cyan-500/10 via-transparent to-transparent" />
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-syne font-extrabold text-5xl md:text-6xl text-white mb-6 leading-tight"
            >
              Your portfolio awaits.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/50 text-xl mb-10 font-dm"
            >
              Join developers building standout portfolios. No design experience needed.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <a href="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 0 60px rgba(6,182,212,0.4)' }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-syne font-bold text-lg px-12 py-5 rounded-2xl"
                >
                  Start Building — It's Free →
                </motion.button>
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
}
