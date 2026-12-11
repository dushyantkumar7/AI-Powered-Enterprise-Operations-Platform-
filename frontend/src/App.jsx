import './App.css'

const focusAreas = [
  {
    number: '01',
    title: 'Machine learning',
    description: 'Current focus: Python workflows for exploring data, training models, and evaluating useful outcomes.',
    tags: ['Python', 'Modeling', 'Evaluation'],
  },
  {
    number: '02',
    title: 'Generative AI & LLMs',
    description: 'Exploring practical applications around language models, structured outputs, and grounded answers.',
    tags: ['GenAI', 'LLMs', 'Prompt design'],
  },
  {
    number: '03',
    title: 'RAG & AI agents',
    description: 'Learning retrieval, tool use, and human oversight patterns for more dependable AI workflows.',
    tags: ['RAG', 'Embeddings', 'Agents'],
  },
  {
    number: '04',
    title: 'Backend development',
    description: 'Creating secure APIs and service foundations that bring product ideas into working software.',
    tags: ['REST APIs', 'Java', 'Spring Boot'],
  },
]

const technologies = ['Python', 'Machine Learning', 'Generative AI', 'LLMs', 'RAG', 'AI Agents', 'Backend APIs']

function App() {
  return (
    <main>
      <nav className="topbar" aria-label="Primary navigation">
        <a className="logo" href="#top" aria-label="Dushyant Kumar home">
          <span className="logo-mark">D</span>
          <span>DUSHYANT KUMAR</span>
        </a>
        <div className="nav-links">
          <a href="#focus">Focus</a>
          <a href="#work">Featured work</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-cta" href="https://github.com/dushyantkumar7" target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span></span> AI • MACHINE LEARNING • BACKEND</p>
          <h1>AI &amp; backend developer building <em>what’s next.</em></h1>
          <p className="hero-description">
            I’m Dushyant, a developer focused on Python, machine learning, and generative AI. I’m exploring how LLMs, RAG, and AI agents can become useful, dependable products.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#work">Explore my work <span aria-hidden="true">→</span></a>
            <a className="text-button" href="#focus">What I’m focused on <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <div className="hero-visual" aria-label="AI engineering focus areas">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit orbit-three"></div>
          <div className="focus-core"><span>DK</span><strong>AI engineering</strong><small>Ideas into useful systems</small></div>
          <div className="orbit-label label-python"><i>Py</i> Python</div>
          <div className="orbit-label label-llm"><i>LLM</i> Generative AI</div>
          <div className="orbit-label label-rag"><i>R</i> RAG</div>
          <div className="orbit-label label-api"><i>API</i> Backend</div>
        </div>
      </section>

      <section className="technology-strip" aria-label="Technology interests">
        <span>CURRENT AI FOCUS</span>
        {technologies.map((technology) => <b key={technology}>{technology}</b>)}
      </section>

      <section className="focus-section" id="focus">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span></span> AREAS I’M BUILDING IN</p>
            <h2>Curiosity, backed by <em>engineering.</em></h2>
          </div>
          <p className="section-intro">My interests sit at the intersection of applied AI and strong software foundations—turning new ideas into systems people can actually use.</p>
        </div>
        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article key={area.number}>
              <span className="focus-number">{area.number}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <div className="tag-row">
                {area.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="work-copy">
          <p className="eyebrow light"><span></span> FEATURED PROJECT</p>
          <h2>Nexus Ops</h2>
          <p className="work-lede">A full-stack operations demo for secure workflows, approvals, and context-aware decision support.</p>
          <p className="work-detail">
            Built with a React interface and Java/Spring Boot API. Its deterministic assistant summarizes task and approval data; it is a decision-support prototype, not an LLM integration.
          </p>
          <div className="work-tags">
            <span>React</span><span>Java 17</span><span>Spring Boot</span><span>Spring Security</span><span>CSRF</span><span>Docker</span>
          </div>
          <div className="work-highlights">
            <article><span>01</span><div><strong>Secure sessions</strong><small>Authenticated API · CSRF · BCrypt</small></div></article>
            <article><span>02</span><div><strong>Human-reviewed actions</strong><small>Approval creation and decisions</small></div></article>
            <article><span>03</span><div><strong>Tested API behavior</strong><small>Auth · validation · CORS · CSRF</small></div></article>
          </div>
          <div className="work-actions">
            <a className="primary-button light-button" href="https://frontend-lmad-git-deploy-render-backend-dushyantkumar-projects.vercel.app" target="_blank" rel="noreferrer">
              Open live preview <span aria-hidden="true">↗</span>
            </a>
            <a className="work-link" href="https://github.com/dushyantkumar7/AI-Powered-Enterprise-Operations-Platform-" target="_blank" rel="noreferrer">
              Source code <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="project-preview" aria-label="Nexus Ops project architecture preview">
          <div className="preview-top"><span>NEXUS OPS / SYSTEM MAP</span><i>PROJECT 01</i></div>
          <div className="preview-content">
            <div className="preview-node"><span>01</span><div><strong>Operations API</strong><small>Spring Boot · Java</small></div></div>
            <div className="preview-connector"></div>
            <div className="preview-node accent-node"><span>02</span><div><strong>Assistant context</strong><small>Tasks · approvals · policy</small></div></div>
            <div className="preview-connector"></div>
            <div className="preview-node"><span>03</span><div><strong>Human decision</strong><small>Review · approve · audit</small></div></div>
          </div>
          <div className="preview-bottom"><span>SECURE BY DESIGN</span><span>HUMAN IN THE LOOP</span></div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-mark">D<span>K</span></div>
        <div>
          <p className="eyebrow"><span></span> ABOUT & CURRENT DIRECTION</p>
          <h2>Grounded in software.<br /><em>Curious about what’s next.</em></h2>
        </div>
        <p className="about-copy">
          My project work demonstrates full-stack and backend foundations. I’m now building deeper experience in Python, machine learning, LLM applications, RAG, and AI agents through practical projects.
        </p>
      </section>

      <footer>
        <a className="logo" href="#top">
          <span className="logo-mark">D</span>
          <span>DUSHYANT KUMAR</span>
        </a>
        <p>Building useful things with AI and software.</p>
        <a href="https://github.com/dushyantkumar7" target="_blank" rel="noreferrer">GitHub ↗</a>
      </footer>
    </main>
  )
}

export default App
