# ARFlow — AI-Powered AR Experience Builder

> **Formerly XAIP** — Rebranded to reflect the broader vision: an open-source, AI-powered WebAR platform where businesses create interactive AR experiences from a web dashboard.

## Vision

ARFlow transforms physical touchpoints into interactive holographic experiences. No coding required.

**Upload:**
- Logo, brand colors, marker artwork
- 3D models, videos, product images
- Contact details, social links, call-to-action buttons
- Custom animations and content modules

**Generate:**
- QR codes for any physical surface
- WebAR experiences (no app install)
- Analytics dashboards
- Shareable links

**Use Cases:**
- Business cards
- Conference badges & employee apparel
- Product packaging & grain silo signage
- Vehicle branding & construction site boards
- Posters, brochures, exhibition stands
- T-shirts, hoodies, caps, stickers
- Pull-up banners, laptop skins, mousepads, notebooks

## Tech Stack
- **Frontend:** React + TypeScript + Vite + Three.js + React Three Fiber + MindAR + GSAP
- **Backend:** FastAPI + PostgreSQL + Redis
- **Storage:** S3-compatible
- **Auth:** Auth.js (JWT)
- **Hosting:** Docker + Cloudflare

## Multi-Tenant Architecture
Each company gets:
- Isolated workspace with unique subdomain
- Custom branding (colors, logo, fonts)
- Own markers, content, and analytics
- Role-based access (admin, editor, viewer)

## Project Status: INIT

## Quick Start
```bash
cd arflow
docker compose up -d
```

## Live URL
- WebAR: https://arflow.io
- Admin: https://admin.arflow.io

---
*Last Updated: 2026-07-01*
