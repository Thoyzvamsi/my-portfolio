import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Mail,
  Menu,
  Moon,
  Paperclip,
  Sun,
  X,
} from 'lucide-react'
import './App.css'
import GradientField from './components/GradientField'
import GitHubActivity from './components/GitHubActivity'

const seriousProjects = [
  {
    name: 'Bharat Chronicle',
    category: 'Agentic AI · Research',
    description:
      'A source-grounded research agent that breaks contested historical theories into claims, gathers evidence, and explains what remains uncertain.',
    image: '/assets/projects/bharat-chronicle-demo.png',
    imageAlt: 'Bharat Chronicle research agent interface',
    tech: ['Python', 'FastAPI', 'Sarvam AI'],
    github: 'https://github.com/Thoyzvamsi/Bharat-Chronicle',
    evaluation: {
      coverage: '87%',
      retrieval: '13%',
      report: 'https://github.com/Thoyzvamsi/Bharat-Chronicle/blob/main/evals/report.md',
    },
  },
  {
    name: 'Stock Momentum Prediction',
    category: 'Machine Learning · Finance',
    description:
      'A stock research dashboard with stock-specific LightGBM models, feature analysis, and supporting market context.',
    image: '/assets/projects/stock-momentum-market-overview.png',
    imageAlt: 'Stock Momentum market overview dashboard',
    tech: ['Python', 'LightGBM', 'FastAPI', 'Vercel'],
    github: 'https://github.com/Thoyzvamsi/Stock-Momentum-Prediction',
    live: 'https://stock-analysis-prediction-cyan.vercel.app',
  },
  {
    name: 'Decoder-Only Transformer',
    category: 'Deep Learning · From scratch',
    description:
      'A 10.7M-parameter GPT-style decoder implemented in PyTorch with causal attention, custom tokenization, and resumable training.',
    image: '/assets/projects/transformer-architecture.jpg',
    imageAlt: 'Diagram of the decoder-only transformer architecture',
    tech: ['PyTorch', 'BPE', 'Flash Attention', 'torch.compile'],
    github: 'https://github.com/Thoyzvamsi/Decoder-Only-Transformer-GPT2',
  },
] as const

const experimentalProjects = [
  {
    name: 'Neural Network From Scratch',
    detail: 'NumPy classifier with manual backpropagation',
    tech: 'NumPy',
    href: 'https://github.com/Thoyzvamsi/neural-network-from-scratch',
  },
  {
    name: 'C++ Tic-Tac-Toe',
    detail: 'Unbeatable opponent using minimax search',
    tech: 'C++17',
    href: 'https://github.com/Thoyzvamsi/Tic-Tac-Toe',
  },
  {
    name: 'Business Entity Resolution',
    detail: 'Matching noisy records across data sources',
    tech: 'Machine learning',
    href: 'https://github.com/Thoyzvamsi/business-entity-resolve',
  },
  {
    name: 'Gold ETF Analysis',
    detail: 'Historical volume-spike event study',
    tech: 'Pandas',
    href: 'https://github.com/Thoyzvamsi/Gold-ETF-volume-spike-analysis',
  },
  {
    name: 'EMA Crossover Bot',
    detail: 'Modular Angel One SmartAPI experiment',
    tech: 'Python',
    href: 'https://github.com/Thoyzvamsi/Trading-Bot-EmaCrossOverStrategy',
  },
] as const

const skillGroups = {
  All: [
    'Python',
    'C++ (learning)',
    'PyTorch',
    'scikit-learn',
    'LightGBM',
    'NumPy',
    'Pandas',
    'FastAPI',
    'REST APIs',
    'Sarvam AI',
    'Multi-agent pipelines',
    'Source-grounded retrieval',
    'Async workflows',
    'BPE tokenization',
    'Flash Attention',
    'Git & GitHub',
    'Vercel',
    'Streamlit',
  ],
  'ML & Deep Learning': [
    'PyTorch',
    'scikit-learn',
    'LightGBM',
    'NumPy',
    'Pandas',
    'Feature engineering',
    'Time-series analysis',
    'Decoder-only transformers',
    'Causal self-attention',
    'BPE tokenization',
    'Flash Attention',
    'torch.compile',
  ],
  'Agents & APIs': [
    'Sarvam AI',
    'OpenAI-compatible APIs',
    'Multi-agent pipelines',
    'Source-grounded retrieval',
    'Prompt engineering',
    'Async workflows',
    'Retries & concurrency',
    'FastAPI',
    'REST APIs',
    'Server-Sent Events',
  ],
  'Data & Tools': [
    'Python',
    'C++ (learning)',
    'NumPy',
    'Pandas',
    'Custom web crawlers',
    'yfinance',
    'Git & GitHub',
    'Vercel',
    'Streamlit',
  ],
} as const

const journeySteps = [
  ['C → Python', 'Started coding at 17, then moved from C into Python and data tools.'],
  ['Learning ML', 'Stock-market projects shifted my focus from predictions to the quality of data and process.'],
  ['Transformer implementation', 'Built a GPT-2-style decoder while learning deep-learning fundamentals.'],
  ['Agentic AI', 'Took on Bharat Chronicle and learned to work with fragmented evidence.'],
  ['Now', 'Applying for internships while strengthening C++ and AI foundations.'],
]

const fullJourney = [
  'Seeing my brothers and sisters already working in technology sparked my interest in coding. I started with C at 17, then gradually moved into Python. NumPy and Pandas gave me a way to explore machine learning through small projects.',
  'At first, I thought I could predict almost anything with ML. Working with stock-price data and market analysis challenged that assumption: data can be limited, noisy, and incomplete, and financial markets are difficult to predict. I shifted from chasing prediction results toward understanding the learning process and the data behind it.',
  'After watching Andrej Karpathy explain GPT-2, I attempted a decoder-only transformer in PyTorch before I had all the deep-learning fundamentals. Implementing it pushed me to fill those gaps, study neural networks and NLP, and learn the ideas behind the architecture.',
  'I became interested in Agentic AI and built Bharat Chronicle, a research agent for contested historical theories. It was my first time dealing with an “invisible opponent”: evidence is fragmented, sources are limited, and the pieces have to be collected, checked, and assembled before a conclusion is possible.',
  'The project taught me to build asynchronous agent workflows, source-grounded retrieval, and a live interface—and reinforced that generated reports still need human review. Its current five-case evaluation reports 87% gold-fact mention coverage and 13% gold-source retrieval hit rate; those deterministic checks are not a measure of factual accuracy.',
  'Projects also taught me hard-won engineering lessons: avoid design choices that become impossible to change, prefer understandable solutions over complexity for its own sake, and remember that every dependency creates maintenance work.',
  'I led a five-member quantitative-trading group. We stopped when we could not raise enough capital and could not afford to lose it. I learned about delegation, communication, ownership, deadlines, and how pressure affects people.',
  'I am applying for internships and continuing to build my foundations in machine learning, deep learning, NLP, Agentic AI, and C++.',
]

const aboutPoints = [
  'I build AI agents, machine-learning applications, and deep-learning models by working through the underlying systems.',
  'Recent work includes Bharat Chronicle, a source-grounded research agent, and a stock-analysis application built around real market data.',
  'Currently focused on Agentic AI, deep learning, and strengthening my C++ fundamentals. Open to internships and practical collaborations.',
]

function SocialIcon({ type }: { type: 'github' | 'linkedin' | 'x' | 'email' | 'resume' }) {
  if (type === 'email') return <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
  if (type === 'resume') return <Paperclip size={18} strokeWidth={1.8} aria-hidden="true" />
  if (type === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.07-1.15 3.07-1.15.62 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3.01 0 4.3-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
      </svg>
    )
  }
  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5.2 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9.5h3.8v11.2H3.3V9.5Zm6.1 0H13v1.5h.05c.5-.94 1.72-1.93 3.55-1.93 3.8 0 4.5 2.5 4.5 5.75v5.88h-3.8v-5.21c0-1.25-.02-2.86-1.74-2.86-1.74 0-2 1.36-2 2.77v5.3H9.4V9.5Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.62L5.38 22H2.25l7.25-8.28L1.8 2h6.4l4.42 6.95L18.9 2Zm-1.1 18h1.73L7.28 3.89H5.42L17.8 20Z" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [journeyOpen, setJourneyOpen] = useState(false)
  const [activeSkillGroup, setActiveSkillGroup] = useState<keyof typeof skillGroups>('All')
  const [lightTheme, setLightTheme] = useState(false)

  useEffect(() => {
    document.body.style.overflow = journeyOpen ? 'hidden' : ''
    document.body.style.backgroundColor = lightTheme ? '#f5f2ea' : '#0e0d0b'
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setJourneyOpen(false)
        setMoreOpen(false)
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [journeyOpen, lightTheme])

  const closeMenu = () => {
    setMenuOpen(false)
    setMoreOpen(false)
  }

  const featured = seriousProjects[0]
  const standardProjects = seriousProjects.slice(1)

  return (
    <div className={lightTheme ? 'site-shell theme-light' : 'site-shell'}>
      <header className="nav">
        <div className="nav-inner shell">
          <a className="brand" href="#top" aria-label="Thoyz Vamsi Rangineni, home">
            Vamsi<span>.</span>
          </a>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
            <a className="nav-home" href="#top" onClick={closeMenu}>Home</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <div className="nav-more">
              <button type="button" aria-expanded={moreOpen} onClick={() => setMoreOpen((open) => !open)}>
                More <ChevronDown size={14} />
              </button>
              {moreOpen && (
                <div className="more-menu">
                  <a href="#journey" onClick={closeMenu}>Journey</a>
                  <a href="#skills" onClick={closeMenu}>Tech stack</a>
                  <a href="#github" onClick={closeMenu}>Activity</a>
                  <a href="#writing" onClick={closeMenu}>Writing</a>
                  <a href="#certifications" onClick={closeMenu}>Certifications</a>
                  <a href="#contact" onClick={closeMenu}>Contact</a>
                </div>
              )}
            </div>
          </nav>
          <div className="nav-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label={lightTheme ? 'Switch to dark theme' : 'Switch to light theme'}
              onClick={() => setLightTheme((value) => !value)}
            >
              {lightTheme ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <button
              className="menu-button"
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ---------- Hero / profile ---------- */}
        <section className="hero" id="top">
          <div className="shell">
            <div className="cover-art" aria-hidden="true">
              <GradientField className="cover-canvas" />
              <span className="cover-coordinate">AI / ML · INDIA</span>
            </div>
          </div>

          <div className="shell profile-content">
            <img className="profile-avatar" src="/assets/Logo.jpeg" alt="Pixel-art portrait" />
            <div className="profile-copy">
              <p className="profile-kicker">AI Engineer · Age 20</p>
              <h1>
                Thoyz <em>Vamsi</em> Rangineni
              </h1>
              <p className="profile-subtitle">Building agentic AI, ML systems, and the backend around them.</p>
            </div>
          </div>

          <div className="shell about-block">
            <h2 className="about-heading">About</h2>
            <ul className="about-list">
              {aboutPoints.map((point, index) => (
                <li key={point}>
                  <span className="about-index">{String(index + 1).padStart(2, '0')}</span>
                  <p>{point}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="shell social-bar" aria-label="Contact and profile links">
            <a className="social-link" href="https://github.com/Thoyzvamsi" target="_blank" rel="noreferrer">
              <span className="social-tile"><SocialIcon type="github" /></span><span>GitHub</span><ArrowUpRight size={13} />
            </a>
            <a className="social-link" href="https://linkedin.com/in/thoyz-vamsi-rangineni-263580321" target="_blank" rel="noreferrer">
              <span className="social-tile"><SocialIcon type="linkedin" /></span><span>LinkedIn</span><ArrowUpRight size={13} />
            </a>
            <a className="social-link" href="https://x.com/Thoyz_vamsi" target="_blank" rel="noreferrer">
              <span className="social-tile"><SocialIcon type="x" /></span><span>X</span><ArrowUpRight size={13} />
            </a>
            <a className="social-link" href="mailto:thoyzvamsi@gmail.com">
              <span className="social-tile"><SocialIcon type="email" /></span><span>Mail</span><ArrowUpRight size={13} />
            </a>
            <a className="social-link" href="/assets/Vamsi_Resume.pdf" download>
              <span className="social-tile"><SocialIcon type="resume" /></span><span>Resume</span><ArrowDownRight size={13} />
            </a>
          </div>
        </section>

        {/* ---------- Projects ---------- */}
        <section className="section projects-section" id="projects">
          <div className="shell">
            <header className="section-head">
              <span className="section-eyebrow"><b>01</b>Selected work</span>
              <div className="section-head-row">
                <h2>Projects</h2>
                <a className="section-link" href="https://github.com/Thoyzvamsi" target="_blank" rel="noreferrer">
                  All repositories <ArrowUpRight size={14} />
                </a>
              </div>
            </header>

            <article className="project-feature">
              <a
                className="project-image project-image-bharat"
                href={featured.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${featured.name} source code`}
              >
                <img src={featured.image} alt={featured.imageAlt} loading="lazy" />
                <span className="project-image-arrow"><ArrowUpRight size={18} /></span>
              </a>
              <div className="project-feature-body">
                <div className="project-feature-heading">
                  <div>
                    <p className="project-category">{featured.category}</p>
                    <h3>{featured.name}</h3>
                  </div>
                  <div className="project-icon-links">
                    <a href={featured.github} target="_blank" rel="noreferrer" aria-label={`${featured.name} GitHub repository`}>
                      <SocialIcon type="github" />
                    </a>
                  </div>
                </div>
                <p className="project-description">{featured.description}</p>
                <div className="project-evaluation">
                  <div className="eval-metric">
                    <strong>{featured.evaluation.coverage}</strong>
                    <span>mention coverage</span>
                  </div>
                  <span className="eval-sep" aria-hidden="true" />
                  <div className="eval-metric">
                    <strong>{featured.evaluation.retrieval}</strong>
                    <span>source hit rate</span>
                  </div>
                  <div className="eval-note">
                    <a href={featured.evaluation.report} target="_blank" rel="noreferrer" aria-label="Read Bharat Chronicle evaluation report">
                      Eval details <ArrowUpRight size={12} />
                    </a>
                    <p>5 cases completed. Keyword/domain checks, not factual-accuracy scores.</p>
                  </div>
                </div>
                <div className="project-card-bottom">
                  <div className="project-tags">
                    {featured.tech.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <div className="project-icon-links">
                    <a href={featured.github} target="_blank" rel="noreferrer" aria-label={`${featured.name} GitHub repository`}>
                      <SocialIcon type="github" />
                    </a>
                  </div>
                </div>
              </div>
            </article>

            <div className="project-grid">
              {standardProjects.map((project) => (
                <article className="project-card" key={project.name}>
                  <a
                    className={`project-image ${project.name === 'Stock Momentum Prediction' ? 'project-image-stock' : 'project-image-transformer'}`}
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} source code`}
                  >
                    <img src={project.image} alt={project.imageAlt} loading="lazy" />
                    <span className="project-image-arrow"><ArrowUpRight size={17} /></span>
                  </a>
                  <div className="project-card-heading">
                    <div>
                      <h3>{project.name}</h3>
                      <p className="project-category">{project.category}</p>
                    </div>
                    {'live' in project && project.live && <span className="live-status"><i /> Live</span>}
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-card-bottom">
                    <div className="project-tags">
                      {project.tech.map((item) => <span key={item}>{item}</span>)}
                    </div>
                    <div className="project-icon-links">
                      {'live' in project && project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}>
                          <ExternalLink size={16} />
                        </a>
                      )}
                      <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub repository`}>
                        <SocialIcon type="github" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="experimental-block">
              <header className="section-head">
                <span className="section-eyebrow">Small builds, sharp lessons</span>
                <h2>Experiments</h2>
              </header>
              <div className="experiment-list">
                {experimentalProjects.map((project, index) => (
                  <a className="experiment-card" href={project.href} key={project.name} target="_blank" rel="noreferrer">
                    <span className="experiment-number">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.detail}</p>
                    </div>
                    <span className="experiment-tech">{project.tech}</span>
                    <ArrowUpRight className="experiment-arrow" size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Tech stack ---------- */}
        <section className="section skills-section" id="skills">
          <div className="shell-narrow">
            <header className="section-head">
              <span className="section-eyebrow"><b>02</b>Tools I use</span>
              <div className="section-head-row">
                <h2>Tech stack <small>(select to filter)</small></h2>
                <div className="skill-filters" role="group" aria-label="Filter technical skills">
                  {(Object.keys(skillGroups) as Array<keyof typeof skillGroups>).map((group) => (
                    <button
                      className={activeSkillGroup === group ? 'active' : ''}
                      type="button"
                      key={group}
                      aria-pressed={activeSkillGroup === group}
                      onClick={() => setActiveSkillGroup(group)}
                    >{group}</button>
                  ))}
                </div>
              </div>
            </header>
            <div className="skills-panel">
              <div className="skill-chips" aria-live="polite">
                {skillGroups[activeSkillGroup].map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Experience ---------- */}
        <section className="section experience-section" id="experience">
          <div className="shell-narrow">
            <header className="section-head">
              <span className="section-eyebrow"><b>03</b>Work & leadership</span>
              <h2>Experience</h2>
            </header>
            <div className="experience-list">
              <article className="experience-row">
                <div className="experience-date">Current</div>
                <div>
                  <h3>Client Project Team</h3>
                  <p className="experience-subtitle">Collaborative client work</p>
                  <p className="experience-description">Contribute to projects across workflow automation, AI agents, and machine learning. Work with teammates to translate practical requirements into useful implementations and coordinate delivery.</p>
                </div>
              </article>
              <article className="experience-row">
                <div className="experience-date">Leadership</div>
                <div>
                  <h3>Quantitative Trading Group</h3>
                  <p className="experience-subtitle">Team lead · 5 members</p>
                  <p className="experience-description">Delegated responsibilities and helped the team work toward shared goals. We ended the effort when we could not raise enough capital and could not afford the risk. The experience taught me about ownership, deadlines, communication, and how pressure affects people differently.</p>
                </div>
              </article>
              <article className="experience-row">
                <div className="experience-date">Education</div>
                <div>
                  <h3>B.Tech, CS — AI & ML</h3>
                  <p className="experience-subtitle">Expected May 2028</p>
                  <p className="experience-description">Parul Institute of Engineering and Technology. Undergraduate, class of 2028.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ---------- Journey ---------- */}
        <section className="section journey-section" id="journey">
          <div className="shell-narrow">
            <header className="section-head">
              <span className="section-eyebrow"><b>04</b>How I got here</span>
              <div className="section-head-row">
                <h2>Learning by building</h2>
                <button className="section-link journey-trigger" type="button" onClick={() => setJourneyOpen(true)}>
                  Full story <ArrowUpRight size={14} />
                </button>
              </div>
            </header>
            <div className="journey-list">
              {journeySteps.map(([title, detail], index) => (
                <button className="journey-row" key={title} type="button" onClick={() => setJourneyOpen(true)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{title}</strong>
                  <p>{detail}</p>
                  <ArrowUpRight size={14} />
                </button>
              ))}
            </div>
          </div>
        </section>

        <GitHubActivity />

        {/* ---------- Writing & certifications ---------- */}
        <section className="section more-section">
          <div className="shell-narrow">
            <div className="more-columns">
              <div id="writing" className="more-writing">
                <span className="section-eyebrow">Writing</span>
                <h2>A Rat Going to Space</h2>
                <p>The Philosophy of the Human Loop</p>
                <a className="text-link" href="https://lnkd.in/p/dn-Ye3FK" target="_blank" rel="noreferrer">Read on LinkedIn <ArrowUpRight size={14} /></a>
              </div>
              <div id="certifications" className="more-credentials">
                <span className="section-eyebrow">Certifications</span>
                <ul className="credential-list">
                  <li><span>Anthropic</span><a href="/assets/certificates/anthropic-ai-fluency.pdf" target="_blank" rel="noreferrer">AI Fluency: Framework & Foundations <ArrowUpRight size={12} /></a></li>
                  <li><span>Anthropic</span><a href="/assets/certificates/anthropic-mcp-advanced.pdf" target="_blank" rel="noreferrer">Model Context Protocol: Advanced Topics <ArrowUpRight size={12} /></a></li>
                  <li><span>AWS Academy</span><a href="https://www.credly.com/badges/0b63e142-076e-47a3-988e-7701b625352b" target="_blank" rel="noreferrer">Cloud Foundations <ArrowUpRight size={12} /></a></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className="contact-section" id="contact">
          <div className="shell-narrow contact-inner">
            <span className="section-eyebrow">Have a good problem?</span>
            <h2>Let’s talk<span className="accent-dot">.</span></h2>
            <p>Open to AI/ML internships, freelance work, and open-source collaboration.</p>
            <a className="contact-button" href="mailto:thoyzvamsi@gmail.com">Get in touch <ArrowRight size={16} /></a>
            <span className="relocation-note">Open to relocation · Bengaluru · Hyderabad · Chennai · elsewhere</span>
          </div>
        </section>

        <blockquote className="closing-quote">“If life is a vector field, you are a loss function in it.”</blockquote>
      </main>

      <footer className="page-footer">
        <div className="shell footer-inner">
          <span>Designed & built by Thoyz Vamsi</span>
          <span>© 2026</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      {journeyOpen && (
        <div className="journey-modal" role="dialog" aria-modal="true" aria-label="Full journey">
          <button className="modal-backdrop" type="button" aria-label="Close journey" onClick={() => setJourneyOpen(false)} />
          <article className="journey-panel">
            <button className="modal-close" type="button" aria-label="Close journey" onClick={() => setJourneyOpen(false)}><X size={19} /></button>
            <span className="section-eyebrow">The long version</span>
            <h2>Learning by building.</h2>
            <div className="journey-long">
              {fullJourney.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p>Outside technology, I enjoy running and games. I have completed Elden Ring, Ghost of Tsushima, and God of War; I am nearly finished with Sekiro and currently play Counter-Strike 2.</p>
            </div>
          </article>
        </div>
      )}
    </div>
  )
}

export default App
