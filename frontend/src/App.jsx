import { useEffect, useState } from 'react'
import { api } from './api/client'
import NavTabs from './components/NavTabs'
import Dashboard from './pages/Dashboard'
import EntityPage from './pages/EntityPage'

const tabMeta = {
  dashboard: { label: 'Dashboard', icon: '☕' },
  locations: { label: 'Locations', icon: '📍' },
  'menu-items': { label: 'Menu Items', icon: '🥐' },
  'event-inquiries': { label: 'Event Inquiries', icon: '🎪' },
  'wholesale-leads': { label: 'Wholesale Leads', icon: '📦' },
}

const configs = {
  locations: {
    title: 'Locations',
    endpoint: 'locations',
    description: 'Manage store details, contact info, hours, and operational notes for each café location.',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'address', label: 'Address' },
      { key: 'phone', label: 'Phone' },
      { key: 'email', label: 'Email' },
    ],
    fields: [
      { name: 'name', label: 'Name', placeholder: 'Hendersonville' },
      { name: 'address', label: 'Address', placeholder: '251 West Main Street' },
      { name: 'city', label: 'City', placeholder: 'Hendersonville' },
      { name: 'state', label: 'State', placeholder: 'TN' },
      { name: 'zip_code', label: 'ZIP Code', placeholder: '37075' },
      { name: 'phone', label: 'Phone', type: 'tel', placeholder: '(615) 912-0314' },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'info@blackelm.coffee' },
      { name: 'hours', label: 'Hours', placeholder: 'Mon-Sat 6:30 AM - 6:00 PM, Sun 12:00 PM - 6:00 PM' },
      { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Parking, accessibility, local notes...' },
    ],
  },
  'menu-items': {
    title: 'Menu Items',
    endpoint: 'menu-items',
    description: 'Track drink, pastry, and food offerings with pricing, category tags, and availability.',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'category', label: 'Category' },
      { key: 'price', label: 'Price' },
      { key: 'available', label: 'Available' },
    ],
    fields: [
      { name: 'name', label: 'Name', placeholder: 'Cubano' },
      { name: 'category', label: 'Category', placeholder: 'Signature Drink' },
      { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Flavor notes, ingredients, and upsell context...' },
      { name: 'price', label: 'Price', type: 'number', placeholder: '5.75' },
      { name: 'available', label: 'Available', type: 'checkbox', defaultValue: true },
      { name: 'contact_email', label: 'Contact Email', type: 'email', placeholder: 'info@blackelm.coffee' },
      { name: 'contact_phone', label: 'Contact Phone', type: 'tel', placeholder: '(615) 912-0314' },
    ],
  },
  'event-inquiries': {
    title: 'Event Inquiries',
    endpoint: 'event-inquiries',
    description: 'Handle mobile coffee cart requests, follow-ups, quotes, and booking status.',
    columns: [
      { key: 'contact_name', label: 'Contact Name' },
      { key: 'event_type', label: 'Event Type' },
      { key: 'event_date', label: 'Event Date' },
      { key: 'status', label: 'Status' },
    ],
    fields: [
      { name: 'contact_name', label: 'Contact Name', placeholder: 'Jamie Carter' },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'jamie@example.com' },
      { name: 'phone', label: 'Phone', type: 'tel', placeholder: '(615) 555-0136' },
      { name: 'event_date', label: 'Event Date', type: 'date' },
      { name: 'event_type', label: 'Event Type', placeholder: 'Wedding, corporate pop-up, private party...' },
      { name: 'guest_count', label: 'Guest Count', type: 'number', placeholder: '80' },
      { name: 'location_details', label: 'Location Details', placeholder: 'Event venue or neighborhood' },
      { name: 'status', label: 'Status', placeholder: 'new' },
      { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Needs espresso cart, power access, early setup...' },
    ],
  },
  'wholesale-leads': {
    title: 'Wholesale Leads',
    endpoint: 'wholesale-leads',
    description: 'Manage cafés, offices, and retailers interested in beans, recurring supply, or partnership.',
    columns: [
      { key: 'business_name', label: 'Business Name' },
      { key: 'contact_name', label: 'Contact Name' },
      { key: 'email', label: 'Email' },
      { key: 'status', label: 'Status' },
    ],
    fields: [
      { name: 'business_name', label: 'Business Name', placeholder: 'Creekside Offices' },
      { name: 'contact_name', label: 'Contact Name', placeholder: 'Taylor Brooks' },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'taylor@creekside.com' },
      { name: 'phone', label: 'Phone', type: 'tel', placeholder: '(615) 555-0198' },
      { name: 'interest_type', label: 'Interest Type', placeholder: 'Retail beans, office coffee, café supply...' },
      { name: 'status', label: 'Status', placeholder: 'new' },
      { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Volume estimates, tasting requested, next follow-up...' },
    ],
  },
}

const businessFacts = [
  { label: 'Main Location', value: '251 West Main Street, Hendersonville, TN' },
  { label: 'Contact', value: '615-912-0314 • info@blackelm.coffee' },
  { label: 'Hours', value: 'Mon-Sat 6:30 AM - 6:00 PM • Sun 12:00 PM - 6:00 PM' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [stats, setStats] = useState([
    { label: 'Locations', value: 0, accent: 'Locations online' },
    { label: 'Menu Items', value: 0, accent: 'Current offerings' },
    { label: 'Event Inquiries', value: 0, accent: 'Coffee cart demand' },
    { label: 'Wholesale Leads', value: 0, accent: 'Growth pipeline' },
  ])

  useEffect(() => {
    const loadStats = async () => {
      const endpoints = ['locations', 'menu-items', 'event-inquiries', 'wholesale-leads']
      const results = await Promise.all(endpoints.map((endpoint) => api.get(`/${endpoint}/`)))
      setStats(results.map((result, index) => ({
        label: ['Locations', 'Menu Items', 'Event Inquiries', 'Wholesale Leads'][index],
        value: result.data.length,
        accent: ['Locations online', 'Current offerings', 'Coffee cart demand', 'Growth pipeline'][index],
      })))
    }
    loadStats().catch(() => undefined)
  }, [activeTab])

  const activeMeta = tabMeta[activeTab]

  return (
    <div className="app-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Black Elm Coffee • Hendersonville Operations</span>
          <h1>Clean, modern ops built for a coffee brand — not a spreadsheet graveyard.</h1>
          <p>
            Manage store info, menu visibility, mobile event leads, and wholesale follow-up in one responsive dashboard
            with a warmer brand feel and cleaner day-to-day workflows.
          </p>
          <div className="hero-actions">
            <button onClick={() => setActiveTab('event-inquiries')}>View Event Pipeline</button>
            <button className="secondary-button" onClick={() => setActiveTab('menu-items')}>Browse Menu Items</button>
          </div>
        </div>
        <aside className="hero-card">
          <div className="hero-card-top">
            <span className="hero-badge">{activeMeta.icon} {activeMeta.label}</span>
            <span className="hero-badge subtle">Mobile-friendly</span>
          </div>
          <div className="hero-facts">
            {businessFacts.map((fact) => (
              <div key={fact.label} className="fact-row">
                <span>{fact.label}</span>
                <strong>{fact.value}</strong>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <NavTabs active={activeTab} onChange={setActiveTab} meta={tabMeta} />

      {activeTab === 'dashboard' ? (
        <Dashboard
          stats={stats}
          facts={businessFacts}
          onNavigate={setActiveTab}
        />
      ) : (
        <EntityPage {...configs[activeTab]} />
      )}
    </div>
  )
}
