import { useEffect, useState } from 'react'
import {
  createBrowserRouter,
  Link,
  NavLink,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  useLocation,
} from 'react-router-dom'
import { Icon } from './pages/HomePage.jsx'
import HomePage from './pages/HomePage.jsx'
import {
  emailAddress,
  githubProfile,
  resumeFilename,
  resumePath,
} from './data/portfolio.js'
import {
  AboutPage,
  CertificationsPage,
  ContactPage,
  NotFoundPage,
  ProjectDetailPage,
  ProjectsPage,
  ResumePage,
  SkillsPage,
} from './pages/ContentPages.jsx'
import './pages.css'

const navigation = [
  ['Home', '/'],
  ['About', '/about'],
  ['Skills', '/skills'],
  ['Projects', '/projects'],
  ['Certifications', '/certifications'],
  ['Resume', '/resume'],
  ['Contact', '/contact'],
]

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className={`navbar ${menuOpen ? 'menu-open' : ''}`} aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Kesava, back to home">
          <span className="brand-mark">K</span>
          <span>Kesava<span className="brand-dot">.</span></span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <div className="nav-links">
          {navigation.map(([label, path]) => (
            <NavLink
              end={path === '/'}
              key={path}
              to={path}
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </div>
        <a
          className="button button-download"
          href={resumePath}
          download={resumeFilename}
          aria-label="Download K. Chennakesava Reddy's resume PDF"
          title="Download resume PDF"
        >
          <Icon name="download" />
          <span>Download Resume</span>
        </a>
      </nav>
    </header>
  )
}

function SiteFooter() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="site-footer">
      <div className="footer-socials" aria-label="Social links">
        <a className="footer-social" href={githubProfile} target="_blank" rel="noreferrer" aria-label="GitHub profile">
          <Icon name="github" />
        </a>
        <a className="footer-social" href={`mailto:${emailAddress}`} aria-label={`Email K. Chennakesava Reddy at ${emailAddress}`}>
          <Icon name="mail" />
        </a>
      </div>
      <p>© 2026 K. Chennakesava Reddy. All rights reserved. <span>|</span> Made with <span className="heart">♥</span> using React</p>
      <button className="footer-top" type="button" onClick={scrollToTop} aria-label="Back to top">
        <Icon name="top" />
      </button>
    </footer>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 420)
    window.addEventListener('scroll', updateVisibility, { passive: true })
    updateVisibility()
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  if (!visible) return null

  return (
    <button
      className="back-to-top"
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <Icon name="top" />
    </button>
  )
}

function PortfolioLayout() {
  const location = useLocation()

  return (
    <>
      <ScrollRestoration />
      <SiteHeader key={location.pathname} />
      <Outlet />
      <SiteFooter />
      <BackToTop />
    </>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <PortfolioLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'skills', element: <SkillsPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'projects/:slug', element: <ProjectDetailPage /> },
      { path: 'certifications', element: <CertificationsPage /> },
      { path: 'resume', element: <ResumePage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
