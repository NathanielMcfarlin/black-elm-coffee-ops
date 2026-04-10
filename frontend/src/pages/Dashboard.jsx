export default function Dashboard({ stats, facts, onNavigate }) {
  return (
    <div className="dashboard-stack">
      <section className="dashboard-grid">
        {stats.map((item) => (
          <article key={item.label} className="stat-card">
            <div className="stat-card-top">
              <span>{item.label}</span>
              <span className="stat-dot" />
            </div>
            <h3>{item.value}</h3>
            <p>{item.accent}</p>
          </article>
        ))}
      </section>

      <section className="dashboard-lower-grid">
        <article className="insight-card feature-card">
          <div className="section-copy">
            <span className="section-kicker">Today’s focus</span>
            <h2>Run Black Elm like a polished brand.</h2>
            <p>
              Keep inquiries moving, menu data current, and location details easy to update from desktop or mobile.
            </p>
          </div>
          <div className="quick-actions">
            <button onClick={() => onNavigate('event-inquiries')}>Open event inquiries</button>
            <button className="secondary-button" onClick={() => onNavigate('wholesale-leads')}>Review wholesale leads</button>
          </div>
        </article>

        <article className="insight-card info-card">
          <span className="section-kicker">Business snapshot</span>
          <div className="facts-list">
            {facts.map((fact) => (
              <div key={fact.label} className="fact-row compact">
                <span>{fact.label}</span>
                <strong>{fact.value}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  )
}
