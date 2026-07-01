# XAIP System Architecture

> **Version:** 1.0  
> **Last Updated:** 2026-07-01  
> **Status:** Draft — Core Platform Design

---

## 1. System Overview

XAIP (XR AI Platform) is a **WebAR-powered business card and promotional material platform** that transforms traditional printed collateral into interactive, immersive digital experiences using marker-based Augmented Reality.

Users scan a QR code or NFC tag on a physical business card, which launches a WebAR experience in their mobile browser — no app installation required. The experience overlays digital content (3D models, videos, social links, contact forms) onto the physical card using computer vision marker tracking.

### Key Capabilities
- **QR/NFC-triggered WebAR experiences**
- **Marker-based AR content overlay** (MindAR + Three.js)
- **Dynamic content management** via admin dashboard
- **Real-time analytics** on card scans, engagement, and conversions
- **Multi-tenant SaaS** — agencies can manage multiple clients
- **White-label ready** for enterprise deployments

---

## 2. High-Level Architecture Diagram

```mermaid
graph TB
    subgraph "User Devices"
        MOBILE[Mobile Browser<br/>Chrome / Safari / Samsung]
        DESKTOP[Admin Dashboard<br/>Desktop Browser]
    end

    subgraph "Edge / CDN"
        CF_PAGES[Cloudflare Pages<br/>Static Assets + SPA]
        CF_CDN[Cloudflare CDN<br/>Images / Videos / 3D Models]
        CF_WORKERS[Cloudflare Workers<br/>Edge Functions]
    end

    subgraph "Application Layer"
        NEXT[Next.js App Router<br/>SSR + API Routes]
        subgraph "Core Services"
            AUTH[Authentication<br/>JWT + Session]
            CMS[Content Management<br/>Cards / Campaigns / Media]
            AR_ENGINE[AR Engine<br/>Marker Gen + Content Binding]
            ANALYTICS[Analytics Engine<br/>Event Tracking + Reports]
        end
    end

    subgraph "Data Layer"
        PG[(PostgreSQL<br/>Relational Data)]
        REDIS[(Redis<br/>Sessions + Cache)]
        S3[(S3-Compatible Storage<br/>Media Assets)]
    end

    MOBILE -->|"Scan QR / NFC"| CF_PAGES
    MOBILE -->|"Load AR Assets"| CF_CDN
    DESKTOP -->|"Admin / Dashboard"| CF_PAGES
    
    CF_PAGES -->|"API Requests"| NEXT
    CF_WORKERS -->|"Edge Auth / Rate Limit"| NEXT
    
    NEXT --> AUTH
    NEXT --> CMS
    NEXT --> AR_ENGINE
    NEXT --> ANALYTICS
    
    AUTH --> REDIS
    CMS --> PG
    AR_ENGINE --> PG
    AR_ENGINE --> S3
    ANALYTICS --> PG
    
    NEXT -->|"Signed URLs"| S3
    CF_CDN -->|"Origin Pull"| S3
```

---

## 3. Component Breakdown

### 3.1 Frontend Layer

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Admin Dashboard** | Next.js 14 (App Router) + React + TypeScript | Content management, analytics, user admin |
| **WebAR Experience** | Vanilla JS + MindAR + Three.js | In-browser AR rendering, marker detection |
| **Public Card Pages** | Next.js SSR | SEO-friendly landing pages for each card/campaign |
| **Design System** | Tailwind CSS + shadcn/ui | Consistent UI across all surfaces |

**Key Frontend Decisions:**
- **App Router for admin/dashboard** — Server Components reduce client JS bundle
- **Separate lightweight AR entry page** — Minimal dependencies for fast mobile load
- **Three.js over model-viewer** — Full control over AR scene composition, custom shaders for glow/glass effects

---

### 3.2 Backend Layer

| Service | Technology | Responsibility |
|---------|-----------|----------------|
| **API Server** | Next.js API Routes + Server Actions | RESTful API, form handling, SSR data fetching |
| **Authentication** | jose (JWT) + bcryptjs | Stateless auth, role-based access control |
| **Content Service** | Drizzle ORM + PostgreSQL | Card CRUD, campaign management, media metadata |
| **AR Engine** | Sharp (image processing) + custom logic | Marker generation, content-to-marker binding |
| **Analytics Service** | Event pipeline → PostgreSQL | Track scans, interactions, conversions, time-on-card |
| **File Service** | S3-compatible (MinIO / Cloudflare R2) | Media asset storage, signed URL generation |

**Key Backend Decisions:**
- **Next.js monolith** — Simpler than microservices at this stage, easy to split later
- **Drizzle ORM** — Type-safe, lightweight, great DX
- **Server Actions for mutations** — Reduced API boilerplate, progressive enhancement

---

### 3.3 Database Layer

| Store | Technology | Use Case |
|-------|-----------|----------|
| **Primary Database** | PostgreSQL 15+ | All relational data (users, cards, campaigns, analytics) |
| **Session Cache** | Redis | JWT blacklisting, rate limiting, ephemeral session data |
| **Media Storage** | S3-compatible | Images, videos, 3D models (GLB/GLTF), marker images |

---

### 3.4 AR Engine

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **Marker Generator** | Sharp (Node.js) + custom algorithm | Generate MindAR-compatible markers from card designs |
| **Tracker** | MindAR | Client-side marker detection and tracking |
| **Renderer** | Three.js | 3D scene composition, video textures, particle effects |
| **Scene Builder** | Custom JSON schema → Three.js | Declarative content definition (position, type, asset) |

---

## 4. Data Flow

### 4.1 Primary Flow: QR Scan → AR Experience

```mermaid
sequenceDiagram
    actor U as Mobile User
    participant QR as QR Code / NFC
    participant CF as Cloudflare Pages
    participant AR as WebAR Page (MindAR)
    participant API as Next.js API
    participant S3 as S3 Storage
    participant DB as PostgreSQL

    U->>QR: Scan QR on business card
    QR->>CF: Navigate to https://xaip.io/c/{cardId}
    CF->>API: GET /api/cards/{cardId}
    API->>DB: Fetch card + campaign + content
    DB-->>API: Card data + content manifest
    API-->>CF: Return card JSON
    CF->>U: Render landing page
    U->>CF: Tap "View in AR"
    CF->>AR: Load WebAR experience
    AR->>API: GET /api/cards/{cardId}/ar-config
    API->>DB: Fetch AR scene config
    API->>S3: Generate signed URLs for assets
    S3-->>API: Signed URLs
    API-->>AR: AR config + asset URLs
    AR->>S3: Download marker image + 3D assets
    S3-->>AR: Assets loaded
    AR->>U: Start camera, detect marker
    U->>AR: Point camera at card
    AR->>AR: Marker detected → Render 3D content
    AR->>API: POST /api/analytics/track (scan event)
    API->>DB: Record engagement
    U->>AR: Tap on 3D button (e.g., "Contact Me")
    AR->>API: POST /api/analytics/track (conversion event)
    API->>DB: Record conversion
```

### 4.2 Admin Flow: Create Card → Publish

```mermaid
sequenceDiagram
    actor A as Admin / Agency
    participant DASH as Admin Dashboard
    participant API as Next.js API
    participant AR_ENG as AR Engine
    participant S3 as S3 Storage
    participant DB as PostgreSQL

    A->>DASH: Create new card
    DASH->>API: POST /api/cards
    API->>DB: Insert card record
    DB-->>API: card_id
    A->>DASH: Upload card design image
    DASH->>API: POST /api/media/upload
    API->>S3: Store image
    S3-->>API: URL
    API->>DB: Save media asset
    A->>DASH: Add AR content (3D model, video, links)
    DASH->>API: PATCH /api/cards/{id}/content
    API->>AR_ENG: Generate marker from card image
    AR_ENG->>AR_ENG: Process image → Create marker
    API->>S3: Store marker image
    API->>DB: Update card with content + marker
    A->>DASH: Publish card
    DASH->>API: PATCH /api/cards/{id} {status: active}
    API->>DB: Update status
    API-->>DASH: Return public URL + QR code
```

---

## 5. Technology Choices & Rationale

### 5.1 Core Stack

| Layer | Choice | Alternatives Considered | Rationale |
|-------|--------|------------------------|-----------|
| **Framework** | Next.js 14 | Remix, SvelteKit, Nuxt | Mature ecosystem, App Router for SSR, API routes in one codebase |
| **Language** | TypeScript | JavaScript, Rust (for API) | Type safety across full stack, industry standard |
| **Styling** | Tailwind CSS | Chakra, Styled Components | Utility-first, rapid iteration, small bundle |
| **UI Components** | shadcn/ui | Material UI, Ant Design | Copy-paste ownership, customizable, Radix primitives |
| **Database** | PostgreSQL | MySQL, MongoDB | ACID compliance, JSONB for flexible content, proven at scale |
| **ORM** | Drizzle | Prisma, TypeORM | SQL-like syntax, no codegen step, lightweight |
| **Auth** | JWT (jose) + bcryptjs | Auth0, Clerk, NextAuth | Full control, no vendor lock-in, cost-effective |

### 5.2 AR Stack

| Component | Choice | Rationale |
|-----------|--------|-----------|
| **AR Framework** | MindAR | Open-source, WebXR-compatible, marker-based, no app needed |
| **3D Engine** | Three.js | Mature, well-documented, full control over rendering |
| **Marker Gen** | Custom (Sharp-based) | Optimized for print-quality business cards |

**Why not 8th Wall / Zappar?**
- Cost: $500+/month vs. free (MindAR)
- Vendor lock-in: Proprietary SDKs vs. open standards
- Performance: MindAR uses WebXR where available, falls back to WebGL

### 5.3 Infrastructure

| Component | Choice | Rationale |
|-----------|--------|-----------|
| **Hosting (App)** | Cloudflare Pages | Edge deployment, global CDN, generous free tier |
| **Hosting (API)** | VPS / Railway | Full Node.js runtime, WebSocket support if needed |
| **Media Storage** | Cloudflare R2 / MinIO | S3-compatible, no egress fees (R2), self-hostable (MinIO) |
| **CDN** | Cloudflare | DDoS protection, edge caching, image optimization |

---

## 6. Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        INTERNET                              │
└────────────────────┬────────────────────────────────────────┘
                     │
         ┌───────────┴───────────┐
         ▼                       ▼
┌─────────────────┐    ┌─────────────────┐
│  Cloudflare DNS │    │  Cloudflare CDN │
│  (xaip.io)      │    │  (Static Assets)│
└────────┬────────┘    └────────┬────────┘
         │                      │
         ▼                      ▼
┌─────────────────────────────────────────────────────────────┐
│                   CLOUDFLARE PAGES                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │  Admin SPA  │  │ Public Pages│  │  WebAR Experience   │  │
│  │  /dashboard │  │  /c/{card}  │  │  /ar/{card}         │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└──────────────────────────┬──────────────────────────────────┘
                           │ API Calls
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                     VPS / RAILWAY                            │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Docker Compose Stack                    │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │    │
│  │  │ Next.js  │  │ PostgreSQL│  │      Redis       │  │    │
│  │  │  App     │  │   15+    │  │     Cache        │  │    │
│  │  │  :3000   │  │   :5432  │  │    :6379         │  │    │
│  │  └──────────┘  └──────────┘  └──────────────────┘  │    │
│  └─────────────────────────────────────────────────────┘    │
└──────────────────────────┬──────────────────────────────────┘
                           │ Signed URLs
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              S3-Compatible Storage (R2 / MinIO)              │
│  - Card design images                                        │
│  - Generated marker images                                   │
│  - 3D models (GLB/GLTF)                                      │
│  - Video files                                               │
│  - Profile images                                            │
└─────────────────────────────────────────────────────────────┘
```

### 6.1 Environment Strategy

| Environment | Infrastructure | Purpose |
|-------------|---------------|---------|
| **Local** | Docker Compose (full stack) | Development, testing |
| **Staging** | Cloudflare Pages + VPS | QA, client demos |
| **Production** | Cloudflare Pages + VPS + R2 | Live traffic |

---

## 7. Security Architecture

```
┌────────────────────────────────────────┐
│         PERIMETER SECURITY             │
│  - Cloudflare WAF                      │
│  - DDoS protection                     │
│  - Rate limiting (100 req/min per IP)  │
│  - Bot detection                       │
└────────────────────────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│         AUTHENTICATION LAYER           │
│  - JWT access tokens (15 min expiry)   │
│  - Refresh tokens (7 days, rotating)   │
│  - Role-based access control           │
│  - Tenant isolation (multi-tenancy)    │
└────────────────────────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│         APPLICATION SECURITY           │
│  - Input validation (Zod schemas)      │
│  - SQL injection prevention (ORM)      │
│  - XSS prevention (React escaping)     │
│  - CSRF tokens for forms               │
│  - Content Security Policy headers     │
└────────────────────────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│         DATA SECURITY                  │
│  - Encryption at rest (DB + S3)        │
│  - Encryption in transit (TLS 1.3)     │
│  - Signed URLs for media (15 min)      │
│  - No sensitive data in logs           │
└────────────────────────────────────────┘
```

---

## 8. Scalability Considerations

### Current Phase (1-10K cards)
- Single VPS with Docker Compose
- Cloudflare CDN handles asset delivery
- PostgreSQL on same instance (sufficient for reads)

### Growth Phase (10K-100K cards)
- Separate database server (managed PostgreSQL)
- Redis cluster for sessions
- CDN-only for AR assets (no API hits for static content)

### Scale Phase (100K+ cards)
- Kubernetes cluster for API layer
- Read replicas for analytics queries
- Event streaming (Kafka/Redis Streams) for analytics
- Edge-computed AR configs via Cloudflare Workers

---

## 9. Monitoring & Observability

| Layer | Tool | Metrics |
|-------|------|---------|
| **Application** | OpenTelemetry + Jaeger | Request latency, error rates, API throughput |
| **Infrastructure** | Prometheus + Grafana | CPU, memory, disk, network |
| **Uptime** | UptimeRobot / Pingdom | Endpoint availability |
| **Error Tracking** | Sentry | Exception tracking, release health |
| **Analytics** | Custom (PostgreSQL) | Card scans, engagement, conversion funnels |

---

## 10. Disaster Recovery

| Component | RTO | RPO | Strategy |
|-----------|-----|-----|----------|
| Application | 1 hour | N/A | Docker image in registry, automated deploy |
| Database | 2 hours | 1 hour | Continuous WAL archiving, point-in-time recovery |
| Media Assets | 4 hours | 0 | S3 versioning + cross-region replication |

---

## Appendix A: Technology Version Lock

```yaml
node: "20.x LTS"
next: "14.x"
react: "18.x"
typescript: "5.x"
tailwindcss: "3.x"
postcss: "8.x"
three: "0.160.x"
mind-ar: "1.2.x"
postgres: "15.x"
redis: "7.x"
docker: "24.x"
docker-compose: "2.x"
```
