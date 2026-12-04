import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [dashboard, setDashboard] = useState(null)
  const [message, setMessage] = useState('')
  const [chat, setChat] = useState(null)
  const [session, setSession] = useState(null)
  const [loginFields, setLoginFields] = useState({ username: 'admin', password: '' })
  const [loginError, setLoginError] = useState('')
  const [apiError, setApiError] = useState('')

  const loadSession = async () => {
    const response = await fetch('/api/session')
    if (!response.ok) throw new Error('Unable to check your sign-in status.')
    const currentSession = await response.json()
    setSession(currentSession)
    if (currentSession.authenticated) await loadDashboard()
  }

  const loadDashboard = async () => {
    try {
      const response = await fetch('/api/dashboard')
      if (response.status === 401) {
        setSession((current) => current && { ...current, authenticated: false })
        return
      }
      if (!response.ok) throw new Error('Could not load operations.')
      setDashboard(await response.json())
      setApiError('')
    } catch (error) {
      setApiError(error.message)
    }
  }

  useEffect(() => {
    let cancelled = false
    fetch('/api/session')
      .then((response) => {
        if (!response.ok) throw new Error('Unable to check your sign-in status.')
        return response.json()
      })
      .then((currentSession) => {
        if (cancelled) return
        setSession(currentSession)
        if (currentSession.authenticated) void loadDashboard()
      })
      .catch((error) => {
        if (cancelled) return
        setSession({ authenticated: false, username: null, csrfToken: '' })
        setApiError(error.message)
      })
    return () => { cancelled = true }
  }, [])

  const login = async (event) => {
    event.preventDefault()
    setLoginError('')
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-XSRF-TOKEN': session?.csrfToken ?? '',
      },
      body: new URLSearchParams(loginFields),
    })
    if (!response.ok) {
      setLoginError(response.status === 401 ? 'Incorrect username or password.' : 'Sign-in failed. Try again.')
      return
    }
    setLoginFields((current) => ({ ...current, password: '' }))
    await loadSession()
  }

  const logout = async () => {
    const response = await fetch('/api/logout', {
      method: 'POST',
      headers: { 'X-XSRF-TOKEN': session?.csrfToken ?? '' },
    })
    if (!response.ok) {
      setApiError('Could not sign out. Refresh and try again.')
      return
    }
    setDashboard(null)
    await loadSession()
  }

  const sendMessage = async (event) => {
    event.preventDefault()
    if (!message.trim()) return
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-XSRF-TOKEN': session?.csrfToken ?? '',
      },
      body: JSON.stringify({ message }),
    })
    if (!response.ok) {
      setApiError('Could not send your message. Please try again.')
      return
    }
    setChat(await response.json())
  }

  const decide = async (id, approved) => {
    const response = await fetch(`/api/approvals/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-XSRF-TOKEN': session?.csrfToken ?? '',
      },
      body: JSON.stringify({ approved }),
    })
    if (!response.ok) {
      setApiError('Could not update the approval. Refresh and try again.')
      return
    }
    await loadDashboard()
  }

  if (!session) {
    return <main className="login-shell"><section className="login-card">Connecting securely…</section></main>
  }

  if (!session.authenticated) {
    return (
      <main className="login-shell">
        <section className="login-card">
          <div className="brand">NEXUS<span>OPS</span></div>
          <p className="eyebrow">SECURE OPERATIONS PORTAL</p>
          <h1>Sign in</h1>
          <form onSubmit={login}>
            <label htmlFor="username">Username</label>
            <input id="username" autoComplete="username" value={loginFields.username}
              onChange={(event) => setLoginFields({ ...loginFields, username: event.target.value })} required />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="current-password" value={loginFields.password}
              onChange={(event) => setLoginFields({ ...loginFields, password: event.target.value })} required />
            {loginError && <p className="form-error" role="alert">{loginError}</p>}
            {apiError && <p className="form-error" role="alert">{apiError}</p>}
            <button type="submit">Sign in</button>
          </form>
        </section>
      </main>
    )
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
          <div className="header-actions">
            <div className="live"><i></i> Systems operational</div>
            <button className="logout" onClick={logout}>Sign out</button>
          </div>
        </header>

        {apiError && <p className="api-error" role="alert">{apiError}</p>}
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
