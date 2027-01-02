import { useEffect, useState } from 'react'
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
    videoUrl: `${import.meta.env.BASE_URL}videos/winter-miniature.mp4`,
    thumbnailUrl: `${import.meta.env.BASE_URL}videos/winter-miniature.jpg`,
    number: '01',
    title: 'MINIATURE WINTER WORLD',
    type: 'AI Video',
    orientation: 'portrait',
  },
  {
    videoUrl: `${import.meta.env.BASE_URL}videos/cinematic-ai.mp4`,
    thumbnailUrl: `${import.meta.env.BASE_URL}videos/cinematic-ai.jpg`,
    number: '02',
    title: 'CINEMATIC AI FILM',
    type: 'AI Video',
    orientation: 'landscape',
  },
  {
    videoUrl: `${import.meta.env.BASE_URL}videos/lost-in-the-city.mp4`,
    thumbnailUrl: `${import.meta.env.BASE_URL}videos/lost-in-the-city.jpg`,
    number: '03',
    title: 'LOST IN THE CITY',
    type: 'AI Video',
    orientation: 'landscape',
  },
  {
    videoUrl: `${import.meta.env.BASE_URL}videos/action-sequence.mp4`,
    thumbnailUrl: `${import.meta.env.BASE_URL}videos/action-sequence.jpg`,
    number: '04',
    title: 'CINEMATIC ACTION SEQUENCE',
    type: 'AI Video',
    orientation: 'landscape',
  },
  {
    videoUrl: `${import.meta.env.BASE_URL}videos/perfect-gentleman.mp4`,
    thumbnailUrl: `${import.meta.env.BASE_URL}videos/perfect-gentleman.jpg`,
    number: '05',
    title: 'THE PERFECT GENTLEMAN',
    type: 'AI Video',
    orientation: 'portrait',
  },
  {
    videoUrl: `${import.meta.env.BASE_URL}videos/kaiju-showdown.mp4`,
    thumbnailUrl: `${import.meta.env.BASE_URL}videos/kaiju-showdown.jpg`,
    number: '06',
    title: 'GIANT ROBOT VS. KAIJU',
    type: 'AI Video',
    orientation: 'landscape',
  },
  {
    videoUrl: `${import.meta.env.BASE_URL}videos/cinematic-ai-action.mp4`,
    thumbnailUrl: `${import.meta.env.BASE_URL}videos/cinematic-ai-action.jpg`,
    number: '07',
    title: 'CINEMATIC AI ACTION',
    type: 'AI Video',
    orientation: 'landscape',
  },
  {
    videoUrl: `${import.meta.env.BASE_URL}videos/surveillance-thriller.mp4`,
    thumbnailUrl: `${import.meta.env.BASE_URL}videos/surveillance-thriller.jpg`,
    number: '08',
    title: 'THE SURVEILLANCE SOCIETY',
    type: 'AI Video',
    orientation: 'landscape',
  },
]

const socialLinks = [
  { label: 'LinkedIn', handle: 'Prosper Emonis', href: 'https://www.linkedin.com/in/prosper-emonis-8b796a444/' },
  { label: 'Facebook', handle: '@prosper.etech', href: 'https://www.facebook.com/prosper.etech' },
  { label: 'X / Twitter', handle: '@ProsperEmonis', href: 'https://x.com/ProsperEmonis' },
  { label: 'Instagram', handle: '@prosper_etech', href: 'https://www.instagram.com/prosper_etech/' },
  { label: 'TikTok', handle: '@prosper.digital6', href: 'https://www.tiktok.com/@prosper.digital6' },
]

const faqs = [
  {
    question: 'What services can I work with you on?',
    answer: 'I create AI videos, UGC videos, 3D animations, and edited video content, and I build websites and apps. If your idea spans a few of these, tell me about it and we can shape the right approach.',
  },
  {
    question: 'How do we get started?',
    answer: 'Send a short enquiry with your goal, the kind of content or product you need, and any references you have. I’ll follow up to understand the brief and discuss the next step.',
  },
  {
    question: 'How much does a project cost?',
    answer: 'Pricing depends on the scope, deliverables, and production requirements. Share what you have in mind and I’ll discuss a quote before any work begins.',
  },
  {
    question: 'How long will my project take?',
    answer: 'Timing depends on the project and its requirements. Once we’ve discussed your brief, I can give you an estimated schedule before we start.',
  },
  {
    question: 'Can you help if I only have an idea?',
    answer: 'Yes. You don’t need a finished script or detailed plan. Share the goal, audience, and any early thoughts, and we can develop a direction together.',
  },
  {
    question: 'Can I request changes?',
    answer: 'We’ll agree on the review and revision process as part of the project scope, so expectations are clear before production begins.',
  },
  {
    question: 'Who owns the final work, and how can I use it?',
    answer: 'Usage rights and deliverables depend on the project and are agreed before work begins. We’ll clarify how the final work can be used as part of the brief.',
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
              ['FAQ', '#faq'],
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
                  key={project.videoUrl}
                  className="project-card"
                  onClick={() => setActiveProject(project)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reveal}
                >
                  <div className={`project-art ${project.orientation === 'portrait' ? 'project-art-portrait' : ''}`}>
                    <img className="project-backdrop" src={project.thumbnailUrl} alt="" loading="lazy" />
                    <div className="thumbnail-frame">
                      <img className="project-thumbnail" src={project.thumbnailUrl} alt="" loading="lazy" />
                      <span className="thumbnail-play"><Play size={17} fill="currentColor" /></span>
                    </div>
                    <span className="thumbnail-badge">{project.number} / AI VIDEO</span>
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

        <section className="faq section" id="faq">
          <div className="container faq-grid">
            <motion.div className="faq-intro" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <span className="section-kicker">05 / GOOD TO KNOW</span>
              <h2>QUESTIONS?<br /><em>LET'S MAKE IT CLEAR.</em></h2>
              <p>A few helpful details about working together. Have another question? Get in touch and tell me what you’re planning.</p>
              <button className="btn btn-outline faq-contact" onClick={() => scrollTo('#contact')}>
                Ask me directly <ArrowRight size={17} />
              </button>
            </motion.div>
            <div className="faq-list">
              {faqs.map(({ question, answer }, index) => (
                <motion.details
                  className="faq-item"
                  key={question}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  transition={{ delay: index * 0.04 }}
                >
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </motion.details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container contact-grid">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <span className="section-kicker">06 / START A PROJECT</span>
              <h2>HAVE AN IDEA?<br /><em>LET'S CREATE IT.</em></h2>
              <p>Tell me what you are building. I’ll help turn it into an experience people remember.</p>
              <a className="contact-email" href="mailto:prosperfilmarker@gmail.com"><Mail size={18} /> prosperfilmarker@gmail.com</a>
              <div className="social-links">
                <span className="social-links-title">Find me on</span>
                <nav className="social-link-grid" aria-label="Social media profiles">
                  {socialLinks.map(({ label, handle, href }) => (
                    <a key={label} className="social-link" href={href} target="_blank" rel="noopener noreferrer">
                      <span className="social-link-copy"><small>{label}</small><strong>{handle}</strong></span>
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  ))}
                </nav>
              </div>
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
          <nav className="footer-socials" aria-label="Social media links">
            {socialLinks.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
            ))}
          </nav>
          <p>© {currentYear} Prosper Tech. All rights reserved.</p>
          <button className="back-top" onClick={() => scrollTo('#home')}>Back to top <ArrowRight size={16} /></button>
        </div>
      </footer>

      {activeProject && (
        <div className="project-modal" role="dialog" aria-modal="true" onClick={() => setActiveProject(null)}>
          <motion.div className="modal-card" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close project"><X /></button>
            <div className="modal-video">
              <div className="video-frame">
                <video
                  src={activeProject.videoUrl}
                  poster={activeProject.thumbnailUrl}
                  controls
                  controlsList="nodownload"
                  disablePictureInPicture
                  playsInline
                  preload="metadata"
                >
                  Your browser does not support video playback.
                </video>
              </div>
            </div>
            <small>{activeProject.type}</small>
            <h3>{activeProject.title}</h3>
            <p>Watch the full featured video.</p>
            <button className="btn btn-primary" onClick={() => { setActiveProject(null); scrollTo('#contact') }}>Start a similar project <ArrowRight size={17} /></button>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default App
