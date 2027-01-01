import { AnimatePresence, LazyMotion, MotionConfig, m } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { projects } from './projects'

const loadMotionFeatures = () => import('./motionFeatures').then((mod) => mod.default)

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
}

const testimonials = [
  {
    quote: 'Always curious and eager to learn. Degin brings a real creative spark to everything he makes.',
    name: 'Sreejith Ravi',
    role: 'Founder, Krayon Story',
  },
  {
    quote: 'He takes messy ideas and turns them into sharp visuals, even on tight deadlines. Easy to work with and always open to feedback.',
    name: 'Kaajal Kooyana',
    role: 'Marketing · Growth',
  },
  {
    quote: 'Give Degin a rough brief and he shapes it into something that actually works. He uses AI moodshots well without losing the brand feel.',
    name: 'Avni Mooljee',
    role: 'Cluster Merchandising Manager (North India), Tanishq',
  },
  {
    quote: 'Dependable on every social brief, and just a genuinely kind person to have around. Workdays felt lighter with him on the team.',
    name: 'Vaishnavi Varrier',
    role: 'Certified Digital Marketer',
  },
  {
    quote: 'Thoughtful with brand work and always curious, whether he is testing AI concepts or picking up Figma on the side.',
    name: 'Meera K',
    role: 'Manager, UX/UI Designer at Titan',
  },
]

const capabilities = [
  { number: '01', title: 'Art Direction', items: ['Creative Direction', 'Campaign Concepts', 'Visual Systems'] },
  { number: '02', title: 'Brand & Print', items: ['Identity', 'Packaging', 'Digital', 'Print'] },
  { number: '03', title: 'AI Visual Production', items: ['Moodshots', 'Product Visuals', 'AI Imagery', 'AI Video'] },
  { number: '04', title: 'Motion & Content', items: ['Motion Graphics', 'Editing', 'Campaign Films', 'Social'] },
]

function LazyVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setShouldLoad(true)
      },
      { rootMargin: '350px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = videoRef.current
    if (!el || !shouldLoad) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !inView) {
      el.pause()
      return
    }
    const playPromise = el.play()
    if (playPromise !== undefined) playPromise.catch(() => {})
  }, [shouldLoad, inView])

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      poster={poster}
      width={600}
      height={600}
      preload={shouldLoad ? 'metadata' : 'none'}
      muted
      loop
      playsInline
      aria-label={label}
    />
  )
}

function TestimonialSlider() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const move = (direction: number) => setActive((current) => (current + direction + testimonials.length) % testimonials.length)

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => move(1), 6500)
    return () => window.clearInterval(timer)
  }, [paused])

  const testimonial = testimonials[active]

  return (
    <div
      className="testimonial-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}
    >
      <div className="testimonial-viewport" aria-live="polite">
        <AnimatePresence mode="wait">
          <m.blockquote
            className="testimonial-card"
            key={testimonial.name}
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -70 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.13}
            onDragStart={() => setPaused(true)}
            onDragEnd={(_, info) => {
              if (info.offset.x < -45) move(1)
              if (info.offset.x > 45) move(-1)
              setPaused(false)
            }}
          >
            <span className="quote-mark" aria-hidden="true">“</span>
            <p>{testimonial.quote}</p>
            <div className="testimonial-author">
              <span className="testimonial-avatar" aria-hidden="true">{testimonial.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span>
              <cite><strong>{testimonial.name}</strong><span>{testimonial.role}</span></cite>
            </div>
          </m.blockquote>
        </AnimatePresence>
      </div>
      <div className="testimonial-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial">←</button>
        <div className="testimonial-dots" aria-label="Choose testimonial">
          {testimonials.map((item, index) => <button type="button" key={item.name} className={index === active ? 'active' : ''} aria-pressed={index === active} onClick={() => setActive(index)} aria-label={`Show testimonial from ${item.name}`} />)}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next testimonial">→</button>
      </div>
    </div>
  )
}

function WorkGallery({ expanded, onToggle }: { expanded: boolean; onToggle: () => void }) {
  const visibleProjects = expanded ? projects : projects.slice(0, 6)

  return (
    <div className="work-gallery-wrap shell">
      <div className="work-gallery">
        {visibleProjects.map((project, index) => {
          const cardContent = (
            <>
              <div className="work-media">
                {project.video
                  ? <LazyVideo src={project.video} poster={project.image} label={project.alt} />
                  : <img src={project.image} alt={project.alt} width={600} height={600} loading="lazy" decoding="async" style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined} />}
                <span className="work-index">{String(index + 1).padStart(2, '0')}</span>
                {project.href && <span className="work-open" aria-hidden="true">↗</span>}
              </div>
              <div className="work-meta">
                <div>
                  <p className="work-eyebrow">{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                  <p className="work-description">{project.description}</p>
                </div>
                <span>{project.year}</span>
              </div>
            </>
          )

          return (
            <m.article
              className="work-card"
              key={project.title}
              initial={{ opacity: 0, y: 90, rotate: index % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.85, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            >
              {project.href ? (
                <m.a
                  className="work-card-link"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -10, rotateX: 1.5, rotateY: index % 2 ? -1.5 : 1.5 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                >
                  {cardContent}
                </m.a>
              ) : (
                <div className="work-card-link work-card-static">
                  {cardContent}
                </div>
              )}
            </m.article>
          )
        })}
      </div>
      <m.button
        className="more-work"
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <span>{expanded ? 'Show selected work' : `View all ${projects.length} projects`}</span>
        <span className="more-work-icon" aria-hidden="true">{expanded ? '−' : '+'}</span>
      </m.button>
    </div>
  )
}

function App() {
  const [expandedWork, setExpandedWork] = useState(false)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = window.localStorage.getItem('portfolio-theme')
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    window.localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light')
    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) themeMeta.setAttribute('content', darkMode ? '#101011' : '#ffffff')
  }, [darkMode])

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip-link" href="#top">Skip to content</a>
        <header className="nav">
          <a href="#top" className="wordmark" aria-label="Degin Viswambharan home">Degin.</a>
          <nav aria-label="Primary navigation">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
            <button
              className="theme-toggle"
              type="button"
              aria-pressed={darkMode}
              onClick={() => setDarkMode((current) => !current)}
              aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
            >
              <span aria-hidden="true">{darkMode ? '☀' : '☾'}</span>
            </button>
          </nav>
        </header>

        <main id="top">
          <section className="hero shell">
            <div>
              <p className="eyebrow">Graphic Designer</p>
              <h1>Design, motion,<br />&amp; little experiments.</h1>
              <p className="hero-copy">A mix of brand work, print, motion, and AI visual studies.</p>
            </div>
            <div className="hero-note"><span>Bengaluru, India</span></div>
          </section>

          <section id="about" className="about shell">
            <m.div className="about-content" {...reveal}>
              <p className="eyebrow">About</p>
              <h2>A designer who likes<br />keeping things simple.</h2>
              <p className="about-intro">After five years across brand identity, print, and motion, I still enjoy taking a quiet idea and shaping it until it feels right. AI image and video tools are just another way to try directions early.</p>
              <div className="about-facts">
                <p><strong>5+</strong><span>Years in design</span></p>
                <p><strong>Brand</strong><span>Identity, print &amp; digital</span></p>
                <p><strong>Motion &amp; AI</strong><span>Campaign films &amp; visual studies</span></p>
                <p><strong>Tools</strong><span>Traditional design &amp; AI workflows</span></p>
              </div>
              <a className="cv-link" href="./Degin-MV-CV.pdf" download>Download CV <span aria-hidden="true">↘</span></a>
            </m.div>
          </section>

          <section className="capabilities" aria-label="Capabilities">
            <div className="capability-strips">
              {capabilities.map((capability, index) => (
                <div className="capability-strip" key={capability.number}>
                  <div className={`capability-track ${index % 2 ? 'reverse' : ''}`}>
                    {[0, 1].map((duplicate) => (
                      <div className="capability-set" key={duplicate} aria-hidden={duplicate === 1}>
                        <span className="capability-title"><small>{capability.number} /</small>{capability.title}</span>
                        {capability.items.map((item) => <span className="capability-item" key={item}>{item}</span>)}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="experience shell" aria-labelledby="experience-title">
            <m.div {...reveal}>
              <p className="eyebrow">Experience</p>
              <h2 id="experience-title">Teams I've<br />worked with.</h2>
              <p className="experience-intro">From fast agency sprints to steady in-house brand teams, most of the work ends up in everyday consumer spaces.</p>
              <div className="experience-list">
                <div><strong>Agency</strong><span>Quick turnarounds across different brands</span></div>
                <div><strong>B2C</strong><span>Consumer visuals and social creatives</span></div>
                <div><strong>B2B / B2B2C</strong><span>Business and partner communication</span></div>
                <div><strong>Brand teams</strong><span>Long-term work for an established brand</span></div>
              </div>
            </m.div>
          </section>

          <section id="work" className="work">
            <m.div className="section-heading shell" {...reveal}>
              <p className="eyebrow">{expandedWork ? `All work · ${projects.length} projects` : 'Selected work · 6 projects'}</p>
              <h2>Things I made.<br />Ideas I played with.</h2>
              <p className="section-copy">
                {expandedWork
                  ? `All ${projects.length} projects across brand, campaign, motion, and AI work.`
                  : 'Six recent projects from my campaign and AI work.'}
              </p>
            </m.div>
            <WorkGallery expanded={expandedWork} onToggle={() => setExpandedWork((current) => !current)} />
          </section>

          <section className="testimonials" aria-labelledby="testimonials-title">
            <div className="shell">
              <m.div className="testimonials-heading" {...reveal}>
                <p className="eyebrow">Testimonials</p>
                <h2 id="testimonials-title">Kind words from people<br />I've worked with.</h2>
              </m.div>
              <TestimonialSlider />
            </div>
          </section>

          <section id="contact" className="contact shell">
            <m.div {...reveal}>
              <p className="eyebrow">Let's connect</p>
              <h2>Have a project?<br />Get in touch.</h2>
              <p className="contact-copy">Open to design work, brand campaigns, or creative collaborations.</p>
              <div className="contact-links">
                <a href="mailto:deginviswambharan@gmail.com">deginviswambharan@gmail.com</a>
                <a href="tel:+917090272487">+91 70902 72487</a>
                <a href="https://www.linkedin.com/in/deginmv/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://www.behance.net/deginviswamb" target="_blank" rel="noopener noreferrer">Behance</a>
              </div>
            </m.div>
          </section>
        </main>
        <footer className="shell"><span>© 2027 Degin Viswambharan</span><span>Bengaluru, India</span></footer>
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
