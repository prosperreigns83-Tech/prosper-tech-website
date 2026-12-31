import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  ArrowRight,
  Box,
  ChevronRight,
  Clapperboard,
  Code2,
  ExternalLink,
  Layers3,
  Mail,
  Menu,
  Play,
  Send,
  Smartphone,
  Video,
  WandSparkles,
  X,
} from 'lucide-react'
import portrait from './assets/prosper-portrait.jpeg'
import './App.css'

const services = [
  { title: 'AI Video Creation', icon: WandSparkles },
  { title: 'UGC Videos', icon: Video },
  { title: '3D Animation', icon: Box },
  { title: 'Video Editing', icon: Clapperboard },
  { title: 'Web Development', icon: Code2 },
  { title: 'App Development', icon: Smartphone },
]

const projects = [
  {
    postUrl: 'https://x.com/EleviaAi/status/2138038614240215262',
    number: '01',
    title: 'A SCENE STRAIGHT OUT OF A MOVIE',
    type: 'AI Cinematic Video',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
}
const currentYear = new Date().getFullYear()
const emailServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const emailTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const emailPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const emailConfigured = Boolean(emailServiceId && emailTemplateId && emailPublicKey)

function XPostEmbed({ postUrl }) {
  const embedRef = useRef(null)
  const [embedFailed, setEmbedFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    let script = document.querySelector('script[src="https://platform.x.com/widgets.js"]')
    const renderPost = () => {
      if (!cancelled && embedRef.current && window.twttr?.widgets) {
        window.twttr.widgets.load(embedRef.current)
      }
    }
    const handleError = () => {
      if (!cancelled) setEmbedFailed(true)
    }

    if (window.twttr?.widgets) {
      renderPost()
    } else if (script) {
      script.addEventListener('load', renderPost, { once: true })
      script.addEventListener('error', handleError, { once: true })
    } else {
      script = document.createElement('script')
      script.src = 'https://platform.x.com/widgets.js'
      script.async = true
      script.charset = 'utf-8'
      script.onload = renderPost
      script.onerror = handleError
      document.body.appendChild(script)
    }

    return () => {
      cancelled = true
      script?.removeEventListener('load', renderPost)
      script?.removeEventListener('error', handleError)
    }
  }, [postUrl])

  return (
    <>
      <div className="x-post-embed" ref={embedRef}>
        <blockquote className="twitter-tweet" data-theme="dark">
          <p lang="en" dir="ltr">AI cinematic video by Elevia AI &amp; Tech.</p>
          <a href={postUrl}>View this video post on X</a>
        </blockquote>
      </div>
      <div className="x-post-actions">
        {embedFailed && <p>The embedded post could not load here. You can still watch it on X.</p>}
        <a href={postUrl} target="_blank" rel="noreferrer">Watch on X <ExternalLink size={15} /></a>
      </div>
    </>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [formStatus, setFormStatus] = useState({ state: 'idle', message: '' })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <header className={`nav-wrap ${scrolled ? 'nav-scrolled' : ''}`}>
        <nav className="nav container" aria-label="Main navigation">
          <button className="brand" onClick={() => scrollTo('#home')} aria-label="Go to home">
            <span className="brand-mark">P</span>
            <span>PROSPER <b>TECH</b></span>
          </button>

          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {[
              ['Home', '#home'],
              ['About', '#about'],
              ['Services', '#services'],
              ['Portfolio', '#work'],
              ['Contact', '#contact'],
            ].map(([item, target]) => (
              <button
                key={item}
                className={item === 'Home' ? 'active' : ''}
                onClick={() => scrollTo(target)}
              >
                {item}
              </button>
            ))}
          </div>

          <button className="talk-button" onClick={() => scrollTo('#contact')}>
            LET'S TALK <ArrowRight size={16} />
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="container hero-inner">
            <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.09 } } }}>
              <motion.div className="eyebrow" variants={reveal}>
                <span />
                CREATIVE TECHNOLOGIST
              </motion.div>
              <motion.h1 variants={reveal}>
                I CREATE DIGITAL EXPERIENCES THAT <em>MAKE BRANDS STAND OUT.</em>
              </motion.h1>
              <motion.p className="hero-description" variants={reveal}>
                I am Prosper Emonis, an AI Video Creator and Creative Technologist helping businesses and brands bring their ideas to life through cinematic AI videos, engaging UGC content, product animation, and modern digital experiences.
              </motion.p>
              <motion.div className="hero-actions" variants={reveal}>
                <button className="btn btn-primary" onClick={() => scrollTo('#work')}>
                  View My Work <ArrowRight size={18} />
                </button>
                <button className="btn btn-outline" onClick={() => scrollTo('#contact')}>
                  Work With Me
                </button>
                <a className="btn btn-whatsapp" href="https://wa.me/2349162249670" target="_blank" rel="noreferrer">
                  <span className="whatsapp-icon">W</span>
                  Chat on WhatsApp
                </a>
              </motion.div>
            </motion.div>

            <motion.div className="portrait-stage" initial={{ opacity: 0, scale: 0.96, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <motion.div className="floating-card card-a" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity }}>
                <span className="card-dot" />
                AI VIDEO
              </motion.div>
              <motion.div className="floating-card card-b" animate={{ y: [0, 7, 0] }} transition={{ duration: 6, repeat: Infinity }}>
                <Layers3 size={15} />
                4K / 60FPS
              </motion.div>
              <div className="portrait-frame">
                <img src={portrait} alt="Prosper Emonis" />
              </div>
              <div className="portrait-caption">
                <span>PROSPER EMONIS</span>
                <small>AI Creator • Creative Technologist</small>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="services-strip" aria-label="Services overview">
          <div className="container strip-inner">
            {services.map(({ title, icon: Icon }) => (
              <button key={title} onClick={() => scrollTo('#services')}>
                <span className="strip-icon"><Icon size={18} /></span>
                <span>{title}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <div className="container about-grid">
            <motion.div className="about-visual" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}>
              <div className="about-image">
                <img src={portrait} alt="Prosper Emonis creative portrait" />
              </div>
              <div className="experience-badge"><strong>5+</strong><span>Years of<br />creative craft</span></div>
            </motion.div>
            <motion.div className="about-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}>
              <span className="section-kicker">01 / ABOUT ME</span>
              <h2>CREATIVE THINKING.<br /><em>TECHNICAL PRECISION.</em></h2>
              <p>I combine emerging AI tools, cinematic storytelling, and modern technology to create work that is not only visually striking, but strategically effective.</p>
              <p>From concept to final delivery, I help ambitious brands communicate with clarity, emotion, and impact across video, animation, web, and digital experiences.</p>
              <button className="text-link" onClick={() => scrollTo('#contact')}>Learn more about me <ChevronRight size={17} /></button>
            </motion.div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="container">
            <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <div>
                <span className="section-kicker">02 / WHAT I DO</span>
                <h2>CREATIVE <em>SERVICES</em></h2>
              </div>
              <p>Specialized creative capabilities designed to make your brand impossible to ignore.</p>
            </motion.div>
            <div className="service-grid">
              {services.map(({ title, icon: Icon }, index) => (
                <motion.article key={title} className="service-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ delay: index * 0.06 }}>
                  <div className="service-number">0{index + 1}</div>
                  <Icon size={28} />
                  <h3>{title}</h3>
                  <p>{index % 2 === 0 ? 'High-impact digital content built for attention, conversion, and lasting brand recall.' : 'Elegant, scalable experiences engineered with precision and designed for modern audiences.'}</p>
                  <button aria-label={`Explore ${title}`} onClick={() => scrollTo('#contact')}><ArrowRight size={18} /></button>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio section" id="work">
          <div className="container">
            <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <div>
                <span className="section-kicker">03 / SELECTED WORK</span>
                <h2>FEATURED <em>PROJECTS</em></h2>
              </div>
              <span className="project-count">{projects.length} VIDEO PROJECTS</span>
            </motion.div>
            <div className="project-grid">
              {projects.map((project) => (
                <motion.button
                  key={project.postUrl}
                  className="project-card"
                  onClick={() => setActiveProject(project)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reveal}
                >
                  <div className="project-art x-project-art">
                    <div className="x-project-copy">
                      <span>AI CINEMATIC VIDEO · {project.number}</span>
                      <strong>A SCENE STRAIGHT<br />OUT OF A MOVIE.</strong>
                      <small>Rain-soaked platforms · Cinematic lighting · Atmospheric fog</small>
                    </div>
                    <span className="project-play"><Play size={16} fill="currentColor" /></span>
                  </div>
                  <div className="project-meta">
                    <div><small>{project.number} / {project.type}</small><h3>{project.title}</h3></div>
                    <span><ExternalLink size={18} /></span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <section className="process section">
          <div className="container">
            <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <div>
                <span className="section-kicker">04 / CREATIVE PROCESS</span>
                <h2>FROM IDEA TO <em>IMPACT</em></h2>
              </div>
            </motion.div>
            <div className="process-grid">
              {[
                ['01', 'Discover', 'We define the ambition, audience, and the strongest opportunity.'],
                ['02', 'Create', 'I develop concepts, visual systems, and production-ready ideas.'],
                ['03', 'Refine', 'Every frame and interaction is polished for clarity and performance.'],
                ['04', 'Launch', 'Final assets are delivered and ready to make a measurable impact.'],
              ].map(([num, title, text]) => (
                <motion.article key={num} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
                  <span>{num}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container contact-grid">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <span className="section-kicker">05 / START A PROJECT</span>
              <h2>HAVE AN IDEA?<br /><em>LET'S CREATE IT.</em></h2>
              <p>Tell me what you are building. I’ll help turn it into an experience people remember.</p>
              <a className="contact-email" href="mailto:prosperfilmarker@gmail.com"><Mail size={18} /> prosperfilmarker@gmail.com</a>
            </motion.div>
            <motion.form
              className="contact-form"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
              onSubmit={async (event) => {
                event.preventDefault()
                const form = event.currentTarget
                if (!emailConfigured) {
                  setFormStatus({
                    state: 'error',
                    message: 'The contact form is not connected yet. Please email prosperfilmarker@gmail.com directly for now.',
                  })
                  return
                }

                const formData = new FormData(form)
                setFormStatus({ state: 'sending', message: 'Sending your message…' })

                try {
                  await emailjs.send(
                    emailServiceId,
                    emailTemplateId,
                    {
                      name: formData.get('name'),
                      from_name: formData.get('name'),
                      email: formData.get('email'),
                      reply_to: formData.get('email'),
                      project_type: formData.get('type') || 'Not specified',
                      message: `${formData.get('message')}\n\nSender email: ${formData.get('email')}`,
                      to_email: 'prosperemonis90@gmail.com',
                    },
                    { publicKey: emailPublicKey },
                  )
                  form.reset()
                  setFormStatus({ state: 'success', message: 'Your message was sent. Thank you — I’ll be in touch soon.' })
                } catch (error) {
                  console.error('Contact form delivery failed:', error)
                  const errorDetails = error && typeof error === 'object' && 'text' in error
                    ? String(error.text)
                    : error instanceof Error
                      ? error.message
                      : String(error)
                  setFormStatus({
                    state: 'error',
                    message: `Your message could not be sent${errorDetails ? ` (${errorDetails})` : ''}. Please try again or email prosperfilmarker@gmail.com directly.`,
                  })
                }
              }}
            >
              <label>Name<input name="name" required placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" required placeholder="you@company.com" /></label>
              <label>Project type
                <select name="type" defaultValue="">
                  <option value="" disabled>Select a service</option>
                  {services.map((service) => <option key={service.title}>{service.title}</option>)}
                  <option>Something else</option>
                </select>
              </label>
              <label>Tell me about it<textarea name="message" required placeholder="A few details about your project..." rows="4" /></label>
              <button className="btn btn-primary" type="submit" disabled={formStatus.state === 'sending'}>
                {formStatus.state === 'sending' ? 'Sending…' : 'Send Enquiry'} <Send size={17} />
              </button>
              <p className={`form-status ${formStatus.state}`} aria-live="polite">
                {formStatus.message || (emailConfigured
                  ? 'Your message will be sent directly to Prosper.'
                  : <>Direct form delivery is not connected yet. For now, email <a href="mailto:prosperfilmarker@gmail.com">prosperfilmarker@gmail.com</a>.</>)}
              </p>
            </motion.form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <button className="brand" onClick={() => scrollTo('#home')}><span className="brand-mark">P</span><span>PROSPER <b>TECH</b></span></button>
          <p>© {currentYear} Prosper Tech. All rights reserved.</p>
          <button className="back-top" onClick={() => scrollTo('#home')}>Back to top <ArrowRight size={16} /></button>
        </div>
      </footer>

      {activeProject && (
        <div className="project-modal" role="dialog" aria-modal="true" onClick={() => setActiveProject(null)}>
          <motion.div className="modal-card" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close project"><X /></button>
            <XPostEmbed postUrl={activeProject.postUrl} />
            <small>{activeProject.type}</small>
            <h3>{activeProject.title}</h3>
            <p>Selected video work by Prosper Emonis.</p>
            <button className="btn btn-primary" onClick={() => { setActiveProject(null); scrollTo('#contact') }}>Start a similar project <ArrowRight size={17} /></button>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default App
