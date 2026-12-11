import { useState } from 'react'
import './App.css'

const capabilities = [
  {
    number: '01',
    title: 'AI-assisted operations',
    description: 'A context-aware assistant interprets operational signals and turns complex system state into clear next actions.',
  },
  {
    number: '02',
    title: 'Human-in-the-loop control',
    description: 'High-impact decisions remain transparent and accountable with a structured approval workflow.',
  },
  {
    number: '03',
    title: 'Enterprise-ready architecture',
    description: 'Spring security, CSRF protection, role-ready APIs, Docker, and managed cloud deployment are built in.',
  },
]

const stack = [
  { name: 'React', detail: 'Responsive interface' },
  { name: 'Spring Boot', detail: 'Secure REST services' },
  { name: 'Java', detail: 'Enterprise backend' },
  { name: 'Docker', detail: 'Portable deployment' },
  { name: 'Vercel', detail: 'Frontend delivery' },
  { name: 'Render', detail: 'Cloud infrastructure' },
]

const tasks = [
  { id: 'OPS-241', title: 'Inventory reconciliation', team: 'Supply chain', progress: 72 },
  { id: 'OPS-238', title: 'Customer retention workflow', team: 'Growth', progress: 48 },
  { id: 'OPS-229', title: 'Cloud cost optimization', team: 'Platform', progress: 91 },
]

function App() {
  const [prompt, setPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [isThinking, setIsThinking] = useState(false)

  const askAssistant = (event) => {
    event.preventDefault()
    if (!prompt.trim() || isThinking) return
    setIsThinking(true)
    setResponse('')
    window.setTimeout(() => {
      setResponse('I found 3 approvals that need attention. No critical issues are detected, and all active workflows are progressing normally.')
      setIsThinking(false)
    }, 650)
  }

  return (
    <main>
      <nav className="topbar" aria-label="Primary navigation">
        <a className="logo" href="#top" aria-label="Nexus Ops home">
          <span className="logo-mark">N</span>
          <span>NEXUS<span>OPS</span></span>
        </a>
        <div className="nav-links">
          <a href="#overview">Overview</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#architecture">Architecture</a>
        </div>
        <a className="nav-cta" href="#demo">Explore demo <span aria-hidden="true">↗</span></a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span></span> AI OPERATIONS PLATFORM</p>
          <h1>Intelligence for the work that keeps business <em>moving.</em></h1>
          <p className="hero-description">
            Nexus Ops brings operational context, automated analysis, and human approvals into one focused control layer.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#demo">View live system <span aria-hidden="true">→</span></a>
            <a className="text-button" href="#overview">Read case study <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Platform preview">
          <div className="orb orb-one"></div>
          <div className="orb orb-two"></div>
          <div className="dashboard-card">
            <div className="dashboard-top">
              <div>
                <p>Operational health</p>
                <strong>98.4%</strong>
              </div>
              <span className="status-pill"><i></i> Live</span>
            </div>
            <div className="chart" aria-hidden="true">
              <div className="chart-grid"></div>
              <svg viewBox="0 0 420 150" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9dbd83" stopOpacity=".38" />
                    <stop offset="100%" stopColor="#9dbd83" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path className="chart-area" d="M0 116 C38 108 58 112 88 92 S145 102 177 72 S225 84 257 56 S321 68 350 38 S392 48 420 24 L420 150 L0 150 Z" />
                <path className="chart-line" d="M0 116 C38 108 58 112 88 92 S145 102 177 72 S225 84 257 56 S321 68 350 38 S392 48 420 24" />
              </svg>
            </div>
            <div className="dashboard-footer">
              <div><span>Active workflows</span><strong>24</strong></div>
              <div><span>AI actions</span><strong>1.8k</strong></div>
              <div><span>Needs review</span><strong>3</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="proof-strip" id="overview">
        <div><strong>24</strong><span>Active workflows</span></div>
        <div><strong>98.4%</strong><span>Platform health</span></div>
        <div><strong>1.8k</strong><span>AI actions automated</span></div>
        <p>Designed for clarity.<br />Built for real operations.</p>
      </section>

      <section className="capabilities" id="capabilities">
        <div className="section-heading">
          <p className="eyebrow"><span></span> PLATFORM CAPABILITIES</p>
          <h2>Less noise. More <em>momentum.</em></h2>
        </div>
        <div className="capability-grid">
          {capabilities.map((item) => (
            <article key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href="#architecture" aria-label={`Learn about ${item.title}`}>Explore <b>→</b></a>
            </article>
          ))}
        </div>
      </section>

      <section className="architecture" id="architecture">
        <div className="architecture-copy">
          <p className="eyebrow light"><span></span> SYSTEM AT A GLANCE</p>
          <h2>One secure layer from signal to <em>decision.</em></h2>
          <p>Nexus Ops connects operational data, AI reasoning, approval state, and user experience in a modular full-stack architecture.</p>
          <div className="stack-list">
            {stack.map((item) => (
              <div key={item.name}>
                <span></span>
                <strong>{item.name}</strong>
                <small>{item.detail}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="flow-card">
          <div className="flow-heading"><span>INTELLIGENCE FLOW</span><span>LIVE</span></div>
          <div className="flow">
            <div className="flow-node"><i>01</i><div><strong>Operational data</strong><span>Context and activity</span></div></div>
            <div className="flow-line"></div>
            <div className="flow-node featured"><i>02</i><div><strong>AI analysis</strong><span>Recommend next action</span></div></div>
            <div className="flow-line"></div>
            <div className="flow-node"><i>03</i><div><strong>Human approval</strong><span>Review and authorize</span></div></div>
          </div>
        </div>
      </section>

      <section className="demo-section" id="demo">
        <div className="demo-heading">
          <div>
            <p className="eyebrow"><span></span> INTERACTIVE SYSTEM PREVIEW</p>
            <h2>See operations become <em>action.</em></h2>
          </div>
          <span>Sample workspace</span>
        </div>

        <div className="demo-grid">
          <div className="workflow-panel">
            <div className="panel-heading">
              <div><i></i> Active workflows</div>
              <span>Today</span>
            </div>
            {tasks.map((task) => (
              <article className="workflow-row" key={task.id}>
                <div>
                  <span>{task.id}</span>
                  <strong>{task.title}</strong>
                  <small>{task.team}</small>
                </div>
                <div className="progress">
                  <span>{task.progress}%</span>
                  <div><i style={{ width: `${task.progress}%` }}></i></div>
                </div>
              </article>
            ))}
          </div>

          <div className="assistant-panel">
            <div className="assistant-heading">
              <div className="assistant-icon">AI</div>
              <div><strong>Operations assistant</strong><span><i></i> Ready</span></div>
            </div>
            <div className="suggestions">
              <button onClick={() => setPrompt('Show me items needing approval')}>Approval queue</button>
              <button onClick={() => setPrompt('Summarize today’s operations')}>Daily summary</button>
            </div>
            <div className="chat-output" aria-live="polite">
              {isThinking ? <p className="thinking">Analyzing operational context<span>...</span></p> : response && <p>{response}</p>}
            </div>
            <form onSubmit={askAssistant}>
              <input
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="Ask about operations..."
                aria-label="Ask the operations assistant"
              />
              <button type="submit" aria-label="Send question">→</button>
            </form>
          </div>
        </div>
      </section>

      <footer>
        <a className="logo" href="#top">
          <span className="logo-mark">N</span>
          <span>NEXUS<span>OPS</span></span>
        </a>
        <p>AI-powered operations, designed with humans in control.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  )
}

export default App
