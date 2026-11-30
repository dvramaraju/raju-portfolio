import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { animate, createScope, stagger } from 'animejs';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Braces, Check, Code2, Cpu, Github, Linkedin, Mail, Menu, MoveUpRight, Orbit, Server, Sparkles, X, Layers3, Database, Workflow, Terminal, ExternalLink } from 'lucide-react';
import './styles.css';

const skills = [
  { title: 'Backend engineering', icon: Server, items: ['Java 17+', 'Spring Boot', 'Spring MVC', 'Microservices', 'REST APIs', 'Multithreading'] },
  { title: 'Frontend engineering', icon: Code2, items: ['React', 'Angular', 'AngularJS', 'JavaScript', 'HTML & CSS', 'Responsive UI'] },
  { title: 'Data & integration', icon: Database, items: ['PostgreSQL', 'MySQL', 'Oracle', 'SQL Server', 'Apache Kafka', 'API integration'] },
  { title: 'Engineering practice', icon: Workflow, items: ['Git', 'Design patterns', 'OOP & DSA', 'Agile / Scrum', 'Testing', 'CI/CD concepts'] },
];
const projects = [
  { n: '01', type: 'FINTECH · FULL STACK', title: 'Market Signals Dashboard', desc: 'A dark, data-focused dashboard concept for market monitoring, with a planned Nifty 100 scanner that identifies SMA 6 / SMA 30 crossovers and ranks signals by recency.', tags: ['React + Vite', 'FastAPI', 'Market data', 'Technical indicators'], accent: 'mint', icon: Orbit, status: 'In progress' },
  { n: '02', type: 'AUTOMATION · JAVA', title: 'Options Trading Bot', desc: 'A Java 17+ and Spring Boot project designed around configurable trend strategies, paper-trading controls, position sizing and risk limits, with official API integration as a separate implementation step.', tags: ['Java 17+', 'Spring Boot', 'REST APIs', 'Risk controls'], accent: 'violet', icon: Cpu, status: 'In progress' },
  { n: '03', type: 'BUSINESS APPLICATIONS', title: 'HR Workflow Tools', desc: 'Internal HR-focused tools built from business requirements, combining frontend development with backend services and API-driven workflows.', tags: ['Angular', 'AngularJS', 'Java', 'Spring MVC'], accent: 'blue', icon: Layers3, status: 'Professional work' },
];
const roles = ['Senior Software Engineer', 'Full-Stack Engineer', 'Java Developer'];
function App() {
  const appRef = useRef(null);
  const animationScope = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = 'ramarajudv21@gmail.com';
  useEffect(() => {
    animationScope.current = createScope({ root: appRef }).add(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      animate('.hero-copy > *', {
        opacity: [0, 1],
        y: [18, 0],
        delay: stagger(100),
        duration: 650,
        ease: 'out(3)',
      });
      animate('.core', {
        opacity: [0, 1],
        scale: [0.86, 1],
        duration: 900,
        delay: 180,
        ease: 'out(4)',
      });
      animate('.float-label, .coordinate', {
        opacity: [0, 1],
        y: [8, 0],
        delay: stagger(90),
        duration: 550,
        ease: 'out(3)',
      });
    });

    return () => animationScope.current?.revert();
  }, []);
  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };
  return (
    <div className="app-shell" ref={appRef}>
      <div className="noise" aria-hidden="true" />
      <header className="nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">
            R<span>.</span>
          </span>
          <span>
            RAMA RAJU<small>SENIOR SOFTWARE ENGINEER</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#work" onClick={closeMenu}>
            Selected work
          </a>
          <a href="#skills" onClick={closeMenu}>
            Expertise
          </a>
          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>
      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> AVAILABLE FOR THE RIGHT
              OPPORTUNITY <span className="eyebrow-line" />
            </div>
            <h1>
              Building digital
              <br />
              things that{" "}
              <span className="gradient-text">
                move
                <br className="mobile-break" /> forward.
              </span>
            </h1>
            <p className="hero-intro">
              I’m Rama Raju — a full-stack software engineer turning complex
              requirements into thoughtful, reliable web experiences.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">
                Explore my work <ArrowDownRight size={17} />
              </a>
              <a className="text-link" href="#about">
                A little about me <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <i>01</i> FRONTEND + BACKEND
              </span>
              <span>
                <i>02</i> PRODUCT-MINDED
              </span>
              <span>
                <i>03</i> ALWAYS LEARNING
              </span>
            </div>
          </div>
          <div
            className="hero-visual"
            aria-label="Abstract futuristic orbit illustration"
          >
            <div className="visual-grid" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="core">
              <div className="core-inner">
                <Braces size={43} />
                <span>BUILD / SHIP</span>
              </div>
            </div>
            <span className="float-label label-top">
              <span className="tiny-square mint-bg" /> JAVA · SPRING
            </span>
            <span className="float-label label-right">
              REACT <span className="label-pulse" />
            </span>
            <span className="float-label label-bottom">
              SYSTEMS / UI / APIs
            </span>
            <span className="coordinate">
              17° 41' N<br />
              83° 13' E
            </span>
          </div>
          <div className="scroll-cue">
            <span /> SCROLL TO EXPLORE
          </div>
        </section>
        <section className="ticker" aria-label="Technology focus">
          <div className="ticker-track">
            {[
              ...roles,
              "Java 17+",
              "Spring Boot",
              "React",
              "Angular",
              "Microservices",
              ...roles,
            ].map((x, i) => (
              <span key={i}>
                {x}
                <b>✳</b>
              </span>
            ))}
          </div>
        </section>
        <section className="section about-section" id="about">
          <div className="section-kicker">01 / THE PERSON BEHIND THE CODE</div>
          <div className="about-grid">
            <h2>
              Practical by nature.
              <br />
              <span className="muted-heading">Curious by default.</span>
            </h2>
            <div className="about-body">
              <p>
                I work across the stack — from shaping clear, responsive
                interfaces to building the Java services and APIs behind them.
                My focus is on maintainable code, useful products, and solutions
                that make sense beyond the demo.
              </p>
              <p>
                Currently at <strong>Infinite Computer Solutions</strong>, I
                build HR-related tools based on business requirements, working
                across frontend and backend development.
              </p>
              <div className="mini-facts">
                <div>
                  <span className="fact-symbol">⌘</span>
                  <div>
                    <strong>Full-stack mindset</strong>
                    <small>UI to service layer</small>
                  </div>
                </div>
                <div>
                  <span className="fact-symbol">◈</span>
                  <div>
                    <strong>Thoughtful engineering</strong>
                    <small>Readable, maintainable code</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section work-section" id="work">
          <div className="section-head">
            <div>
              <div className="section-kicker">02 / SELECTED WORK</div>
              <h2>
                Ideas in <span className="gradient-text">motion.</span>
              </h2>
            </div>
            <p>
              A mix of active builds and professional experience. Project status
              is labelled transparently.
            </p>
          </div>
          <div className="project-list">
            {projects.map((p) => {
              const Icon = p.icon;
              return (
                <article className={`project-card ${p.accent}`} key={p.n}>
                  <div className="project-top">
                    <span className="project-num">{p.n}</span>
                    <span className="project-type">{p.type}</span>
                    <span className="project-status">{p.status}</span>
                  </div>
                  <div className="project-main">
                    <div className="project-icon">
                      <Icon size={27} />
                    </div>
                    <div className="project-copy">
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                      <div className="tags">
                        {p.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                    <a
                      className="project-arrow"
                      href="#contact"
                      aria-label={`Ask about ${p.title}`}
                    >
                      <ArrowUpRight size={22} />
                    </a>
                  </div>
                  <div className="project-bottom">
                    <span>ENGINEERING / {p.n}</span>
                    <span className="project-line" />
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <section className="section skills-section" id="skills">
          <div className="section-kicker">03 / TOOLKIT</div>
          <div className="section-head skills-heading">
            <h2>
              Good tools.
              <br />
              <span className="muted-heading">Better thinking.</span>
            </h2>
            <p>
              Technologies I use and concepts I bring to the build. Specific
              depth varies by tool and project.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((s, i) => {
              const Icon = s.icon;
              return (
                <article className="skill-card" key={s.title}>
                  <div className="skill-card-top">
                    <span>0{i + 1}</span>
                    <Icon size={21} />
                  </div>
                  <h3>{s.title}</h3>
                  <div className="skill-tags">
                    {s.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <section className="section experience-section" id="experience">
          <div className="section-kicker">04 / THE JOURNEY</div>
          <h2>
            Experience that
            <br />
            <span className="muted-heading">keeps evolving.</span>
          </h2>
          <div className="timeline">
            <div className="timeline-mark">
              <span />
            </div>
            <div className="timeline-entries">
            <div className="timeline-entry">
              <div className="timeline-date">
                JUN 2025 — PRESENT <span className="current-pill">CURRENT</span>
              </div>
              <h3>Senior Software Engineer</h3>
              <div className="company">
                Infinite Computer Solutions <span>·</span> Visakhapatnam, India
              </div>
              <p>
                Developing HR-related tools from business requirements,
                contributing to frontend and backend functionality.
              </p>
              <ul>
                <li>
                  Build frontend experiences with Angular, AngularJS and React.
                </li>
                <li>
                  Develop backend services using Java, Spring Boot and Spring
                  MVC.
                </li>
                <li>
                  Collaborate across the application stack to deliver
                  requirement-driven features.
                </li>
              </ul>
            </div>
            <div className="timeline-entry">
                <div className="timeline-date">NOV 2021 — JUN 2025</div>
              <h3>Software Engineer</h3>
              <div className="company">
                Fluentgrid Limited <span>·</span> Visakhapatnam, India
              </div>
            </div>
            </div>
          </div>
          <div className="education-strip">
            <div className="edu-icon">
              <Terminal size={22} />
            </div>
            
            <div>
              <span className="timeline-date">EDUCATION</span>
              <h3>Master of Computer Applications (MCA)</h3>
              <p>
                Vignan’s Institute of Information Technology <span>·</span> 2021
              </p>
            </div>
          </div>
        </section>
        <section className="contact-section" id="contact">
          <div className="contact-orb orb-a" />
          <div className="contact-orb orb-b" />
          <div className="section-kicker">05 / YOUR NEXT MOVE</div>
          <h2>
            Have a good problem
            <br />
            to <span className="gradient-text">solve?</span>
          </h2>
          <p>
            I’m interested in meaningful engineering challenges and
            opportunities to build useful products with good people.
          </p>
          <div className="contact-actions">
            <button className="button primary" onClick={copyEmail}>
              {copied ? <Check size={17} /> : <Mail size={17} />}{" "}
              {copied ? "Email copied" : "Copy email address"}
            </button>
            <a
              className="button secondary"
              href="https://www.linkedin.com/in/venkata-rama-chandra-raju-dhantuluri-07074b166/"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn <Linkedin size={16} />
            </a>
          </div>
          <div className="contact-note">
            Replace the placeholder email and add your profile links before
            publishing.
          </div>
        </section>
      </main>
      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">
            R<span>.</span>
          </span>
          <span>
            RAMA RAJU<small>SENIOR SOFTWARE ENGINEER</small>
          </span>
        </a>
        <span>
          DESIGNED TO KEEP MOVING <Sparkles size={13} />
        </span>
        <a href="#home" className="back-top">
          BACK TO TOP <MoveUpRight size={14} />
        </a>
        <div className="copyright">
          © {new Date().getFullYear()} Rama Raju. Built with React + Vite.
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
