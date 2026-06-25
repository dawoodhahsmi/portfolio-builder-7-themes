import neonSignal from './neon-signal.html?raw';
import cyberUltimate from './cyber-ultimate.html?raw';
import auroraMesh from './aurora-mesh.html?raw';
import emberPlasma from './ember-plasma.html?raw';

export const THEME_HTML = {
  'neon-signal': neonSignal,
  'cyber-ultimate': cyberUltimate,
  'aurora-mesh': auroraMesh,
  'ember-plasma': emberPlasma,
};

// Per-theme literal Dawood-specific strings that must be replaced with user data.
// Order matters — longer/more-specific strings first.
export const THEME_REPLACE_MAP = {
  'neon-signal': {
    title: 'Dawood — Award-Winning Front End Developer',
    metaDesc: 'Dawood is an award-winning 16-year-old front end developer from Pakistan creating immersive digital experiences.',
    heroName: 'DAWOOD',
    bioOpen: "Hello! I'm Dawood, a passionate 16-year-old front-end developer from Pakistan. I started",
    email: 'hello@example.com',
    locationLine: 'Pakistan · Working worldwide',
  },
  'cyber-ultimate': {
    title: 'Dawood — Hackathon Champion & Creative Technologist',
    heroName: 'DAWOOD',
    bioOpen: "I'm <strong>Dawood</strong>",
    email: 'hello@dawood.dev',
  },
  'aurora-mesh': {
    title: 'Dawood — Award-Winning Frontend Developer',
    metaDesc: '16-year-old award-winning frontend developer from Pakistan crafting immersive, animated web experiences.',
    heroName: 'DAWOOD',
    bioOpen: "I'm Dawood, a 16-year-old frontend developer from Pakistan.",
    email: 'dawoodhashmi274@gmail.com',
    handle: '@dawood.dev',
  },
  'ember-plasma': {
    title: 'Dawood — Award-Winning Front-End Developer & Creative Engineer',
    metaDesc: 'Dawood is a 16-year-old award-winning front-end developer from Pakistan crafting immersive, 3D, motion-rich web experiences.',
    heroName: 'Dawood',
    bioOpen: "Hello — I'm Dawood, a 16-year-old front-end developer from Karachi, Pakistan.",
    email: 'dawood@portfolio.dev',
  },
};
