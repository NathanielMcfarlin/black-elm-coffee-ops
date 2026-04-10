export default function NavTabs({ active, onChange, meta }) {
  const tabs = ['dashboard', 'locations', 'menu-items', 'event-inquiries', 'wholesale-leads']

  return (
    <nav className="tabs" aria-label="Primary navigation">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={active === tab ? 'tab active' : 'tab'}
          onClick={() => onChange(tab)}
        >
          <span className="tab-icon">{meta?.[tab]?.icon}</span>
          <span>{meta?.[tab]?.label || tab}</span>
        </button>
      ))}
    </nav>
  )
}
