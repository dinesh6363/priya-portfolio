import useScrollReveal from '../hooks/useScrollReveal';
import './About.css';

export default function About() {
  useScrollReveal();

  return (
    <div className="page-transition">
      {/* Bio + Education */}
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">// about me</span>
            <h1 className="section-title">The <span className="gradient-text">Journey</span></h1>
            <p className="section-subtitle">A passionate developer on a mission to create impactful digital experiences.</p>
          </div>

          <div className="about-grid">
            <div className="about-text reveal-left">
              <p>
                I'm a <span className="highlight">Computer Science graduate</span> with hands-on expertise in
                <span className="highlight"> Full-Stack Web Development</span>, specializing in the
                <span className="highlight"> MERN stack</span> (MongoDB, Express.js, React, Node.js).
              </p>
              <p>
                My journey in tech started during my B.Tech years, where I discovered my love for
                building solutions that bridge the gap between complex problems and elegant user experiences.
                I believe in writing clean, maintainable code that scales.
              </p>
              <p>
                Beyond code, I'm an <span className="highlight">NCC Cadet</span> — a background that instilled in me
                deep values of leadership, discipline, and teamwork. These qualities translate directly into how
                I approach software development: with precision, responsibility, and a collaborative spirit.
              </p>
            </div>

            <div className="reveal-right">
              <div className="education-card glass-card">
                <div className="degree">B.Tech — Computer Science &amp; Engineering</div>
                <div className="school">University College of Engineering &amp; Technology, Bikaner</div>
                <div className="year">2019 — 2023</div>
                <div className="cgpa">🎓 CGPA: 8.26</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="section" id="experience">
        <div className="container">
          <div className="section-header">
            <span className="section-label">// experience</span>
            <h2 className="section-title">Professional <span className="gradient-text">Timeline</span></h2>
          </div>

          <div className="timeline">
            <div className="timeline-item glass-card current reveal">
              <div className="timeline-role">
                Software Developer
                <span className="timeline-current-badge">Current</span>
              </div>
              <div className="timeline-company">Websenor Pvt. Ltd.</div>
              <div className="timeline-period">Present</div>
              <p className="timeline-desc">
                Developing full-stack web applications, building scalable APIs, and collaborating with cross-functional teams to deliver production-grade solutions.
              </p>
            </div>

            <div className="timeline-item glass-card reveal">
              <div className="timeline-role">Software Intern</div>
              <div className="timeline-company">Lexcis Solutions</div>
              <div className="timeline-period">Previous Role</div>
              <p className="timeline-desc">
                Built interactive frontend interfaces and integrated RESTful APIs, gaining hands-on experience with React.js and modern JavaScript tooling.
              </p>
            </div>

            <div className="timeline-item glass-card reveal">
              <div className="timeline-role">Software Intern</div>
              <div className="timeline-company">Nexasync</div>
              <div className="timeline-period">Previous Role</div>
              <p className="timeline-desc">
                Kickstarted professional journey by working on web development projects, sharpening skills in HTML, CSS, JavaScript, and backend fundamentals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section" id="skills">
        <div className="container">
          <div className="section-header">
            <span className="section-label">// tech stack</span>
            <h2 className="section-title">Skills &amp; <span className="gradient-text">Expertise</span></h2>
          </div>

          <div className="skills-grid">
            <div className="skill-category glass-card reveal">
              <div className="skill-category-title">
                <svg className="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="var(--accent-primary)" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                Frontend
              </div>
              <div className="skill-tags">
                {['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Material UI'].map(s => (
                  <span className="skill-tag" key={s}>{s}</span>
                ))}
              </div>
            </div>

            <div className="skill-category glass-card reveal">
              <div className="skill-category-title">
                <svg className="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="var(--accent-secondary)" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"/></svg>
                Backend
              </div>
              <div className="skill-tags">
                {['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST APIs', 'JWT Auth'].map(s => (
                  <span className="skill-tag" key={s}>{s}</span>
                ))}
              </div>
            </div>

            <div className="skill-category glass-card reveal">
              <div className="skill-category-title">
                <svg className="icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="var(--accent-tertiary)" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
                Programming
              </div>
              <div className="skill-tags">
                {['Java', 'DSA', 'C/C++', 'Python', 'Git & GitHub', 'Problem Solving'].map(s => (
                  <span className="skill-tag" key={s}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Person */}
      <section className="section" id="person">
        <div className="container">
          <div className="section-header">
            <span className="section-label">// beyond the code</span>
            <h2 className="section-title">The <span className="gradient-text">Person</span></h2>
          </div>

          <div className="person-grid">
            <div className="person-card glass-card reveal-left">
              <div className="person-card-title">🎖️ NCC Cadet</div>
              <p>
                My time as an NCC Cadet shaped my character with strong values of
                <strong style={{ color: 'var(--accent-primary)' }}> leadership</strong>,
                <strong style={{ color: 'var(--accent-secondary)' }}> discipline</strong>, and
                <strong style={{ color: 'var(--accent-tertiary)' }}> teamwork</strong>.
                These principles guide my approach to both life and software development — showing up with integrity,
                collaborating effectively, and delivering under pressure.
              </p>
            </div>

            <div className="person-card glass-card reveal-right">
              <div className="person-card-title">🎨 Hobbies &amp; Interests</div>
              <ul>
                <li>Sketching — Bringing ideas to life on paper</li>
                <li>Dance — Expressing creativity through movement</li>
                <li>Continuous Learning — Always exploring new technologies</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
