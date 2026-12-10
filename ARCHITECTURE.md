# NCA Campus Market — Modular Monolith Architecture Framework

> **Domain:** `ncacampus.com.ng`  
> **Tagline:** *Buy. Sell. Connect. Across Campuses.*  
> **Architecture Style:** Modular Monolith Backend (`NestJS + TypeScript`) + Mobile-First SSR/PWA Frontend (`Next.js + TypeScript`) sharing typed domain contracts (`@nca/shared`), backed by `PostgreSQL`, `Redis`, and `S3-compatible Object Storage + CDN` behind `Cloudflare`.

---

## 1. High-Level System Architecture

```mermaid
flowchart LR
    U[Student / Seller / Business / Admin Browser] -->|HTTPS / WAF / CDN| CF[Cloudflare Edge]
    M[Future Flutter Android/iOS App] -->|HTTPS /api/v1| CF

    CF --> FE[Next.js Frontend\napps/frontend\nSSR + Mobile-First + PWA]
    CF --> API[NestJS Modular Monolith\napps/backend\n/api/v1]

    FE -->|Typed REST /api/v1| API

    API --> PG[(PostgreSQL\nSource of Truth + FTS)]
    API --> RD[(Redis\nCache + Rate Limit + Queues)]
    API --> S3[(S3-Compatible Storage + CDN\nWebP Images & Proofs)]
    API -.->|Phase 2| PGW[Paystack / Flutterwave\nvia PaymentProviderPort]
    API -.->|Scale-up| MS[Meilisearch\nvia SearchEnginePort]
```

### Core Architectural Principles (from Project Document)
1. **Modular Monolith, Not Microservices:** Single deployable backend (`apps/backend`) with strict domain module boundaries so any module (e.g., Search, Media, Payments) can be extracted later without a rewrite.
2. **Clean Versioned API (`/api/v1`):** Serves both the Next.js web frontend and the future Flutter Android/iOS mobile app from the same business logic.
3. **Revenue-Ready from Day One:** All monetization entities (`plans`, `subscriptions`, `promotion_types`, `promotions`, `ad_slots`, `sponsored_ads`, `storefronts`, `payments`, `revenue_ledger`, `coupons`) are built into the schema and gated by database-backed **Feature Switches** (`settings` table).
4. **Provider-Independent Payments:** `PaymentProviderPort` decouples business logic from payment providers (`ManualTransferAdapter` at Phase 1, `PaystackAdapter` / `FlutterwaveAdapter` at Phase 2).
5. **Owner-Controlled Assets:** All code, schemas, Dockerfiles, and configs live in the owner's repository with full handover portability.

---

## 2. Monorepo Workspace Structure

```text
NCA CAMPUS MARKET PLACE/
├── pnpm-workspace.yaml
├── package.json
├── tsconfig.base.json
├── docker-compose.yml              # Local PostgreSQL 16, Redis 7, MinIO S3
├── .env.example
├── ARCHITECTURE.md
├── packages/
│   └── shared/                     # @nca/shared: Enums, DTOs, Feature Flags, Payment State Machine
│       └── src/
│           ├── enums.ts
│           ├── contracts.ts
│           └── index.ts
├── apps/
│   ├── backend/                    # @nca/backend: NestJS Modular Monolith (/api/v1)
│   │   ├── Dockerfile
│   │   ├── prisma/
│   │   │   └── schema.prisma       # Complete PostgreSQL schema (V1 + Revenue-Ready)
│   │   └── src/
│   │       ├── main.ts             # Helmet, CORS, /api/v1 prefix, ValidationPipe, ResponseInterceptor
│   │       ├── app.module.ts
│   │       ├── prisma/             # Global PrismaService
│   │       ├── common/
│   │       │   ├── decorators/     # @Roles, @RequireFeature
│   │       │   ├── guards/         # RolesGuard, FeatureSwitchGuard
│   │       │   └── interceptors/   # Standardized ApiResponse<T> envelope
│   │       └── modules/
│   │           ├── health/         # GET /api/v1/health
│   │           ├── settings/       # Feature switches & global config (NGN, limits)
│   │           ├── institutions/   # Nigerian states, tertiary institutions, campuses
│   │           ├── categories/     # Admin-managed categories & sub-categories
│   │           ├── adverts/        # Listings, SearchEnginePort (Postgres FTS -> Meilisearch), view/click tracking
│   │           ├── media/          # Image validation (JPEG/PNG/WebP, <=5MB), EXIF strip, WebP pipeline
│   │           ├── moderation/     # Suspicious advert reports, moderation queue, phone blocking
│   │           ├── monetization/   # Plans, promotions, ad slots, storefronts, auto-expiry @Cron job
│   │           ├── payments/       # PaymentProviderPort, ManualTransferAdapter, PaystackAdapter, RevenueLedger
│   │           └── admin/          # Role-scoped overview & AuditLog
│   └── frontend/                   # @nca/frontend: Next.js App Router + Tailwind CSS
│       ├── Dockerfile
│       ├── next.config.ts
│       ├── tailwind.config.ts      # NCA Brand Palette: Red > Black > Blue > White
│       ├── public/
│       │   └── manifest.webmanifest # PWA installability (Q&A P9)
│       └── src/
│           ├── lib/api-client.ts   # Typed /api/v1 client + config fetcher
│           └── app/
│               ├── layout.tsx      # NCA Header, Footer, Legal links
│               ├── (public)/
│               │   ├── page.tsx    # Mobile-first Jiji-style Homepage & Search
│               │   └── adverts/[slug]/page.tsx # Advert detail, WhatsApp/Call CTAs, Safety Tips
│               ├── (dashboard)/
│               │   └── seller/page.tsx # Seller dashboard + feature-gated Boost CTA
│               └── (admin)/
│                   └── admin/page.tsx  # Admin Control Panel & Feature Switch view
```

---

## 3. Backend Modular Monolith Boundaries (`apps/backend`)

| Module | Responsibility | Key Ports / Contracts | Access / Guards |
| :--- | :--- | :--- | :--- |
| `settings` | Feature switches (`feature.*`, `policy.*`), currency (`NGN`), limits | `SettingsService.isFeatureEnabled()` | Public read (`/settings/public`), `SUPER_ADMIN` write |
| `institutions` | Nigerian states, universities, polytechnics, colleges, campuses | `GET /institutions`, `GET /institutions/states` | Public read |
| `categories` | Hierarchical product/service categories | `GET /categories` | Public read |
| `adverts` | Advert CRUD, view & contact-click counters, search | `SEARCH_ENGINE_PORT` (`PostgresSearchAdapter`) | Public browse; Seller write |
| `media` | File type/size validation, no executables, WebP + EXIF strip | `MediaService.validateImageFile()` | Authenticated upload |
| `moderation` | Report suspicious adverts, block fraudulent accounts & phones | `POST /moderation/reports` | `MODERATOR`, `SUPER_ADMIN` |
| `monetization` | Plans, subscriptions, promotions, ad slots, storefronts, auto-expiry | `@RequireFeature(...)`, `runAutoExpiryJob()` | `FeatureSwitchGuard` |
| `payments` | Manual proof queue, gateway adapters, `RevenueLedger` | `PaymentProviderPort`, `canTransitionPayment()` | `FINANCE`, `SUPER_ADMIN` |
| `admin` | Dashboard KPIs, `AuditLog`, `SiteContent` | `GET /admin/overview`, `GET /admin/audit-logs` | `SUPER_ADMIN`, `MODERATOR`, `FINANCE` |

---

## 4. Monetization Feature Switches & Payment State Machine

### 4.1 Gradual Rollout via Feature Switches
All revenue features are built into the codebase and **default to `false`** at Phase 0 Launch (`DEFAULT_FEATURE_FLAGS` in `packages/shared/src/enums.ts`):
- `feature.featured_adverts`
- `feature.paid_promotions`
- `feature.premium_accounts`
- `feature.sponsored_ads`
- `feature.storefronts`
- `feature.online_payments`

### 4.2 Payment Lifecycle (`packages/shared/src/contracts.ts`)

```mermaid
stateDiagram-v2
    [*] --> PENDING
    PENDING --> AWAITING_VERIFICATION: Manual transfer proof uploaded
    PENDING --> APPROVED: Online gateway webhook confirmed
    PENDING --> CANCELLED: User cancelled
    AWAITING_VERIFICATION --> APPROVED: Admin/Finance approved
    AWAITING_VERIFICATION --> REJECTED: Admin/Finance rejected
    APPROVED --> ACTIVE: Benefit activated + RevenueLedger credited
    APPROVED --> REFUNDED: Admin refund
    ACTIVE --> EXPIRED: Scheduled auto-expiry job
    ACTIVE --> REFUNDED: Admin refund
```

---

## 5. Security, Speed & SEO Baseline

- **Security:** `helmet()` HTTP headers, `ThrottlerModule` rate limiting, strict `ValidationPipe` (`whitelist: true`, `forbidNonWhitelisted: true`), RBAC (`SUPER_ADMIN`, `MODERATOR`, `FINANCE`, `SELLER`, `STUDENT`, `BUSINESS`), Admin 2FA fields in schema, and immutable `AuditLog` for pricing/feature/payment actions.
- **Image Safety:** `MediaService` restricts uploads to `image/jpeg`, `image/png`, `image/webp` (`<= 5 MB`), rejecting executables and stripping EXIF metadata before storing in S3-compatible object storage.
- **Speed & Mobile-First:** Next.js App Router SSR/ISR with `avif`/`webp` image optimization, minimal client JS, and PWA manifest (`manifest.webmanifest`) for low-bandwidth Nigerian mobile networks.
- **SEO:** Clean advert slugs (`/adverts/[slug]`), per-page metadata, and server-rendered category/institution landing pages.

---

## 6. Running Locally

```bash
# 1. Start PostgreSQL, Redis, and MinIO (S3)
docker compose up -d

# 2. Copy environment variables
cp .env.example .env

# 3. Install workspace dependencies
pnpm install

# 4. Generate Prisma client & run initial migration
pnpm --filter @nca/backend prisma:generate
pnpm --filter @nca/backend prisma:migrate

# 5. Start Backend (:4000) and Frontend (:3000)
pnpm dev:backend
pnpm dev:frontend
```
