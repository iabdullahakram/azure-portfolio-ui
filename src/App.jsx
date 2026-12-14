import { useEffect, useState } from 'react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/';

// Custom geometric SVG icons (bespoke thin-stroke editorial style)
const Icons = {
  ServerNode: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="7" rx="2" />
      <rect x="2" y="14" width="20" height="7" rx="2" />
      <path d="M6 6.5h.01M6 17.5h.01M10 6.5h6M10 17.5h6" />
    </svg>
  ),
  SendArrow: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M17 7H8M17 7V16" />
    </svg>
  ),
  CheckCircle: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </svg>
  ),
  TrashBin: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
    </svg>
  ),
  RefreshSpin: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" />
    </svg>
  ),
  CloudMesh: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
      <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
    </svg>
  ),
  SparkPulse: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
    </svg>
  ),
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [instance, setInstance] = useState('Connecting...');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API_URL}/api/tasks`);
      const data = await res.json();
      setTasks(data.tasks || []);
      if (data.instance) setInstance(data.instance);
    } catch (err) {
      setInstance('Offline');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    setStatusMsg('');
    try {
      const res = await fetch(`${API_URL}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          sender_name: senderName || 'Portfolio Visitor',
          sender_email: senderEmail || 'Not provided',
        }),
      });
      const data = await res.json();
      if (data.instance) setInstance(data.instance);
      setTitle('');
      setSenderName('');
      setSenderEmail('');
      setStatusMsg('Inquiry logged in PostgreSQL & webhook dispatched.');
      fetchTasks();
    } catch (err) {
      setStatusMsg('Unable to reach API endpoint.');
    } finally {
      setLoading(false);
    }
  };

  const toggleComplete = async (id) => {
    const res = await fetch(`${API_URL}/api/tasks/${id}`, { method: 'PATCH' });
    const data = await res.json();
    if (data.instance) setInstance(data.instance);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    const res = await fetch(`${API_URL}/api/tasks/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.instance) setInstance(data.instance);
    fetchTasks();
  };

  return (
    <div className="page-wrapper">
      <nav className="topbar">
        <div className="brand">
          <span className="brand-icon"><Icons.CloudMesh /></span>
          <span>abdullahchaudhary<strong>.me</strong></span>
        </div>
        <div className="node-pill" title="Active Azure VM Scale Set Instance">
          <span className="pulse-dot" />
          <Icons.ServerNode />
          <span>Node: <code>{instance}</code></span>
        </div>
      </nav>

      <div className="container">
        <header className="hero">
          <div className="eyebrow">
            <Icons.SparkPulse />
            <span>Cloud &amp; DevOps Engineering Portfolio</span>
          </div>
          <h1>Abdullah Chaudhary</h1>
          <p className="subtitle">
            Architecting resilient multi-tier cloud infrastructure, automated CI/CD pipelines, and containerized microservices on Microsoft Azure.
          </p>
          <div className="stack-pills">
            <span>Azure VM Scale Sets</span>
            <span>Load Balancer &amp; VNet</span>
            <span>Docker &amp; PostgreSQL</span>
            <span>GitHub Actions</span>
            <span>Serverless Functions</span>
          </div>
        </header>

        <main className="workspace-grid">
          <section className="panel form-panel">
            <div className="panel-head">
              <h2>Start a Conversation</h2>
              <p>Send a project inquiry or task—triggers real-time persistence and serverless notification hooks.</p>
            </div>

            <form onSubmit={handleSubmit} className="inquiry-form">
              <div className="field-row">
                <label>
                  <span>Full Name</span>
                  <input
                    type="text"
                    placeholder="e.g. Sarah Jenkins"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                  />
                </label>
                <label>
                  <span>Email Address</span>
                  <input
                    type="email"
                    placeholder="sarah@company.io"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                  />
                </label>
              </div>

              <label>
                <span>Project Scope or Task</span>
                <textarea
                  rows="4"
                  placeholder="Describe your cloud architecture needs, DevOps consultation, or task item..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </label>

              <button type="submit" className="primary-btn" disabled={loading}>
                <span>{loading ? 'Dispatching...' : 'Submit Inquiry'}</span>
                <Icons.SendArrow />
              </button>
            </form>

            {statusMsg && (
              <div className="status-banner">
                <Icons.CheckCircle />
                <span>{statusMsg}</span>
              </div>
            )}
          </section>

          <section className="panel feed-panel">
            <div className="feed-header">
              <div>
                <h2>Live Lead &amp; Task Queue</h2>
                <p>{tasks.length} {tasks.length === 1 ? 'record' : 'records'} persisted in PostgreSQL</p>
              </div>
              <button type="button" className="ghost-btn" onClick={fetchTasks}>
                <Icons.RefreshSpin />
                <span>Ping Node</span>
              </button>
            </div>

            {tasks.length === 0 ? (
              <div className="empty-state">
                <p>No active inquiries in the queue yet. Submit a message on the left to test the pipeline.</p>
              </div>
            ) : (
              <ul className="record-list">
                {tasks.map((t) => (
                  <li key={t.id} className={`record-card ${t.completed ? 'is-done' : ''}`}>
                    <div className="record-body">
                      <div className="record-meta">
                        <span className="sender">{t.sender_name}</span>
                        <span className="dot">•</span>
                        <span className="email">{t.sender_email}</span>
                        <span className={`state-tag ${t.completed ? 'reviewed' : 'pending'}`}>
                          {t.completed ? 'Reviewed' : 'Active'}
                        </span>
                      </div>
                      <p className="record-text">{t.title}</p>
                    </div>
                    <div className="record-actions">
                      <button
                        type="button"
                        className="icon-action check"
                        onClick={() => toggleComplete(t.id)}
                        title={t.completed ? 'Reopen' : 'Mark Reviewed'}
                      >
                        <Icons.CheckCircle />
                        <span>{t.completed ? 'Undo' : 'Done'}</span>
                      </button>
                      <button
                        type="button"
                        className="icon-action delete"
                        onClick={() => deleteTask(t.id)}
                        title="Delete record"
                      >
                        <Icons.TrashBin />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
