# XAIP API Specification

> **Version:** 1.0  
> **Base URL:** `https://api.xaip.io/v1` (or `/api` for Next.js internal routes)  
> **Last Updated:** 2026-07-01  
> **Status:** Draft

---

## 1. Authentication

### 1.1 JWT Bearer Token

All protected endpoints require an `Authorization` header with a Bearer token:

```http
Authorization: Bearer <access_token>
```

### 1.2 Token Endpoints

#### POST `/auth/login`
Authenticate user and receive tokens.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIs...",
    "refresh_token": "dGhpcyBpcyBhIHJlZnJlc2g...",
    "token_type": "Bearer",
    "expires_in": 900,
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "user@example.com",
      "first_name": "John",
      "last_name": "Doe",
      "role": "admin",
      "organization_id": "550e8400-e29b-41d4-a716-446655440001"
    }
  }
}
```

**Error Responses:**
- `401 Unauthorized` — Invalid credentials
- `403 Forbidden` — Account inactive or email not verified
- `429 Too Many Requests` — Rate limited (5 attempts per 15 minutes)

---

#### POST `/auth/refresh`
Refresh access token using refresh token.

**Request:**
```json
{
  "refresh_token": "dGhpcyBpcyBhIHJlZnJlc2g..."
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIs...",
    "expires_in": 900
  }
}
```

**Error Responses:**
- `401 Unauthorized` — Invalid or expired refresh token
- `401 Unauthorized` — Refresh token revoked

---

#### POST `/auth/logout`
Revoke current refresh token.

**Headers:**
```http
Authorization: Bearer <access_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

#### POST `/auth/register`
Register a new user account.

**Request:**
```json
{
  "email": "newuser@example.com",
  "password": "SecurePass123!",
  "first_name": "Jane",
  "last_name": "Smith",
  "organization_name": "Acme Corp"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user_id": "550e8400-e29b-41d4-a716-446655440002",
    "message": "Registration successful. Please verify your email."
  }
}
```

**Error Responses:**
- `409 Conflict` — Email already registered
- `400 Bad Request` — Password does not meet requirements
- `422 Unprocessable` — Invalid organization data

---

### 1.3 Token Specifications

| Token Type | Expiry | Storage | Transport |
|------------|--------|---------|-----------|
| **Access Token** | 15 minutes | Memory only | Authorization header |
| **Refresh Token** | 7 days | HttpOnly cookie | Request body / cookie |

---

## 2. Organizations

### GET `/organizations`
List organizations (super_admin only).

**Headers:**
```http
Authorization: Bearer <access_token>
```

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | integer | 1 | Page number |
| `limit` | integer | 20 | Items per page (max 100) |
| `search` | string | - | Search by name |
| `status` | string | - | Filter by status: `active`, `inactive` |

**Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440001",
        "name": "Acme Corp",
        "slug": "acme-corp",
        "logo_url": "https://cdn.xaip.io/logos/acme.png",
        "plan": "enterprise",
        "is_active": true,
        "created_at": "2026-06-15T10:30:00Z",
        "member_count": 12,
        "card_count": 45
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 156,
      "total_pages": 8
    }
  }
}
```

---

### GET `/organizations/:id`
Get organization details.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Acme Corp",
    "slug": "acme-corp",
    "logo_url": "https://cdn.xaip.io/logos/acme.png",
    "primary_color": "#00f0ff",
    "secondary_color": "#7000ff",
    "accent_color": "#ff00a0",
    "plan": "enterprise",
    "settings": {
      "default_theme": "modern",
      "analytics_enabled": true
    },
    "is_active": true,
    "created_at": "2026-06-15T10:30:00Z",
    "updated_at": "2026-06-20T14:22:00Z"
  }
}
```

---

### PATCH `/organizations/:id`
Update organization.

**Request:**
```json
{
  "name": "Acme Corporation",
  "primary_color": "#00f0ff",
  "settings": {
    "analytics_enabled": true
  }
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Acme Corporation",
    "updated_at": "2026-07-01T09:00:00Z"
  }
}
```

---

## 3. Users

### GET `/users`
List users in organization.

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | integer | 1 | Page number |
| `limit` | integer | 20 | Items per page |
| `role` | string | - | Filter by role |
| `search` | string | - | Search by name or email |

**Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "email": "john@acme.com",
        "first_name": "John",
        "last_name": "Doe",
        "role": "admin",
        "is_active": true,
        "last_login_at": "2026-06-30T18:45:00Z",
        "created_at": "2026-06-01T09:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 12,
      "total_pages": 1
    }
  }
}
```

---

### GET `/users/:id`
Get user details.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "john@acme.com",
    "first_name": "John",
    "last_name": "Doe",
    "role": "admin",
    "organization": {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "name": "Acme Corp"
    },
    "is_active": true,
    "email_verified": true,
    "last_login_at": "2026-06-30T18:45:00Z",
    "created_at": "2026-06-01T09:00:00Z"
  }
}
```

---

### POST `/users`
Create new user (admin only).

**Request:**
```json
{
  "email": "newuser@acme.com",
  "first_name": "Alice",
  "last_name": "Johnson",
  "role": "manager",
  "organization_id": "550e8400-e29b-41d4-a716-446655440001"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440003",
    "email": "newuser@acme.com",
    "first_name": "Alice",
    "last_name": "Johnson",
    "role": "manager",
    "is_active": true,
    "created_at": "2026-07-01T09:00:00Z",
    "message": "Invitation email sent"
  }
}
```

---

### PATCH `/users/:id`
Update user.

**Request:**
```json
{
  "first_name": "Johnny",
  "role": "manager"
}
```

---

### DELETE `/users/:id`
Deactivate user (soft delete).

**Response (200):**
```json
{
  "success": true,
  "message": "User deactivated successfully"
}
```

---

## 4. Employees

### GET `/employees`
List employees.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440010",
        "first_name": "Sarah",
        "last_name": "Connor",
        "job_title": "VP of Sales",
        "department": "Sales",
        "email": "sarah@acme.com",
        "phone": "+1-555-0123",
        "profile_image_url": "https://cdn.xaip.io/profiles/sarah.jpg",
        "social_links": {
          "linkedin": "https://linkedin.com/in/sarahconnor",
          "twitter": "https://twitter.com/sarahc"
        },
        "card_count": 2,
        "created_at": "2026-06-10T11:00:00Z"
      }
    ],
    "pagination": { "page": 1, "limit": 20, "total": 8, "total_pages": 1 }
  }
}
```

---

### POST `/employees`
Create employee.

**Request:**
```json
{
  "first_name": "Sarah",
  "last_name": "Connor",
  "job_title": "VP of Sales",
  "department": "Sales",
  "email": "sarah@acme.com",
  "phone": "+1-555-0123",
  "bio": "Sales leader with 15 years experience...",
  "social_links": {
    "linkedin": "https://linkedin.com/in/sarahconnor",
    "twitter": "https://twitter.com/sarahc"
  }
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440010",
    "first_name": "Sarah",
    "last_name": "Connor",
    "job_title": "VP of Sales",
    "created_at": "2026-07-01T09:00:00Z"
  }
}
```

---

### GET `/employees/:id`
Get employee details.

### PATCH `/employees/:id`
Update employee.

### DELETE `/employees/:id`
Delete employee.

---

## 5. Cards

### GET `/cards`
List cards.

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | integer | 1 | Page number |
| `limit` | integer | 20 | Items per page |
| `status` | string | - | Filter: `draft`, `active`, `paused`, `archived` |
| `campaign_id` | UUID | - | Filter by campaign |
| `employee_id` | UUID | - | Filter by employee |
| `search` | string | - | Search by title |

**Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440020",
        "title": "Sarah Connor - Business Card",
        "slug": "sarah-connor-card",
        "status": "active",
        "employee": {
          "id": "550e8400-e29b-41d4-a716-446655440010",
          "first_name": "Sarah",
          "last_name": "Connor",
          "job_title": "VP of Sales"
        },
        "campaign": null,
        "qr_code_url": "https://cdn.xaip.io/qr/sarah-connor-card.png",
        "view_count": 1250,
        "scan_count": 843,
        "engagement_count": 456,
        "published_at": "2026-06-15T10:00:00Z",
        "created_at": "2026-06-10T14:30:00Z"
      }
    ],
    "pagination": { "page": 1, "limit": 20, "total": 45, "total_pages": 3 }
  }
}
```

---

### POST `/cards`
Create new card.

**Request:**
```json
{
  "title": "Sarah Connor - Business Card",
  "employee_id": "550e8400-e29b-41d4-a716-446655440010",
  "description": "Interactive AR business card for VP of Sales",
  "theme": "modern",
  "custom_colors": {
    "primary": "#00f0ff",
    "secondary": "#7000ff",
    "accent": "#ff00a0"
  }
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440020",
    "title": "Sarah Connor - Business Card",
    "slug": "sarah-connor-card",
    "status": "draft",
    "qr_code_url": "https://cdn.xaip.io/qr/sarah-connor-card.png",
    "public_url": "https://xaip.io/c/sarah-connor-card",
    "created_at": "2026-07-01T09:00:00Z"
  }
}
```

---

### GET `/cards/:id`
Get card details.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440020",
    "title": "Sarah Connor - Business Card",
    "slug": "sarah-connor-card",
    "description": "Interactive AR business card for VP of Sales",
    "status": "active",
    "employee": {
      "id": "550e8400-e29b-41d4-a716-446655440010",
      "first_name": "Sarah",
      "last_name": "Connor",
      "job_title": "VP of Sales",
      "email": "sarah@acme.com",
      "phone": "+1-555-0123"
    },
    "card_design_image_url": "https://cdn.xaip.io/cards/sarah-design.jpg",
    "marker_image_url": "https://cdn.xaip.io/markers/sarah-marker.jpg",
    "qr_code_url": "https://cdn.xaip.io/qr/sarah-connor-card.png",
    "theme": "modern",
    "custom_colors": {
      "primary": "#00f0ff",
      "secondary": "#7000ff",
      "accent": "#ff00a0"
    },
    "view_count": 1250,
    "scan_count": 843,
    "engagement_count": 456,
    "content_count": 5,
    "published_at": "2026-06-15T10:00:00Z",
    "created_at": "2026-06-10T14:30:00Z"
  }
}
```

---

### PATCH `/cards/:id`
Update card.

**Request:**
```json
{
  "title": "Sarah Connor - VP Sales",
  "status": "active",
  "theme": "cyberpunk"
}
```

---

### DELETE `/cards/:id`
Archive card.

**Response (200):**
```json
{
  "success": true,
  "message": "Card archived successfully"
}
```

---

### POST `/cards/:id/publish`
Publish card (generate QR, activate).

**Response (200):**
```json
{
  "success": true,
  "data": {
    "status": "active",
    "public_url": "https://xaip.io/c/sarah-connor-card",
    "qr_code_url": "https://cdn.xaip.io/qr/sarah-connor-card.png",
    "published_at": "2026-07-01T09:00:00Z"
  }
}
```

---

## 6. Card Content

### GET `/cards/:id/content`
Get all content elements for a card.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440030",
        "type": "text",
        "title": "Name",
        "content_data": {
          "text": "Sarah Connor",
          "font_size": 24,
          "color": "#ffffff"
        },
        "position": { "x": 0, "y": 0.5, "z": 0 },
        "rotation": { "x": 0, "y": 0, "z": 0 },
        "scale": { "x": 1, "y": 1, "z": 1 },
        "order_index": 0,
        "is_active": true
      },
      {
        "id": "550e8400-e29b-41d4-a716-446655440031",
        "type": "button",
        "title": "Contact Button",
        "content_data": {
          "label": "Contact Me",
          "action": "email",
          "target": "sarah@acme.com",
          "style": "gradient"
        },
        "position": { "x": 0, "y": -0.5, "z": 0.1 },
        "rotation": { "x": 0, "y": 0, "z": 0 },
        "scale": { "x": 1.2, "y": 0.5, "z": 0.1 },
        "order_index": 1,
        "is_active": true
      }
    ]
  }
}
```

---

### POST `/cards/:id/content`
Add content element.

**Request:**
```json
{
  "type": "button",
  "title": "LinkedIn Profile",
  "content_data": {
    "label": "Connect on LinkedIn",
    "action": "url",
    "target": "https://linkedin.com/in/sarahconnor",
    "style": "outline"
  },
  "position": { "x": 0, "y": -1, "z": 0.1 },
  "scale": { "x": 1.5, "y": 0.4, "z": 0.1 },
  "order_index": 2
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440032",
    "type": "button",
    "title": "LinkedIn Profile",
    "is_active": true,
    "created_at": "2026-07-01T09:00:00Z"
  }
}
```

---

### PATCH `/cards/:id/content/:contentId`
Update content element.

### DELETE `/cards/:id/content/:contentId`
Remove content element.

---

## 7. Campaigns

### GET `/campaigns`
List campaigns.

### POST `/campaigns`
Create campaign.

**Request:**
```json
{
  "name": "Q3 Product Launch",
  "description": "AR business cards for product launch event",
  "start_date": "2026-07-01",
  "end_date": "2026-09-30",
  "goals": {
    "scans": 5000,
    "conversions": 500
  }
}
```

### GET `/campaigns/:id`
Get campaign details.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440040",
    "name": "Q3 Product Launch",
    "slug": "q3-product-launch",
    "description": "AR business cards for product launch event",
    "status": "active",
    "start_date": "2026-07-01",
    "end_date": "2026-09-30",
    "goals": { "scans": 5000, "conversions": 500 },
    "progress": { "scans": 2341, "conversions": 189 },
    "card_count": 12,
    "created_at": "2026-06-20T10:00:00Z"
  }
}
```

### PATCH `/campaigns/:id`
Update campaign.

### DELETE `/campaigns/:id`
Delete campaign.

---

## 8. Media Assets

### POST `/media/upload`
Upload media file.

**Request:**
```http
Content-Type: multipart/form-data

file: <binary>
type: "image" | "video" | "model_3d"
card_id: "550e8400-e29b-41d4-a716-446655440020" (optional)
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440050",
    "filename": "sarah-profile.jpg",
    "url": "https://cdn.xaip.io/media/sarah-profile.jpg",
    "mime_type": "image/jpeg",
    "file_size": 245760,
    "width": 1024,
    "height": 1024,
    "type": "image",
    "created_at": "2026-07-01T09:00:00Z"
  }
}
```

---

### GET `/media/:id`
Get media details.

### DELETE `/media/:id`
Delete media (soft delete).

---

## 9. Analytics

### GET `/analytics/dashboard`
Get dashboard summary.

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `period` | string | '30d' | Time period: `24h`, `7d`, `30d`, `90d`, `1y` |
| `card_id` | UUID | - | Filter by card |
| `campaign_id` | UUID | - | Filter by campaign |

**Response (200):**
```json
{
  "success": true,
  "data": {
    "period": "30d",
    "summary": {
      "total_scans": 843,
      "total_views": 1250,
      "total_engagements": 456,
      "total_conversions": 123,
      "conversion_rate": 14.6,
      "avg_time_on_card": 45.2
    },
    "trends": {
      "scans": [
        { "date": "2026-06-01", "value": 25 },
        { "date": "2026-06-02", "value": 32 }
      ],
      "engagements": [
        { "date": "2026-06-01", "value": 12 },
        { "date": "2026-06-02", "value": 18 }
      ]
    },
    "top_cards": [
      {
        "card_id": "550e8400-e29b-41d4-a716-446655440020",
        "title": "Sarah Connor - Business Card",
        "scans": 843,
        "engagements": 456,
        "conversions": 123
      }
    ],
    "device_breakdown": {
      "mobile": 72.5,
      "tablet": 15.3,
      "desktop": 12.2
    },
    "geo_breakdown": [
      { "country": "US", "scans": 420 },
      { "country": "UK", "scans": 156 }
    ]
  }
}
```

---

### GET `/analytics/cards/:id`
Get analytics for specific card.

### POST `/analytics/track`
Track analytics event (public endpoint, no auth required).

**Request:**
```json
{
  "card_id": "550e8400-e29b-41d4-a716-446655440020",
  "event_type": "scan",
  "event_subtype": "qr_scan",
  "session_id": "sess_abc123",
  "metadata": {
    "source": "qr_code",
    "referrer": "https://example.com"
  }
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Event tracked"
}
```

---

## 10. Public Endpoints (No Auth)

### GET `/c/:slug`
Get public card data (for AR experience).

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440020",
    "title": "Sarah Connor - Business Card",
    "employee": {
      "first_name": "Sarah",
      "last_name": "Connor",
      "job_title": "VP of Sales"
    },
    "card_design_image_url": "https://cdn.xaip.io/cards/sarah-design.jpg",
    "theme": "modern",
    "custom_colors": {
      "primary": "#00f0ff",
      "secondary": "#7000ff",
      "accent": "#ff00a0"
    },
    "content": [
      {
        "type": "text",
        "content_data": { "text": "Sarah Connor", "font_size": 24 },
        "position": { "x": 0, "y": 0.5, "z": 0 }
      }
    ]
  }
}
```

---

### GET `/ar/:slug/config`
Get AR configuration for a card.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "card_id": "550e8400-e29b-41d4-a716-446655440020",
    "marker_image_url": "https://cdn.xaip.io/markers/sarah-marker.jpg",
    "marker_dimensions": { "width": 1.0, "height": 0.6 },
    "scene": {
      "background_color": "#000000",
      "lighting": {
        "ambient": { "color": "#ffffff", "intensity": 0.5 },
        "directional": { "color": "#ffffff", "intensity": 1.0, "position": [5, 5, 5] }
      }
    },
    "content": [
      {
        "id": "content-1",
        "type": "model_3d",
        "asset_url": "https://cdn.xaip.io/models/logo.glb",
        "position": [0, 0, 0],
        "rotation": [0, 0, 0],
        "scale": [1, 1, 1],
        "animation": "spin"
      },
      {
        "id": "content-2",
        "type": "button",
        "label": "Contact Me",
        "action": "email",
        "target": "sarah@acme.com",
        "position": [0, -0.8, 0.1],
        "style": {
          "background": "linear-gradient(90deg, #00f0ff, #7000ff)",
          "border_radius": 0.1,
          "padding": [0.2, 0.1]
        }
      }
    ]
  }
}
```

---

## 11. Error Handling

### Standard Error Format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request data is invalid",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      },
      {
        "field": "password",
        "message": "Password must be at least 8 characters"
      }
    ]
  }
}
```

### Error Codes

| HTTP Status | Error Code | Description |
|-------------|------------|-------------|
| `400` | `VALIDATION_ERROR` | Request validation failed |
| `400` | `BAD_REQUEST` | Malformed request |
| `401` | `UNAUTHORIZED` | Missing or invalid token |
| `401` | `TOKEN_EXPIRED` | Access token expired |
| `403` | `FORBIDDEN` | Insufficient permissions |
| `404` | `NOT_FOUND` | Resource not found |
| `409` | `CONFLICT` | Resource already exists |
| `422` | `UNPROCESSABLE` | Business logic error |
| `429` | `RATE_LIMITED` | Too many requests |
| `500` | `INTERNAL_ERROR` | Server error |

### Rate Limits

| Endpoint Category | Limit | Window |
|-------------------|-------|--------|
| Authentication | 5 requests | 15 minutes |
| General API | 100 requests | 1 minute |
| Analytics (public) | 10 requests | 1 minute |
| File uploads | 10 requests | 1 minute |

---

## 12. Pagination Standard

All list endpoints use cursor/offset pagination:

```json
{
  "data": {
    "items": [...],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 156,
      "total_pages": 8,
      "has_next": true,
      "has_prev": false
    }
  }
}
```

---

## 13. API Versioning

Current version: **v1**

Version is specified in the URL path:
```
/api/v1/cards
```

Future versions will use:
```
/api/v2/cards
```

Deprecated versions will be supported for 6 months after new version release.
