# Black Elm Coffee Ops

A business-specific full-stack app for Black Elm Coffee in Hendersonville, TN using React, Django REST Framework, and MySQL.

## Extracted business info
- **Business:** Black Elm Coffee
- **Primary location focus:** Hendersonville, TN
- **Website:** https://blackelm.coffee/
- **Address:** 251 West Main Street, Hendersonville, TN 37075
- **Phone:** 615-912-0314
- **Email:** info@blackelm.coffee
- **Hours:** Mon-Sat 6:30 AM - 6:00 PM, Sun 12:00 PM - 6:00 PM
- **Services:** specialty coffee, in-house roasting, pastries, sandwiches, mobile coffee cart events

## App purpose
Manage Black Elm's store locations, menu items, coffee cart event inquiries, and wholesale/business leads in one dashboard.

## Core entities
- Location
- MenuItem
- EventInquiry
- WholesaleLead

## User roles
- Admin: full CRUD access
- Staff: manage day-to-day records and follow-ups

## Quick start
### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```
