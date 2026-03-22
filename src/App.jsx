const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export default function App() {
  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Plenz</p>
        <h1>Frontend op Vite, productie via NGINX.</h1>
        <p className="intro">
          Deze basis houdt development snel en de deployment simpel.
        </p>
        <div className="panel">
          <span className="label">API endpoint</span>
          <code>{apiBaseUrl}</code>
        </div>
      </section>
    </main>
  )
}
