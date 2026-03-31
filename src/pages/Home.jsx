import { Link } from 'react-router-dom';
import useTypedText from '../hooks/useTypedText';
import useCountUp from '../hooks/useCountUp';
import useScrollReveal from '../hooks/useScrollReveal';
import './Home.css';

const typedTexts = ['Software Developer', 'MERN Stack Expert', 'Problem Solver', 'Creative Thinker'];

const services = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: 'Full-Stack Development',
    description: 'End-to-end web applications using React, Node.js, Express, and MongoDB — from database design to pixel-perfect UI.',
    accent: 'var(--accent-primary)',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
    title: 'Responsive Design',
    description: 'Mobile-first, responsive interfaces that look and work flawlessly across all screen sizes, browsers, and devices.',
    accent: 'var(--accent-secondary)',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
    title: 'API & Database Design',
    description: 'Scalable REST APIs with secure authentication, role-based access control, and optimized database schemas.',
    accent: 'var(--accent-tertiary)',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
    title: 'UI/UX Implementation',
    description: 'Translating design mockups into interactive, animated interfaces with attention to micro-interactions and accessibility.',
    accent: 'var(--accent-primary)',
  },
];

const techStack = [
  { name: 'React', color: '#61DAFB' },
  { name: 'Node.js', color: '#68A063' },
  { name: 'MongoDB', color: '#4DB33D' },
  { name: 'Express', color: '#ffffff' },
  { name: 'JavaScript', color: '#F7DF1E' },
  { name: 'Tailwind', color: '#38BDF8' },
  { name: 'MySQL', color: '#00758F' },
  { name: 'Git', color: '#F05032' },
  { name: 'Java', color: '#ED8B00' },
  { name: 'HTML/CSS', color: '#E44D26' },
];

const reasons = [
  {
    num: '01',
    title: 'Production-Ready Code',
    description: 'I write clean, modular, well-documented code that\'s built for the real world — not just demos.',
  },
  {
    num: '02',
    title: 'Quick Learner',
    description: 'Proficient in picking up new technologies fast. From DSA to full-stack frameworks, I adapt quickly.',
  },
  {
    num: '03',
    title: 'Team-First Mindset',
    description: 'NCC values of discipline and collaboration mean I thrive in team settings and meet deadlines consistently.',
  },
  {
    num: '04',
    title: 'End-to-End Ownership',
    description: 'From ideation to deployment, I take full ownership — frontend, backend, database, and DevOps.',
  },
];

export default function Home() {
  useScrollReveal();
  const typed = useTypedText(typedTexts);
  const countApps = useCountUp(5, '+');
  const countCgpa = useCountUp(8.26, '');
  const countStints = useCountUp(3, '+');

  return (
    <div className="page-transition">
      {/* ===== HERO ===== */}
      <section className="hero section" id="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-label">
              <span className="dot"></span>
              <span>Available for opportunities</span>
            </div>

            <h1 className="hero-title">
              <span className="line">Hi, I'm <span className="gradient-text">Priyanka.</span></span>
              <span className="line">I build scalable,</span>
              <span className="line">real-world digital solutions.</span>
            </h1>

            <p className="hero-description">
              Software Developer crafting modern web experiences with the MERN stack.
              I'm a <span className="typed-text">{typed}</span>
              <span className="cursor">|</span>
            </p>

            <div className="hero-buttons">
              <Link to="/projects" className="btn btn-primary" id="btn-explore-work">
                <span>Explore My Work</span>
                <svg className="btn-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link to="/contact" className="btn btn-secondary" id="btn-hire-me">
                <span>Hire Me</span>
                <svg className="btn-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-value" ref={countApps}>0</div>
                <div className="stat-label">Real-world apps deployed</div>
              </div>
              <div className="stat-item">
                <div className="stat-value" ref={countCgpa}>0</div>
                <div className="stat-label">CGPA Graduate</div>
              </div>
              <div className="stat-item">
                <div className="stat-value" ref={countStints}>0</div>
                <div className="stat-label">Professional stints</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHAT I DO ===== */}
      <section className="section" id="services">
        <div className="container">
          <div className="section-header">
            <span className="section-label">// what i do</span>
            <h2 className="section-title">Services & <span className="gradient-text">Expertise</span></h2>
            <p className="section-subtitle">
              I specialize in building complete digital products — from concept to deployment.
            </p>
          </div>

          <div className="services-grid">
            {services.map((s, i) => (
              <div className="service-card glass-card reveal" key={i} style={{ '--service-accent': s.accent }}>
                <div className="service-icon">{s.icon}</div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TECH STACK ===== */}
      <section className="section" id="tech-stack">
        <div className="container">
          <div className="section-header">
            <span className="section-label">// tech stack</span>
            <h2 className="section-title">Technologies I <span className="gradient-text">Work With</span></h2>
            <p className="section-subtitle">
              My go-to tools for building fast, scalable, and beautiful web applications.
            </p>
          </div>

          <div className="tech-marquee reveal">
            <div className="tech-track">
              {[...techStack, ...techStack].map((t, i) => (
                <div className="tech-item" key={i} style={{ '--tech-color': t.color }}>
                  <span className="tech-dot" style={{ background: t.color }}></span>
                  <span className="tech-name">{t.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY WORK WITH ME ===== */}
      <section className="section" id="why-me">
        <div className="container">
          <div className="section-header">
            <span className="section-label">// why me</span>
            <h2 className="section-title">Why Work <span className="gradient-text">With Me</span></h2>
            <p className="section-subtitle">
              I bring more than just code — I bring discipline, ownership, and a passion for solving real problems.
            </p>
          </div>

          <div className="reasons-grid">
            {reasons.map((r) => (
              <div className="reason-card glass-card reveal" key={r.num}>
                <span className="reason-num">{r.num}</span>
                <h3 className="reason-title">{r.title}</h3>
                <p className="reason-desc">{r.description}</p>
              </div>
            ))}
          </div>

          <div className="cta-banner glass-card reveal" style={{ marginTop: 'var(--space-3xl)' }}>
            <div className="cta-banner-text">
              <h3>Ready to build something amazing?</h3>
              <p>Let's collaborate and turn your ideas into production-ready digital products.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">
              Let's Talk
              <svg className="btn-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
