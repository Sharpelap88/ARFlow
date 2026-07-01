# XAIP Database Schema Documentation

> **Version:** 1.0  
> **Last Updated:** 2026-07-01  
> **Status:** Draft — Core Schema Design

---

## 1. Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ ORGANIZATIONS : "owns/manages"
    USERS ||--o{ CARDS : "creates"
    USERS ||--o{ CAMPAIGNS : "creates"
    ORGANIZATIONS ||--o{ USERS : "has members"
    ORGANIZATIONS ||--o{ CARDS : "owns"
    ORGANIZATIONS ||--o{ CAMPAIGNS : "owns"
    ORGANIZATIONS ||--o{ EMPLOYEES : "has"
    CARDS ||--o| EMPLOYEES : "represents"
    CARDS ||--o{ CARD_CONTENT : "contains"
    CARDS ||--o{ ANALYTICS_EVENTS : "generates"
    CAMPAIGNS ||--o{ CARDS : "contains"
    CAMPAIGNS ||--o{ ANALYTICS_EVENTS : "generates"
    CONTENT_TEMPLATES ||--o{ CARD_CONTENT : "defines"
    MEDIA_ASSETS ||--o{ CARDS : "used_by"
    MEDIA_ASSETS ||--o{ CARD_CONTENT : "referenced"
    MEDIA_ASSETS ||--o{ EMPLOYEES : "profile_pic"
```

---

## 2. Table Definitions

### 2.1 `users`

Platform administrators, agency staff, and client users.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Unique user identifier |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | Login email address |
| `password_hash` | VARCHAR(255) | NOT NULL | bcrypt hashed password |
| `first_name` | VARCHAR(100) | NOT NULL | User's first name |
| `last_name` | VARCHAR(100) | NOT NULL | User's last name |
| `role` | VARCHAR(50) | DEFAULT 'user' | Enum: `super_admin`, `admin`, `manager`, `user` |
| `organization_id` | UUID | FK → organizations.id | User's primary organization |
| `is_active` | BOOLEAN | DEFAULT true | Account status |
| `email_verified` | BOOLEAN | DEFAULT false | Email verification status |
| `last_login_at` | TIMESTAMPTZ | NULL | Last successful login timestamp |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Record creation time |
| `updated_at` | TIMESTAMPTZ | DEFAULT now() | Last update time |

**Indexes:**
```sql
CREATE UNIQUE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_org ON users(organization_id);
CREATE INDEX idx_users_role ON users(role) WHERE role IN ('super_admin', 'admin');
```

---

### 2.2 `organizations`

Companies or agencies using the platform. Supports multi-tenancy.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Organization identifier |
| `name` | VARCHAR(255) | NOT NULL | Organization/company name |
| `slug` | VARCHAR(100) | UNIQUE, NOT NULL | URL-friendly identifier |
| `logo_url` | VARCHAR(500) | NULL | Organization logo URL |
| `primary_color` | VARCHAR(7) | DEFAULT '#00f0ff' | Brand primary color |
| `secondary_color` | VARCHAR(7) | DEFAULT '#7000ff' | Brand secondary color |
| `accent_color` | VARCHAR(7) | DEFAULT '#ff00a0' | Brand accent color |
| `plan` | VARCHAR(50) | DEFAULT 'free' | Subscription tier |
| `settings` | JSONB | DEFAULT '{}' | Organization-specific settings |
| `is_active` | BOOLEAN | DEFAULT true | Organization status |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Record creation time |
| `updated_at` | TIMESTAMPTZ | DEFAULT now() | Last update time |

**Indexes:**
```sql
CREATE UNIQUE INDEX idx_organizations_slug ON organizations(slug);
CREATE INDEX idx_organizations_plan ON organizations(plan);
```

---

### 2.3 `employees`

People represented by business cards within an organization.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Employee identifier |
| `organization_id` | UUID | FK → organizations.id, NOT NULL | Parent organization |
| `first_name` | VARCHAR(100) | NOT NULL | First name |
| `last_name` | VARCHAR(100) | NOT NULL | Last name |
| `job_title` | VARCHAR(150) | NULL | Job title |
| `department` | VARCHAR(100) | NULL | Department |
| `email` | VARCHAR(255) | NULL | Business email |
| `phone` | VARCHAR(50) | NULL | Phone number |
| `bio` | TEXT | NULL | Short biography |
| `profile_image_id` | UUID | FK → media_assets.id | Profile photo |
| `social_links` | JSONB | DEFAULT '{}' | Linked links: `{linkedin, twitter, github, website}` |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Record creation time |
| `updated_at` | TIMESTAMPTZ | DEFAULT now() | Last update time |

**Indexes:**
```sql
CREATE INDEX idx_employees_org ON employees(organization_id);
CREATE INDEX idx_employees_name ON employees(last_name, first_name);
```

---

### 2.4 `cards`

Individual business cards with AR capabilities.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Card identifier |
| `organization_id` | UUID | FK → organizations.id, NOT NULL | Owning organization |
| `employee_id` | UUID | FK → employees.id, NULL | Associated employee (optional) |
| `campaign_id` | UUID | FK → campaigns.id, NULL | Parent campaign (optional) |
| `title` | VARCHAR(255) | NOT NULL | Card title/name |
| `slug` | VARCHAR(100) | NOT NULL | URL slug: `/c/{slug}` |
| `description` | TEXT | NULL | Card description |
| `status` | VARCHAR(50) | DEFAULT 'draft' | Enum: `draft`, `active`, `paused`, `archived` |
| `card_design_image_id` | UUID | FK → media_assets.id | Physical card design image |
| `marker_image_id` | UUID | FK → media_assets.id | Generated AR marker image |
| `qr_code_url` | VARCHAR(500) | NULL | Generated QR code URL |
| `nfc_tag_id` | VARCHAR(100) | NULL | NFC tag identifier |
| `ar_config` | JSONB | DEFAULT '{}' | AR scene configuration |
| `theme` | VARCHAR(50) | DEFAULT 'default' | Visual theme identifier |
| `custom_colors` | JSONB | NULL | Override colors: `{primary, secondary, accent}` |
| `settings` | JSONB | DEFAULT '{}' | Card-specific settings |
| `view_count` | BIGINT | DEFAULT 0 | Total card views |
| `scan_count` | BIGINT | DEFAULT 0 | Total QR/NFC scans |
| `engagement_count` | BIGINT | DEFAULT 0 | Total interactions |
| `created_by` | UUID | FK → users.id | Creator |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Record creation time |
| `updated_at` | TIMESTAMPTZ | DEFAULT now() | Last update time |
| `published_at` | TIMESTAMPTZ | NULL | Publication date |

**Indexes:**
```sql
CREATE UNIQUE INDEX idx_cards_slug ON cards(slug);
CREATE INDEX idx_cards_org ON cards(organization_id);
CREATE INDEX idx_cards_employee ON cards(employee_id);
CREATE INDEX idx_cards_campaign ON cards(campaign_id);
CREATE INDEX idx_cards_status ON cards(status) WHERE status = 'active';
CREATE INDEX idx_cards_created ON cards(created_at DESC);
```

---

### 2.5 `card_content`

Content elements displayed in the AR experience.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Content element identifier |
| `card_id` | UUID | FK → cards.id, NOT NULL | Parent card |
| `type` | VARCHAR(50) | NOT NULL | Enum: `text`, `image`, `video`, `model_3d`, `button`, `social`, `form` |
| `title` | VARCHAR(255) | NULL | Content title/label |
| `content_data` | JSONB | NOT NULL | Type-specific data (see below) |
| `position` | JSONB | NOT NULL | AR position: `{x, y, z}` |
| `rotation` | JSONB | DEFAULT '{"x":0,"y":0,"z":0}' | AR rotation: `{x, y, z}` |
| `scale` | JSONB | DEFAULT '{"x":1,"y":1,"z":1}' | AR scale: `{x, y, z}` |
| `order_index` | INTEGER | DEFAULT 0 | Display order |
| `is_active` | BOOLEAN | DEFAULT true | Visibility flag |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Record creation time |
| `updated_at` | TIMESTAMPTZ | DEFAULT now() | Last update time |

**Content Data Schema by Type:**

```typescript
// text
{ text: string; fontSize?: number; color?: string; }

// image
{ media_asset_id: string; alt?: string; }

// video
{ media_asset_id: string; autoplay?: boolean; loop?: boolean; }

// model_3d
{ media_asset_id: string; animation?: string; }

// button
{ label: string; action: 'url' | 'email' | 'phone' | 'form'; target: string; style?: string; }

// social
{ platform: string; url: string; icon?: string; }

// form
{ fields: Array<{name: string, type: string, required: boolean}>; submit_action: string; }
```

**Indexes:**
```sql
CREATE INDEX idx_card_content_card ON card_content(card_id);
CREATE INDEX idx_card_content_type ON card_content(type);
CREATE INDEX idx_card_content_active ON card_content(is_active) WHERE is_active = true;
```

---

### 2.6 `campaigns`

Marketing campaigns that group multiple cards.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Campaign identifier |
| `organization_id` | UUID | FK → organizations.id, NOT NULL | Owning organization |
| `name` | VARCHAR(255) | NOT NULL | Campaign name |
| `slug` | VARCHAR(100) | UNIQUE, NOT NULL | URL-friendly identifier |
| `description` | TEXT | NULL | Campaign description |
| `status` | VARCHAR(50) | DEFAULT 'draft' | Enum: `draft`, `active`, `paused`, `completed` |
| `start_date` | DATE | NULL | Campaign start date |
| `end_date` | DATE | NULL | Campaign end date |
| `target_audience` | JSONB | NULL | Audience targeting data |
| `budget` | DECIMAL(12,2) | NULL | Campaign budget |
| `goals` | JSONB | NULL | Campaign objectives: `{scans: number, conversions: number}` |
| `created_by` | UUID | FK → users.id | Creator |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Record creation time |
| `updated_at` | TIMESTAMPTZ | DEFAULT now() | Last update time |

**Indexes:**
```sql
CREATE UNIQUE INDEX idx_campaigns_slug ON campaigns(slug);
CREATE INDEX idx_campaigns_org ON campaigns(organization_id);
CREATE INDEX idx_campaigns_status ON campaigns(status);
CREATE INDEX idx_campaigns_dates ON campaigns(start_date, end_date);
```

---

### 2.7 `media_assets`

Uploaded media files stored in S3-compatible storage.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Asset identifier |
| `organization_id` | UUID | FK → organizations.id, NOT NULL | Owning organization |
| `uploaded_by` | UUID | FK → users.id | Uploader |
| `filename` | VARCHAR(255) | NOT NULL | Original filename |
| `storage_key` | VARCHAR(500) | NOT NULL | S3 storage path/key |
| `public_url` | VARCHAR(500) | NULL | Public CDN URL (if applicable) |
| `mime_type` | VARCHAR(100) | NOT NULL | File MIME type |
| `file_size` | BIGINT | NOT NULL | File size in bytes |
| `width` | INTEGER | NULL | Image width (if applicable) |
| `height` | INTEGER | NULL | Image height (if applicable) |
| `duration` | INTEGER | NULL | Video duration in seconds |
| `metadata` | JSONB | DEFAULT '{}' | Extracted metadata |
| `type` | VARCHAR(50) | NOT NULL | Enum: `image`, `video`, `model_3d`, `document`, `marker` |
| `status` | VARCHAR(50) | DEFAULT 'active' | Enum: `processing`, `active`, `deleted` |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Record creation time |
| `updated_at` | TIMESTAMPTZ | DEFAULT now() | Last update time |

**Indexes:**
```sql
CREATE INDEX idx_media_org ON media_assets(organization_id);
CREATE INDEX idx_media_type ON media_assets(type);
CREATE INDEX idx_media_status ON media_assets(status);
CREATE INDEX idx_media_created ON media_assets(created_at DESC);
```

---

### 2.8 `analytics_events`

Time-series engagement data for cards and campaigns.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | BIGSERIAL | PK | Event identifier |
| `card_id` | UUID | FK → cards.id, NOT NULL | Associated card |
| `campaign_id` | UUID | FK → campaigns.id, NULL | Associated campaign |
| `organization_id` | UUID | FK → organizations.id, NOT NULL | Owning organization |
| `event_type` | VARCHAR(50) | NOT NULL | Enum: `scan`, `view`, `engagement`, `conversion`, `share` |
| `event_subtype` | VARCHAR(50) | NULL | Detailed action: `qr_scan`, `nfc_tap`, `button_click`, `form_submit`, etc. |
| `session_id` | VARCHAR(100) | NULL | Anonymous session identifier |
| `user_agent` | TEXT | NULL | Browser user agent |
| `ip_address` | INET | NULL | Client IP (hashed for privacy) |
| `country` | VARCHAR(2) | NULL | ISO country code |
| `city` | VARCHAR(100) | NULL | City name |
| `device_type` | VARCHAR(50) | NULL | `mobile`, `tablet`, `desktop` |
| `os_name` | VARCHAR(50) | NULL | Operating system |
| `browser_name` | VARCHAR(50) | NULL | Browser name |
| `referrer` | VARCHAR(500) | NULL | Referrer URL |
| `metadata` | JSONB | DEFAULT '{}' | Additional event data |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Event timestamp |

**Indexes:**
```sql
CREATE INDEX idx_analytics_card ON analytics_events(card_id);
CREATE INDEX idx_analytics_campaign ON analytics_events(campaign_id);
CREATE INDEX idx_analytics_org ON analytics_events(organization_id);
CREATE INDEX idx_analytics_type ON analytics_events(event_type);
CREATE INDEX idx_analytics_created ON analytics_events(created_at DESC);
CREATE INDEX idx_analytics_session ON analytics_events(session_id);
-- Composite for time-series queries
CREATE INDEX idx_analytics_card_time ON analytics_events(card_id, created_at DESC);
```

**Partitioning Strategy:**
```sql
-- Partition by month for analytics_events
CREATE TABLE analytics_events (
    ...
) PARTITION BY RANGE (created_at);

-- Create monthly partitions
CREATE TABLE analytics_events_y2026m07 PARTITION OF analytics_events
    FOR VALUES FROM ('2026-07-01') TO ('2026-08-01');
```

---

### 2.9 `content_templates`

Reusable AR content layouts.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Template identifier |
| `organization_id` | UUID | FK → organizations.id, NULL | NULL = global template |
| `name` | VARCHAR(255) | NOT NULL | Template name |
| `description` | TEXT | NULL | Template description |
| `category` | VARCHAR(50) | NULL | Template category |
| `thumbnail_url` | VARCHAR(500) | NULL | Preview image |
| `layout_config` | JSONB | NOT NULL | Default content layout |
| `is_global` | BOOLEAN | DEFAULT false | Available to all organizations |
| `is_active` | BOOLEAN | DEFAULT true | Template status |
| `created_by` | UUID | FK → users.id | Creator |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Record creation time |
| `updated_at` | TIMESTAMPTZ | DEFAULT now() | Last update time |

**Indexes:**
```sql
CREATE INDEX idx_templates_org ON content_templates(organization_id);
CREATE INDEX idx_templates_global ON content_templates(is_global) WHERE is_global = true;
CREATE INDEX idx_templates_category ON content_templates(category);
```

---

### 2.10 `refresh_tokens`

Secure token rotation for authentication.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | BIGSERIAL | PK | Token identifier |
| `user_id` | UUID | FK → users.id, NOT NULL | Associated user |
| `token_hash` | VARCHAR(255) | UNIQUE, NOT NULL | SHA-256 hash of token |
| `expires_at` | TIMESTAMPTZ | NOT NULL | Token expiration |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | Token creation time |
| `revoked_at` | TIMESTAMPTZ | NULL | Revocation timestamp |
| `ip_address` | INET | NULL | Creation IP |
| `user_agent` | TEXT | NULL | Creation user agent |

**Indexes:**
```sql
CREATE UNIQUE INDEX idx_refresh_token_hash ON refresh_tokens(token_hash);
CREATE INDEX idx_refresh_user ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_expires ON refresh_tokens(expires_at);
```

---

## 3. Constraints & Relationships

### 3.1 Foreign Key Relationships

```sql
-- Organization cascade delete rules
ALTER TABLE users ADD CONSTRAINT fk_users_org
    FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE SET NULL;

ALTER TABLE employees ADD CONSTRAINT fk_employees_org
    FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE;

ALTER TABLE cards ADD CONSTRAINT fk_cards_org
    FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE;

ALTER TABLE cards ADD CONSTRAINT fk_cards_employee
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE SET NULL;

ALTER TABLE cards ADD CONSTRAINT fk_cards_campaign
    FOREIGN KEY (campaign_id) REFERENCES campaigns(id) ON DELETE SET NULL;

ALTER TABLE card_content ADD CONSTRAINT fk_content_card
    FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE;

ALTER TABLE campaigns ADD CONSTRAINT fk_campaigns_org
    FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE;

ALTER TABLE media_assets ADD CONSTRAINT fk_media_org
    FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE;

ALTER TABLE analytics_events ADD CONSTRAINT fk_analytics_card
    FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE;
```

### 3.2 Check Constraints

```sql
ALTER TABLE users ADD CONSTRAINT chk_users_role
    CHECK (role IN ('super_admin', 'admin', 'manager', 'user'));

ALTER TABLE cards ADD CONSTRAINT chk_cards_status
    CHECK (status IN ('draft', 'active', 'paused', 'archived'));

ALTER TABLE card_content ADD CONSTRAINT chk_content_type
    CHECK (type IN ('text', 'image', 'video', 'model_3d', 'button', 'social', 'form'));

ALTER TABLE media_assets ADD CONSTRAINT chk_media_type
    CHECK (type IN ('image', 'video', 'model_3d', 'document', 'marker'));

ALTER TABLE analytics_events ADD CONSTRAINT chk_event_type
    CHECK (event_type IN ('scan', 'view', 'engagement', 'conversion', 'share'));
```

---

## 4. Indexes Summary

| Table | Index Name | Type | Columns | Purpose |
|-------|-----------|------|---------|---------|
| users | idx_users_email | UNIQUE | email | Login lookup |
| users | idx_users_org | B-tree | organization_id | Org member queries |
| organizations | idx_organizations_slug | UNIQUE | slug | Public URL lookup |
| employees | idx_employees_org | B-tree | organization_id | Org employee list |
| cards | idx_cards_slug | UNIQUE | slug | Public card URL |
| cards | idx_cards_org | B-tree | organization_id | Org card listing |
| cards | idx_cards_status | Partial | status | Active card filtering |
| card_content | idx_card_content_card | B-tree | card_id | Content per card |
| campaigns | idx_campaigns_slug | UNIQUE | slug | Campaign URL |
| media_assets | idx_media_org_type | Composite | (organization_id, type) | Asset browsing |
| analytics_events | idx_analytics_card_time | Composite | (card_id, created_at) | Time-series queries |
| analytics_events | idx_analytics_created | B-tree | created_at DESC | Recent events |

---

## 5. Migration Strategy

### 5.1 Tooling

- **Migration Framework:** Drizzle Kit
- **Migration Files:** Stored in `/drizzle/migrations/`
- **Version Control:** All migrations committed to Git

### 5.2 Migration Naming Convention

```
YYYYMMDDHHMMSS_descriptive_name.sql
```

Examples:
```
20260701000001_initial_schema.sql
20260701000002_add_campaigns_table.sql
20260701000003_add_analytics_partitioning.sql
```

### 5.3 Migration Workflow

```bash
# Generate migration from schema changes
npx drizzle-kit generate

# Apply migrations (development)
npx drizzle-kit migrate

# Apply migrations (production)
npx drizzle-kit migrate --config=drizzle.config.prod.ts

# Rollback (if needed)
npx drizzle-kit rollback
```

### 5.4 Zero-Downtime Migration Patterns

| Change Type | Strategy |
|-------------|----------|
| **Add column** | Add as NULLABLE → backfill → add NOT NULL |
| **Drop column** | Stop using in code → deploy → drop column |
| **Rename column** | Add new column → dual-write → migrate → drop old |
| **Add index** | `CREATE INDEX CONCURRENTLY` |
| **Add constraint** | Add as NOT VALID → validate separately |

### 5.5 Seeding Strategy

```typescript
// scripts/seed.ts
import { db } from '@/db';
import { organizations, users, contentTemplates } from '@/db/schema';

async function seed() {
  // 1. Create default organization
  const org = await db.insert(organizations).values({
    name: 'XAIP Demo',
    slug: 'xaip-demo',
    plan: 'enterprise'
  }).returning();

  // 2. Create super admin
  await db.insert(users).values({
    email: 'admin@xaip.io',
    password_hash: await hashPassword('changeme'),
    first_name: 'Admin',
    last_name: 'User',
    role: 'super_admin',
    organization_id: org[0].id
  });

  // 3. Seed global templates
  await db.insert(contentTemplates).values([
    {
      name: 'Business Card Classic',
      category: 'business',
      is_global: true,
      layout_config: { /* default layout */ }
    },
    {
      name: 'Product Showcase',
      category: 'product',
      is_global: true,
      layout_config: { /* default layout */ }
    }
  ]);
}
```

---

## 6. Data Retention

| Data Type | Retention Period | Action |
|-----------|-----------------|--------|
| Analytics events | 24 months | Archive to cold storage, then delete |
| Deleted media assets | 30 days | Soft delete → permanent purge |
| Revoked refresh tokens | 7 days | Auto-cleanup job |
| Inactive cards | Indefinite | Mark archived, keep for historical |
| User activity logs | 12 months | Aggregate then purge |

---

## Appendix: Full Schema SQL

```sql
-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Organizations (tenants)
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    logo_url VARCHAR(500),
    primary_color VARCHAR(7) DEFAULT '#00f0ff',
    secondary_color VARCHAR(7) DEFAULT '#7000ff',
    accent_color VARCHAR(7) DEFAULT '#ff00a0',
    plan VARCHAR(50) DEFAULT 'free',
    settings JSONB DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Users
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('super_admin', 'admin', 'manager', 'user')),
    organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
    is_active BOOLEAN DEFAULT true,
    email_verified BOOLEAN DEFAULT false,
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Employees
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    job_title VARCHAR(150),
    department VARCHAR(100),
    email VARCHAR(255),
    phone VARCHAR(50),
    bio TEXT,
    profile_image_id UUID,
    social_links JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Media Assets
CREATE TABLE media_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    uploaded_by UUID REFERENCES users(id),
    filename VARCHAR(255) NOT NULL,
    storage_key VARCHAR(500) NOT NULL,
    public_url VARCHAR(500),
    mime_type VARCHAR(100) NOT NULL,
    file_size BIGINT NOT NULL,
    width INTEGER,
    height INTEGER,
    duration INTEGER,
    metadata JSONB DEFAULT '{}',
    type VARCHAR(50) NOT NULL CHECK (type IN ('image', 'video', 'model_3d', 'document', 'marker')),
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Campaigns
CREATE TABLE campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'completed')),
    start_date DATE,
    end_date DATE,
    target_audience JSONB,
    budget DECIMAL(12,2),
    goals JSONB,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Cards
CREATE TABLE cards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    employee_id UUID REFERENCES employees(id) ON DELETE SET NULL,
    campaign_id UUID REFERENCES campaigns(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(100) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'archived')),
    card_design_image_id UUID,
    marker_image_id UUID,
    qr_code_url VARCHAR(500),
    nfc_tag_id VARCHAR(100),
    ar_config JSONB DEFAULT '{}',
    theme VARCHAR(50) DEFAULT 'default',
    custom_colors JSONB,
    settings JSONB DEFAULT '{}',
    view_count BIGINT DEFAULT 0,
    scan_count BIGINT DEFAULT 0,
    engagement_count BIGINT DEFAULT 0,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    published_at TIMESTAMPTZ,
    UNIQUE(organization_id, slug)
);

-- Card Content
CREATE TABLE card_content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    card_id UUID NOT NULL REFERENCES cards(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL CHECK (type IN ('text', 'image', 'video', 'model_3d', 'button', 'social', 'form')),
    title VARCHAR(255),
    content_data JSONB NOT NULL,
    position JSONB NOT NULL,
    rotation JSONB DEFAULT '{"x":0,"y":0,"z":0}',
    scale JSONB DEFAULT '{"x":1,"y":1,"z":1}',
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Content Templates
CREATE TABLE content_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    thumbnail_url VARCHAR(500),
    layout_config JSONB NOT NULL,
    is_global BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Analytics Events (partitioned)
CREATE TABLE analytics_events (
    id BIGSERIAL,
    card_id UUID NOT NULL REFERENCES cards(id) ON DELETE CASCADE,
    campaign_id UUID REFERENCES campaigns(id) ON DELETE SET NULL,
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    event_type VARCHAR(50) NOT NULL CHECK (event_type IN ('scan', 'view', 'engagement', 'conversion', 'share')),
    event_subtype VARCHAR(50),
    session_id VARCHAR(100),
    user_agent TEXT,
    ip_address INET,
    country VARCHAR(2),
    city VARCHAR(100),
    device_type VARCHAR(50),
    os_name VARCHAR(50),
    browser_name VARCHAR(50),
    referrer VARCHAR(500),
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT now(),
    PRIMARY KEY (id, created_at)
) PARTITION BY RANGE (created_at);

-- Refresh Tokens
CREATE TABLE refresh_tokens (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    revoked_at TIMESTAMPTZ,
    ip_address INET,
    user_agent TEXT
);

-- Create initial partition
CREATE TABLE analytics_events_y2026m07 PARTITION OF analytics_events
    FOR VALUES FROM ('2026-07-01') TO ('2026-08-01');
```
