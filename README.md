# XAIP - XEQT AR Identity Platform

## Overview
WebAR application that transforms physical business cards, apparel, and merchandise into interactive holographic experiences.

## Tech Stack
- **Frontend:** React + TypeScript + Vite + Three.js + React Three Fiber + MindAR + GSAP
- **Backend:** Node.js + FastAPI
- **Database:** PostgreSQL
- **Storage:** S3-compatible
- **Auth:** Auth.js
- **Hosting:** Docker + Cloudflare

## Project Structure
```
xaip/
├── apps/
│   ├── web/          # WebAR experience (React + Vite + Three.js)
│   ├── admin/        # Admin portal (React + Vite)
│   └── api/          # Backend API (FastAPI + Node.js)
├── packages/
│   ├── ui/           # Shared UI components
│   ├── types/        # Shared TypeScript types
│   └── 3d/           # 3D assets pipeline
├── docs/             # Architecture & design docs
├── infra/            # Docker, CI/CD, K8s configs
└── assets/           # 3D models, markers, brand assets
```

## Status: INIT

## Quick Start
```bash
cd xaip
docker compose up -d  # Start all services
```

## Live URL
- WebAR: https://ar.xeqt.co.za
- Admin: https://ar-admin.xeqt.co.za

---
*Last Updated: 2026-07-01*
