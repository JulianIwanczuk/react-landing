function App() {
  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <h1>Deploy Fast</h1>
        <p className="subtitle">
          Ship production-ready apps in minutes, not months.
          Modern tooling, zero config, instant deploys.
        </p>
      </section>

      {/* Features */}
      <section className="features">
        {[
          {
            icon: '🚀',
            title: 'Instant Deploys',
            desc: 'Push to git and your app is live in seconds with automatic builds and edge caching.',
          },
          {
            icon: '🔒',
            title: 'Secure by Default',
            desc: 'TLS everywhere, environment secrets management, and built-in DDoS protection.',
          },
          {
            icon: '📊',
            title: 'Real-time Analytics',
            desc: 'Monitor performance, errors, and usage with a dashboard that updates in real time.',
          },
        ].map((f) => (
          <div className="card" key={f.title}>
            <span className="card-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to launch?</h2>
        <p>Start building for free. No credit card required.</p>
        <button className="cta-btn" onClick={() => alert('Get started clicked!')}>
          Get Started
        </button>
      </section>
    </div>
  )
}

export default App
