import { motion } from 'framer-motion';
import { Bot, User, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { staggerContainer, fadeUp } from '../../animations/variants';

export default function PersonalForm() {
  const { data, updatePersonal, generateAIContent, isGenerating } = usePortfolio();
  const { personal } = data;

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={fadeUp} className="flex items-center justify-between">
        <div>
          <h2 className="font-syne font-bold text-xl text-white">Personal Information</h2>
          <p className="text-sm text-white/40 font-dm mt-1">Tell the world who you are</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          icon={<Bot size={14} />}
          loading={isGenerating}
          onClick={generateAIContent}
        >
          Generate Bio
        </Button>
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-1 gap-4">
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Full Name"
            placeholder="Alex Rivera"
            value={personal.name}
            onChange={v => updatePersonal('name', v)}
            icon={<User size={15} />}
            required
          />
          <Input
            label="Professional Title"
            placeholder="Full Stack Developer"
            value={personal.title}
            onChange={v => updatePersonal('title', v)}
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Email"
            type="email"
            placeholder="alex@example.com"
            value={personal.email}
            onChange={v => updatePersonal('email', v)}
            icon={<Mail size={15} />}
          />
          <Input
            label="Phone"
            placeholder="+1 555 000 0000"
            value={personal.phone}
            onChange={v => updatePersonal('phone', v)}
            icon={<Phone size={15} />}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Location"
            placeholder="San Francisco, CA"
            value={personal.location}
            onChange={v => updatePersonal('location', v)}
            icon={<MapPin size={15} />}
          />
          <Input
            label="Website"
            placeholder="https://yoursite.com"
            value={personal.website}
            onChange={v => updatePersonal('website', v)}
            icon={<Globe size={15} />}
          />
        </div>
        <Input
          label="Tagline"
          placeholder="Building the future, one commit at a time"
          value={personal.tagline}
          onChange={v => updatePersonal('tagline', v)}
          hint="A short catchy line that appears under your name"
        />
        <Input
          label="Bio / About"
          placeholder="Write a compelling bio about yourself..."
          value={personal.bio}
          onChange={v => updatePersonal('bio', v)}
          textarea
          rows={4}
          hint="This appears in the About section of your portfolio"
        />
      </motion.div>

      {isGenerating && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 glass border border-cyan-500/30 rounded-xl p-4"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center flex-shrink-0">
            <Bot size={14} className="text-white animate-pulse" />
          </div>
          <div>
            <p className="text-sm font-dm text-white">AI is generating your bio...</p>
            <div className="flex gap-1 mt-1">
              {[0,1,2].map(i => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }}
                  className="w-1.5 h-1.5 rounded-full bg-cyan-400"
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
