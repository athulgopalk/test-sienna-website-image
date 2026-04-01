# Frontend Task — Paymooladevasthanam Admin Panel & Dynamic Content

## Overview

Transform the current static Next.js website into a dynamic, admin-managed website. The frontend must integrate with a NestJS backend API to fetch and display dynamic content, and provide a full admin panel at `/admin` for content management.

**Current Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, i18next (7 languages: en, hi, it, kn, ml, ta, te)
**Backend (separate repo/developer):** NestJS + PostgreSQL + AWS S3
**Base API URL:** Configure via `NEXT_PUBLIC_API_URL` environment variable (e.g., `http://localhost:4000/api`)

---

## TABLE OF CONTENTS

1. [Environment & Auth Setup](#1-environment--auth-setup)
2. [Visitor Analytics Tracking](#2-visitor-analytics-tracking)
3. [Admin Panel — Layout & Dashboard](#3-admin-panel--layout--dashboard)
4. [Admin Panel — Website Images](#4-admin-panel--website-images)
5. [Admin Panel — Offerings (Vazhipadu)](#5-admin-panel--offerings-vazhipadu)
6. [Admin Panel — Ceremonies & Rituals](#6-admin-panel--ceremonies--rituals)
7. [Admin Panel — Temple Guidelines](#7-admin-panel--temple-guidelines)
8. [Admin Panel — Gallery](#8-admin-panel--gallery)
9. [Admin Panel — Festivals & Announcements](#9-admin-panel--festivals--announcements)
10. [Admin Panel — Leads (Contact Form Submissions)](#10-admin-panel--leads-contact-form-submissions)
11. [Public Pages — Dynamic Integration](#11-public-pages--dynamic-integration)
12. [Hero Section Height Fix](#12-hero-section-height-fix)
13. [API Service Layer & Token Management](#13-api-service-layer--token-management)
14. [Reusable Admin Components](#14-reusable-admin-components)

---

## 1. Environment & Auth Setup

### Environment Variables

Add to `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

### Auth Token Management

- Store JWT access token in `httpOnly` cookie (set by backend via `Set-Cookie`) or in memory (NOT localStorage for security).
- If using in-memory token: store in a React context, refresh via `/api/auth/refresh` endpoint using a refresh token stored in an `httpOnly` cookie.
- All admin API calls (POST, PUT, DELETE) must include the token in the `Authorization: Bearer <token>` header.
- GET requests for public data do NOT require auth tokens.
- On 401 response, redirect to `/admin/login`.

### Auth Context

Create `src/lib/context/AuthContext.tsx`:
- Provides: `user`, `login()`, `logout()`, `isAuthenticated`, `isLoading`
- On mount, call `GET /api/auth/me` to check session validity
- `login(email, password)` → `POST /api/auth/login` (backend sets httpOnly cookie)
- `logout()` → `POST /api/auth/logout`

---

## 2. Visitor Analytics Tracking

### Implementation

Create a `useVisitorTracking` hook or integrate into root layout.

**When:** On every page load/navigation (client-side).

**Logic:**
1. Generate a unique `visitId` using `crypto.randomUUID()` and store in `sessionStorage` (so it persists within a session but not across sessions).
2. Fetch visitor's IP and geo data from a free API (e.g., `https://ipapi.co/json/` or `https://ip-api.com/json`).
3. Send to backend:

```
POST /api/analytics/visit
Content-Type: application/json

{
  "visitId": "uuid-string",
  "page": "https://paymooladevasthanam.com/offering",
  "ip": "2409:40f3:...",
  "country": "India",
  "countryCode": "IN",
  "region": "Kerala",
  "city": "Kozhikode"
}
```

4. Fire on every route change (use Next.js `usePathname` to detect changes).
5. Do NOT block page rendering — fire and forget (no await needed).
6. Handle errors silently (console.warn only).

---

## 3. Admin Panel — Layout & Dashboard

### Route Structure

```
/admin                → Redirects to /admin/login if not authenticated, else /admin/dashboard
/admin/login          → Login page
/admin/dashboard      → Dashboard with analytics
/admin/website-images → Manage static website images
/admin/offerings      → CRUD offerings
/admin/ceremonies     → CRUD ceremonies & rituals
/admin/guidelines     → CRUD temple guidelines
/admin/gallery        → Manage gallery images & categories
/admin/festivals      → CRUD festivals & announcements
/admin/leads          → View contact form submissions
```

### Login Page (`/admin/login`)

**Design:**
- Centered card on a clean background (use temple-cream or subtle gradient)
- Temple logo at top
- Title: "Admin Panel"
- Form fields:
  - Email (text input, required)
  - Password (password input, required, with show/hide toggle)
- "Sign In" button (primary style)
- Error message display area (red text below form)
- Loading spinner on button during submission

**API Call:**
```
POST /api/auth/login
Body: { "email": "admin@example.com", "password": "P@ssw0rd" }
Response: { "accessToken": "jwt...", "user": { "id", "email", "name" } }
```

- On success: store token, redirect to `/admin/dashboard`
- On failure: show error message from API

### Admin Layout (`/admin/layout.tsx`)

- Must wrap all `/admin/*` routes (except `/admin/login`)
- **Protected:** If not authenticated, redirect to `/admin/login`
- **Sidebar** (left side, fixed):
  - Temple logo + "Admin Panel" text at top
  - Navigation links with icons:
    1. Dashboard (chart/graph icon)
    2. Website Images (image icon)
    3. Offerings (pray/hands icon)
    4. Ceremonies (fire/ritual icon)
    5. Guidelines (book/scroll icon)
    6. Gallery (grid/photo icon)
    7. Festivals (calendar/star icon)
    8. Leads (mail/inbox icon)
  - Active link: highlighted background, bold text
  - Bottom: Logout button, admin email display
  - Collapsible on mobile (hamburger toggle)
- **Main content area:** Right side, with top bar showing page title and breadcrumb
- **Responsive:** Sidebar becomes a slide-out drawer on mobile

### Dashboard Page (`/admin/dashboard`)

**API Call:**
```
GET /api/analytics/summary
Response: {
  "totalVisits": 12450,
  "uniqueVisitors": 8320,
  "revisits": 4130,
  "todayVisits": 87,
  "topCountries": [
    { "country": "India", "countryCode": "IN", "count": 7500 },
    { "country": "United States", "countryCode": "US", "count": 420 },
    ...
  ],
  "topPages": [
    { "page": "/", "count": 5000 },
    { "page": "/offering", "count": 2300 },
    ...
  ],
  "recentVisits": [
    { "visitId": "...", "page": "/", "country": "India", "city": "Kozhikode", "createdAt": "..." },
    ...
  ]
}
```

**UI:**
- Top row: 4 stat cards (Total Visits, Unique Visitors, Revisits, Today's Visits) with icons and numbers
- Middle row: Top Countries table (rank, flag emoji, country, count) + Top Pages table (page, count)
- Bottom row: Recent Visits table (time, page, city, country, IP — last 20)

**Also show summary counts from other modules:**

```
GET /api/analytics/module-summary
Response: {
  "totalOfferings": 12,
  "totalCeremonies": 5,
  "totalGalleryImages": 34,
  "totalFestivals": 3,
  "totalLeads": 56,
  "homePageOfferings": 6,
  "homePageCeremonies": 3,
  "homePageGalleryImages": 6
}
```

- Display as small info cards below the analytics section.

---

## 4. Admin Panel — Website Images

### Route: `/admin/website-images`

**Purpose:** Allow client to update static images on the website without developer help.

**UI Design:**
- Page selector dropdown at top: "Select Page" → Home Page, About Us Page, Other Pages
- On selecting a page, show the sections list below in proper order
- Each section shows:
  - Section name (bold label)
  - Current image(s) as thumbnail preview(s) (max 200px wide)
  - "Change Image" button next to each image
  - Upload modal/dialog on click with:
    - Drag & drop zone or file picker
    - Image preview before upload
    - "Upload" and "Cancel" buttons
    - Upload progress indicator

### Image Sections Structure

**Home Page:**
| Section Name | Key | Image Count | Notes |
|---|---|---|---|
| Hero Section | `home_hero` | 1 | Full-width banner background |
| About the Devasthanam | `home_about` | 1 | Right column image |
| Divine Deities — Image 1 | `home_deities_1` | 1 | Main left image |
| Divine Deities — Image 2 | `home_deities_2` | 1 | Overlapping bottom-right image |

**About Us Page:**
| Section Name | Key | Image Count | Notes |
|---|---|---|---|
| Hero Section | `about_hero` | 1 | Page banner background |
| Temple Heritage | `about_heritage` | 1 | Right column image |
| Deity — Lord Vishnumaya | `about_deity_vishnumaya` | 1 | Deity card image |
| Deity — Goddess Bhadrakali | `about_deity_bhadrakali` | 1 | Deity card image |
| Deity — Puliyambilli | `about_deity_puliyambilli` | 1 | Deity card image |
| Deity — Yogishwara | `about_deity_yogishwara` | 1 | Deity card image |
| Deity — Naagam | `about_deity_naagam` | 1 | Deity card image |
| Deity — Upa Moorthees | `about_deity_upamoorthees` | 1 | Deity card image |

**All Pages (Shared):**
| Section Name | Key | Image Count | Notes |
|---|---|---|---|
| Offering Page Hero | `offering_hero` | 1 | Offering page banner |
| Contact Page Hero | `contact_hero` | 1 | Contact page banner |
| Gallery Page Hero | `gallery_hero` | 1 | Gallery page banner |
| Ceremonies Page Hero | `ceremonies_hero` | 1 | Ceremonies page banner |
| Festivals Page Hero | `festivals_hero` | 1 | Festivals page banner |

### API Calls

**Get all website images:**
```
GET /api/website-images
Response: [
  {
    "id": "uuid",
    "key": "home_hero",
    "page": "home",
    "sectionName": "Hero Section",
    "imageUrl": "https://s3.amazonaws.com/bucket/home_hero_1234.jpg",
    "updatedAt": "2025-01-15T10:30:00Z"
  },
  ...
]
```

**Upload/Update image:**
```
POST /api/website-images/upload
Headers: { Authorization: Bearer <token> }
Content-Type: multipart/form-data
Body: { key: "home_hero", image: <file> }
Response: { "id": "uuid", "key": "home_hero", "imageUrl": "https://s3...", "updatedAt": "..." }
```

### Frontend Integration

- Create a custom hook `useWebsiteImage(key: string)` that fetches and caches website images.
- On public pages, replace static image imports with dynamic URLs from this API.
- Use Next.js `<Image>` with `loader` prop or `unoptimized` for S3 URLs.
- Add a **fallback**: if the API returns no image for a key, use the current static image as default.

**Seeding:** On first deployment, backend should seed the `website_images` table with the current static image URLs as defaults so the admin panel shows them immediately.

---

## 5. Admin Panel — Offerings (Vazhipadu)

### Route: `/admin/offerings`

**UI:**
- Top: "Add New Offering" button
- Table listing all offerings with columns:
  - Icon (small preview)
  - Title (English)
  - Price
  - Show on Home Page (toggle/badge)
  - Actions (Edit, Delete)
- Pagination if needed (likely small dataset, so optional)

### Add/Edit Offering Modal or Page

**Form Fields:**
| Field | Type | Required | Notes |
|---|---|---|---|
| Icon | File upload | Yes | Small icon/image for the offering |
| Title (English) | Text | Yes | Default display language |
| Title (Hindi) | Text | No | If empty, English shown |
| Title (Italian) | Text | No | |
| Title (Kannada) | Text | No | |
| Title (Malayalam) | Text | No | |
| Title (Tamil) | Text | No | |
| Title (Telugu) | Text | No | |
| Description (English) | Textarea | Yes | |
| Description (Hindi) | Textarea | No | |
| Description (Italian) | Textarea | No | |
| Description (Kannada) | Textarea | No | |
| Description (Malayalam) | Textarea | No | |
| Description (Tamil) | Textarea | No | |
| Description (Telugu) | Textarea | No | |
| Price | Number | Yes | In INR (₹) |
| Show on Home Page | Checkbox/Toggle | Yes | Default: false |

**Multi-language UI tip:** Use tabs for each language (EN | HI | IT | KN | ML | TA | TE) to keep the form compact. English tab should have a required indicator.

### Home Page Limit Rule

- **Maximum offerings on home page: 6** (matches current 3-column × 2-row grid)
- When toggling "Show on Home Page" ON:
  - Frontend should call `GET /api/offerings?showOnHomePage=true` to count
  - If count >= 6, show error toast: "Maximum 6 offerings can be shown on the home page. Please uncheck another offering first."
  - Do NOT submit the update

### API Calls

```
GET    /api/offerings                          → List all offerings
GET    /api/offerings?showOnHomePage=true       → Home page offerings only (limit 6)
GET    /api/offerings/:id                      → Single offering
POST   /api/offerings          [Auth]          → Create offering (multipart/form-data for icon)
PUT    /api/offerings/:id      [Auth]          → Update offering
DELETE /api/offerings/:id      [Auth]          → Delete offering
```

**GET /api/offerings response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "icon": "https://s3.../icon.png",
      "title": {
        "en": "Ganapathi Homam",
        "ml": "ഗണപതി ഹോമം",
        "hi": "गणपति होम"
      },
      "description": {
        "en": "Sacred fire ritual...",
        "ml": "..."
      },
      "price": 500,
      "showOnHomePage": true,
      "createdAt": "...",
      "updatedAt": "..."
    }
  ],
  "total": 12
}
```

### Public Page Integration

**Home Page — Sacred Offerings / Vazhipadu Section:**
- Call: `GET /api/offerings?showOnHomePage=true`
- Display: Show icon, title (in current language, fallback to English), and description only — **NO price on home page**
- Limit: API returns max 6
- Keep existing card design (3-col grid)
- "View All Offerings" button → navigates to `/offering`

**Offering Page (`/offering`):**
- Call: `GET /api/offerings`
- Display: All offerings with icon, title, description, **price**, and WhatsApp booking button
- Keep existing alternating card design
- Replace hardcoded data with API response
- Show translated content based on current i18n language

---

## 6. Admin Panel — Ceremonies & Rituals

### Route: `/admin/ceremonies`

**UI:**
- Top: "Add New Ceremony" button
- Table with columns:
  - Image (thumbnail)
  - Title (English)
  - Show on Home Page (toggle/badge)
  - Actions (Edit, Delete)

### Add/Edit Ceremony Form

**Fields:**
| Field | Type | Required | Notes |
|---|---|---|---|
| Image | File upload | Yes | Ceremony/ritual image |
| Title (en, hi, it, kn, ml, ta, te) | Text | en required | Multi-language tabs |
| Description (en, hi, it, kn, ml, ta, te) | Textarea | en required | Multi-language tabs |
| Show on Home Page | Toggle | Yes | Default: false |

### Home Page Limit Rule

- **Maximum ceremonies on home page: 3** (matches current 3-column grid)
- Same validation logic as offerings

### API Calls

```
GET    /api/ceremonies                           → List all
GET    /api/ceremonies?showOnHomePage=true        → Home page only (limit 3)
GET    /api/ceremonies/:id                       → Single ceremony
POST   /api/ceremonies          [Auth]           → Create
PUT    /api/ceremonies/:id      [Auth]           → Update
DELETE /api/ceremonies/:id      [Auth]           → Delete
```

**Response structure:**
```json
{
  "data": [
    {
      "id": "uuid",
      "image": "https://s3.../ceremony.jpg",
      "title": { "en": "Vishnumaya Swami Narthana Darshanam", "ml": "..." },
      "description": { "en": "...", "ml": "..." },
      "showOnHomePage": true,
      "createdAt": "...",
      "updatedAt": "..."
    }
  ],
  "total": 5
}
```

### New Frontend Page: `/ceremonies` (Public)

**Create a new public page** at `src/app/ceremonies/page.tsx`:
- Hero section (dynamic image from website-images API, key: `ceremonies_hero`)
- List all ceremonies in a grid (similar to offering page design)
- Each card: image, title, description
- Click on a card → navigate to `/ceremonies/[id]`

**Single Ceremony Page** at `src/app/ceremonies/[id]/page.tsx`:
- Hero with ceremony image (full-width)
- Title, full description
- "Book This Ritual" CTA (WhatsApp link)
- Back to ceremonies link

### Public Page Integration

**Home Page — Sacred Ceremonies / Rituals & Darshanam Section:**
- Call: `GET /api/ceremonies?showOnHomePage=true`
- Display: Image, title, short description (3-column grid)
- "Learn More About Rituals" button → navigates to `/ceremonies`
- Each card gets a "View Details" button → `/ceremonies/:id`

---

## 7. Admin Panel — Temple Guidelines

### Route: `/admin/guidelines`

**UI:**
- Top: "Add New Guideline" button
- Sortable/orderable list (drag-and-drop reorder would be ideal)
- Each item shows: order number, title (English), actions (Edit, Delete)

### Add/Edit Guideline Form

**Fields:**
| Field | Type | Required |
|---|---|---|
| Title (en, hi, it, kn, ml, ta, te) | Text | en required |
| Description (en, hi, it, kn, ml, ta, te) | Textarea | en required |
| Sort Order | Number | Yes (auto-increment) |

### API Calls

```
GET    /api/guidelines                     → List all (sorted by sortOrder)
POST   /api/guidelines          [Auth]     → Create
PUT    /api/guidelines/:id      [Auth]     → Update
DELETE /api/guidelines/:id      [Auth]     → Delete
PUT    /api/guidelines/reorder  [Auth]     → Reorder: { ids: ["id1", "id2", ...] }
```

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "title": { "en": "Dress Code", "ml": "..." },
      "description": { "en": "Wear traditional or modest clothing...", "ml": "..." },
      "sortOrder": 1
    }
  ]
}
```

### Public Page Integration — Home Page

**Home Page — Temple Etiquette / Devotee Guidelines Section:**

Currently this section has minimal content. **Redesign it** with:

- Section title: "Temple Etiquette" (pre-title) / "Devotee Guidelines" (title)
- Below the title, display guidelines as a visually appealing list/grid:
  - **Design option:** A 2-column or 3-column grid of cards, each card showing:
    - A numbered circle or icon
    - Guideline title (bold)
    - Guideline description (smaller text)
    - Card style: cream background, subtle border, rounded corners
  - Alternatively: an accordion-style expandable list
- Call: `GET /api/guidelines`
- Show all guidelines (no limit needed as the list is usually small, 5-10 items)
- Maintain the existing decorative dividers above and below the section
- Smooth reveal animation on scroll (use existing `useReveal` hook)

---

## 8. Admin Panel — Gallery

### Route: `/admin/gallery`

**UI:**
- Top bar: "Add Images" button + "Manage Categories" button
- Filter bar: Category dropdown filter + "Show on Home Page" filter
- Image grid: Thumbnails with overlay showing category badge and home page badge
- Each image: hover shows Edit/Delete buttons
- Bulk select & delete option (optional nice-to-have)

### Manage Categories Sub-section

- Modal or inline section to:
  - List all categories
  - Add new category (just a name — single language, no multi-language needed)
  - Edit category name
  - Delete category (only if no images use it, else show warning)

### Add Image Form/Modal

**Fields:**
| Field | Type | Required |
|---|---|---|
| Image file | File upload | Yes |
| Category | Dropdown (select from existing) | Yes |
| Show on Home Page | Toggle | Default: false |

### Home Page Limit Rule

- **Maximum gallery images on home page: 6** (matches current masonry grid)
- Same validation logic as offerings

### API Calls

```
# Categories
GET    /api/gallery/categories                  → List all categories
POST   /api/gallery/categories      [Auth]      → Create category { "name": "Temple Events" }
PUT    /api/gallery/categories/:id  [Auth]      → Update
DELETE /api/gallery/categories/:id  [Auth]      → Delete (reject if images exist)

# Gallery Images
GET    /api/gallery                              → List all images (supports pagination)
GET    /api/gallery?showOnHomePage=true           → Home page images (limit 6)
GET    /api/gallery?category=:categoryId         → Filter by category
POST   /api/gallery              [Auth]          → Upload image (multipart/form-data)
PUT    /api/gallery/:id          [Auth]          → Update image metadata
DELETE /api/gallery/:id          [Auth]          → Delete image
```

**Gallery item response:**
```json
{
  "id": "uuid",
  "imageUrl": "https://s3.../gallery/img.jpg",
  "category": { "id": "uuid", "name": "Temple Events" },
  "showOnHomePage": true,
  "createdAt": "..."
}
```

### Public Page Integration

**Home Page — Divine Moments / Sacred Gallery Section:**
- Call: `GET /api/gallery?showOnHomePage=true`
- Display in existing masonry grid layout (max 6 images)
- "View Full Gallery" → `/gallery`

**Gallery Page (`/gallery`) — Replace "coming soon":**
- Hero section (dynamic image from website-images, key: `gallery_hero`)
- Category filter bar at top:
  - "All" button (default, selected state)
  - One button per category (fetched from `GET /api/gallery/categories`)
  - Horizontal scrollable on mobile
  - Active category highlighted
- Image grid below (masonry or uniform grid):
  - Responsive: 3 cols desktop, 2 cols tablet, 1 col mobile
  - Click on image → lightbox/modal showing full-size image
  - Lazy loading for performance
- Pagination or "Load More" button if many images
- Call: `GET /api/gallery` or `GET /api/gallery?category=:id`

---

## 9. Admin Panel — Festivals & Announcements

### Route: `/admin/festivals`

**UI:**
- Top: "Add New Festival/Announcement" button
- Table with columns:
  - Image (thumbnail)
  - Title (English)
  - Date/Period
  - Status (upcoming/past based on date)
  - Actions (Edit, Delete)

### Add/Edit Festival Form

**Fields:**
| Field | Type | Required |
|---|---|---|
| Image | File upload | Yes |
| Title (en, hi, it, kn, ml, ta, te) | Text | en required |
| Description (en, hi, it, kn, ml, ta, te) | Textarea (rich text preferred) | en required |
| Start Date | Date picker | Yes |
| End Date | Date picker | No (single-day event if empty) |
| Show on Home Page | Toggle | Default: false |

### Home Page Limit Rule

- **Maximum festivals on home page: 3**

### API Calls

```
GET    /api/festivals                            → List all
GET    /api/festivals?showOnHomePage=true         → Home page only (limit 3)
GET    /api/festivals/:id                        → Single festival
POST   /api/festivals          [Auth]            → Create
PUT    /api/festivals/:id      [Auth]            → Update
DELETE /api/festivals/:id      [Auth]            → Delete
```

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "image": "https://s3.../festival.jpg",
      "title": { "en": "Mandala Pooja", "ml": "..." },
      "description": { "en": "Annual grand festival...", "ml": "..." },
      "startDate": "2025-12-15",
      "endDate": "2025-12-25",
      "showOnHomePage": true,
      "createdAt": "..."
    }
  ],
  "total": 3
}
```

### New Home Page Section — Festivals & Announcements

**Add a new section** on the home page between the Gallery section and the Blessings CTA section.

**Design:**
- Background: Cream (#faf5eb) or white (alternate from gallery)
- Section title: "Festivals & Announcements" with pre-title "Sacred Calendar"
- 3-column card grid (responsive: 1 col mobile, 2 tablet, 3 desktop)
- Each card:
  - Image at top (aspect ratio 16:10)
  - Date badge overlaid on image (temple-red background, white text)
  - Title below image
  - Short description (truncated to 2-3 lines)
  - "Read More" link
- "View All Festivals" button → `/festivals`
- Call: `GET /api/festivals?showOnHomePage=true`

### New Public Pages

**Festivals List Page** at `src/app/festivals/page.tsx`:
- Hero section (dynamic image, key: `festivals_hero`)
- Grid of all festival cards
- Each card clickable → `/festivals/[id]`

**Single Festival Page** at `src/app/festivals/[id]/page.tsx`:
- Full-width festival image at top
- Title, date range, full description
- Back to festivals link
- Share buttons (optional)

---

## 10. Admin Panel — Leads (Contact Form Submissions)

### Route: `/admin/leads`

**UI:**
- Table with columns:
  - Date/Time
  - Name
  - Email
  - Phone
  - Message (truncated, expandable on click)
  - Status (New / Read) — optional
- Sort by date (newest first)
- Search/filter by name or email
- Pagination (20 per page)
- Click on a row → expand to see full message
- Optional: "Mark as Read" toggle
- Optional: Export to CSV button

### Contact Form Integration

**Modify `ContactForm.tsx`:**
- In addition to (or instead of) EmailJS, submit the form to the backend:
```
POST /api/leads
Body: {
  "name": "John Doe",
  "phone": "+919876543210",
  "email": "john@example.com",
  "message": "I would like to know about..."
}
Response: { "id": "uuid", "createdAt": "..." }
```
- Keep EmailJS as a secondary notification channel if desired, but the primary storage should be the backend database.

### API Calls

```
GET    /api/leads              [Auth]     → List leads (paginated, sorted)
GET    /api/leads?search=john  [Auth]     → Search leads
PUT    /api/leads/:id/read     [Auth]     → Mark as read
DELETE /api/leads/:id          [Auth]     → Delete lead
```

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+919876543210",
      "message": "I would like to know about...",
      "isRead": false,
      "createdAt": "2025-01-15T14:30:00Z"
    }
  ],
  "total": 56,
  "page": 1,
  "limit": 20
}
```

---

## 11. Public Pages — Dynamic Integration

### Home Page (`/`) — Section-by-Section Changes

1. **Hero Section** — Replace static `/Hero-Banner.jpg` with dynamic image from `GET /api/website-images` (key: `home_hero`). Fallback to static image.

2. **About Section** — Replace static `/Home-About.jpeg` with dynamic image (key: `home_about`). Text stays static (i18n managed).

3. **Deities Section** — Replace `Deities-1.jpeg` with key `home_deities_1`, `Deities-2.jpeg` with key `home_deities_2`.

4. **Offerings Section** — Replace hardcoded offerings with `GET /api/offerings?showOnHomePage=true`. Show max 6. Display title + description only (no price). Use current card design.

5. **Ceremonies Section** — Replace hardcoded ceremonies with `GET /api/ceremonies?showOnHomePage=true`. Show max 3. Each card links to `/ceremonies/:id`.

6. **Visit Section** — Keep static (timing data is static/hardcoded via i18n).

7. **Etiquette/Guidelines Section** — Redesign to show guidelines from `GET /api/guidelines`. New card-based or list-based design.

8. **Gallery Section** — Replace static images with `GET /api/gallery?showOnHomePage=true`. Max 6 images in masonry grid.

9. **NEW: Festivals Section** — Add new section. Call `GET /api/festivals?showOnHomePage=true`. Max 3 cards.

10. **Blessings CTA** — Keep static.

### About Page (`/about-us`)

- Hero image → key: `about_hero`
- Heritage image → key: `about_heritage`
- Each deity image → respective key: `about_deity_vishnumaya`, `about_deity_bhadrakali`, etc.

### Offering Page (`/offering`)

- Hero image → key: `offering_hero`
- Offerings list → `GET /api/offerings` (all, with price)
- Replace hardcoded offerings with API data

### Contact Page (`/contact`)

- Hero image → key: `contact_hero`
- Contact form → `POST /api/leads` (primary) + EmailJS (optional secondary)

### Gallery Page (`/gallery`)

- Complete redesign from "coming soon" to full gallery with category filters (see Section 8)

### New Pages to Create

- `/ceremonies` — Ceremonies list page
- `/ceremonies/[id]` — Single ceremony page
- `/festivals` — Festivals list page
- `/festivals/[id]` — Single festival page

---

## 12. Hero Section Height Fix

**Current state:**
- Home page hero: `min-h-screen` (correct)
- About page hero: `min-h-[70vh]`
- Offering page hero: `min-h-[60vh]`
- Contact page hero: `min-h-[60vh]`

**Fix:** Change ALL non-home hero sections to match home page height:

**Files to update:**
- `src/components/pages/about/AboutHero.tsx` — Change `min-h-[70vh]` → `min-h-screen`
- `src/components/pages/offering/OfferingHero.tsx` — Change `min-h-[60vh]` → `min-h-screen`
- `src/components/pages/contact/ContactHero.tsx` — Change `min-h-[60vh]` → `min-h-screen`
- All new pages (ceremonies, gallery, festivals) — Use `min-h-screen`

---

## 13. API Service Layer & Token Management

### Create `src/lib/api/client.ts`

A centralized API client (using `fetch` or `axios`) that:
- Prepends `NEXT_PUBLIC_API_URL` to all requests
- Automatically attaches `Authorization: Bearer <token>` header for authenticated requests
- Handles 401 responses by redirecting to `/admin/login`
- Handles error responses uniformly (toast notifications)
- Supports `multipart/form-data` for file uploads

### Create `src/lib/api/endpoints.ts`

Named API functions for every endpoint:

```typescript
// Auth
export const loginAdmin = (data: LoginDto) => post('/auth/login', data);
export const logoutAdmin = () => post('/auth/logout');
export const getMe = () => get('/auth/me');

// Analytics
export const trackVisit = (data: VisitDto) => post('/analytics/visit', data);
export const getAnalyticsSummary = () => authGet('/analytics/summary');
export const getModuleSummary = () => authGet('/analytics/module-summary');

// Website Images
export const getWebsiteImages = () => get('/website-images');
export const uploadWebsiteImage = (data: FormData) => authPost('/website-images/upload', data);

// Offerings
export const getOfferings = (params?: object) => get('/offerings', params);
export const getOffering = (id: string) => get(`/offerings/${id}`);
export const createOffering = (data: FormData) => authPost('/offerings', data);
export const updateOffering = (id: string, data: FormData) => authPut(`/offerings/${id}`, data);
export const deleteOffering = (id: string) => authDelete(`/offerings/${id}`);

// Ceremonies
export const getCeremonies = (params?: object) => get('/ceremonies', params);
export const getCeremony = (id: string) => get(`/ceremonies/${id}`);
export const createCeremony = (data: FormData) => authPost('/ceremonies', data);
export const updateCeremony = (id: string, data: FormData) => authPut(`/ceremonies/${id}`, data);
export const deleteCeremony = (id: string) => authDelete(`/ceremonies/${id}`);

// Guidelines
export const getGuidelines = () => get('/guidelines');
export const createGuideline = (data: object) => authPost('/guidelines', data);
export const updateGuideline = (id: string, data: object) => authPut(`/guidelines/${id}`, data);
export const deleteGuideline = (id: string) => authDelete(`/guidelines/${id}`);
export const reorderGuidelines = (ids: string[]) => authPut('/guidelines/reorder', { ids });

// Gallery
export const getGalleryCategories = () => get('/gallery/categories');
export const createGalleryCategory = (data: object) => authPost('/gallery/categories', data);
export const updateGalleryCategory = (id: string, data: object) => authPut(`/gallery/categories/${id}`, data);
export const deleteGalleryCategory = (id: string) => authDelete(`/gallery/categories/${id}`);
export const getGalleryImages = (params?: object) => get('/gallery', params);
export const uploadGalleryImage = (data: FormData) => authPost('/gallery', data);
export const updateGalleryImage = (id: string, data: object) => authPut(`/gallery/${id}`, data);
export const deleteGalleryImage = (id: string) => authDelete(`/gallery/${id}`);

// Festivals
export const getFestivals = (params?: object) => get('/festivals', params);
export const getFestival = (id: string) => get(`/festivals/${id}`);
export const createFestival = (data: FormData) => authPost('/festivals', data);
export const updateFestival = (id: string, data: FormData) => authPut(`/festivals/${id}`, data);
export const deleteFestival = (id: string) => authDelete(`/festivals/${id}`);

// Leads
export const submitLead = (data: object) => post('/leads', data);
export const getLeads = (params?: object) => authGet('/leads', params);
export const markLeadRead = (id: string) => authPut(`/leads/${id}/read`);
export const deleteLead = (id: string) => authDelete(`/leads/${id}`);
```

---

## 14. Reusable Admin Components

Build these shared components for the admin panel (under `src/components/admin/`):

| Component | Purpose |
|---|---|
| `AdminLayout.tsx` | Sidebar + topbar + content wrapper |
| `Sidebar.tsx` | Navigation sidebar with links and icons |
| `DataTable.tsx` | Reusable table with sorting, pagination, search |
| `StatCard.tsx` | Dashboard stat cards (icon, label, value) |
| `ImageUploader.tsx` | Drag-and-drop image upload with preview and progress |
| `MultiLangTabs.tsx` | Tabbed input for multi-language fields (EN/HI/IT/KN/ML/TA/TE) |
| `ConfirmDialog.tsx` | Confirmation modal for delete actions |
| `Toast.tsx` | Toast notification system (success, error, warning) |
| `FormField.tsx` | Consistent form field wrapper (label, input, error) |
| `Badge.tsx` | Status badges (active, home page, new, etc.) |
| `LoadingSpinner.tsx` | Loading states for tables and pages |
| `EmptyState.tsx` | Empty state for tables with no data |
| `Breadcrumb.tsx` | Page breadcrumb navigation |
| `PageHeader.tsx` | Admin page header with title and action buttons |

---

## Summary of New Routes

### Admin Routes (Protected)
| Route | Page |
|---|---|
| `/admin` | Redirect to dashboard or login |
| `/admin/login` | Login page |
| `/admin/dashboard` | Analytics dashboard |
| `/admin/website-images` | Manage static images |
| `/admin/offerings` | CRUD offerings |
| `/admin/ceremonies` | CRUD ceremonies |
| `/admin/guidelines` | CRUD guidelines |
| `/admin/gallery` | Manage gallery + categories |
| `/admin/festivals` | CRUD festivals |
| `/admin/leads` | View form submissions |

### New Public Routes
| Route | Page |
|---|---|
| `/ceremonies` | List ceremonies |
| `/ceremonies/[id]` | Single ceremony |
| `/festivals` | List festivals |
| `/festivals/[id]` | Single festival |
| `/gallery` | Full gallery (replace coming soon) |

---

## New Dependencies to Install

```bash
npm install axios react-hot-toast react-dropzone
# OR use native fetch + custom toast — keep dependencies minimal
```

---

## Notes for Frontend Developer

1. **All public GET requests are unauthenticated.** Only admin panel mutations (POST/PUT/DELETE) require auth.
2. **Image URLs from S3** — Use `next.config.ts` to add S3 domain to `images.remotePatterns` for Next.js Image optimization.
3. **Coordinate with backend developer** — Use this document and `backend-task.md` as the shared contract. API routes, request/response shapes, and field names must match exactly.
4. **Multi-language fields** are always stored as JSON objects: `{ "en": "...", "ml": "...", "hi": "..." }`. On the frontend, access with `data.title[i18n.language] || data.title.en`.
5. **Loading states** — Every API-dependent section should show a skeleton/shimmer loader while fetching.
6. **Error states** — Show a subtle error message or retry button if an API call fails on public pages. Never show a blank section.
7. **SEO** — For public pages, consider using Server Components or `generateMetadata` for dynamic titles/descriptions on ceremony and festival single pages.
