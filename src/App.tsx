import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Menu,
  Play,
  X,
} from 'lucide-react'
import './App.css'

const seriousProjects = [
  {
    number: '01',
    name: 'Bharat Chronicle',
    label: 'Agentic AI',
    description:
      'A source-grounded research agent that separates contested theories into claims, gathers evidence, and shows where conclusions remain uncertain.',
    tech: ['Python', 'FastAPI', 'SSE', 'Sarvam AI'],
    github: 'https://github.com/Thoyzvamsi/Bharat-Chronicle',
    visual: 'bharat',
  },
  {
    number: '02',
    name: 'Stock Momentum Prediction',
    label: 'ML Systems',
    description:
      'A research dashboard that trains stock-specific LightGBM models on 15-minute bars and combines market signals with supporting analysis.',
    tech: ['Python', 'LightGBM', 'FastAPI', 'Vercel'],
    github: 'https://github.com/Thoyzvamsi/Stock-Momentum-Prediction',
    live: 'https://stock-analysis-prediction-cyan.vercel.app',
    visual: 'stock',
  },
  {
    number: '03',
    name: 'Decoder-Only Transformer',
    label: 'Deep Learning',
    description:
      'A 10.7M-parameter GPT-style transformer implemented from scratch, including causal attention, custom tokenization, and resumable training.',
    tech: ['PyTorch', 'BPE', 'Flash Attention', 'torch.compile'],
    github: 'https://github.com/Thoyzvamsi/Decoder-Only-Transformer-GPT2',
    visual: 'transformer',
  },
] as const

const funProjects = [
  {
    name: 'EMA Crossover Bot',
    detail: 'Angel One SmartAPI',
    tech: 'Python',
    github: 'https://github.com/Thoyzvamsi/Trading-Bot-EmaCrossOverStrategy',
  },
  {
    name: 'Gold ETF Analysis',
    detail: 'Volume spike event study',
    tech: 'Pandas',
    github: 'https://github.com/Thoyzvamsi/Gold-ETF-volume-spike-analysis',
  },
  {
    name: 'Business Entity Resolution',
    detail: 'Noisy cross-source matching',
    tech: 'ML',
    github: 'https://github.com/Thoyzvamsi/business-entity-resolve',
  },
  {
    name: 'C++ Tic-Tac-Toe',
    detail: 'Unbeatable minimax opponent',
    tech: 'C++17',
    github: 'https://github.com/Thoyzvamsi/Tic-Tac-Toe',
  },
  {
    name: 'Neural Network From Scratch',
    detail: 'Manual forward pass and backpropagation',
    tech: 'NumPy',
    github: 'https://github.com/Thoyzvamsi/neural-network-from-scratch',
  },
]

const journeySteps = [
  ['C', 'Started coding at 17'],
  ['Python', 'Explored NumPy, Pandas, and ML projects'],
  ['Machine Learning Through Stock-Market Data', 'Learned the limits of real-world financial data'],
  ['Decoder-Only Transformer', 'Implemented from GPT-2 and Attention Is All You Need'],
  ['Agentic AI', 'Took on Bharat Chronicle'],
  ['C++ & internships', 'Applying while continuing to learn'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [journeyOpen, setJourneyOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = journeyOpen ? 'hidden' : ''
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setJourneyOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [journeyOpen])

  const closeMenu = () => setMenuOpen(false)
  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/Thoyzvamsi', icon: 'github' },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/thoyz-vamsi-rangineni-263580321', icon: 'linkedin' },
    { name: 'X', href: 'https://x.com/Thoyz_vamsi', icon: 'x' },
    { name: 'Email', href: 'mailto:thoyzvamsi@gmail.com', icon: 'email' },
  ] as const

  return (
    <div className="site-shell">
      <header className="nav">
        <a className="brand" href="#top" aria-label="Go to top">
          <span>Thoyz Vamsi Rangineni</span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a href="#journey" onClick={closeMenu}>Journey</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#writing" onClick={closeMenu}>Writing</a>
          <a href="#certifications" onClick={closeMenu}>Certifications</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <div className="hero-title-row">
              <h1>Thoyz Vamsi Rangineni</h1>
            </div>
            <p className="hero-role">20 <span>/</span> AI Engineer</p>
            <p className="hero-summary">
              UnderGrad 28
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Projects <ArrowDown size={17} />
              </a>
              <a className="button button-secondary" href="/assets/Vamsi_Resume.pdf" download>
                Download resume
              </a>
            </div>
            <div className="social-links" aria-label="Social links">
              {socialLinks.map((link) => (
                <a className="social-button" key={link.name} href={link.href} target="_blank" rel="noreferrer" aria-label={link.name}>
                  <span className="social-icon" aria-hidden="true">
                    {link.icon === 'github' && (
                      <svg viewBox="0 0 24 24"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.07-1.15 3.07-1.15.62 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3.01 0 4.3-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" /></svg>
                    )}
                    {link.icon === 'linkedin' && (
                      <svg viewBox="0 0 24 24"><path d="M5.2 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9.5h3.8v11.2H3.3V9.5Zm6.1 0H13v1.5h.05c.5-.94 1.72-1.93 3.55-1.93 3.8 0 4.5 2.5 4.5 5.75v5.88h-3.8v-5.21c0-1.25-.02-2.86-1.74-2.86-1.74 0-2 1.36-2 2.77v5.3H9.4V9.5Z" /></svg>
                    )}
                    {link.icon === 'x' && (
                      <svg viewBox="0 0 24 24"><path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.62L5.38 22H2.25l7.25-8.28L1.8 2h6.4l4.42 6.95L18.9 2Zm-1.1 18h1.73L7.28 3.89H5.42L17.8 20Z" /></svg>
                    )}
                    {link.icon === 'email' && <Mail className="social-email-icon" size={18} />}
                  </span>
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          <aside className="hero-aside" aria-label="Current focus">
            <img className="hero-logo" src="/assets/Logo.jpeg" alt="Personal logo" />
            <div className="hero-focus">
              <p>Current focus</p>
              <strong>Agentic AI</strong>
              <strong>Deep learning</strong>
              <strong>C++ fundamentals</strong>
            </div>
          </aside>
        </section>

        <section className="section journey-section" id="journey">
          <div className="section-heading">
            <div>
              <p className="section-index">01 / JOURNEY</p>
              <h2>Learning by building.</h2>
            </div>
            <button className="text-button" type="button" onClick={() => setJourneyOpen(true)}>
              Read full journey <ArrowUpRight size={17} />
            </button>
          </div>
          <div className="journey-track">
            {journeySteps.map(([label, text], index) => (
              <button
                className="journey-step"
                key={label}
                type="button"
                onClick={() => setJourneyOpen(true)}
                aria-label={`Read full journey, starting with ${label}`}
              >
                <span className="journey-number">0{index + 1}</span>
                <i />
                <strong>{label}</strong>
                <p>{text}</p>
                <span className="journey-open">Read journey ↗</span>
              </button>
            ))}
          </div>
          <blockquote>“If life is a vector field, you are a loss function in it.”</blockquote>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <div>
              <p className="section-index">02 / SKILLS</p>
              <h2>Tools I work with.</h2>
            </div>
          </div>
          <div className="skills-list">
            <div><h3>ML &amp; deep learning</h3><p>PyTorch, scikit-learn, LightGBM, NumPy, Pandas, feature engineering, time-series forecasting</p></div>
            <div><h3>LLMs &amp; agents</h3><p>OpenAI-compatible APIs, Sarvam AI, multi-agent pipelines, source-grounded retrieval, async execution</p></div>
            <div><h3>Backend &amp; tooling</h3><p>Python, FastAPI, REST APIs, Vercel, Streamlit, Git, GitHub</p></div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <div>
              <p className="section-index">03 / SERIOUS PROJECTS</p>
              <h2>Selected work.</h2>
            </div>
            <p className="section-note">Built to understand systems, not only to demonstrate tools.</p>
          </div>

          <div className="projects-list">
            {seriousProjects.map((project) => (
              <article className="project-feature" key={project.name}>
                <div className="project-copy">
                  <div className="project-meta">
                    <span>{project.number}</span>
                    <span>{project.label}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tech-list">
                    {project.tech.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      Source code
                    </a>
                    {'live' in project && project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">
                        <Play size={15} /> Live demo
                      </a>
                    )}
                  </div>
                </div>

                <div className={`project-media project-media-${project.visual}`}>
                  {project.visual === 'bharat' && (
                    <img src="/assets/projects/bharat-chronicle-demo.png" alt="Bharat Chronicle research agent showing its question, retrieval, reading, and conclusion stages" />
                  )}
                  {project.visual === 'stock' && (
                    <div className="stock-collage">
                      <img src="/assets/projects/stock-momentum-market-overview.png" alt="Stock Momentum market overview" />
                      <img src="/assets/projects/stock-momentum-analysis.png" alt="Stock-specific prediction analysis" />
                      <span className="research-tag">Research mode · Not financial advice</span>
                    </div>
                  )}
                  {project.visual === 'transformer' && (
                    <img src="/assets/projects/transformer-architecture.jpg" alt="Decoder-only transformer architecture" />
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="fun-heading">
            <p className="section-index">FUN / EXPERIMENTAL</p>
            <p>Small builds. Sharp lessons.</p>
          </div>
          <div className="fun-grid">
            {funProjects.map((project, index) => (
              <a className="fun-card" href={project.github} key={project.name} target="_blank" rel="noreferrer">
                <span>0{index + 1}</span>
                <h3>{project.name}</h3>
                <p>{project.detail}</p>
                <small>{project.tech} <span aria-hidden="true">↗</span></small>
              </a>
            ))}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading">
            <div>
              <p className="section-index">04 / EXPERIENCE</p>
              <h2>People, systems, and responsibility.</h2>
            </div>
          </div>
          <div className="experience-grid">
            <article>
              <p className="experience-role">Current</p>
              <h3>Client project team</h3>
              <p>I currently work with a small team on client projects spanning web development, workflow automation, AI agents, and machine learning. The work gives me a chance to apply engineering skills to practical requirements, collaborate with others, and keep learning across different problem areas.</p>
            </article>
            <article>
              <p className="experience-role">Leadership</p>
              <h3>Quantitative trading group lead</h3>
              <p>I led a five-member group exploring quantitative trading. I helped coordinate work, delegate responsibilities, and keep the team moving toward shared goals. The group ended shortly after launch because we could not raise enough capital and could not afford to risk losing it. Although the effort was brief, it taught me how communication, ownership, and deadlines shape a team's work—and how pressure can affect people differently. It also made the financial responsibility of trading experiments very real to me.</p>
            </article>
            <article>
              <p className="experience-role">Education · 2028</p>
              <h3>B.Tech, CS - AI & ML</h3>
              <p>UnderGrad 28</p>
              <span className="visually-hidden">Parul Institute of Engineering and Technology</span>
            </article>
          </div>
        </section>

        <section className="section principles-section">
          <div className="section-heading">
            <div>
              <p className="section-index">05 / HOW I WORK</p>
              <h2>Principles from the build process.</h2>
            </div>
          </div>
          <div className="principles-grid">
            {[
              ['01', 'Start with fundamentals', 'Understand how a system works before relying on abstractions.'],
              ['02', 'Keep systems changeable', 'I have learned to avoid design choices that make future changes unnecessarily difficult.'],
              ['03', 'Respect the data', 'Stock-market projects taught me that noisy, incomplete inputs can limit even a well-built model.'],
              ['04', 'Keep dependencies intentional', 'More code and packages mean more maintenance, compatibility, and update costs.'],
            ].map(([number, title, copy]) => (
              <article className="principle" key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <div className="beyond-code">
            <span>Outside work</span>
            <p>Running · Completed Elden Ring, Ghost of Tsushima, and God of War · Nearly finished with Sekiro · Currently playing Counter-Strike 2</p>
          </div>
        </section>

        <section className="section writing-section" id="writing">
          <div className="section-heading">
            <div>
              <p className="section-index">06 / WRITING</p>
              <h2>Ideas beyond code.</h2>
            </div>
          </div>
          <article className="publication-card">
            <span>LinkedIn article</span>
            <h3>A Rat Going to Space</h3>
            <p>The Philosophy of the Human Loop</p>
            <a href="https://lnkd.in/p/dn-Ye3FK" target="_blank" rel="noreferrer">
              Read article <ArrowUpRight size={16} />
            </a>
          </article>
        </section>

        <section className="section certifications-section" id="certifications">
          <div className="section-heading">
            <div>
              <p className="section-index">07 / CERTIFICATIONS</p>
              <h2>Courses and credentials.</h2>
            </div>
          </div>
          <div className="credential-stack">
            <article>
              <span>Anthropic</span>
              <h3>AI Fluency: Framework &amp; Foundations</h3>
              <a href="/assets/certificates/anthropic-ai-fluency.pdf" target="_blank" rel="noreferrer">View certificate <ArrowUpRight size={14} /></a>
            </article>
            <article>
              <span>Anthropic</span>
              <h3>Model Context Protocol: Advanced Topics</h3>
              <a href="/assets/certificates/anthropic-mcp-advanced.pdf" target="_blank" rel="noreferrer">View certificate <ArrowUpRight size={14} /></a>
            </article>
            <article>
              <span>AWS Academy</span>
              <h3>Cloud Foundations</h3>
              <a href="https://www.credly.com/badges/0b63e142-076e-47a3-988e-7701b625352b" target="_blank" rel="noreferrer">
                View credential <ArrowUpRight size={14} />
              </a>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="section-index">08 / CONTACT</p>
          <h2>Let’s build something meaningful.</h2>
          <p>Open to internships, freelance work, and open-source collaboration.</p>
          <a className="button button-primary" href="mailto:thoyzvamsi@gmail.com">
            <Mail size={17} /> thoyzvamsi@gmail.com <ArrowUpRight size={17} />
          </a>
          <p className="relocation-note">Open to relocation: Bengaluru, Hyderabad, Chennai, or elsewhere.</p>
        </section>
      </main>

      <footer>
        <span>© 2026 Thoyz Vamsi Rangineni</span>
        <a href="#top">Back to top ↑</a>
      </footer>

      {journeyOpen && (
        <div className="journey-modal" role="dialog" aria-modal="true" aria-label="Full journey">
          <button className="modal-backdrop" type="button" aria-label="Close journey" onClick={() => setJourneyOpen(false)} />
          <article className="journey-panel">
            <button className="modal-close" type="button" aria-label="Close journey" onClick={() => setJourneyOpen(false)}>
              <X size={20} />
            </button>
            <p className="section-index">FULL JOURNEY</p>
            <h2>From curiosity to building systems.</h2>
            <div className="journey-long">
              <p>A new chapter began when I was inspired by seeing my brothers and sisters already working in the field. I started coding with C at 17, and gradually moved that experience into Python. From there, I learned NumPy and Pandas and built fun machine-learning projects.</p>
              <p>I was ambitious and initially thought I could predict anything with ML and Python. Real-world problems—especially stock-price prediction and market analysis—quickly challenged that belief. Data can be limited, noisy, or incomplete, and financial markets are brutal and close to unpredictable. That experience moved my attention away from chasing results and toward understanding how machine learning works.</p>
              <p>Next, I began implementing a decoder-only transformer based on the GPT-2 paper in PyTorch, drawing on the core transformer ideas in “Attention Is All You Need.” I started after watching Andrej Karpathy's YouTube videos, before I had learned all the deep-learning fundamentals. Building it pushed me to go back and learn the basics I needed. I learned a great deal by implementing neural networks and NLP concepts, then filling in the foundations to understand them properly.</p>
              <p>Agentic AI felt exciting, and I was advised to make it a focus because opportunities are growing as software roles evolve toward AI engineering and agentic systems. I began exploring the field by building Bharat Chronicle—a challenging opponent for a beginner, but I took it on anyway.</p>
              <p>Bharat Chronicle was my first experience fighting an “invisible opponent”: evidence is limited, information is scattered, and every piece must be collected, untangled, and assembled before it becomes visible. It taught me to work through uncertainty, build asynchronous agent pipelines, implement source-grounded retrieval, and stream progress through a live FastAPI application.</p>
              <p>I also learned computer-science fundamentals the hard way through projects. I have regretted adding feature after feature and later realizing the design choice was wrong and difficult to change. Taking complicated paths for accuracy or efficiency can make it hard to understand the project at all. More code is not always good code: it creates dependencies that need maintenance and updates. I now value simple designs that I can still understand and improve later.</p>
              <p>I led a five-member quantitative-trading group. It ended shortly after we started because we could not raise enough money and could not afford to lose the capital. Even so, I learned a lot about delegation, helping people work toward a shared goal, and how deadlines and pressure affect individuals.</p>
              <p>I enjoy implementing research papers and have implemented “Attention Is All You Need.” I am interested in ML, deep learning, Agentic AI, fun projects, and continuing to learn C++—starting with its fundamentals and building up quickly. Outside tech, I enjoy running and games: I have completed Elden Ring, Ghost of Tsushima, and God of War; I am almost finished with Sekiro and currently play CS2.</p>
              <p>I am applying for internships while continuing to develop my C++ skills and strengthen my foundations in ML, deep learning, NLP, and Agentic AI.</p>
            </div>
          </article>
        </div>
      )}
    </div>
  )
}

export default App
