import { User, Code2, Briefcase, GraduationCap, Share2, FolderGit2, Settings } from 'lucide-react';

export const FORM_STEPS = [
  { id: 'personal', label: 'Personal', icon: User, desc: 'Your basic info' },
  { id: 'skills', label: 'Skills', icon: Code2, desc: 'Tech stack & tools' },
  { id: 'experience', label: 'Experience', icon: Briefcase, desc: 'Work history' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, desc: 'Your work' },
  { id: 'education', label: 'Education', icon: GraduationCap, desc: 'Academic background' },
  { id: 'social', label: 'Links', icon: Share2, desc: 'Social profiles' },
  { id: 'settings', label: 'Design', icon: Settings, desc: 'Theme & style' },
];

export const SKILL_CATEGORIES = [
  'Frontend', 'Backend', 'Mobile', 'Database', 'DevOps', 'Cloud', 'AI/ML', 'Design', 'Language', 'Tools', 'Other'
];

export const SKILL_SUGGESTIONS = [
  'React', 'Vue.js', 'Angular', 'Next.js', 'TypeScript', 'JavaScript', 'Python', 'Node.js',
  'Go', 'Rust', 'Java', 'C++', 'Swift', 'Kotlin', 'Flutter', 'React Native',
  'PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'GraphQL', 'REST API',
  'AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'CI/CD', 'Git',
  'Figma', 'Tailwind CSS', 'SASS', 'CSS3', 'HTML5', 'Three.js', 'D3.js',
  'TensorFlow', 'PyTorch', 'OpenAI API', 'LangChain',
];
