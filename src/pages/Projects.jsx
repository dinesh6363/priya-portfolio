import { useRef } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Projects.css';

const projects = [
  {
    num: '01',
    title: 'SkillSync',
    subtitle: 'Career Readiness Platform',
    description: 'A comprehensive career readiness platform designed to help users assess and develop their professional skills. Features include skill gap analysis, personalized learning paths, and real-time progress tracking with an intuitive dashboard.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'REST API'],
  },
  {
    num: '02',
    title: 'Role Management System',
    subtitle: 'Secure Authentication & Access Control',
    description: 'A modular role-based access control system featuring secure JWT-based authentication, granular permission management, and a clean architectural pattern. Designed for scalability and easy integration into existing applications.',
    tech: ['Node.js', 'Express.js', 'JWT', 'MongoDB', 'React.js'],
  },
  {
    num: '03',
    title: 'Developer Portfolio',
    subtitle: 'Personal Branding Website',
    description: 'A high-performance, multi-page React portfolio featuring glassmorphism design, particle animations, and responsive layouts. Built to showcase professional work with a focus on performance and aesthetics.',
    tech: ['React.js', 'Vite', 'CSS3', 'Canvas API'],
  },
  {
    num: '04',
    title: 'E-Commerce Platform',
    subtitle: 'Full-Stack Online Store',
    description: 'A feature-rich e-commerce application with product catalog, shopping cart, order management, and payment integration. Built with a focus on user experience and responsive design across all devices.',
    tech: ['React.js', 'Node.js', 'MySQL', 'Tailwind CSS', 'Stripe'],
  },
];

function ProjectCard({ project }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty('--mouse-x', x + '%');
    cardRef.current.style.setProperty('--mouse-y', y + '%');
  };

  return (
    <div
      className="project-card glass-card reveal"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      id={`project-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="project-number">{project.num}</div>
      <h3 className="project-title">{project.title}</h3>
      <div className="project-subtitle">{project.subtitle}</div>
      <p className="project-description">{project.description}</p>
      <div className="project-tech">
        {project.tech.map((t) => <span key={t}>{t}</span>)}
      </div>
      <a href="https://github.com/PriyankaChoudhary0335" target="_blank" rel="noopener noreferrer" className="project-link">
        View on GitHub
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
  );
}

export default function Projects() {
  useScrollReveal();

  return (
    <div className="page-transition">
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">// my work</span>
            <h1 className="section-title">Featured <span className="gradient-text">Projects</span></h1>
            <p className="section-subtitle">A curated selection of projects that showcase my problem-solving skills and technical expertise.</p>
          </div>

          <div className="projects-grid">
            {projects.map((p) => (
              <ProjectCard key={p.num} project={p} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-3xl)' }} className="reveal">
            <a href="https://github.com/PriyankaChoudhary0335" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" id="btn-github-profile">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              View All Projects on GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
