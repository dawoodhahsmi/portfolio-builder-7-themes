import { createContext, useContext, useState, useCallback, useRef } from 'react';

const PortfolioContext = createContext(null);

const defaultData = {
  personal: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    avatar: '',
    tagline: '',
    bio: '',
  },
  skills: [],
  projects: [],
  experience: [],
  education: [],
  certifications: [],
  social: { github: '', linkedin: '', twitter: '', dribbble: '', youtube: '' },
  settings: {
    theme: 'neon-developer',
    font: 'syne',
    primaryColor: '#06B6D4',
    accentColor: '#8B5CF6',
    sectionOrder: ['hero', 'about', 'skills', 'experience', 'projects', 'education', 'contact'],
    visibleSections: ['hero', 'about', 'skills', 'experience', 'projects', 'education', 'contact'],
  },
};

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(defaultData);
  const [currentStep, setCurrentStep] = useState(0);
  const [activeTheme, setActiveTheme] = useState('neon-developer');
  const [previewMode, setPreviewMode] = useState('desktop');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedBio, setGeneratedBio] = useState('');
  const historyRef = useRef([defaultData]);
  const historyIndexRef = useRef(0);

  const updateData = useCallback((section, value) => {
    setData(prev => {
      const next = { ...prev, [section]: typeof value === 'function' ? value(prev[section]) : value };
      // Push to history
      const newHistory = historyRef.current.slice(0, historyIndexRef.current + 1);
      newHistory.push(next);
      historyRef.current = newHistory;
      historyIndexRef.current = newHistory.length - 1;
      return next;
    });
  }, []);

  const updatePersonal = useCallback((field, value) => {
    setData(prev => ({ ...prev, personal: { ...prev.personal, [field]: value } }));
  }, []);

  const updateSettings = useCallback((field, value) => {
    setData(prev => ({ ...prev, settings: { ...prev.settings, [field]: value } }));
    if (field === 'theme') setActiveTheme(value);
  }, []);

  const addSkill = useCallback((skill) => {
    setData(prev => ({ ...prev, skills: [...prev.skills, { id: Date.now(), ...skill }] }));
  }, []);

  const removeSkill = useCallback((id) => {
    setData(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) }));
  }, []);

  const addProject = useCallback((project) => {
    setData(prev => ({ ...prev, projects: [...prev.projects, { id: Date.now(), ...project }] }));
  }, []);

  const removeProject = useCallback((id) => {
    setData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));
  }, []);

  const addExperience = useCallback((exp) => {
    setData(prev => ({ ...prev, experience: [...prev.experience, { id: Date.now(), ...exp }] }));
  }, []);

  const removeExperience = useCallback((id) => {
    setData(prev => ({ ...prev, experience: prev.experience.filter(e => e.id !== id) }));
  }, []);

  const addEducation = useCallback((edu) => {
    setData(prev => ({ ...prev, education: [...prev.education, { id: Date.now(), ...edu }] }));
  }, []);

  const removeEducation = useCallback((id) => {
    setData(prev => ({ ...prev, education: prev.education.filter(e => e.id !== id) }));
  }, []);

  const undo = useCallback(() => {
    if (historyIndexRef.current > 0) {
      historyIndexRef.current--;
      setData(historyRef.current[historyIndexRef.current]);
    }
  }, []);

  const redo = useCallback(() => {
    if (historyIndexRef.current < historyRef.current.length - 1) {
      historyIndexRef.current++;
      setData(historyRef.current[historyIndexRef.current]);
    }
  }, []);

  const generateAIContent = useCallback(async () => {
    setIsGenerating(true);
    await new Promise(r => setTimeout(r, 1800));
    const { name, title } = data.personal;
    const skillList = data.skills.map(s => s.name).join(', ');
    const bio = `${name || 'A passionate developer'} is a ${title || 'software engineer'} with expertise in ${skillList || 'modern technologies'}. Dedicated to crafting elegant, performant solutions that push the boundaries of what's possible on the web. Combining technical depth with creative vision to build products that make a real difference.`;
    const tagline = `Building the future, one commit at a time.`;
    setData(prev => ({ ...prev, personal: { ...prev.personal, bio, tagline } }));
    setGeneratedBio(bio);
    setIsGenerating(false);
  }, [data]);

  const loadDemo = useCallback(() => {
    setData({
      personal: {
        name: 'Alex Rivera',
        title: 'Full Stack Developer',
        email: 'alex@example.com',
        phone: '+1 (555) 000-0000',
        location: 'San Francisco, CA',
        website: 'https://alexrivera.dev',
        avatar: '',
        tagline: 'Building the future, one commit at a time.',
        bio: 'Full Stack Developer with 5+ years of experience crafting beautiful, performant web applications. Passionate about clean code, modern architecture, and exceptional user experiences.',
      },
      skills: [
        { id: 1, name: 'React', level: 95, category: 'Frontend' },
        { id: 2, name: 'Node.js', level: 88, category: 'Backend' },
        { id: 3, name: 'TypeScript', level: 90, category: 'Language' },
        { id: 4, name: 'PostgreSQL', level: 82, category: 'Database' },
        { id: 5, name: 'AWS', level: 78, category: 'Cloud' },
        { id: 6, name: 'Docker', level: 85, category: 'DevOps' },
        { id: 7, name: 'GraphQL', level: 80, category: 'API' },
        { id: 8, name: 'Next.js', level: 92, category: 'Frontend' },
      ],
      projects: [
        { id: 1, name: 'QuantumDash', category: 'Data product', image: '', description: 'Real-time analytics dashboard with AI-powered insights. Built with React, D3.js, and WebSocket.', tech: ['React', 'D3.js', 'Node.js'], live: 'https://example.com', github: 'https://github.com', featured: true },
        { id: 2, name: 'NexaCommerce', category: 'Commerce', image: '', description: 'Full-stack e-commerce platform with advanced filtering, payments, and admin dashboard.', tech: ['Next.js', 'Stripe', 'PostgreSQL'], live: 'https://example.com', github: 'https://github.com', featured: true },
        { id: 3, name: 'CodeSync', category: 'Developer tool', image: '', description: 'Collaborative code editor with real-time sync, syntax highlighting, and code review features.', tech: ['Socket.io', 'Monaco Editor', 'Redis'], live: 'https://example.com', github: 'https://github.com', featured: false },
      ],
      experience: [
        { id: 1, company: 'Stripe', role: 'Senior Frontend Engineer', duration: '2022 – Present', description: 'Led development of the Stripe Dashboard\'s next-gen component library, improving developer productivity by 40%.' },
        { id: 2, company: 'Vercel', role: 'Software Engineer', duration: '2020 – 2022', description: 'Worked on the Next.js core team, contributing to routing, caching, and developer experience improvements.' },
        { id: 3, company: 'Startup X', role: 'Frontend Developer', duration: '2019 – 2020', description: 'Built and shipped multiple SaaS products from 0 to 1, handling full frontend architecture.' },
      ],
      education: [
        { id: 1, institution: 'UC Berkeley', degree: 'B.S. Computer Science', year: '2019', gpa: '3.9' },
      ],
      certifications: [
        { id: 1, name: 'AWS Solutions Architect', issuer: 'Amazon Web Services', year: '2023' },
      ],
      social: { github: 'https://github.com', linkedin: 'https://linkedin.com', twitter: 'https://twitter.com', dribbble: '', youtube: '' },
      settings: {
        theme: 'neon-developer',
        font: 'syne',
        primaryColor: '#06B6D4',
        accentColor: '#8B5CF6',
        sectionOrder: ['hero', 'about', 'skills', 'experience', 'projects', 'education', 'contact'],
        visibleSections: ['hero', 'about', 'skills', 'experience', 'projects', 'education', 'contact'],
      },
    });
  }, []);

  return (
    <PortfolioContext.Provider value={{
      data, updateData, updatePersonal, updateSettings,
      addSkill, removeSkill, addProject, removeProject,
      addExperience, removeExperience, addEducation, removeEducation,
      currentStep, setCurrentStep,
      activeTheme, setActiveTheme,
      previewMode, setPreviewMode,
      isGenerating, generateAIContent, generatedBio,
      undo, redo, loadDemo,
    }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
};
