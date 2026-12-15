import { AnimatePresence, motion } from 'motion/react'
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
    quote: 'Degin is a talented graphic designer and is always eager to learn and grow. His creative spark is evident in everything he produces, and his designs are consistently eye-catching and impactful.',
    name: 'Sreejith Ravi',
    role: 'Founder, Krayon Story',
  },
  {
    quote: 'Degin is an exceptionally talented graphic designer whose creativity and attention to detail have consistently exceeded expectations. During our time working together, he demonstrated a knack for transforming complex ideas into visually engaging designs that effectively communicated our brand’s story. Whether it was creating compelling marketing collaterals or crafting unique social media visuals, Degin consistently delivered high-quality work under tight deadlines. His ability to collaborate across teams and adapt to feedback made him an invaluable member of our projects. I wholeheartedly recommend Degin to any organization looking for a creative professional who delivers both artistic brilliance and strategic impact.',
    name: 'Kaajal Kooyana',
    role: 'Marketing · Growth',
  },
  {
    quote: 'Degin brings strong creative instinct and a good understanding of branding to his work, with experience across campaign design, digital creatives and end-to-end creative execution. What I particularly value is his ability to take a brief and shape it into something that works visually. He contributes to the thinking, brings creative problem-solving to the table, and is open to conversations, feedback and iterations throughout the process. He’s also embraced AI-assisted design workflows, including AI-generated mood-shots, using them to explore ideas while keeping brand quality and consistency in focus. A talented, collaborative creative person and a great person to work with!',
    name: 'Avni Mooljee',
    role: 'Cluster Merchandising Manager (North India), Tanishq',
  },
  {
    quote: 'I had the pleasure of working with Degin at Emversity, where he worked as a Graphic Designer. He managed and executed a wide range of creatives for our social media channels, and was consistently great at what he did. He had a strong eye for design, understood briefs well, and was dependable when it came to bringing ideas to life. But what stood out to me even more than his work was the person he is. Degin is genuinely kind, helpful, and one of those people who makes a workplace better simply by being around. He is someone I could always count on, both professionally and personally. I would highly recommend Degin to any team looking for a talented designer who is not only good at his craft, but also genuinely good at heart.',
    name: 'Vaishnavi Varrier',
    role: 'Certified Digital Marketer',
  },
  {
    quote: 'I am very happy to recommend Degin, a highly professional and experienced graphic designer I’ve had the opportunity to work with across teams. He brings strong creative problem-solving, end-to-end creative execution, and a solid understanding of branding, with a focus on campaign design, digital creatives, and maintaining brand quality and consistency. I particularly appreciate his openness to exploring AI-powered design approaches and creating AI-generated visual concepts and moodshots. He is also always curious to learn and expand his knowledge beyond graphic design, especially in UX/UI and Figma, which reflects his strong growth mindset and adaptability.',
    name: 'Meera K',
    role: 'Manager, UX/UI Designer at Titan',
  },
]

const capabilities = [
  { number: '01', title: 'Art Direction', items: ['Creative Direction', 'Campaign Concepts', 'Visual Systems'] },
  { number: '02', title: 'Brand & Campaign', items: ['Identity', 'Campaigns', 'Digital', 'OOH'] },
  { number: '03', title: 'AI Visual Production', items: ['Moodshots', 'Product Visuals', 'Generative Imagery', 'AI Video'] },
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
    <div className="testimonial-slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="testimonial-viewport">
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
            <footer>
              <span className="testimonial-avatar" aria-hidden="true">{testimonial.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span>
              <cite><strong>{testimonial.name}</strong><span>{testimonial.role}</span></cite>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <div className="testimonial-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial">←</button>
        <div className="testimonial-dots" aria-label="Choose testimonial">
          {testimonials.map((item, index) => <button type="button" key={item.name} className={index === active ? 'active' : ''} onClick={() => setActive(index)} aria-label={`Show testimonial from ${item.name}`} />)}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next testimonial">→</button>
      </div>
    </div>
  )
}

function WorkGallery() {
  const [expanded, setExpanded] = useState(false)
  const visibleProjects = expanded ? projects : projects.slice(0, 6)

  return (
    <div className="work-gallery-wrap shell">
      <div className="work-gallery">
        {visibleProjects.map((project, index) => (
          <motion.article
            className="work-card"
            key={project.title}
            initial={{ opacity: 0, y: 90, rotate: index % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.85, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.a
              className="work-card-link"
              href={project.href || undefined}
              target={project.href ? '_blank' : undefined}
              rel={project.href ? 'noreferrer' : undefined}
              whileHover={{ y: -10, rotateX: 1.5, rotateY: index % 2 ? -1.5 : 1.5 }}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            >
              <div className="work-media">
                {project.video ? <video src={project.video} poster={project.image} muted loop autoPlay playsInline aria-label={project.alt} /> : <img src={project.image} alt={project.alt} loading="lazy" />}
                <span className="work-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="work-open" aria-hidden="true">↗</span>
              </div>
              <div className="work-meta">
                <div>
                  <p>{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                </div>
                <span>{project.year}</span>
              </div>
            </motion.a>
          </motion.article>
        ))}
      </div>
      <motion.button
        className="more-work"
        type="button"
        onClick={() => setExpanded((current) => !current)}
        aria-expanded={expanded}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <span>{expanded ? 'Show selected work' : 'View all 16 projects'}</span>
        <span className="more-work-icon" aria-hidden="true">{expanded ? '−' : '+'}</span>
      </motion.button>
    </div>
  )
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = window.localStorage.getItem('portfolio-theme')
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    window.localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <>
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
            <p className="eyebrow">Graphic designer · Art director · AI creative</p>
            <h1>Clear ideas.<br />Beautifully made.</h1>
            <p className="hero-copy">I turn campaign ideas into clear, polished visual systems across brand, digital, motion and AI-assisted production.</p>
          </motion.div>
          <div className="hero-note"><span>Bengaluru, India</span></div>
        </section>

        <section id="about" className="about shell">
          <motion.div className="about-content" {...reveal}>
            <p className="eyebrow">About</p>
            <h2>Design with purpose.<br />Craft without noise.</h2>
            <p className="about-intro">I’m a graphic designer with 5+ years of experience in brand identity, creative campaigns, digital design and motion graphics. My work combines visual storytelling, creative problem-solving and AI-powered design workflows to create impactful, brand-consistent experiences across digital and print.<br /><br />From concept development to final execution, I bring together design, technology and creative experimentation.</p>
            <div className="about-facts">
              <p><strong>5+</strong><span>Years of experience</span></p>
              <p><strong>Brand</strong><span>Campaign &amp; Digital Design</span></p>
              <p><strong>AI-assisted</strong><span>Visual Production &amp; Motion</span></p>
              <p><strong>India</strong><span>Based in Bengaluru</span></p>
            </div>
            <a className="cv-link" href="https://framerusercontent.com/assets/yyapIBU2hrdltc0Jvvrsbz9Y2WE.pdf" target="_blank" rel="noreferrer">Download CV <span>↘</span></a>
            <p className="cv-meta">PDF · Updated 2026</p>
          </motion.div>
        </section>

        <section className="capabilities" aria-labelledby="capabilities-title">
          <motion.div className="capabilities-heading shell" {...reveal}>
            <p className="eyebrow">Capabilities</p>
            <h2 id="capabilities-title">Creative direction through<br />production and motion.</h2>
          </motion.div>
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
            <h2 id="experience-title">Experience across brands,<br />agencies and growing businesses.</h2>
            <p className="experience-intro">I’ve worked across agency, in-house and business teams, creating visual communication for consumer campaigns, digital platforms and performance marketing.</p>
            <div className="experience-list">
              <div><strong>Agency</strong><span>Multi-brand campaigns &amp; fast-paced creative</span></div>
              <div><strong>B2C</strong><span>Consumer campaigns &amp; digital communication</span></div>
              <div><strong>B2B / B2B2C</strong><span>Business &amp; partner-focused design</span></div>
              <div><strong>Brand teams</strong><span>Campaign systems &amp; brand consistency</span></div>
            </div>
          </motion.div>
        </section>

        <section id="work" className="work">
          <motion.div className="section-heading shell" {...reveal}>
            <p className="eyebrow">Selected work · 6 projects</p>
            <h2 className="playful-heading">Things I made.<br />Ideas I played with.</h2>
            <p className="section-copy">Six selected projects spanning campaign design, art direction, motion and AI-assisted visual production.</p>
          </motion.div>
          <WorkGallery />
        </section>

        <section className="testimonials" aria-labelledby="testimonials-title">
          <div className="shell">
            <motion.div className="testimonials-heading" {...reveal}>
              <p className="eyebrow">Testimonials</p>
              <h2 id="testimonials-title">Kind words from people<br />I’ve worked with.</h2>
            </motion.div>
            <TestimonialSlider />
          </div>
        </section>

        <section id="contact" className="contact shell">
          <motion.div {...reveal}>
            <p className="eyebrow">Let’s connect</p>
            <h2>Have an idea?<br />Let’s make it visible.</h2>
            <p className="contact-copy">Open to thoughtful design projects, ambitious campaigns and creative collaborations.</p>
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
    </>
  )
}

export default App
