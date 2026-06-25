import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Copy, Download } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import PortfolioLayout from '../components/portfolio/PortfolioLayout';
import { generatePortfolioHTML } from '../utils/exportPortfolio';

export default function PortfolioPreviewExperience() {
  const { data } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleExport = () => {
    const url = URL.createObjectURL(new Blob([generatePortfolioHTML(data)], { type: 'text/html' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${data.personal.name || 'portfolio'}.html`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative min-h-screen">
      <motion.div initial={{ y: -60 }} animate={{ y: 0 }} className="fixed right-4 top-4 z-[100] flex gap-2">
        <Link to="/dashboard" className="preview-toolbar-button"><ArrowLeft size={14} /> Edit</Link>
        <button onClick={handleCopy} className="preview-toolbar-button">{copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Share'}</button>
        <button onClick={handleExport} className="preview-toolbar-button is-primary"><Download size={14} /> Export HTML</button>
      </motion.div>
      <PortfolioLayout data={data} />
    </div>
  );
}