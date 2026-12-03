import { Link } from 'react-router-dom'
import { useLayoutEffect } from 'react'
import '../App.css'
import { certifications, emailAddress, githubProfile, homeSkills, projects } from '../data/portfolio.js'

export function Icon({ name, className = '' }) {
  const shared = {
    'aria-hidden': true,
    className: `icon ${className}`.trim(),
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeWidth: 1.8,
    viewBox: '0 0 24 24',
  }

  if (name === 'github') {
    return (
      <svg {...shared} fill="currentColor" stroke="none">
        <path d="M12 .9a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.64-1.23-1.64-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.73.39-1.22.7-1.5-2.47-.28-5.06-1.24-5.06-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.13-1.44 3.07-1.14 3.07-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.59 5.23-5.07 5.51.4.35.75 1.02.75 2.05v3.13c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .9Z" />
      </svg>
    )
  }

  if (name === 'react') {
    return (
      <svg {...shared}>
        <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
      </svg>
    )
  }

  if (name === 'code') {
    return (
      <svg {...shared}>
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
      </svg>
    )
  }

  if (name === 'database') {
    return (
      <svg {...shared}>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </svg>
    )
  }

  if (name === 'chip') {
    return (
      <svg {...shared}>
        <rect x="5" y="5" width="14" height="14" rx="2" />
        <path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9z" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'coffee') {
    return (
      <svg {...shared}>
        <path d="M5 10h12v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5Zm12 1h2a2 2 0 1 1 0 4h-2M7 22h12M9 7c-1-1 1-1.5 0-3m4 3c-1-1 1-1.5 0-3" />
      </svg>
    )
  }

  if (name === 'cloud') {
    return (
      <svg {...shared}>
        <path d="M7.2 18.5h9.6a4.2 4.2 0 0 0 .2-8.4 5.3 5.3 0 0 0-10-1.4 4.8 4.8 0 0 0 .2 9.8Z" />
      </svg>
    )
  }

  if (name === 'download') {
    return (
      <svg {...shared}>
        <path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" />
      </svg>
    )
  }

  if (name === 'arrow') {
    return (
      <svg {...shared}>
        <path d="M4 12h15m-6-6 6 6-6 6" />
      </svg>
    )
  }

  if (name === 'menu') {
    return (
      <svg {...shared}>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    )
  }

  if (name === 'close') {
    return (
      <svg {...shared}>
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    )
  }

  if (name === 'user') {
    return (
      <svg {...shared}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    )
  }

  if (name === 'layers') {
    return (
      <svg {...shared}>
        <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />
      </svg>
    )
  }

  if (name === 'trophy') {
    return (
      <svg {...shared}>
        <path d="M8 21h8m-4-4v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 7H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4" />
      </svg>
    )
  }

  if (name === 'cap') {
    return (
      <svg {...shared}>
        <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5c3.5 3 8.5 3 12 0v-5M22 9v6" />
      </svg>
    )
  }

  if (name === 'mail') {
    return (
      <svg {...shared}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    )
  }

  if (name === 'top') {
    return (
      <svg {...shared}>
        <path d="m5 14 7-7 7 7M12 7v12" />
      </svg>
    )
  }

  return null
}

function SkillLogo({ name }) {
  if (name === 'java') return <Icon name="coffee" className="skill-logo skill-logo-java" />

  if (name === 'python') {
    return (
      <svg className="skill-logo" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#3776ab" d="M12.03 2C6.5 2 6.85 4.4 6.85 4.4l.01 2.5h5.26v.75H4.77S2 7.34 2 12.02c0 4.68 2.42 4.51 2.42 4.51h1.44v-2.04c0-2.31 2-4.36 4.36-4.36h5.2c2.17 0 3.84-1.77 3.84-3.88V4.74S19.84 2 15.04 2h-3.01Z" />
        <path fill="#ffd343" d="M11.97 22c5.53 0 5.18-2.4 5.18-2.4l-.01-2.5h-5.26v-.75h7.35S22 16.66 22 11.98c0-4.68-2.42-4.51-2.42-4.51h-1.44v2.04c0 2.31-2 4.36-4.36 4.36h-5.2c-2.17 0-3.84 1.77-3.84 3.88v1.51S4.16 22 8.96 22h3.01Z" />
        <circle cx="9.4" cy="4.8" r="1" fill="#fff" />
        <circle cx="14.6" cy="19.2" r="1" fill="#fff" />
      </svg>
    )
  }

  if (name === 'javascript') {
    return (
      <svg className="skill-logo" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#f7df1e" />
        <path fill="#161616" d="M12.1 17.2c.45.74 1.04 1.28 2.08 1.28.87 0 1.43-.43 1.43-1.02 0-.71-.57-.96-1.53-1.38l-.53-.23c-1.54-.66-2.56-1.48-2.56-3.22 0-1.6 1.22-2.82 3.13-2.82 1.36 0 2.33.47 3.03 1.7l-1.66 1.06c-.37-.66-.77-.92-1.37-.92-.62 0-1.01.39-1.01.92 0 .64.4.89 1.31 1.29l.53.23c1.81.78 2.83 1.57 2.83 3.36 0 1.93-1.52 2.99-3.56 2.99-2 0-3.3-.94-3.93-2.18l1.81-1.06Zm-5.48.19c.35.62.67 1.15 1.44 1.15.74 0 1.2-.29 1.2-1.4V9.95h2.22v7.22c0 2.3-1.35 3.35-3.32 3.35-1.78 0-2.81-.92-3.34-2.03l1.8-1.1Z" />
      </svg>
    )
  }

  if (name === 'html5' || name === 'css3') {
    const isHtml = name === 'html5'

    return (
      <svg className={`skill-logo skill-logo-${name}`} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill={isHtml ? '#e34f26' : '#1572b6'}
          d="M3 2h18l-1.6 18L12 22l-7.4-2L3 2Z"
        />
        <text x="12" y="17" fill="#fff" fontSize="13" fontWeight="900" textAnchor="middle">{isHtml ? '5' : '3'}</text>
      </svg>
    )
  }

  if (name === 'vision') {
    return (
      <svg className="skill-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" aria-hidden="true">
        <path d="M8 3H4v4m12-4h4v4M20 17v4h-4M8 21H4v-4" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
      </svg>
    )
  }

  return <Icon name={name} className={`skill-logo skill-logo-${name}`} />
}

function TechOrb({ name, label }) {
  return (
    <div className={`tech-orb tech-orb-${name}`} aria-label={label} role="img">
      {name === 'python' ? (
        <svg className="python-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#3776ab" d="M12.03 2C6.5 2 6.85 4.4 6.85 4.4l.01 2.5h5.26v.75H4.77S2 7.34 2 12.02c0 4.68 2.42 4.51 2.42 4.51h1.44v-2.04c0-2.31 2-4.36 4.36-4.36h5.2c2.17 0 3.84-1.77 3.84-3.88V4.74S19.84 2 15.04 2h-3.01Z" />
          <path fill="#ffd343" d="M11.97 22c5.53 0 5.18-2.4 5.18-2.4l-.01-2.5h-5.26v-.75h7.35S22 16.66 22 11.98c0-4.68-2.42-4.51-2.42-4.51h-1.44v2.04c0 2.31-2 4.36-4.36 4.36h-5.2c-2.17 0-3.84 1.77-3.84 3.88v1.51S4.16 22 8.96 22h3.01Z" />
          <circle cx="9.4" cy="4.8" r="1" fill="#fff" />
          <circle cx="14.6" cy="19.2" r="1" fill="#fff" />
        </svg>
      ) : <Icon name={name} />}
    </div>
  )
}

export default function HomePage() {
  useLayoutEffect(() => {
    document.title = 'K. Chennakesava Reddy | Java & Python Developer'
  }, [])

  return (
      <main>
        <section className="hero section-anchor" id="home" aria-labelledby="hero-title">
          <div className="hero-glow hero-glow-left" aria-hidden="true" />
          <div className="hero-glow hero-glow-bottom" aria-hidden="true" />
          <div className="hero-copy">
            <p className="availability"><span />Available for Opportunities</p>
            <h1 id="hero-title">
              <span className="hero-greeting">Hi, I&apos;m</span>
              <span className="gradient-name">K. Chennakesava Reddy</span>
            </h1>
            <p className="hero-subtitle">MCA <span className="separator">|</span> Java &amp; Python Developer</p>
            <p className="hero-description">
              Passionate about building intelligent solutions, exploring AI &amp; Machine Learning,
              and creating impactful software.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/projects">
                <span className="rocket" aria-hidden="true">➤</span>
                Explore My Projects
                <Icon name="arrow" />
              </Link>
              <a className="button button-outline" href={githubProfile} target="_blank" rel="noreferrer">
                <Icon name="github" />
                GitHub Profile
              </a>
            </div>
          </div>

          <div className="hero-art" aria-label="Decorative portrait frame and technology icons">
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="portrait-halo" aria-hidden="true" />
            <div className="portrait-ring">
              <img src="/profile.png" alt="Portrait of K. Chennakesava Reddy" />
            </div>
            <TechOrb name="code" label="Coding" />
            <TechOrb name="coffee" label="Java" />
            <TechOrb name="python" label="Python" />
            <TechOrb name="react" label="React" />
            <TechOrb name="chip" label="Artificial Intelligence" />
            <TechOrb name="database" label="SQL database" />
            <span className="dot-matrix dot-matrix-top" aria-hidden="true" />
            <span className="dot-matrix dot-matrix-bottom" aria-hidden="true" />
          </div>
        </section>

        <section className="overview section-anchor" id="about" aria-label="About, skills, and highlights">
          <article className="about-card panel">
            <h2><span className="heading-icon"><Icon name="user" /></span>About Me</h2>
            <p>
              Focused on Java, Python, web technologies, and AI/ML. <strong>MCA</strong>
            </p>
            <span className="about-college">Aurora&apos;s PG College, Uppal</span>
            <Link className="text-link" to="/about">Learn More <Icon name="arrow" /></Link>
          </article>

          <section className="skills-panel section-anchor" id="skills" aria-labelledby="skills-title">
            <h2 id="skills-title"><span className="heading-icon"><Icon name="layers" /></span>Technical Skills</h2>
            <div className="skill-list">
              {homeSkills.map(({ label, icon }) => (
                <span className="skill-badge" key={label}>
                  <SkillLogo name={icon} />
                  {label}
                </span>
              ))}
            </div>
          </section>

          <aside className="stats-card panel" aria-label="Portfolio highlights">
            <div className="stat">
              <span className="stat-icon"><Icon name="code" /></span>
              <strong>4</strong>
              <span>Projects</span>
            </div>
            <div className="stat">
              <span className="stat-icon"><Icon name="cap" /></span>
              <strong>MCA</strong>
              <span>Academic focus</span>
            </div>
            <div className="stat">
              <span className="stat-icon"><Icon name="trophy" /></span>
              <strong>Java Full Stack</strong>
              <span>Professional focus</span>
            </div>
          </aside>
        </section>

        <section className="projects-section section-anchor" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title"><span className="heading-icon"><Icon name="layers" /></span>My Projects</h2>
            <Link className="view-all" to="/projects">
              View All Projects <Icon name="arrow" />
            </Link>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card project-card-${index + 1}`} key={project.title}>
                <div className="project-preview">
                  {project.screenshots[0] ? (
                    <img src={project.screenshots[0].src} alt={project.screenshots[0].alt} />
                  ) : (
                    <div className="screenshot-unavailable">
                      <span className="preview-mark" aria-hidden="true">{['01', '02', '03', '04'][index]}</span>
                      <span>{project.imageNote}</span>
                    </div>
                  )}
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.homeDescription}</p>
                  <div className="project-actions">
                    <a className="github-link" href={project.repository} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`}>
                      <Icon name="github" /> GitHub <span aria-hidden="true">↗</span>
                    </a>
                    <Link
                      className="button button-small"
                      to={`/projects/${project.slug}`}
                      aria-label={`View ${project.title} project details`}
                    >
                      View Project <Icon name="arrow" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bottom-sections section-anchor" id="certifications" aria-label="Certifications and contact">
          <div className="certifications-block">
            <h2><span className="heading-icon heading-icon-gold"><Icon name="trophy" /></span>Certifications</h2>
            <ul className="certification-list">
              {certifications.map(({ name, homeIssuer, icon }) => (
                <li className="certification-badge" key={name}>
                  <span className="certification-mark" aria-hidden="true"><Icon name={icon} /></span>
                  <span>
                    <strong>{name}</strong>
                    {homeIssuer && <small>{homeIssuer}</small>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <section className="contact-block section-anchor" id="contact" aria-labelledby="contact-title">
            <h2 id="contact-title">
              <span className="heading-icon heading-icon-cyan"><Icon name="mail" /></span>
              Contact Me
              <span className="contact-intro">Let&apos;s connect and explore opportunities together.</span>
            </h2>
            <div className="contact-list">
              <a className="contact-pill" href={`mailto:${emailAddress}`} aria-label={`Email K. Chennakesava Reddy at ${emailAddress}`}>
                <Icon name="mail" /><span>{emailAddress}</span>
              </a>
              <a className="contact-pill" href={githubProfile} target="_blank" rel="noreferrer">
                <Icon name="github" /><span>github.com/kesavakunchala7-ship-it</span>
              </a>
            </div>
            <p className="resume-note">View and download my resume on the <Link to="/resume">Resume page</Link>.</p>
          </section>
        </section>
      </main>
  )
}

