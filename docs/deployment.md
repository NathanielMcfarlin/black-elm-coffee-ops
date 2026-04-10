# Phase 8 — Deployment Prep

## Backend
- Set `DEBUG=False`
- Replace dev secret key
- Configure production MySQL credentials
- Set allowed hosts
- Serve Django behind Gunicorn + Nginx

## Frontend
- Run `npm run build`
- Serve `dist/` via Nginx or static hosting
- Point API base URL to production backend

## Final push
```bash
git add .
git commit -m "Prepare Black Elm Coffee Ops for deployment"
git push
```
