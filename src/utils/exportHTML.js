/* ─────────────────────────────────────────────────────────────────────────────
   generatePortfolioHTML
   Generates a full, self-contained HTML file that matches the portfolio preview.
   Includes all sections, themes, Google Fonts, CSS animations, and real links.
───────────────────────────────────────────────────────────────────────────── */

const THEME_CONFIGS = {
  'developer-dark': {
    bg: '#060A14', surface: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.09)',
    text: '#ffffff', muted: 'rgba(255,255,255,0.55)', accent: '#06B6D4', accent2: '#8B5CF6',
    headFont: 'Syne', bodyFont: 'DM Sans',
    gridLines: true,
  },
  'glassmorphism': {
    bg: 'linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)',
    surface: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.15)',
    text: '#ffffff', muted: 'rgba(255,255,255,0.55)', accent: '#e94560', accent2: '#a855f7',
    headFont: 'Outfit', bodyFont: 'Outfit',
  },
  'minimal': {
    bg: '#fafafa', surface: '#ffffff', border: '#e2e8f0',
    text: '#0f172a', muted: '#64748b', accent: '#2563eb', accent2: '#7c3aed',
    headFont: 'Syne', bodyFont: 'DM Sans',
  },
  'futuristic': {
    bg: '#000815', surface: 'rgba(0,255,136,0.04)', border: 'rgba(0,255,136,0.15)',
    text: '#e2ffe8', muted: 'rgba(226,255,232,0.45)', accent: '#00FF88', accent2: '#00ccff',
    headFont: 'Syne', bodyFont: 'JetBrains Mono',
    scan: true,
  },
  'luxury-black': {
    bg: '#0a0a0a', surface: 'rgba(212,175,55,0.05)', border: 'rgba(212,175,55,0.15)',
    text: '#f5f5f0', muted: 'rgba(245,245,240,0.45)', accent: '#D4AF37', accent2: '#b8864e',
    headFont: 'Syne', bodyFont: 'DM Sans',
  },
  'gradient-neon': {
    bg: 'linear-gradient(160deg,#0d0221 0%,#1a0533 50%,#0d0221 100%)',
    surface: 'rgba(255,16,240,0.06)', border: 'rgba(255,16,240,0.2)',
    text: '#fff0fe', muted: 'rgba(255,240,254,0.5)', accent: '#FF10F0', accent2: '#00FFFF',
    headFont: 'Syne', bodyFont: 'Outfit',
  },
};

export function generatePortfolioHTML(data) {
  const { personal, skills, projects, experience, education, social, settings } = data;
  const c = THEME_CONFIGS[settings?.theme] || THEME_CONFIGS['developer-dark'];

  const initials = (personal.name || 'P').charAt(0).toUpperCase();
  const skillsByCategory = skills.reduce((acc, s) => {
    (acc[s.category] = acc[s.category] || []).push(s);
    return acc;
  }, {});

  const fonts = [c.headFont, c.bodyFont].filter(Boolean);
  const googleFonts = fonts.map(f => `family=${f.replace(/ /g, '+')}:wght@400;500;600;700;800`).join('&');

  /* ── Sections HTML ── */

  const heroHTML = `
<section class="hero" id="hero">
  <div class="glow-orb"></div>
  ${c.gridLines ? '<div class="grid-lines"></div>' : ''}
  <div class="avatar">${initials}</div>
  <p class="hero-label">${personal.title || 'Developer Portfolio'}</p>
  <h1 class="hero-name">${personal.name || 'Your Name'}</h1>
  ${personal.tagline ? `<p class="hero-tagline">"${personal.tagline}"</p>` : ''}
  ${personal.bio ? `<p class="hero-bio">${personal.bio}</p>` : ''}
  <div class="hero-meta">
    ${personal.location ? `<span class="meta-item">📍 ${personal.location}</span>` : ''}
    ${personal.email ? `<a href="mailto:${personal.email}" class="meta-item meta-link">${personal.email}</a>` : ''}
    ${personal.website ? `<a href="${personal.website}" target="_blank" rel="noreferrer" class="meta-item meta-link">🌐 Website</a>` : ''}
  </div>
  <div class="social-row">
    ${social.github ? `<a href="${social.github}" target="_blank" rel="noreferrer" class="social-btn">GitHub</a>` : ''}
    ${social.linkedin ? `<a href="${social.linkedin}" target="_blank" rel="noreferrer" class="social-btn">LinkedIn</a>` : ''}
    ${social.twitter ? `<a href="${social.twitter}" target="_blank" rel="noreferrer" class="social-btn">Twitter</a>` : ''}
    ${personal.email ? `<a href="mailto:${personal.email}" class="social-btn cta-btn">✉️ Get in Touch</a>` : ''}
  </div>
</section>`;

  const statsHTML = (skills.length > 0 || projects.length > 0 || experience.length > 0) ? `
<div class="stats-row">
  <div class="stat"><span class="stat-num">${skills.length}+</span><span class="stat-label">Skills</span></div>
  <div class="stat"><span class="stat-num">${projects.length}</span><span class="stat-label">Projects</span></div>
  <div class="stat"><span class="stat-num">${experience.length > 0 ? experience.length + '+' : '0'}</span><span class="stat-label">Years Exp</span></div>
</div>` : '';

  const skillsHTML = skills.length > 0 ? `
<section class="section" id="skills">
  <div class="section-label"><div class="section-line"></div><h2>Skills &amp; Expertise</h2></div>
  <div class="skills-grid">
    ${Object.entries(skillsByCategory).map(([cat, catSkills]) => `
    <div class="skill-col">
      <p class="skill-cat">${cat}</p>
      ${catSkills.map(s => `
      <div class="skill-bar">
        <div class="skill-bar-header"><span>${s.name}</span><span class="skill-pct">${s.level}%</span></div>
        <div class="skill-track"><div class="skill-fill" style="width:${s.level}%"></div></div>
      </div>`).join('')}
    </div>`).join('')}
  </div>
  <div class="tech-cloud">
    ${skills.map(s => `<span class="tech-tag">${s.name}</span>`).join('')}
  </div>
</section>` : '';

  const experienceHTML = experience.length > 0 ? `
<section class="section" id="experience">
  <div class="section-label"><div class="section-line"></div><h2>Work Experience</h2></div>
  <div class="timeline">
    <div class="timeline-line"></div>
    ${experience.map(exp => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="exp-card">
        <div class="exp-header">
          <div>
            <p class="exp-role">${exp.role}</p>
            <p class="exp-company">${exp.company}</p>
          </div>
          ${exp.duration ? `<span class="exp-duration">${exp.duration}</span>` : ''}
        </div>
        ${exp.description ? `<p class="exp-desc">${exp.description}</p>` : ''}
      </div>
    </div>`).join('')}
  </div>
</section>` : '';

  const projectsHTML = projects.length > 0 ? `
<section class="section" id="projects">
  <div class="section-label"><div class="section-line"></div><h2>Projects</h2></div>
  <div class="projects-grid">
    ${projects.map((p, i) => `
    <div class="project-card ${p.featured ? 'featured' : ''}">
      <div class="project-card-header">
        <div class="project-icon-wrap"><span class="project-icon">⌨</span></div>
        <p class="project-card-title">${p.name}</p>
        ${p.featured ? '<span class="featured-badge">★ Featured</span>' : ''}
        <span class="project-num">${String(i + 1).padStart(2, '0')}</span>
      </div>
      <div class="project-card-body">
        ${p.description ? `<p class="project-desc">${p.description}</p>` : ''}
        ${p.tech?.length > 0 ? `<div class="project-tags">${p.tech.map(t => `<span class="ptag">${t}</span>`).join('')}</div>` : ''}
        ${(p.live || p.github) ? `
        <div class="project-links">
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noreferrer" class="plink plink-live">🔗 Live Demo</a>` : ''}
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noreferrer" class="plink plink-code">📂 Source</a>` : ''}
        </div>` : ''}
      </div>
    </div>`).join('')}
  </div>
</section>` : '';

  const educationHTML = education.length > 0 ? `
<section class="section" id="education">
  <div class="section-label"><div class="section-line"></div><h2>Education</h2></div>
  <div class="edu-list">
    ${education.map(edu => `
    <div class="edu-card">
      <div class="edu-icon">🎓</div>
      <div>
        <p class="edu-degree">${edu.degree || edu.institution}</p>
        <p class="edu-inst">${edu.institution}</p>
        <div class="edu-meta">
          ${edu.year ? `<span>Class of ${edu.year}</span>` : ''}
          ${edu.gpa ? `<span>GPA: ${edu.gpa}</span>` : ''}
        </div>
      </div>
    </div>`).join('')}
  </div>
</section>` : '';

  const contactHTML = personal.email ? `
<section class="contact-section">
  <p class="contact-label">Get In Touch</p>
  <h2 class="contact-title">Let's Work Together</h2>
  <p class="contact-sub">Open to new opportunities and interesting projects.</p>
  <a href="mailto:${personal.email}" class="contact-btn">✉️ ${personal.email}</a>
</section>` : '';

  const footerHTML = `
<footer class="footer">
  <p>${personal.name ? `© ${new Date().getFullYear()} ${personal.name} · ` : ''}Built with portfolio.ai</p>
  <div class="footer-links">
    ${social.github ? `<a href="${social.github}" target="_blank" rel="noreferrer">GitHub</a>` : ''}
    ${social.linkedin ? `<a href="${social.linkedin}" target="_blank" rel="noreferrer">LinkedIn</a>` : ''}
    ${social.twitter ? `<a href="${social.twitter}" target="_blank" rel="noreferrer">Twitter</a>` : ''}
  </div>
</footer>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${personal.name || 'Portfolio'}${personal.title ? ' — ' + personal.title : ''}</title>
<meta name="description" content="${personal.bio || (personal.name ? personal.name + ' portfolio' : 'Portfolio')}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${googleFonts}&display=swap" rel="stylesheet">
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}

body{
  background:${c.bg};
  color:${c.text};
  font-family:'${c.bodyFont}',${c.bodyFont === 'JetBrains Mono' ? 'monospace' : 'sans-serif'};
  line-height:1.6;
  min-height:100vh;
}

.container{max-width:880px;margin:0 auto;padding:0 24px}

/* Reading progress */
#progress{
  position:fixed;top:0;left:0;height:3px;
  background:linear-gradient(90deg,${c.accent},${c.accent2});
  z-index:999;transition:width 0.1s;width:0;
}

/* ── Hero ── */
.hero{
  padding:100px 0 80px;
  border-bottom:1px solid ${c.border};
  position:relative;overflow:hidden;
}
.glow-orb{
  position:absolute;top:-100px;right:-100px;
  width:400px;height:400px;border-radius:50%;
  background:${c.accent}10;filter:blur(80px);
  pointer-events:none;
}
.grid-lines{
  position:absolute;inset:0;
  background-image:linear-gradient(${c.accent}06 1px,transparent 1px),linear-gradient(90deg,${c.accent}06 1px,transparent 1px);
  background-size:50px 50px;pointer-events:none;
}
.avatar{
  width:80px;height:80px;border-radius:20px;
  background:linear-gradient(135deg,${c.accent},${c.accent2});
  display:flex;align-items:center;justify-content:center;
  font-size:32px;font-weight:800;color:#fff;
  font-family:'${c.headFont}',sans-serif;margin-bottom:24px;
  box-shadow:0 20px 60px ${c.accent}30;
}
.hero-label{
  font-size:13px;letter-spacing:.12em;text-transform:uppercase;
  color:${c.accent};font-weight:600;margin-bottom:10px;
  font-family:'${c.headFont}',sans-serif;
}
.hero-name{
  font-family:'${c.headFont}',sans-serif;font-weight:800;
  font-size:clamp(2.4rem,5vw,3.8rem);color:${c.text};
  line-height:1.05;margin-bottom:16px;
}
.hero-tagline{font-size:18px;color:${c.muted};font-style:italic;margin-bottom:16px;max-width:520px}
.hero-bio{font-size:16px;color:${c.muted};line-height:1.8;max-width:560px;margin-bottom:28px}
.hero-meta{display:flex;flex-wrap:wrap;gap:16px;margin-bottom:28px}
.meta-item{display:flex;align-items:center;gap:5px;font-size:13px;color:${c.muted};text-decoration:none}
.meta-link{color:${c.accent}}
.meta-link:hover{text-decoration:underline}
.social-row{display:flex;flex-wrap:wrap;gap:10px}
.social-btn{
  display:inline-flex;align-items:center;gap:6px;
  padding:9px 18px;background:${c.surface};border:1px solid ${c.border};
  border-radius:10px;color:${c.muted};text-decoration:none;
  font-size:13px;font-weight:500;transition:all .2s;
}
.social-btn:hover{border-color:${c.accent};color:${c.text};transform:translateY(-2px)}
.cta-btn{background:linear-gradient(135deg,${c.accent},${c.accent2});border:none;color:#fff!important;font-weight:600}
.cta-btn:hover{opacity:.9}

/* ── Stats ── */
.stats-row{
  display:grid;grid-template-columns:repeat(3,1fr);gap:20px;
  padding:48px 0;border-bottom:1px solid ${c.border};
}
.stat{text-align:center}
.stat-num{
  display:block;font-family:'${c.headFont}',sans-serif;font-weight:800;
  font-size:2.4rem;color:${c.accent};line-height:1;
}
.stat-label{font-size:13px;color:${c.muted};margin-top:4px;display:block}

/* ── Section ── */
.section{padding:72px 0;border-bottom:1px solid ${c.border}}
.section-label{display:flex;align-items:center;gap:12px;margin-bottom:40px}
.section-line{
  width:32px;height:2px;flex-shrink:0;
  background:linear-gradient(90deg,${c.accent},${c.accent2});border-radius:2px;
}
.section-label h2{
  font-family:'${c.headFont}',sans-serif;font-weight:700;
  font-size:28px;color:${c.text};
}

/* ── Skills ── */
.skills-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:32px;margin-bottom:28px}
.skill-col{}
.skill-cat{
  font-size:11px;color:${c.accent};font-weight:700;
  letter-spacing:.1em;text-transform:uppercase;margin-bottom:16px;
}
.skill-bar{margin-bottom:14px}
.skill-bar-header{display:flex;justify-content:space-between;margin-bottom:5px;font-size:14px;font-weight:500}
.skill-pct{color:${c.muted};font-family:monospace;font-size:12px}
.skill-track{height:5px;background:${c.accent}18;border-radius:3px;overflow:hidden}
.skill-fill{height:100%;background:linear-gradient(90deg,${c.accent},${c.accent2});border-radius:3px}
.tech-cloud{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.tech-tag{
  padding:5px 12px;background:${c.surface};border:1px solid ${c.border};
  border-radius:8px;font-size:13px;color:${c.muted};font-family:monospace;
  transition:all .2s;cursor:default;
}
.tech-tag:hover{border-color:${c.accent};color:${c.accent};transform:translateY(-2px)}

/* ── Experience / Timeline ── */
.timeline{position:relative}
.timeline-line{
  position:absolute;left:17px;top:8px;bottom:8px;
  width:2px;background:linear-gradient(180deg,${c.accent},${c.accent2});opacity:.3;
}
.timeline-item{padding-left:44px;position:relative;margin-bottom:28px}
.timeline-dot{
  position:absolute;left:10px;top:6px;
  width:16px;height:16px;border-radius:50%;
  background:linear-gradient(135deg,${c.accent},${c.accent2});
  box-shadow:0 0 12px ${c.accent}50;
}
.exp-card{
  background:${c.surface};border:1px solid ${c.border};
  border-radius:14px;padding:20px 22px;
}
.exp-header{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px}
.exp-role{font-family:'${c.headFont}',sans-serif;font-weight:700;font-size:17px;color:${c.text}}
.exp-company{font-size:14px;color:${c.accent};font-weight:600;margin-top:2px}
.exp-duration{
  font-size:12px;color:${c.muted};font-family:monospace;
  background:${c.accent}12;padding:4px 10px;border-radius:6px;align-self:flex-start;
}
.exp-desc{font-size:14px;color:${c.muted};line-height:1.7;margin-top:10px}

/* ── Projects ── */
.projects-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}
.project-card{
  background:${c.surface};border:1px solid ${c.border};
  border-radius:20px;overflow:hidden;
  transition:transform .3s,box-shadow .3s;
}
.project-card:hover{transform:translateY(-6px);box-shadow:0 20px 60px ${c.accent}15}
.project-card.featured{border-color:${c.accent}}
.project-card-header{
  height:110px;
  background:linear-gradient(135deg,${c.accent}18,${c.accent2}12);
  border-bottom:1px solid ${c.border};
  position:relative;display:flex;align-items:center;padding:0 20px;gap:14px;
  overflow:hidden;
}
.project-icon-wrap{
  width:44px;height:44px;border-radius:12px;
  background:linear-gradient(135deg,${c.accent}30,${c.accent2}30);
  border:1px solid ${c.accent}40;
  display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:18px;
}
.project-card-title{
  font-family:'${c.headFont}',sans-serif;font-weight:700;
  font-size:16px;color:${c.text};flex:1;min-width:0;
}
.featured-badge{
  font-size:11px;padding:3px 10px;
  background:${c.accent}20;color:${c.accent};
  border:1px solid ${c.accent}40;border-radius:20px;
  font-weight:600;white-space:nowrap;
}
.project-num{
  position:absolute;right:14px;bottom:-8px;
  font-size:60px;font-weight:800;
  color:${c.accent}08;font-family:'${c.headFont}',sans-serif;
  line-height:1;pointer-events:none;
}
.project-card-body{padding:20px}
.project-desc{font-size:13px;color:${c.muted};line-height:1.7;margin-bottom:14px}
.project-tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.ptag{
  font-size:11px;padding:4px 10px;
  background:${c.accent}12;color:${c.accent};
  border:1px solid ${c.accent}25;border-radius:6px;font-family:monospace;
}
.project-links{
  display:flex;gap:10px;padding-top:14px;
  border-top:1px solid ${c.border};
}
.plink{
  flex:1;display:flex;align-items:center;justify-content:center;gap:6px;
  padding:9px;border-radius:10px;font-size:12px;font-weight:600;
  text-decoration:none;transition:all .2s;
}
.plink-live{background:linear-gradient(135deg,${c.accent}20,${c.accent2}20);border:1px solid ${c.accent}30;color:${c.accent}}
.plink-live:hover{background:linear-gradient(135deg,${c.accent}35,${c.accent2}35)}
.plink-code{background:${c.surface};border:1px solid ${c.border};color:${c.muted}}
.plink-code:hover{border-color:${c.accent};color:${c.text}}

/* ── Education ── */
.edu-list{display:flex;flex-direction:column;gap:16px}
.edu-card{
  background:${c.surface};border:1px solid ${c.border};
  border-radius:14px;padding:20px 22px;
  display:flex;gap:16px;align-items:flex-start;
  transition:border-color .2s;
}
.edu-card:hover{border-color:${c.accent}}
.edu-icon{
  width:44px;height:44px;border-radius:12px;
  background:linear-gradient(135deg,${c.accent}20,${c.accent2}20);
  border:1px solid ${c.accent}25;
  display:flex;align-items:center;justify-content:center;
  flex-shrink:0;font-size:20px;
}
.edu-degree{font-family:'${c.headFont}',sans-serif;font-weight:700;font-size:16px;color:${c.text}}
.edu-inst{font-size:14px;color:${c.accent};font-weight:600;margin-top:2px}
.edu-meta{display:flex;gap:12px;margin-top:6px;font-size:12px;color:${c.muted};font-family:monospace}

/* ── Contact ── */
.contact-section{padding:72px 0 100px;text-align:center}
.contact-label{
  font-size:12px;letter-spacing:.15em;text-transform:uppercase;
  color:${c.accent};font-weight:600;margin-bottom:12px;
}
.contact-title{
  font-family:'${c.headFont}',sans-serif;font-weight:800;
  font-size:clamp(2rem,4vw,3rem);color:${c.text};margin-bottom:14px;
}
.contact-sub{color:${c.muted};font-size:16px;max-width:400px;margin:0 auto 36px}
.contact-btn{
  display:inline-flex;align-items:center;gap:8px;
  padding:14px 32px;
  background:linear-gradient(135deg,${c.accent},${c.accent2});
  border-radius:14px;color:#fff;text-decoration:none;
  font-weight:700;font-size:16px;
  font-family:'${c.headFont}',sans-serif;
  box-shadow:0 20px 40px ${c.accent}30;
  transition:all .3s;
}
.contact-btn:hover{transform:translateY(-3px);box-shadow:0 28px 50px ${c.accent}40}

/* ── Footer ── */
.footer{
  border-top:1px solid ${c.border};padding:24px 0;
  display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;
}
.footer p{font-size:13px;color:${c.muted}}
.footer span{color:${c.accent}}
.footer-links{display:flex;gap:16px}
.footer-links a{font-size:13px;color:${c.muted};text-decoration:none;transition:color .2s}
.footer-links a:hover{color:${c.accent}}

/* ── Animations (fade-in on scroll via Intersection Observer) ── */
.reveal{opacity:0;transform:translateY(32px);transition:opacity .7s ease,transform .7s ease}
.reveal.visible{opacity:1;transform:none}

@media(max-width:600px){
  .hero{padding:70px 0 50px}
  .hero-name{font-size:2rem}
  .stats-row{grid-template-columns:1fr;gap:12px}
  .projects-grid{grid-template-columns:1fr}
  .skills-grid{grid-template-columns:1fr}
}
</style>
</head>
<body>
<div id="progress"></div>
<div class="container">
  ${heroHTML}
  ${statsHTML}
  ${skillsHTML}
  ${experienceHTML}
  ${projectsHTML}
  ${educationHTML}
  ${contactHTML}
  ${footerHTML}
</div>
<script>
// Reading progress bar
window.addEventListener('scroll',()=>{
  const el=document.getElementById('progress');
  const pct=(window.scrollY/(document.body.scrollHeight-window.innerHeight))*100;
  el.style.width=Math.min(pct,100)+'%';
});
// Fade-in on scroll
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')});
},{threshold:.1,rootMargin:'-40px'});
document.querySelectorAll('.section,.stats-row,.contact-section').forEach(el=>{
  el.classList.add('reveal');obs.observe(el);
});
</script>
</body>
</html>`;
}
