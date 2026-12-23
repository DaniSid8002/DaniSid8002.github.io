import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import {
  about,
  awards,
  certifications,
  education,
  experience,
  filters,
  projects,
  publication,
  site,
  skills,
  volunteer,
} from './content.js'

function asset(path) {
  return `${import.meta.env.BASE_URL}${path}`
}

function usePageTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}

function Layout({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
    return 'dark'
  })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="page">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          {site.name}
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu
        </button>
        <nav id="site-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary">
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
          <NavLink to="/projects" onClick={() => setMenuOpen(false)}>
            Projects
          </NavLink>
          <NavLink to="/experience" onClick={() => setMenuOpen(false)}>
            Experience
          </NavLink>
          <NavLink to="/education" onClick={() => setMenuOpen(false)}>
            Education
          </NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
          <button
            className="theme-button"
            type="button"
            onClick={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <p>
          {site.name} · {site.location}
        </p>
        <p>
          <a href={`mailto:${site.personalEmail}`}>{site.personalEmail}</a>
          {' · '}
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {' · '}
          <a href={site.linkedin}>{site.linkedinLabel}</a>
        </p>
      </footer>
    </div>
  )
}

function ZoomImage({ image }) {
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    closeRef.current?.focus()
    function onKey(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      triggerRef.current?.focus()
    }
  }, [open])

  return (
    <>
      <button ref={triggerRef} className="image-button" type="button" onClick={() => setOpen(true)}>
        <img src={asset(image.src)} alt={image.alt} />
        {image.caption ? <span className="caption">{image.caption}</span> : null}
      </button>
      {open ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false)
          }}
        >
          <button ref={closeRef} className="lightbox-close" type="button" onClick={() => setOpen(false)}>
            Close
          </button>
          <img src={asset(image.src)} alt={image.alt} />
        </div>
      ) : null}
    </>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="card">
      <Link to={`/projects/${project.slug}`}>
        {project.cardImage ? (
          <img src={asset(project.cardImage.src)} alt={project.cardImage.alt} />
        ) : null}
        <div className="card-body">
          <h2>{project.title}</h2>
          <p className="meta">{project.meta}</p>
          <p>{project.summary}</p>
        </div>
      </Link>
    </article>
  )
}

function HomePage() {
  usePageTitle(`${site.name} | Mechanical Engineering`)
  const featured = site.featured.map((slug) => projects.find((project) => project.slug === slug))

  return (
    <>
      <section className="hero">
        <img className="portrait" src={asset(site.photo)} alt={site.photoAlt} />
        <div>
          <p className="eyebrow">About</p>
          <h1>{site.name}</h1>
          <p className="lede">{site.headline}</p>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="actions">
            <Link className="button" to="/projects">
              Projects
            </Link>
            <Link className="button secondary" to="/contact">
              Contact
            </Link>
          </div>
        </div>
      </section>
      <section>
        <div className="section-heading">
          <h2>Featured projects</h2>
          <Link to="/projects/scotch-yoke">Scotch Yoke Mechanism</Link>
        </div>
        <div className="card-grid">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </>
  )
}

function ProjectsPage() {
  usePageTitle(`Projects | ${site.name}`)
  const [filter, setFilter] = useState('all')
  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.filters.includes(filter))),
    [filter],
  )

  return (
    <>
      <h1>Projects</h1>
      <div className="filters" role="group" aria-label="Project filters">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? 'filter active' : 'filter'}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="card-grid">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  )
}

function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  usePageTitle(project ? `${project.title} | ${site.name}` : `Project not found | ${site.name}`)

  if (!project) {
    return (
      <>
        <h1>Project not found</h1>
        <p>
          <Link to="/projects">Back to projects</Link>
        </p>
      </>
    )
  }

  return (
    <article className="project">
      <p className="eyebrow">{project.meta}</p>
      <h1>{project.title}</h1>
      {project.notice ? <p className="notice">{project.notice}</p> : null}
      <p className="lede">{project.summary}</p>
      {project.problem ? (
        <section>
          <h2>Problem</h2>
          <p>{project.problem}</p>
        </section>
      ) : null}
      {project.role ? (
        <section>
          <h2>My role</h2>
          <p>{project.role}</p>
        </section>
      ) : null}
      {project.process ? (
        <section>
          <h2>Process</h2>
          {project.process.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ) : null}
      {project.result ? (
        <section>
          <h2>Result</h2>
          <p>{project.result}</p>
        </section>
      ) : null}
      {project.change ? (
        <section>
          <h2>What I would change</h2>
          <p>{project.change}</p>
        </section>
      ) : null}
      {project.measurements ? (
        <section>
          <h2>Measurement table</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>CAD (in)</th>
                  <th>Measured (in)</th>
                  <th>Deviation</th>
                </tr>
              </thead>
              <tbody>
                {project.measurements.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
      {project.images.length ? (
        <section>
          <h2>Images</h2>
          <p className="hint">Select an image to zoom. Drawings are easier to read in the zoomed view.</p>
          <div className="gallery">
            {project.images.map((image) => (
              <ZoomImage key={`${image.src}-${image.caption}`} image={image} />
            ))}
          </div>
        </section>
      ) : null}
      <p>
        <Link to="/projects">Back to projects</Link>
      </p>
    </article>
  )
}

function ExperiencePage() {
  usePageTitle(`Experience | ${site.name}`)
  return (
    <>
      <h1>Experience</h1>
      <ol className="timeline">
        {experience.map((item) => (
          <li key={item.org}>
            <p className="meta">{item.dates}</p>
            <h2>{item.org}</h2>
            <p className="role">{item.role}</p>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </>
  )
}

function EducationPage() {
  usePageTitle(`Education and Skills | ${site.name}`)
  return (
    <>
      <h1>Education and Skills</h1>
      {education.map((item) => (
        <section key={item.school}>
          <h2>{item.school}</h2>
          <p>{item.degree}</p>
          <p>{item.detail}</p>
          {item.coursework.length ? (
            <>
              <h3>Coursework</h3>
              <ul className="plain-list">
                {item.coursework.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </>
          ) : null}
        </section>
      ))}
      <section>
        <h2>Certifications</h2>
        <ul className="plain-list">
          {certifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Skills</h2>
        <div className="skill-grid">
          {skills.map((group) => (
            <div key={group.group}>
              <h3>{group.group}</h3>
              <p>{group.items.join(', ')}</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>Awards</h2>
        <ul className="plain-list">
          {awards.map((award) => (
            <li key={award}>{award}</li>
          ))}
        </ul>
      </section>
    </>
  )
}

function AboutPage() {
  usePageTitle(`About | ${site.name}`)
  return (
    <>
      <section className="hero compact">
        <img className="portrait" src={asset(site.photo)} alt={site.photoAlt} />
        <div>
          <h1>About</h1>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>{about.connect}</p>
        </div>
      </section>
      <section>
        <h2>Languages</h2>
        <ul className="plain-list">
          {about.languages.map((language) => (
            <li key={language}>{language}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Publication</h2>
        <p>
          {publication.title}. {publication.detail}
        </p>
        <p>{publication.progress}</p>
      </section>
      <section>
        <h2>Volunteer</h2>
        <ol className="timeline">
          {volunteer.map((item) => (
            <li key={`${item.org}-${item.role}`}>
              <p className="meta">{item.dates}</p>
              <h3>{item.org}</h3>
              <p className="role">{item.role}</p>
              <p>{item.detail}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

function ContactPage() {
  usePageTitle(`Contact | ${site.name}`)
  return (
    <>
      <h1>Contact</h1>
      <p>{about.connect}</p>
      <ul className="contact-list">
        <li>
          <a href={`mailto:${site.personalEmail}`}>{site.personalEmail}</a>
        </li>
        <li>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        <li>
          <a href={site.linkedin}>{site.linkedinLabel}</a>
        </li>
      </ul>
    </>
  )
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/education" element={<EducationPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route
          path="*"
          element={
            <>
              <h1>Page not found</h1>
              <p>
                <Link to="/">Back home</Link>
              </p>
            </>
          }
        />
      </Routes>
    </Layout>
  )
}
