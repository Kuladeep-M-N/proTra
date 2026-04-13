import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <header className="hero">
        <div className="badge">v1.0.0 Beta</div>
        <h1 className="display-text">Progress Tracker</h1>
        <p className="muted">
          A premium performance tracking dashboard built with React, Vite, and custom design tokens.
        </p>
        <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginTop: 'var(--spacing-lg)' }}>
          <button className="btn-primary" onClick={() => setCount(c => c + 1)}>
            Increment Progress ({count})
          </button>
          <button className="btn-secondary">View Documentation</button>
        </div>
      </header>

      <main className="grid">
        <section className="card">
          <h3>Real-time Analytics</h3>
          <p>Monitor your performance metrics with sub-second latency and beautiful visualizations.</p>
          <small>Powered by Satoshi Regular 400</small>
        </section>

        <section className="card">
          <h3>Custom Tokens</h3>
          <p>Fully themeable interface using CSS custom properties and responsive typography.</p>
          <small>Font: Clash Display 700</small>
        </section>

        <section className="card">
          <h3>Responsive Design</h3>
          <p>Seamless experience across all devices using advanced fluid typography with clamp().</p>
          <small>Spacing: 64px (3xl)</small>
        </section>
      </main>

      <footer style={{ marginTop: 'auto', textAlign: 'center', padding: 'var(--spacing-xl)' }}>
        <p className="muted" style={{ fontSize: 'var(--font-small)' }}>
          &copy; 2026 Progress Tracker. Built with precision.
        </p>
      </footer>
    </div>
  )
}

export default App
