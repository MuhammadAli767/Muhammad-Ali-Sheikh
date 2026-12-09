import { StrictMode, useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import {
  AppWindow, ArrowUp, Asterisk, BarChart3, Boxes, Braces, BriefcaseBusiness, Check, ChevronRight, Cloud, CodeXml, Database, Download,
  GraduationCap, Layers3, Linkedin, LoaderCircle, Mail, MapPin, Menu, PanelsTopLeft,
  Plug, Server, Smartphone, Sparkles, Workflow, X,
} from 'lucide-react';
import '@fontsource-variable/inter';
import '@fontsource-variable/manrope';
import { groups, profile, projects, responsibilities, services } from './data';
import type { Project } from './data';
import './styles.css';

const base = import.meta.env.BASE_URL;
const artwork = (name: string) => base + 'artwork/' + name + '.webp';
const navigation = [['Work', '#work'], ['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Services', '#services']];
const links = [
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'Email', href: 'mailto:' + profile.email, Icon: Mail },
];

function Socials() {
  return <div className="socials">{links.map(({ label, href, Icon }) =>
    <a key={label} href={href} aria-label={label} title={label}><Icon size={18} aria-hidden /></a>
  )}</div>;
}

function Brand() {
  return <a className="brand" href="#top" aria-label="Ali Sheikh home"><span className="brand-mark"><CodeXml size={21} aria-hidden /></span><span>ALI<span>.</span>SHEIKH</span></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return <header className="header">
    <div className="shell topbar">
      <Brand />
      <button className="menu-toggle icon-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)} ref={toggle}>{open ? <X /> : <Menu />}</button>
      <nav id="navigation" className={open ? 'navigation open' : 'navigation'} aria-label="Main navigation">
        {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="button nav-contact mobile-contact" href="#contact" onClick={() => setOpen(false)}><Mail size={16} aria-hidden /> Contact</a>
      </nav>
      <a className="button nav-contact desktop-contact" href="#contact"><Mail size={16} aria-hidden /> Contact</a>
    </div>
  </header>;
}

function Portrait({ hero = false }: { hero?: boolean }) {
  return <img className="portrait" src={artwork('portrait-840')} srcSet={artwork('portrait-440') + ' 440w, ' + artwork('portrait-840') + ' 840w'}
    sizes={hero ? '(max-width: 620px) 72vw, 380px' : '(max-width: 620px) 70vw, 325px'}
    width={840} height={1260} alt={profile.name} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'} />;
}

function Hero() {
  const reduced = useReducedMotion();
  return <>
    <section className="shell hero" aria-labelledby="hero-heading">
      <motion.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
        <div className="eyebrow"><span className="signal" /> Hello, I'm Muhammad Ali Sheikh</div>
        <h1 id="hero-heading">Building digital experiences that make a difference.</h1>
        <p className="hero-description">I'm a Software Engineer specializing in Microsoft Dynamics 365, Power Platform, cloud solutions, and modern application development. I build intelligent business applications and automate complex workflows.</p>
        <div className="hero-actions">
          <a className="button primary" href="#work">Explore my work</a>
          <a className="button secondary" href={profile.cv || 'mailto:' + profile.email + '?subject=CV%20request'} download={profile.cv ? true : undefined}>{profile.cv ? <Download size={17} aria-hidden /> : <Mail size={17} aria-hidden />}{profile.cv ? 'Download CV' : 'Request CV'}</a>
        </div>
        <div className="hero-meta"><MapPin size={16} aria-hidden /><span>{profile.location}</span><span className="divider" /><Socials /><a className="inline-link hero-connect" href="#contact">Let's connect</a></div>
      </motion.div>
      <motion.div className="hero-art" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.06 }}>
        <div className="portrait-frame"><Portrait hero /></div>
        <div className="portrait-label"><strong>Software Engineer</strong><span>Microsoft Power Platform Developer</span></div>
      </motion.div>
    </section>
    <div className="expertise-strip">
      <div className="shell expertise-list">
        {[[Boxes, 'Dynamics 365'], [Layers3, 'Power Platform'], [Cloud, 'Microsoft Azure'], [CodeXml, 'Full-Stack Development'], [Workflow, 'Business Automation']].map(([icon, name]) => {
          const Icon = icon as typeof Boxes;
          return <span key={name as string}><Icon size={19} aria-hidden />{name as string}</span>;
        })}
      </div>
    </div>
  </>;
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0.65, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.45 }}>{children}</motion.div>;
}

function SectionHeading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><span className="eyebrow"><Asterisk size={17} aria-hidden />{label}</span><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

function Tags({ items }: { items: string[] }) {
  return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (project && dialog && !dialog.open) dialog.showModal();
    if (!project && dialog?.open) dialog.close();
  }, [project]);

  return <dialog ref={ref} className="project-dialog" aria-labelledby="dialog-title" onClose={onClose} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
    {project && <article>
      <button type="button" className="icon-button close-dialog" aria-label="Close project details" onClick={() => ref.current?.close()} autoFocus><X size={22} /></button>
      <figure className="project-preview">
        <img src={artwork(project.id + '-navy')} alt="" width={900} height={600} />
        <figcaption>Illustrative interface mockup</figcaption>
      </figure>
      <div className="dialog-content">
        <div className="eyebrow">{project.category} · {project.status}</div>
        <h2 id="dialog-title">{project.name}</h2>
        <p>{project.description}</p>
        <Tags items={project.tags} />
        {project.sections.map(section => <section key={section.title}><h3>{section.title}</h3><ul className="checklist">{section.items.map(item => <li key={item}><Check size={15} aria-hidden />{item}</li>)}</ul></section>)}
      </div>
    </article>}
  </dialog>;
}

function Work() {
  const [selected, setSelected] = useState<Project | null>(null);
  return <section id="work" className="shell section">
    <SectionHeading label="Portfolio" title="Selected work" />
    <div className="project-grid">
      {projects.map(project => <Reveal key={project.id}>
        <article className="project-card">
          <div className="project-cover">
            <img src={artwork(project.id + '-navy')} alt="" width={900} height={600} loading="lazy" />
          </div>
          <div className="project-body">
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <button type="button" className="inline-link project-details" aria-label={'View project details for ' + project.name} onClick={() => setSelected(project)}>View project</button>
          </div>
        </article>
      </Reveal>)}
    </div>
    <ProjectDialog project={selected} onClose={() => setSelected(null)} />
  </section>;
}

const strengths = ['Software Engineering', 'Enterprise Application Development', 'Business Process Automation', 'Microsoft Cloud Technologies', 'Full-Stack Web Development', 'Mobile Application Development', 'API Integrations', 'Database Management', 'Technical Problem Solving'];

function About() {
  return <section id="about" className="section section-band">
    <Reveal className="shell about-grid">
      <div className="about-photo"><Portrait /><div className="about-name"><strong>{profile.name}</strong><span><MapPin size={15} aria-hidden />{profile.location}</span></div></div>
      <div>
        <SectionHeading label="About me" title="More than just code." />
        <h3>Passionate about technology. Focused on solutions.</h3>
        <p>Hi, I'm Muhammad Ali Sheikh, a Software Engineer and Microsoft Power Platform Developer based in Karachi, Pakistan. I develop enterprise applications, business portals, workflow automation, cloud integrations, and modern web applications.</p>
        <p>I work across Dynamics 365, Power Apps, Power Pages, Power Automate, Dataverse, Azure, and Microsoft 365. I also build for the web and mobile with JavaScript, React, PHP, Flutter, Firebase, MongoDB, and Supabase.</p>
        <p>I enjoy understanding complex business requirements and turning them into practical, scalable, user-friendly software. I'm always learning and exploring where emerging technologies can help.</p>
        <Tags items={strengths} />
      </div>
    </Reveal>
  </section>;
}

const groupIcons = [Layers3, Boxes, Cloud, Braces, AppWindow, Server, Smartphone, Database, Workflow, PanelsTopLeft, Plug];

function Skills() {
  const [group, setGroup] = useState(0);
  const reduced = useReducedMotion();
  const [category, items] = groups[group];
  const CategoryIcon = groupIcons[group];
  return <section id="skills" className="section shell">
    <SectionHeading label="Technical skills" title="My technology stack">Explore the tools I use across enterprise, cloud, web, and mobile development.</SectionHeading>
    <Reveal className="skills-layout">
      <div className="skill-controls" role="group" aria-label="Technology categories">{groups.map(([name], index) => {
        const Icon = groupIcons[index];
        return <button type="button" key={name} aria-pressed={index === group} aria-controls="skill-panel" onClick={() => setGroup(index)}><Icon size={18} aria-hidden />{name}<ChevronRight size={15} className="skill-chevron" aria-hidden /></button>;
      })}</div>
      <div id="skill-panel" className="skill-panel" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={category} initial={reduced ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.15 }}>
            <h3><CategoryIcon size={23} aria-hidden />{category}</h3>
            <ul className="skill-tiles">{items.split('|').map(item => <li key={item}><span className="skill-dot" />{item}</li>)}</ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </Reveal>
  </section>;
}

function Experience() {
  return <section id="experience" className="section section-band">
    <div className="shell">
      <SectionHeading label="Experience & education" title="My professional background" />
      <Reveal className="timeline">
        <article className="timeline-item">
          <span className="timeline-icon"><BriefcaseBusiness size={23} aria-hidden /></span>
          <div className="timeline-card">
            <header><div><p className="project-category">Microsharp Solutions</p><h3>Microsoft Dynamics 365 &amp; Power Platform Developer</h3></div><span className="current"><span className="signal" /> Current role</span></header>
            <p className="location"><MapPin size={16} aria-hidden />{profile.location}</p>
            <p>I contribute to enterprise business applications, custom portal development, workflow automation, and system integrations.</p>
            <details><summary>Responsibilities and practical experience</summary><ul className="checklist">{responsibilities.map(item => <li key={item}><Check size={15} aria-hidden />{item}</li>)}</ul></details>
          </div>
        </article>
        <article id="education" className="timeline-item">
          <span className="timeline-icon"><GraduationCap size={23} aria-hidden /></span>
          <div className="timeline-card">
            <p className="project-category">Hamdard University, Karachi</p>
            <h3>Bachelor of Science in Software Engineering</h3>
            <Tags items={['Graduated in 2025', 'CGPA 3.38']} />
          </div>
        </article>
      </Reveal>
    </div>
  </section>;
}

const serviceIcons = [Layers3, AppWindow, Workflow, Boxes, BarChart3, Cloud, Sparkles, CodeXml, Smartphone, Plug, Database, PanelsTopLeft];

function Services() {
  return <section id="services" className="section shell">
    <SectionHeading label="Services" title="How I can help your business" />
    <div className="service-grid">{services.map(([title, description], index) => {
      const Icon = serviceIcons[index];
      return <Reveal key={title}><article className="service-card"><span className="service-icon"><Icon size={22} aria-hidden /></span><h3>{title}</h3><p>{description}</p><a href={'#contact?service=' + encodeURIComponent(title)} className="inline-link" aria-label={'Inquire about ' + title}>Inquire</a></article></Reveal>;
    })}</div>
  </section>;
}

type FormStatus = { state: 'sending' | 'success' | 'error'; message: string };

function Contact() {
  const [subject, setSubject] = useState('');
  const [status, setStatus] = useState<FormStatus | null>(null);
  const busy = useRef(false);
  useEffect(() => {
    function applyInquiry() {
      const hash = window.location.hash;
      if (!hash.startsWith('#contact?')) return;
      const service = new URLSearchParams(hash.slice(9)).get('service');
      if (service && services.some(([title]) => title === service)) {
        setSubject('Inquiry: ' + service);
        window.history.replaceState(null, '', '#contact');
        document.getElementById('contact')?.scrollIntoView();
        document.getElementById('contact-name')?.focus({ preventScroll: true });
      }
    }
    applyInquiry();
    window.addEventListener('hashchange', applyInquiry);
    return () => window.removeEventListener('hashchange', applyInquiry);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, String(value).trim()]));
    if (!data.name || !data.email || !data.subject || !data.message) {
      setStatus({ state: 'error', message: 'Please complete every field before submitting.' });
      return;
    }
    busy.current = true;
    setStatus({ state: 'sending', message: 'Sending your message…' });
    try {
      const response = await fetch(import.meta.env.VITE_CONTACT_ENDPOINT || 'https://formsubmit.co/ajax/' + profile.email, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: 'Portfolio: ' + data.subject, _template: 'table' }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      const activation = /activat|confirm your email/i.test(result.message ?? '');
      if (!response.ok || activation || (result.success !== true && result.success !== 'true')) throw new Error('Message delivery was not confirmed');
      form.reset();
      setSubject('');
      setStatus({ state: 'success', message: 'Thanks for reaching out. Your message was submitted.' });
    } catch {
      setStatus({ state: 'error', message: 'Your message could not be sent. Please try again or use the direct email link.' });
    } finally {
      busy.current = false;
    }
  }

  return <section id="contact" className="shell section contact-section">
    <div>
      <SectionHeading label="Contact" title="Let's build something meaningful together.">I'm open to connecting with recruiters, developers, businesses, and people working on new technology projects. Reach out about a project, a role, or a collaboration.</SectionHeading>
      <div className="contact-links">
        <a href={'mailto:' + profile.email}><Mail size={19} aria-hidden />{profile.email}</a>
        <a href={profile.linkedin}><Linkedin size={19} aria-hidden />LinkedIn</a>
        <span><MapPin size={19} aria-hidden />{profile.location}</span>
      </div>
    </div>
    <form className="contact-form" onSubmit={submit} method="post" action={'https://formsubmit.co/' + profile.email}>
      <div className="form-pair">
        <label htmlFor="contact-name">Full name<input id="contact-name" name="name" autoComplete="name" required maxLength={120} /></label>
        <label>Email address<input name="email" autoComplete="email" type="email" required maxLength={254} /></label>
      </div>
      <label>Subject<input name="subject" required maxLength={180} value={subject} onChange={event => setSubject(event.target.value)} /></label>
      <label>Message<textarea name="message" rows={5} required maxLength={4000} /></label>
      <input name="_honey" className="honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="button primary" type="submit" disabled={status?.state === 'sending'}>{status?.state === 'sending' ? <LoaderCircle className="spinner" size={18} aria-hidden /> : <Mail size={18} aria-hidden />} {status?.state === 'sending' ? 'Sending message' : 'Send message'}</button>
      <p role="status" className={'form-status ' + (status?.state || '')}>{status?.message}</p>
    </form>
  </section>;
}

function Footer() {
  return <footer className="footer"><div className="shell">
    <div className="footer-main"><div><Brand /><p>Muhammad Ali Sheikh · Software Engineer &amp; Microsoft Power Platform Developer</p><p>Building meaningful digital experiences through technology, creativity, and innovation.</p></div>
      <div><nav aria-label="Footer navigation">{[...navigation, ['Education', '#education'], ['Contact', '#contact']].map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav><Socials /></div>
    </div>
    <div className="footer-bottom"><small>© {new Date().getFullYear()} Muhammad Ali Sheikh.</small><a href="#top"><ArrowUp size={16} aria-hidden /> Back to top</a></div>
  </div></footer>;
}

function App() {
  return <MotionConfig reducedMotion="user"><div id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}><Hero /><Work /><About /><Skills /><Experience /><Services /><Contact /></main>
    <Footer />
  </div></MotionConfig>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
