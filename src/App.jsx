import { useEffect, useState } from 'react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'\;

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
      setInstance('API Unreachable');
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
      setStatusMsg('Inquiry submitted & Azure notification triggered!');
      fetchTasks();
    } catch (err) {
      setStatusMsg('Failed to send inquiry.');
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
    <div className="container">
      <header className="hero">
        <div className="badge">Served by Node: <strong>{instance}</strong></div>
        <h1>Abdullah Chaudhary</h1>
        <p className="subtitle">Cloud & DevOps Engineer | Azure Infrastructure & Full-Stack Systems</p>
        <div className="skills">
          <span>Microsoft Azure</span>
          <span>Docker</span>
          <span>VM Scale Sets</span>
          <span>CI/CD Pipelines</span>
          <span>Node.js & React</span>
        </div>
      </header>

      <main className="grid">
        <section className="card">
          <h2>Send a Project Inquiry</h2>
          <p className="hint">Submitting triggers PostgreSQL persistence & Azure Function webhook alerts.</p>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Your Email (e.g. client@company.com)"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
            />
            <textarea
              rows="3"
              placeholder="Project details or task description..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Inquiry'}
            </button>
          </form>
          {statusMsg && <p className="toast">{statusMsg}</p>}
        </section>

        <section className="card">
          <div className="card-header">
            <h2>Live Inquiries & Task Board ({tasks.length})</h2>
            <button className="refresh-btn" onClick={fetchTasks}>Refresh Node</button>
          </div>
          {tasks.length === 0 ? (
            <p className="hint">No inquiries yet. Submit one on the left!</p>
          ) : (
            <ul className="task-list">
              {tasks.map((t) => (
                <li key={t.id} className={t.completed ? 'done' : ''}>
                  <div className="task-info">
                    <strong>{t.sender_name}</strong> <span className="email">({t.sender_email})</span>
                    <p>{t.title}</p>
                  </div>
                  <div className="actions">
                    <button onClick={() => toggleComplete(t.id)}>
                      {t.completed ? 'Undo' : 'Mark Done'}
                    </button>
                    <button className="danger" onClick={() => deleteTask(t.id)}>
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
