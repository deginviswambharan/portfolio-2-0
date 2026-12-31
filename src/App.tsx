import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { projects } from './projects'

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
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      <div className="testimonial-viewport" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.blockquote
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
          </motion.blockquote>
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
                  ? <video src={project.video} poster={project.image} muted loop autoPlay playsInline aria-label={project.alt} />
                  : <img src={project.image} alt={project.alt} loading="lazy" style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined} />}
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
            <motion.article
              className="work-card"
              key={project.title}
              initial={{ opacity: 0, y: 90, rotate: index % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.85, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            >
              {project.href ? (
                <motion.a
                  className="work-card-link"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -10, rotateX: 1.5, rotateY: index % 2 ? -1.5 : 1.5 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                >
                  {cardContent}
                </motion.a>
              ) : (
                <div className="work-card-link work-card-static">
                  {cardContent}
                </div>
              )}
            </motion.article>
          )
        })}
      </div>
      <motion.button
        className="more-work"
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <span>{expanded ? 'Show selected work' : `View all ${projects.length} projects`}</span>
        <span className="more-work-icon" aria-hidden="true">{expanded ? '−' : '+'}</span>
      </motion.button>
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
  }, [darkMode])

  return (
    <MotionConfig reducedMotion="user">
      <header className="nav">
        <a href="#top" className="wordmark" aria-label="Degin Viswambharan home">Degin.</a>
        <nav aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
          <button className="theme-toggle" type="button" onClick={() => setDarkMode((current) => !current)} aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}>
            <span aria-hidden="true">{darkMode ? '☀' : '☾'}</span>
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero shell">
          <motion.div {...reveal}>
            <p className="eyebrow">Graphic Designer</p>
            <h1>Design, motion,<br />&amp; little experiments.</h1>
            <p className="hero-copy">A mix of brand work, print, motion, and AI visual studies.</p>
          </motion.div>
          <div className="hero-note"><span>Bengaluru, India</span></div>
        </section>

        <section id="about" className="about shell">
          <motion.div className="about-content" {...reveal}>
            <p className="eyebrow">About</p>
            <h2>A designer who likes<br />keeping things simple.</h2>
            <p className="about-intro">After five years across brand identity, print, and motion, I still enjoy taking a quiet idea and shaping it until it feels right. AI image and video tools are just another way to try directions early.</p>
            <div className="about-facts">
              <p><strong>5+</strong><span>Years in design</span></p>
              <p><strong>Brand</strong><span>Identity, print &amp; digital</span></p>
              <p><strong>Motion &amp; AI</strong><span>Campaign films &amp; visual studies</span></p>
              <p><strong>Tools</strong><span>Traditional design &amp; AI workflows</span></p>
            </div>
            <a className="cv-link" href="./Degin-MV-CV.pdf" download>Download CV <span>↘</span></a>
            <p className="cv-meta">PDF · Updated 2026</p>
          </motion.div>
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
          <motion.div {...reveal}>
            <p className="eyebrow">Experience</p>
            <h2 id="experience-title">Teams I've<br />worked with.</h2>
            <p className="experience-intro">From fast agency sprints to steady in-house brand teams, most of the work ends up in everyday consumer spaces.</p>
            <div className="experience-list">
              <div><strong>Agency</strong><span>Quick turnarounds across different brands</span></div>
              <div><strong>B2C</strong><span>Consumer visuals and social creatives</span></div>
              <div><strong>B2B / B2B2C</strong><span>Business and partner communication</span></div>
              <div><strong>Brand teams</strong><span>Long-term work for an established brand</span></div>
            </div>
          </motion.div>
        </section>

        <section id="work" className="work">
          <motion.div className="section-heading shell" {...reveal}>
            <p className="eyebrow">{expandedWork ? `All work · ${projects.length} projects` : 'Selected work · 6 projects'}</p>
            <h2>Things I made.<br />Ideas I played with.</h2>
            <p className="section-copy">
              {expandedWork
                ? `All ${projects.length} projects across brand, campaign, motion, and AI work.`
                : 'Six recent projects from my campaign and AI work.'}
            </p>
          </motion.div>
          <WorkGallery expanded={expandedWork} onToggle={() => setExpandedWork((current) => !current)} />
        </section>

        <section className="testimonials" aria-labelledby="testimonials-title">
          <div className="shell">
            <motion.div className="testimonials-heading" {...reveal}>
              <p className="eyebrow">Testimonials</p>
              <h2 id="testimonials-title">Kind words from people<br />I've worked with.</h2>
            </motion.div>
            <TestimonialSlider />
          </div>
        </section>

        <section id="contact" className="contact shell">
          <motion.div {...reveal}>
            <p className="eyebrow">Let's connect</p>
            <h2>Have a project?<br />Get in touch.</h2>
            <p className="contact-copy">Open to design work, brand campaigns, or creative collaborations.</p>
            <div className="contact-links">
              <a href="mailto:deginviswambharan@gmail.com">deginviswambharan@gmail.com</a>
              <a href="tel:+917090272487">+91 70902 72487</a>
              <a href="https://www.linkedin.com/in/deginmv/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://www.behance.net/deginviswamb" target="_blank" rel="noreferrer">Behance</a>
            </div>
          </motion.div>
        </section>
      </main>
      <footer className="shell"><span>© 2026 Degin Viswambharan</span><span>Bengaluru, India</span></footer>
    </MotionConfig>
  )
}

export default App
