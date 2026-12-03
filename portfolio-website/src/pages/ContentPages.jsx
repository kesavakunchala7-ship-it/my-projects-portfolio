import { useLayoutEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Icon } from './HomePage.jsx'
import {
  certifications,
  education,
  emailAddress,
  githubProfile,
  professionalInterests,
  projects,
  resumeFilename,
  resumePath,
  skillsByCategory,
  softSkills,
} from '../data/portfolio.js'

function usePageTitle(title) {
  useLayoutEffect(() => {
    document.title = `${title} | K. Chennakesava Reddy`
  }, [title])
}

function PageHeading({ eyebrow, title, description }) {
  return (
    <header className="page-heading">
      <p className="page-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="page-intro">{description}</p>}
    </header>
  )
}

function PageShell({ title, eyebrow, description, children }) {
  return (
    <main className="page-main">
      <div className="page-container">
        <PageHeading eyebrow={eyebrow} title={title} description={description} />
        {children}
      </div>
    </main>
  )
}

export function AboutPage() {
  usePageTitle('About')

  return (
    <PageShell
      eyebrow="A LITTLE ABOUT ME"
      title="About Me"
      description="My background, career objective, education, and the strengths I bring to a team."
    >
      <section className="about-intro-grid">
        <article className="page-panel about-intro-card">
          <span className="page-card-icon"><Icon name="user" /></span>
          <h2>Introduction</h2>
          <p>
            I am K. Chennakesava Reddy, an MCA graduate. I focus on Java, Python, web
            technologies, and databases, and I am interested in building useful software.
          </p>
          <p className="about-institution">Aurora&apos;s PG College, Uppal</p>
        </article>
        <article className="page-panel about-intro-card">
          <span className="page-card-icon"><Icon name="layers" /></span>
          <h2>Career Objective</h2>
          <p>
            Seeking an entry-level Java Full Stack Developer opportunity to apply my
            knowledge of Java, Python, web technologies, and databases, learn new
            technologies, collaborate with a team, and deliver quality work.
          </p>
        </article>
      </section>

      <section className="page-section" aria-labelledby="education-title">
        <div className="page-section-heading">
          <span className="page-card-icon"><Icon name="cap" /></span>
          <div>
            <p className="page-eyebrow">ACADEMIC BACKGROUND</p>
            <h2 id="education-title">Education</h2>
          </div>
        </div>
        <ol className="education-timeline">
          {education.map((item) => (
            <li className="education-item" key={item.qualification}>
              <span className="timeline-dot" aria-hidden="true" />
              <article className="page-panel education-card">
                <h3>{item.qualification}</h3>
                <p>{item.institution}</p>
                {item.affiliation && <span>{item.affiliation}</span>}
                {item.note && <span className="education-note">{item.note}</span>}
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-details-grid">
        <article className="page-panel">
          <div className="page-section-heading">
            <span className="page-card-icon"><Icon name="user" /></span>
            <h2>Soft Skills</h2>
          </div>
          <ul className="feature-list">
            {softSkills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </article>
        <article className="page-panel">
          <div className="page-section-heading">
            <span className="page-card-icon"><Icon name="chip" /></span>
            <h2>Professional Interests</h2>
          </div>
          <ul className="feature-list">
            {professionalInterests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
        </article>
      </section>
    </PageShell>
  )
}

export function SkillsPage() {
  usePageTitle('Skills')

  return (
    <PageShell
      eyebrow="TOOLS & TECHNOLOGIES"
      title="Technical Skills"
      description="A categorized view of the languages, frameworks, and technologies listed in my resume."
    >
      <section className="skills-category-grid" aria-label="Skill categories">
        {skillsByCategory.map((category, index) => (
          <article className="page-panel skill-category-card" key={category.title}>
            <span className={`page-card-icon skill-category-icon skill-category-icon-${index}`}>
              <Icon name={category.icon} />
            </span>
            <h2>{category.title}</h2>
            <ul className="skill-token-list">
              {category.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </section>
      <p className="page-note">No proficiency percentages or experience years are claimed.</p>
    </PageShell>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card page-project-card">
      <div className="project-preview page-project-preview">
        {project.screenshots[0] ? (
          <img src={project.screenshots[0].src} alt={project.screenshots[0].alt} />
        ) : (
          <div className="screenshot-unavailable">
            <span className="preview-mark" aria-hidden="true">!</span>
            <span>Project screenshot unavailable</span>
          </div>
        )}
      </div>
      <div className="project-content">
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <div className="project-actions">
          <a className="github-link" href={project.repository} target="_blank" rel="noreferrer">
            <Icon name="github" /> GitHub <span aria-hidden="true">↗</span>
          </a>
          <Link className="button button-small" to={`/projects/${project.slug}`}>
            View Details <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export function ProjectsPage() {
  usePageTitle('Projects')

  return (
    <PageShell
      eyebrow="SELECTED WORK"
      title="Projects"
      description="Four projects with verified summaries, available screenshots, source code, and documentation."
    >
      <section className="project-grid page-project-grid" aria-label="Portfolio projects">
        {projects.map((project) => <ProjectCard project={project} key={project.slug} />)}
      </section>
    </PageShell>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  usePageTitle(project?.title ?? 'Page Not Found')

  if (!project) return <NotFoundPage />

  return (
    <PageShell eyebrow="PROJECT DETAILS" title={project.title} description={project.description}>
      <div className="project-detail-actions">
        <Link className="button button-outline" to="/projects">All Projects</Link>
        <a className="button button-primary" href={project.repository} target="_blank" rel="noreferrer">
          <Icon name="github" /> Open GitHub Repository
        </a>
      </div>

      <div className="project-detail-grid">
        <article className="page-panel">
          <h2>Project Overview</h2>
          <p>{project.description}</p>
        </article>
        <article className="page-panel">
          <h2>Problem Statement</h2>
          <p>{project.problemStatement}</p>
        </article>
        <article className="page-panel project-detail-wide">
          <h2>Features</h2>
          {project.features.length > 0 ? (
            <ul className="feature-list">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          ) : (
            <p className="page-note">Feature details are not specified in the available project documentation.</p>
          )}
        </article>
        <article className="page-panel project-detail-wide">
          <h2>Technologies Used</h2>
          {project.stack.length > 0 ? (
            <ul className="skill-token-list">
              {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          ) : (
            <p className="page-note">Technologies are not specified in the available project documentation.</p>
          )}
        </article>
        {project.result && (
          <article className="page-panel project-detail-wide">
            <h2>Reported Result</h2>
            <p>{project.result}</p>
          </article>
        )}
        <section className="page-panel project-detail-wide" aria-labelledby="project-gallery-title">
          <h2 id="project-gallery-title">Project Screenshots</h2>
          {project.screenshots.length > 0 ? (
            <div className="project-gallery">
              {project.screenshots.map((screenshot) => (
                <figure key={screenshot.src}>
                  <img src={screenshot.src} alt={screenshot.alt} />
                  <figcaption>{screenshot.caption ?? screenshot.alt}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="screenshot-unavailable project-gallery-empty">
              No genuine project screenshots were available in the supplied project files.
            </p>
          )}
        </section>
        <section className="page-panel project-detail-wide project-documentation">
          <h2>Source & Documentation</h2>
          <a className="text-link" href={project.repository} target="_blank" rel="noreferrer">
            View source code <Icon name="arrow" />
          </a>
          {project.documentationAvailable ? (
            <a className="text-link" href={project.documentationUrl} target="_blank" rel="noreferrer">
              View available documentation <Icon name="arrow" />
            </a>
          ) : (
            <p className="page-note">No project documentation was supplied for this project.</p>
          )}
        </section>
      </div>
    </PageShell>
  )
}

export function CertificationsPage() {
  usePageTitle('Certifications')

  return (
    <PageShell
      eyebrow="LEARNING & MEMBERSHIP"
      title="Certifications"
      description="Verified certifications, a workshop, and professional membership listed in my resume."
    >
      <section className="certification-page-grid" aria-label="Certifications and membership">
        {certifications.map((item) => (
          <article className="page-panel certification-page-card" key={item.name}>
            <span className="page-card-icon certification-page-icon" aria-hidden="true"><Icon name={item.icon} /></span>
            <p className="page-eyebrow">{item.type}</p>
            <h2>{item.name}</h2>
            {item.issuer && <p>{item.issuer}</p>}
            {item.detail && <p>{item.detail}</p>}
            <p className="certificate-file-note">Certificate file not supplied; viewing is unavailable.</p>
          </article>
        ))}
      </section>
    </PageShell>
  )
}

export function ResumePage() {
  usePageTitle('Resume')

  return (
    <PageShell
      eyebrow="PROFESSIONAL PROFILE"
      title="Resume"
      description="Explore my educational background, technical skills, certifications, and project experience. View or download my resume below."
    >
      <section className="resume-actions" aria-label="Resume actions">
        <a className="button button-outline" href={resumePath} target="_blank" rel="noopener noreferrer">
          Open Resume in New Tab
        </a>
        <a className="button button-primary" href={resumePath} download={resumeFilename}>
          <Icon name="download" /> Download Resume
        </a>
      </section>
      <section className="page-panel resume-preview" aria-label="Embedded resume preview">
        <iframe title="K. Chennakesava Reddy resume PDF preview" src={resumePath}>
          <p>
            Your browser does not support embedded PDFs.{' '}
            <a href={resumePath} target="_blank" rel="noopener noreferrer">Open the resume PDF</a>.
          </p>
        </iframe>
      </section>
      <section className="page-panel resume-preview-images" aria-label="Resume page previews">
        {[1, 2].map((page) => {
          const imagePath = `/assets/resume-preview/resume-page-${page}.png`
          return (
            <figure className="resume-preview-page" key={page}>
              <a
                className="resume-preview-image-link"
                href={imagePath}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open resume page ${page} of 2 at full size`}
              >
                <img
                  src={imagePath}
                  alt={`Page ${page} of 2 of K. Chennakesava Reddy's resume`}
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <figcaption>
                Page {page} of 2 — {page === 1
                  ? 'education, technical skills, certifications, and project overview'
                  : 'project experience and professional profile'}
              </figcaption>
            </figure>
          )
        })}
      </section>
      <p className="resume-fallback">
        If the embedded preview is unavailable, <a href={resumePath} target="_blank" rel="noopener noreferrer">open the PDF</a>
        {' '}or use the download button above.
      </p>
    </PageShell>
  )
}

export function ContactPage() {
  const [copyMessage, setCopyMessage] = useState('')
  usePageTitle('Contact')

  const copyEmail = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyMessage('Clipboard access is unavailable in this browser.')
      return
    }

    try {
      await navigator.clipboard.writeText(emailAddress)
      setCopyMessage('Email address copied.')
    } catch {
      setCopyMessage('Could not copy the address. Please select and copy it manually.')
    }
  }

  return (
    <PageShell
      eyebrow="LET'S CONNECT"
      title="Contact"
      description="Reach me by email or visit my GitHub profile."
    >
      <section className="contact-page-grid">
        <article className="page-panel contact-page-card">
          <span className="page-card-icon"><Icon name="mail" /></span>
          <h2>Email</h2>
          <a className="contact-detail-link" href={`mailto:${emailAddress}`}>{emailAddress}</a>
          <button className="button button-outline copy-email-button" type="button" onClick={copyEmail}>
            Copy email address
          </button>
          <p className="copy-email-status" aria-live="polite">{copyMessage}</p>
        </article>
        <article className="page-panel contact-page-card">
          <span className="page-card-icon"><Icon name="github" /></span>
          <h2>GitHub</h2>
          <a className="contact-detail-link" href={githubProfile} target="_blank" rel="noreferrer">
            github.com/kesavakunchala7-ship-it
          </a>
          <p>Explore my public repositories and project source code.</p>
        </article>
      </section>
    </PageShell>
  )
}

export function NotFoundPage() {
  usePageTitle('Page Not Found')

  return (
    <main className="page-main not-found-main">
      <section className="page-panel not-found-card">
        <p className="page-eyebrow">404 · PAGE NOT FOUND</p>
        <h1>This page isn&apos;t in the portfolio.</h1>
        <p>Check the address or return to the homepage.</p>
        <Link className="button button-primary" to="/">Back to Home <Icon name="arrow" /></Link>
      </section>
    </main>
  )
}
