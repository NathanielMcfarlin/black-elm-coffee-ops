# Phase 2 — System Design

## MySQL schema
### locations
- id
- name
- address
- city
- state
- zip_code
- phone
- email
- hours
- notes
- created_at
- updated_at

### menu_items
- id
- name
- category
- description
- price
- available
- contact_email
- contact_phone
- created_at
- updated_at

### event_inquiries
- id
- contact_name
- email
- phone
- event_date
- event_type
- guest_count
- location_details
- notes
- status
- created_at
- updated_at

### wholesale_leads
- id
- business_name
- contact_name
- email
- phone
- interest_type
- notes
- status
- created_at
- updated_at

## API endpoints
- `/api/locations/` — full CRUD
- `/api/menu-items/` — full CRUD
- `/api/event-inquiries/` — full CRUD
- `/api/wholesale-leads/` — full CRUD

## React structure
- Dashboard
- Locations page
- Menu Items page
- Event Inquiries page
- Wholesale Leads page
- Shared CRUD table/form components
