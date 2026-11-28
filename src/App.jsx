import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Menu, X, Code2, MessageCircle, Coffee } from 'lucide-react';
import { profile } from './data/profile';
import { skills } from './data/skills';
import { projects } from './data/projects';
import { experience } from './data/experience';
import { education } from './data/education';

const nav = [{ label: 'About', id: 'about' }, { label: 'Skills', id: 'skills' }, { label: 'Projects', id: 'projects' }, ...(experience.length ? [{ label: 'Experience', id: 'experience' }] : []), ...(education.length ? [{ label: 'Education', id: 'education' }] : [])];

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-35% 0px -55% 0px' });
    nav.forEach(item => { const el = document.getElementById(item.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return <header className="site-header"><a className="wordmark brand-wordmark" href="#home" aria-label={`${profile.name}, home`}><img src="/images/logo.svg" alt={profile.name} /></a>
    <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{nav.map(item => <a key={item.id} className={active === item.id ? 'active' : ''} href={`#${item.id}`} onClick={() => setOpen(false)}>{item.label}</a>)}<a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a></nav>
  </header>;
}

function SectionLabel({ index, children }) { return <div className="section-label"><span>{index}</span><span className="label-line" />{children}</div>; }
function ProjectCard({ project }) {
  return <article className="project-card"><div className={`project-image${project.imageFit === 'contain' ? ' image-contain' : ''}`} style={project.imageRatio ? { aspectRatio: project.imageRatio } : undefined}>{project.image ? <img src={project.image} alt={`${project.name} project preview`} loading="lazy" width="720" height="440" /> : <div className="project-placeholder"><Code2 size={30} /><span>Project preview</span></div>}</div><div className="project-content"><h3>{project.name}</h3><p>{project.description}</p><div className="project-links">{project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Visit project <ArrowUpRight size={15} /></a>}{project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer">Source code <ArrowUpRight size={15} /></a>}</div></div></article>;
}
function App() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [formState, setFormState] = useState('idle');
  const emailReady = Boolean(profile.email);
  function submit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (!form.message.trim()) next.message = 'Please write a message.';
    setErrors(next);
    if (Object.keys(next).length) return;
    if (!emailReady) { setFormState('unconfigured'); return; }
    // No backend is configured. Open a user-reviewed mail draft; no message is silently sent.
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${body}`;
    setFormState('draft');
  }
  const socials = <>{profile.github && <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github /></a>}{profile.linkedin && <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>}</>;
  const nameParts = profile.name.trim().split(/\s+/);
  const firstLine = nameParts.slice(0, -1).join(' ');
  const lastLine = nameParts.at(-1);
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header /><a className="coffee-float" href="https://lipwa.link/10221?amount=0.00&channel_id=13168&currency=KES&failed_url=&phone=&reference=&success_url=" target="_blank" rel="noopener noreferrer"><Coffee size={18} /> <span>Buy me a coffee</span><ArrowUpRight size={15} /></a><main id="main-content">
    <section className="hero" id="home"><div className="hero-grid"><div className="hero-copy"><div className="eyebrow">{profile.title.toUpperCase()} <span className="eyebrow-line" /> {profile.availability && <span className="availability">{profile.availability}</span>}</div><h1><span className="name-line name-line-first">{firstLine}</span><span className="name-line name-line-last">{lastLine}<span className="period">.</span></span></h1><p className="hero-role">Building Digital Experiences</p><p className="hero-intro">{profile.intro}</p><div className="hero-actions"><a className="button button-primary" href="#projects">Explore my projects <ArrowRight size={17} /></a><a className="button button-quiet" href="#contact">Get in touch <ArrowDown size={16} /></a></div>{(profile.github || profile.linkedin) && <div className="hero-social">{socials}</div>}</div>
      <div className="hero-art" aria-label="Portrait of Barasa Juma Jamil"><div className="portrait-frame"><img src={profile.portrait} alt="Barasa Juma Jamil" width="1254" height="1254" fetchPriority="high" /></div><div className="art-card"><div className="art-card-head"><small>solution.js</small></div><div className="code-lines"><div><i>01</i><span className="code-purple">const</span> <b>build</b> = <span className="code-green">(idea)</span> =&gt; {'{'}</div><div><i>02</i>&nbsp;&nbsp;<span className="code-purple">return</span> <span className="code-green">practical</span>;</div><div><i>03</i>{'}'}</div><div><i>04</i><span className="code-muted">// make it useful</span></div></div><div className="art-card-foot"><span>READY TO BUILD</span><Code2 size={15} /></div></div><div className="art-caption">A LITTLE BIT OF LOGIC<br />A LOT OF INTENTION.</div></div>
    </div><a className="scroll-note" href="#about"><span className="scroll-rule" /> SCROLL TO EXPLORE</a><div className="hero-index">01 / 06</div></section>
    <section className="about section-wrap" id="about"><SectionLabel index="01">A little about me</SectionLabel><div className="about-grid"><div className="about-portrait"><img src="/images/about.jpg" alt="Illustration of a developer working at a multi-screen desk" width="736" height="736" loading="lazy" /></div><div className="about-body"><h2>I build thoughtful software that makes everyday life <em>simpler.</em></h2><div className="about-copy"><p>{profile.about}</p></div></div></div></section>
    <section className="skills section-wrap" id="skills"><SectionLabel index="02">Tools & technologies</SectionLabel><div className="section-heading"><h2>Things I work with<span className="period">.</span></h2></div>{skills.length ? <div className="skills-list">{skills.map(group => <div className="skill-group" key={group.category}><h3>{group.category}</h3><div className="tags">{group.items.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div> : <div className="skills-empty"><span className="empty-icon"><Code2 size={19} /></span><div><h3>Skills, in my own words.</h3><p>I’m keeping this list focused on the tools and technologies I can speak to. It’ll grow as I add my confirmed skills.</p></div><span className="empty-count">EDITABLE DATA / 01</span></div>}</section>
    <section className="projects section-wrap" id="projects"><SectionLabel index="03">Selected work</SectionLabel><div className="section-heading project-heading"><div><h2>Made to be useful<span className="period">.</span></h2><p>A selection of digital products I’ve worked on.</p></div><span className="work-count">{String(projects.length).padStart(2, '0')} PROJECTS</span></div>{projects.length ? <div className="projects-grid">{projects.map(project => <ProjectCard project={project} key={project.name} />)}</div> : <div className="projects-empty"><div className="empty-decoration"><div className="empty-window"><div className="window-top"><span>your-next-project</span></div><div className="empty-window-body"><div className="fake-line short" /><div className="fake-line" /><div className="fake-line medium" /><div className="fake-block" /></div></div><span className="empty-orbit" /></div><div className="empty-copy"><span className="mini-label">WORK IN PROGRESS</span><h3>Good work deserves<br />a good introduction.</h3><p>I’m preparing a few projects to share here. Check back soon, or reach out if you’d like to hear what I’m working on.</p><a className="text-link" href="#contact">Start a conversation <ArrowRight size={16} /></a></div><div className="empty-side-note">SPACE RESERVED FOR<br />WHAT COMES NEXT ↗</div></div>}</section>
    {experience.length > 0 && <section className="optional-section section-wrap" id="experience"><SectionLabel index="04">Experience</SectionLabel><div className="section-heading"><h2>Where I’ve been<span className="period">.</span></h2></div><div className="journey-list">{experience.map((item, i) => <article key={i}><span>{item.period}</span><div><h3>{item.role}</h3><p>{item.organization}</p>{item.description && <p>{item.description}</p>}</div></article>)}</div></section>}
    {education.length > 0 && <section className="optional-section section-wrap" id="education"><SectionLabel index="05">Education</SectionLabel><div className="section-heading"><h2>Always learning<span className="period">.</span></h2></div><div className="journey-list">{education.map((item, i) => <article key={i}><span>{item.period}</span><div><h3>{item.qualification}</h3><p>{item.institution}</p></div></article>)}</div></section>}
    <section className="contact section-wrap" id="contact"><SectionLabel index={experience.length || education.length ? '06' : '04'}>Get in touch</SectionLabel><div className="contact-grid"><div className="contact-copy"><span className="mini-label">HAVE SOMETHING IN MIND?</span><h2>Let’s make<br />something <em>matter.</em></h2><p>Open to conversations about opportunities, projects, and thoughtful collaborations. Tell me what you’re working on.</p>{emailReady ? <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={17} /></a> : <span className="email-note">Add your professional email in <code>src/data/profile.js</code> to show it here.</span>}{profile.whatsapp && <a className="whatsapp-button" href={`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Message me on WhatsApp <ArrowUpRight size={15} /></a>}</div><form className="contact-form" onSubmit={submit} noValidate><div className="form-row"><label>Your name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} autoComplete="name" aria-invalid={Boolean(errors.name)} />{errors.name && <small>{errors.name}</small>}</label><label>Email address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} autoComplete="email" aria-invalid={Boolean(errors.email)} />{errors.email && <small>{errors.email}</small>}</label></div><label>Subject<input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} aria-invalid={Boolean(errors.subject)} />{errors.subject && <small>{errors.subject}</small>}</label><label>Your message<textarea rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} aria-invalid={Boolean(errors.message)} />{errors.message && <small>{errors.message}</small>}</label><button className="button button-primary submit-button" type="submit" disabled={formState === 'draft'}>Prepare message <ArrowUpRight size={17} /></button>{formState === 'unconfigured' && <p className="form-note" role="status">The form is ready, but no email destination is configured yet. Add your address in the profile data to prepare a message.</p>}{formState === 'draft' && <p className="form-note" role="status">Your email app should open with the message ready for review.</p>}</form></div></section>
  </main><footer className="footer"><a className="wordmark brand-wordmark" href="#home" aria-label={`${profile.name}, home`}><img src="/images/logo.svg" alt={profile.name} /></a><div className="footer-right">{socials}<span>© {new Date().getFullYear()} {profile.name}</span><a href="#home" className="back-top" aria-label="Back to top">↑</a></div></footer></>;
}
export default App;
