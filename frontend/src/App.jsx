import { useEffect, useState } from 'react'
import './App.css'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? ''

function App() {
  const [dashboard, setDashboard] = useState(null)
  const [message, setMessage] = useState('')
  const [chat, setChat] = useState(null)

  const loadDashboard = () => {
    fetch(`${apiBaseUrl}/api/dashboard`)
      .then((response) => response.json())
      .then(setDashboard)
      .catch(() => setDashboard(null))
  }

  useEffect(loadDashboard, [])

  const sendMessage = async (event) => {
    event.preventDefault()
    if (!message.trim()) return
    const response = await fetch(`${apiBaseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    })
    setChat(await response.json())
  }

  const decide = async (id, approved) => {
    await fetch(`${apiBaseUrl}/api/approvals/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ approved }),
    })
    loadDashboard()
  }

  return (
    <main className="app-shell">
      <aside>
        <div className="brand">NEXUS<span>OPS</span></div>
        <nav>
          <a className="active" href="#overview">Overview</a>
          <a href="#operations">Operations</a>
          <a href="#approvals">Approvals</a>
          <a href="#assistant">AI Assistant</a>
        </nav>
      </aside>
      <section className="content">
        <header>
          <div>
            <p className="eyebrow">ENTERPRISE CONTROL CENTER</p>
            <h1>Operations Overview</h1>
          </div>
          <div className="live"><i></i> Systems operational</div>
        </header>

        <div className="metrics" id="overview">
          <article><p>Active operations</p><strong>{dashboard?.activeOperations ?? '--'}</strong><span>Across 3 teams</span></article>
          <article><p>Pending approvals</p><strong>{dashboard?.pendingApprovals ?? '--'}</strong><span>Requires review</span></article>
          <article><p>Platform health</p><strong>{dashboard?.healthScore ?? '--'}%</strong><span>Last 24 hours</span></article>
        </div>

        <div className="grid">
          <section className="panel" id="operations">
            <div className="panel-heading"><h2>Active workflows</h2><button onClick={loadDashboard}>Refresh</button></div>
            {dashboard?.tasks?.map((task) => (
              <article className="task" key={task.id}>
                <div><span>{task.id}</span><h3>{task.name}</h3><p>{task.owner}</p></div>
                <div className="progress"><b>{task.progress}%</b><div><i style={{ width: `${task.progress}%` }}></i></div></div>
              </article>
            ))}
          </section>

          <section className="panel" id="approvals">
            <div className="panel-heading"><h2>Approval queue</h2><span>{dashboard?.pendingApprovals ?? 0} pending</span></div>
            {dashboard?.approvals?.map((approval) => (
              <article className="approval" key={approval.id}>
                <div><span>{approval.id}</span><h3>{approval.title}</h3><p>{approval.action}</p></div>
                {approval.status === 'PENDING' ? (
                  <div className="actions">
                    <button className="reject" onClick={() => decide(approval.id, false)}>Reject</button>
                    <button className="approve" onClick={() => decide(approval.id, true)}>Approve</button>
                  </div>
                ) : <span className={`status ${approval.status.toLowerCase()}`}>{approval.status}</span>}
              </article>
            ))}
          </section>
        </div>

        <section className="panel assistant" id="assistant">
          <div className="panel-heading"><h2>AI Operations Assistant</h2><span>Context-aware</span></div>
          {chat && <div className="answer"><strong>Assistant</strong><p>{chat.answer}</p></div>}
          <form onSubmit={sendMessage}>
            <input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask about operations, approvals, or system status..." />
            <button type="submit">Send</button>
          </form>
        </section>
      </section>
    </main>
  )
}

export default App
