import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import {
  about,
  awards,
  certifications,
  education,
  highlights,
  memberships,
  experience,
  filters,
  githubRepos,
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

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function useReveal(dependency) {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const show = (node) => node.classList.add('visible')
    if (reduceMotion || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(show)
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -6% 0px' },
    )
    const watch = (root) => {
      if (root.nodeType !== 1) return
      if (root.classList?.contains('reveal') && !root.classList.contains('visible')) observer.observe(root)
      root.querySelectorAll?.('.reveal:not(.visible)').forEach((node) => observer.observe(node))
    }
    watch(document.body)
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach(watch)
      }
    })
    mutations.observe(document.body, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [dependency])
}

function Starfield() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const context = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let stars = []
    let width = 0
    let height = 0

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * ratio)
      canvas.height = Math.floor(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      stars = Array.from({ length: Math.round((width * height) / 12000) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.15 + 0.15,
        a: Math.random() * 0.55 + 0.25,
        v: Math.random() * 0.08 + 0.015,
      }))
    }

    const pointer = { x: -9999, y: -9999 }

    function onPointer(event) {
      pointer.x = event.clientX
      pointer.y = event.clientY
    }

    function onPointerLeave() {
      pointer.x = -9999
      pointer.y = -9999
    }

    function draw() {
      if (document.hidden) {
        frame = 0
        return
      }
      const light = document.documentElement.dataset.theme === 'light'
      const ink = light ? '22, 32, 48' : '255, 255, 255'
      context.clearRect(0, 0, width, height)
      for (const star of stars) {
        context.fillStyle = `rgba(${ink},${light ? star.a * 0.55 : star.a})`
        context.beginPath()
        context.arc(star.x, star.y, star.r, 0, Math.PI * 2)
        context.fill()
        if (!reduceMotion) {
          star.y += star.v
          if (star.y > height) {
            star.y = 0
            star.x = Math.random() * width
          }
        }
      }
      if (!reduceMotion) {
        for (let i = 0; i < stars.length; i += 1) {
          const star = stars[i]
          const dx = star.x - pointer.x
          const dy = star.y - pointer.y
          const distance = Math.hypot(dx, dy)
          if (distance < 140) {
            context.strokeStyle = `rgba(${ink},${(1 - distance / 140) * (light ? 0.18 : 0.28)})`
            context.beginPath()
            context.moveTo(pointer.x, pointer.y)
            context.lineTo(star.x, star.y)
            context.stroke()
          }
        }
      }
      frame = window.requestAnimationFrame(draw)
    }

    function onVisibility() {
      if (document.hidden) {
        if (frame) window.cancelAnimationFrame(frame)
        frame = 0
        return
      }
      if (!frame) frame = window.requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointer)
    window.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />
}

function Layout({ children }) {
  const location = useLocation()
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
    return 'dark'
  })
  const [menuOpen, setMenuOpen] = useState(false)

  useReveal(location.pathname)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <div className="page">
      <Starfield />
      <ScrollToTop />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          Daniyal <span>Siddiquie</span>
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
          <SocialLinks compact />
          <button
            className="theme-button"
            type="button"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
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
        </p>
        <SocialLinks />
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
      {open
        ? createPortal(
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
            </div>,
            document.body,
          )
        : null}
    </>
  )
}

function projectTags(project) {
  return filters.filter((item) => item.id !== 'all' && project.filters.includes(item.id))
}

function ProjectCard({ project, index = 0 }) {
  const tags = projectTags(project)
  const topics = project.topics || []
  return (
    <article className="card reveal" style={{ '--stagger': Math.min(index, 5) }}>
      <Link to={`/projects/${project.slug}`}>
        <div className="card-body">
          <h2>{project.title}</h2>
          {tags.length || topics.length ? (
            <div className="card-tags">
              {tags.map((tag) => (
                <span key={tag.id} className="card-tag">
                  {tag.label}
                </span>
              ))}
              {topics.map((topic) => (
                <span key={topic} className="card-tag topic-tag">
                  {topic}
                </span>
              ))}
            </div>
          ) : null}
          <p className="meta">{project.meta}</p>
          <p>{project.summary}</p>
        </div>
      </Link>
    </article>
  )
}

function parseCount(value) {
  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/)
  if (!match) return null
  const numericText = match[1]
  return {
    numeric: Number(numericText),
    decimals: numericText.includes('.') ? numericText.split('.')[1].length : 0,
    suffix: match[2],
  }
}

function CountValue({ value }) {
  const parsed = parseCount(value)
  const [shown, setShown] = useState(value)
  const ref = useRef(null)

  useEffect(() => {
    const count = parseCount(value)
    if (!count) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const node = ref.current
    if (!node) return undefined
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / 900)
          const eased = 1 - (1 - progress) ** 3
          setShown(`${(count.numeric * eased).toFixed(count.decimals)}${count.suffix}`)
          if (progress < 1) frame = window.requestAnimationFrame(tick)
          else setShown(value)
        }
        setShown(`${(0).toFixed(count.decimals)}${count.suffix}`)
        frame = window.requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <p className="fact-value" ref={ref}>
      {parsed ? shown : value}
    </p>
  )
}

function AboutFacts() {
  return (
    <div className="fact-stack">
      {about.facts.map((fact) => (
        <div className="fact reveal" key={fact.label}>
          <CountValue value={fact.value} />
          <p className="fact-label">{fact.label}</p>
        </div>
      ))}
    </div>
  )
}

function SocialLinks({ compact = false }) {
  return (
    <div className={compact ? 'social-links compact' : 'social-links'}>
      <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
        <img src={asset('images/logos/linkedin.svg')} alt="" />
        {compact ? null : <span>LinkedIn</span>}
      </a>
      <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
        <img className="github-mark" src={asset('images/logos/github.svg')} alt="" />
        {compact ? null : <span>GitHub</span>}
      </a>
    </div>
  )
}

function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button className="copy-button" type="button" onClick={copy}>
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d="M15.2 3.4A8.4 8.4 0 1 0 20.6 15 6.6 6.6 0 0 1 15.2 3.4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function OrgMark({ item }) {
  if (item.logo) {
    return (
      <span className={`exp-logo ${item.logoPlate || 'plain'}`}>
        <img className={item.logoDark ? 'logo-on-dark' : undefined} src={asset(item.logo)} alt={item.logoAlt} />
        {item.logoDark ? <img className="logo-on-light" src={asset(item.logoDark)} alt="" /> : null}
      </span>
    )
  }
  return (
    <span className="exp-logo monogram" aria-hidden="true">
      {item.monogram}
    </span>
  )
}

function HomePage() {
  usePageTitle(`${site.name} | Mechanical Engineering`)
  const featured = site.featured.map((slug) => projects.find((project) => project.slug === slug))

  return (
    <>
      <section className="hero hero-enter">
        <p className="eyebrow">Mechanical engineering</p>
        <h1>{site.name}</h1>
        <p className="lede">{site.headline}</p>
        <div className="actions">
          <Link className="button" to="/projects">
            Projects
          </Link>
          <Link className="button secondary" to="/contact">
            Contact
          </Link>
        </div>
      </section>
      <section className="about-section">
        <h2 className="section-title reveal">About me</h2>
        <div className="about-grid">
          <div className="glass about-panel reveal">
            <img className="portrait" src={asset(site.photo)} alt={site.photoAlt} />
            <p className="degree-line">{site.headline}</p>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <AboutFacts />
        </div>
      </section>
      <section className="projects-section">
        <div className="section-heading reveal">
          <h2>Featured projects</h2>
          <Link to="/projects">All projects</Link>
        </div>
        <div className="card-grid">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>
      <section className="recognition-section">
        <div className="section-heading reveal">
          <h2>Recognition</h2>
          <Link to="/education">Education and awards</Link>
        </div>
        <ul className="chip-list reveal">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="github-section">
        <div className="section-heading reveal">
          <h2>On GitHub</h2>
          <a href={site.github} target="_blank" rel="noreferrer">
            github.com/DaniSid8002
          </a>
        </div>
        <div className="repo-grid">
          {githubRepos.map((repo, index) => (
            <article className="glass repo-card reveal" key={repo.name} style={{ '--stagger': Math.min(index, 5) }}>
              <p className="meta">{repo.language}</p>
              <h3>{repo.name}</h3>
              <p>{repo.detail}</p>
              <p className="repo-actions">
                <Link to={`/projects/${repo.slug}`}>Open the project page</Link>
                {repo.href ? (
                  <a href={repo.href} target="_blank" rel="noreferrer">
                    View the repository
                  </a>
                ) : (
                  <span className="meta">Private repository</span>
                )}
              </p>
            </article>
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
      <h1 className="page-title reveal">Projects</h1>
      <div className="filters reveal" role="group" aria-label="Project filters">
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
        {visible.map((project, index) => (
          <ProjectCard key={`${filter}-${project.slug}`} project={project} index={index} />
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
        <h1 className="page-title">Project not found</h1>
        <p>
          <Link to="/projects">Back to projects</Link>
        </p>
      </>
    )
  }

  const sections = project.cards?.length
    ? project.cards
    : [
        project.problem ? { title: 'Problem', body: [project.problem] } : null,
        project.role ? { title: 'My role', body: [project.role] } : null,
        project.process ? { title: 'Process', body: project.process } : null,
        project.result ? { title: 'Result', body: [project.result] } : null,
        project.change ? { title: 'What I would change', body: [project.change] } : null,
      ].filter(Boolean)

  return (
    <article className="project">
      <Link className="back-link reveal" to="/projects">
        Back to projects
      </Link>
      <header className="project-hero reveal">
        <p className="eyebrow">{project.meta}</p>
        <h1>{project.title}</h1>
        {projectTags(project).length || project.topics?.length ? (
          <div className="card-tags project-tags">
            {projectTags(project).map((tag) => (
              <span key={tag.id} className="card-tag">
                {tag.label}
              </span>
            ))}
            {(project.topics || []).map((topic) => (
              <span key={topic} className="card-tag topic-tag">
                {topic}
              </span>
            ))}
          </div>
        ) : null}
        {project.notice ? <p className="notice">{project.notice}</p> : null}
        <p className="lede">{project.summary}</p>
      </header>
      {project.viewer ? (
        <section className="glass project-block project-viewer reveal">
          <h2>{project.viewer.title}</h2>
          <p>{project.viewer.note}</p>
          {project.viewer.src ? (
            <iframe
              className={`project-embed${project.viewer.tall ? ' book-embed' : ''}`}
              title={project.viewer.frameTitle || project.viewer.title}
              src={project.viewer.src}
              loading="lazy"
              allow="fullscreen"
            />
          ) : null}
          {project.viewer.href ? (
            <p className="project-links">
              <a className="button" href={project.viewer.href} target="_blank" rel="noreferrer">
                {project.viewer.label}
              </a>
            </p>
          ) : null}
        </section>
      ) : null}
      {project.coverImage || project.cardImage ? (
        <img
          className={`project-cover reveal${project.coverContain ? ' contain' : ''}`}
          src={asset((project.coverImage || project.cardImage).src)}
          alt={(project.coverImage || project.cardImage).alt}
        />
      ) : null}
      {sections.length ? (
        <div className="project-sections">
          {sections.map((section) => (
            <section className="glass project-block reveal" key={section.title}>
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      ) : null}
      {project.skills?.length || project.lessons?.length ? (
        <div className="project-sections">
          {project.skills?.length ? (
            <section className="glass project-block reveal">
              <h2>Skills used</h2>
              <ul className="chip-list skill-chips">
                {project.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </section>
          ) : null}
          {project.lessons?.length ? (
            <section className="glass project-block reveal">
              <h2>Lessons learned</h2>
              <ul>
                {project.lessons.map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ) : null}
      {project.measurements ? (
        <section className="glass project-block reveal">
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
      {project.program ? (
        <section className="glass project-block reveal">
          <h2>{project.program.title}</h2>
          <p>{project.program.intro}</p>
          <ul>
            {project.program.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {project.program.sample ? (
            <>
              <pre className="code-sample">{project.program.sample}</pre>
              <p className="hint">{project.program.sampleNote}</p>
            </>
          ) : null}
        </section>
      ) : null}
      {project.code ? (
        <section className="glass project-block reveal">
          <h2>{project.code.title}</h2>
          <p className="meta">{project.code.language}</p>
          <pre className="code-sample">{project.code.text}</pre>
          <p>
            <a href={project.code.source} target="_blank" rel="noreferrer">
              View main.ts on GitHub
            </a>
          </p>
        </section>
      ) : null}
      {project.embed ? (
        <section className="glass project-block reveal">
          <h2>Simulator</h2>
          <p>The micro:bit simulator runs the published Robot Tour project. The LED display follows the same timed drive, stop, and turn sequence as the program above.</p>
          <iframe
            className="project-embed"
            title={project.embed.title}
            src={project.embed.src}
            loading="lazy"
            allow="fullscreen"
          />
        </section>
      ) : null}
      {project.links?.length ? (
        <p className="project-links reveal">
          {project.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </p>
      ) : null}
            {project.images.length ? (
              <section className="project-gallery reveal">
          <h2>Images</h2>
          <p className="hint">Select an image to zoom. Drawings are easier to read in the zoomed view.</p>
          <div className="gallery">
            {project.images.map((image) => (
              <ZoomImage key={`${image.src}-${image.caption}`} image={image} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  )
}

function ExperiencePage() {
  usePageTitle(`Experience | ${site.name}`)
  return (
    <>
      <h1 className="page-title reveal">Experience</h1>
      <ol className="timeline">
        {experience.map((item, index) => (
          <li className="reveal" key={`${item.org}-${item.role}`} style={{ '--stagger': Math.min(index, 4) }}>
            <div className="exp-head">
              <OrgMark item={item} />
              <div>
                <p className="meta">{item.dates}</p>
                <div className="exp-title">
                  <h2>{item.org}</h2>
                  {item.dates.includes('Present') ? <span className="current-tag">Current</span> : null}
                </div>
                <p className="role">{item.role}</p>
              </div>
            </div>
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

function CertCard({ item }) {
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

  const body = (
    <>
      <h3>{item.name}</h3>
      <p className="role">{item.issuer}</p>
      <p className="meta">{item.date}</p>
      <p>{item.detail}</p>
      {item.image ? <span className="cert-open">View certificate</span> : null}
    </>
  )

  return (
    <div className="cert-item">
      {item.image ? (
        <button ref={triggerRef} className="glass cert-card cert-button" type="button" onClick={() => setOpen(true)}>
          {body}
        </button>
      ) : (
        <article className="glass cert-card">{body}</article>
      )}
      {item.href ? (
        <p className="cert-link">
          <a href={item.hrefLocal ? asset(item.href) : item.href} target="_blank" rel="noreferrer">
            {item.hrefLabel}
          </a>
        </p>
      ) : null}
      {open && item.image
        ? createPortal(
            <div
              className="lightbox cert-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={item.image.alt}
              onClick={(event) => {
                if (event.target === event.currentTarget) setOpen(false)
              }}
            >
              <button ref={closeRef} className="lightbox-close" type="button" onClick={() => setOpen(false)}>
                Close
              </button>
              <img src={asset(item.image.src)} alt={item.image.alt} />
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}

function EducationPage() {
  usePageTitle(`Education and Skills | ${site.name}`)
  return (
    <>
      <h1 className="page-title reveal">Education and Skills</h1>
      <p className="lede center reveal">{site.headline}</p>
      <div className="edu-grid">
        {education.map((item, index) => (
          <section
            className={`glass edu-card reveal${item.current ? ' edu-current' : ''}`}
            key={item.school}
            style={{ '--stagger': Math.min(index, 4) }}
          >
            <div className={`edu-logo ${item.logoTone}`}>
              <img src={asset(item.logo)} alt={item.logoAlt} />
            </div>
            <div className="edu-body">
              <div className="edu-heading">
                <h2>{item.school}</h2>
                {item.current ? <span className="current-tag">Current</span> : null}
              </div>
              <p className="role">{item.degree}</p>
              <p className="meta">{item.dates}</p>
              {item.facts?.length ? (
                <dl className="edu-facts">
                  {item.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {item.activities?.length ? (
                <>
                  <h3>Activities</h3>
                  <ul className="chip-list">
                    {item.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              {item.coursework.length ? (
                <>
                  <h3>Coursework</h3>
                  <ul className="chip-list">
                    {item.coursework.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
          </section>
        ))}
      </div>
      <section className="reveal">
        <h2>Certifications</h2>
        <p className="hint">Open the Associate in Arts diploma or the Mastercard certificate to view it.</p>
        <div className="cert-grid">
          {certifications.map((item) => (
            <CertCard key={item.name} item={item} />
          ))}
        </div>
      </section>
      <section className="reveal">
        <h2>Memberships</h2>
        <div className="cert-grid">
          {memberships.map((item) => (
            <article className="glass cert-card" key={item.org}>
              <h3>{item.org}</h3>
              <p className="role">{item.role}</p>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="reveal">
        <h2>Skills</h2>
        <div className="skill-grid">
          {skills.map((group) => (
            <div key={group.group}>
              <h3>{group.group}</h3>
              <ul className="chip-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="reveal">
        <h2>Awards</h2>
        <ul className="award-list">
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
      <h1 className="page-title reveal">About me</h1>
      <p className="lede center reveal">{site.headline}</p>
      <div className="about-grid">
        <div className="glass about-panel reveal">
          <img className="portrait" src={asset(site.photo)} alt={site.photoAlt} />
          <p className="degree-line">{site.headline}</p>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>{about.connect}</p>
        </div>
        <AboutFacts />
      </div>
      <section className="reveal">
        <h2>Languages</h2>
        <ul className="plain-list">
          {about.languages.map((language) => (
            <li key={language}>{language}</li>
          ))}
        </ul>
      </section>
      <section className="reveal">
        <h2>Publication</h2>
        <p>
          {publication.title}. {publication.detail}
        </p>
        {publication.links?.length ? (
          <p className="project-links">
            {publication.links.map((link) =>
              link.internal ? (
                <Link key={link.href} to={link.href}>
                  {link.label}
                </Link>
              ) : (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ),
            )}
          </p>
        ) : null}
        <p>{publication.progress}</p>
      </section>
      <section className="reveal">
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
      <h1 className="page-title reveal">Contact</h1>
      <div className="glass contact-panel reveal">
        <p>{about.connect}</p>
        <ul className="contact-list">
          <li>
            <a href={`mailto:${site.personalEmail}`}>{site.personalEmail}</a>
            <CopyEmail email={site.personalEmail} />
          </li>
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <CopyEmail email={site.email} />
          </li>
        </ul>
        <SocialLinks />
        <p className="contact-urls">
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            {site.linkedinLabel}
          </a>
          <a href={site.github} target="_blank" rel="noreferrer">
            {site.githubLabel}
          </a>
        </p>
      </div>
    </>
  )
}

function NotFoundPage() {
  usePageTitle(`Page not found | ${site.name}`)
  return (
    <>
      <h1 className="page-title">Page not found</h1>
      <p>
        <Link to="/">Back home</Link>
      </p>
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
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  )
}
