import { useEffect, useRef } from 'react';
import { ExternalLink, Link2, Mail, MapPin, ArrowDown, BriefcaseBusiness, GraduationCap } from 'lucide-react';

function AnimatedBackground({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (theme !== 'creative-visionary') return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext('2d');
    if (!context) return undefined;
    let frame = 0;
    let particles = [];
    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      particles = Array.from({ length: Math.min(70, Math.floor(canvas.width / 14)) }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };
    const draw = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = 'rgba(247,184,1,.5)';
      particles.forEach((particle) => {
        particle.x = (particle.x + particle.vx + canvas.width) % canvas.width;
        particle.y = (particle.y + particle.vy + canvas.height) % canvas.height;
        context.beginPath();
        context.arc(particle.x, particle.y, 1.2, 0, Math.PI * 2);
        context.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener('resize', resize);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <div className="portfolio-background" aria-hidden="true">
      <span className="portfolio-orb orb-one" />
      <span className="portfolio-orb orb-two" />
      <span className="portfolio-orb orb-three" />
      <span className="portfolio-grid" />
      {theme === 'editorial-orange' && <><span className="orbit orbit-one" /><span className="orbit orbit-two" /></>}
      {theme === 'creative-visionary' && <canvas ref={canvasRef} className="particle-canvas" />}
    </div>
  );
}

function SectionHeading({ index, eyebrow, title }) {
  return (
    <div className="portfolio-section-heading reveal-item">
      <span>{index}</span>
      <div><p>{eyebrow}</p><h2>{title}</h2></div>
    </div>
  );
}

export default function PortfolioLayout({ data, compact = false, interactive = true }) {
  const { personal, skills, projects, experience, education, social, settings } = data;
  const theme = settings?.theme || 'neon-developer';
  const firstName = (personal.name || 'Your').split(' ')[0];
  const lastName = (personal.name || 'Name').split(' ').slice(1).join(' ') || 'Portfolio';

  useEffect(() => {
    if (!interactive) return undefined;
    const root = document.querySelector(`[data-portfolio-theme="${theme}"]`);
    if (!root) return undefined;
    const items = root.querySelectorAll('.reveal-item');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible'));
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [interactive, theme, projects.length, skills.length]);

  const linkProps = interactive ? { target: '_blank', rel: 'noreferrer' } : { onClick: (event) => event.preventDefault() };

  return (
    <article className={`portfolio-site ${compact ? 'is-compact' : ''}`} data-portfolio-theme={theme}>
      <AnimatedBackground theme={theme} />
      <nav className="portfolio-nav">
        <a href="#top" className="portfolio-logo">{firstName}<b>.</b></a>
        <div><a href="#about">About</a><a href="#skills">Skills</a><a href="#work">Work</a><a href="#contact">Contact</a></div>
      </nav>

      <main id="top">
        <section className="portfolio-hero">
          <div className="hero-copy">
            <p className="availability"><i /> Available for selected projects</p>
            <h1><span>{firstName}</span><strong>{lastName}</strong></h1>
            <p className="hero-title">{personal.title || 'Creative Developer'}</p>
            <p className="hero-description">{personal.tagline || personal.bio || 'I design and build memorable digital experiences with clear ideas, thoughtful motion and robust code.'}</p>
            <div className="hero-actions"><a href="#work">View my work</a><a href={`mailto:${personal.email || ''}`}>Start a project</a></div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="code-window">
              <div className="window-dots"><i /><i /><i /></div>
              <pre><em>const</em> creator = {'{'}{`\n`}  name: <b>'{personal.name || 'Your Name'}'</b>,{`\n`}  role: <b>'{personal.title || 'Developer'}'</b>,{`\n`}  focus: <b>'beautiful web experiences'</b>{`\n`}{'}'};</pre>
            </div>
            {skills.slice(0, 3).map((skill, index) => <span className={`floating-skill float-${index + 1}`} key={skill.id}>{skill.name}</span>)}
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={18} /></a>
        </section>

        <section className="portfolio-stats reveal-item">
          <div><strong>{experience.length || 1}+</strong><span>Years / roles</span></div>
          <div><strong>{projects.length || 0}</strong><span>Selected projects</span></div>
          <div><strong>{skills.length || 0}</strong><span>Core skills</span></div>
        </section>

        <section id="about" className="portfolio-section about-section">
          <SectionHeading index="01" eyebrow="A little context" title="About me" />
          <div className="about-layout reveal-item">
            <div className="portrait-mark">{personal.avatar ? <img src={personal.avatar} alt={personal.name || 'Portfolio owner'} /> : <span>{firstName.charAt(0)}{lastName.charAt(0)}</span>}</div>
            <div><h3>I turn ambitious ideas into useful, expressive products.</h3><p>{personal.bio || 'Add your biography in the builder to tell visitors about your background, approach and the kind of work you love doing.'}</p><p className="location"><MapPin size={16} /> {personal.location || 'Based anywhere · Working worldwide'}</p></div>
          </div>
        </section>

        {skills.length > 0 && <section id="skills" className="portfolio-section skills-section">
          <SectionHeading index="02" eyebrow="Tools & expertise" title="What I work with" />
          <div className="skills-layout">{skills.map((skill) => <div className="skill-tile reveal-item" key={skill.id}><span>{String(skill.level || 0).padStart(2, '0')}</span><h3>{skill.name}</h3><p>{skill.category || 'Expertise'}</p><div><i style={{ width: `${skill.level || 0}%` }} /></div></div>)}</div>
        </section>}

        {experience.length > 0 && <section className="portfolio-section experience-section">
          <SectionHeading index="03" eyebrow="The journey" title="Experience" />
          <div className="timeline">{experience.map((item) => <div className="timeline-row reveal-item" key={item.id}><BriefcaseBusiness /><span>{item.duration}</span><div><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.description}</p></div></div>)}</div>
        </section>}

        {projects.length > 0 && <section id="work" className="portfolio-section projects-section">
          <SectionHeading index="04" eyebrow="Selected work" title="Projects with purpose" />
          <div className="project-grid">{projects.map((project, index) => <article className="project-item reveal-item" key={project.id}>
            <div className="project-number">{String(index + 1).padStart(2, '0')}</div>
            <div className="project-copy"><p>{project.featured ? 'Featured project' : project.category || 'Selected project'}</p><h3>{project.name}</h3><div className="project-tech">{project.tech?.map((tech) => <span key={tech}>{tech}</span>)}</div><p>{project.description}</p></div>
            <div className="project-links">{project.live && <a href={project.live} {...linkProps}><ExternalLink size={17} /> Live</a>}{project.github && <a href={project.github} {...linkProps}><Link2 size={17} /> Code</a>}</div>
          </article>)}</div>
        </section>}

        {education.length > 0 && <section className="portfolio-section education-section">
          <SectionHeading index="05" eyebrow="Learning" title="Education" />
          <div className="education-grid">{education.map((item) => <div className="education-item reveal-item" key={item.id}><GraduationCap /><div><h3>{item.degree}</h3><p>{item.institution}</p><span>{item.year}{item.gpa ? ` · GPA ${item.gpa}` : ''}</span></div></div>)}</div>
        </section>}

        <section id="contact" className="portfolio-contact reveal-item">
          <p>Have a project in mind?</p><h2>Let's make something<br /><span>remarkable.</span></h2>
          {personal.email && <a href={`mailto:${personal.email}`}><Mail size={18} /> {personal.email}</a>}
          <div>{social.github && <a href={social.github} {...linkProps}>GitHub</a>}{social.linkedin && <a href={social.linkedin} {...linkProps}>LinkedIn</a>}{social.twitter && <a href={social.twitter} {...linkProps}>X / Twitter</a>}</div>
        </section>
      </main>
      <footer className="portfolio-footer"><span>© {new Date().getFullYear()} {personal.name || 'Your Name'}</span><span>Designed to be remembered.</span></footer>
    </article>
  );
}