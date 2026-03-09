# ui-sepay-integration

A Next.js 14 frontend for viewing and filtering SePay Payment Orders.

## API Contract (from api-docs.json)

Endpoint: `GET /payment-orders`

| Param        | Type   | Default | Notes              |
|-------------|--------|---------|--------------------|
| `page`       | number | 1       | min: 1             |
| `limit`      | number | 20      | min: 1, max: 100   |
| `status`     | string | —       | CREATED \| PENDING \| PAID \| FAILED \| CANCELED |
| `orderCode`  | string | —       | partial match      |
| `customerId` | string | —       | exact match        |

## Architecture

```
Browser → Next.js /api/orders (proxy route) → Backend API
```

The Next.js API route at `app/api/orders/route.ts` proxies all requests to the backend. This avoids CORS issues entirely — the browser never calls the backend directly.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and set `API_BASE_URL` to your backend:

```env
API_BASE_URL=http://localhost:3000
```

> If you're using the companion NestJS BFF (port 3001 with `/api` prefix), use:
> `API_BASE_URL=http://localhost:3001/api`

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — or if port 3000 is taken by the backend, Next.js will use 3001 automatically.

### 4. Build & start production

```bash
npm run build
npm run start
```

## CORS note

Because all backend calls are proxied through `app/api/orders/route.ts`, **the browser never directly calls the backend**. You do not need to configure CORS on the backend for this frontend to work.

If you bypass the proxy and call the backend directly from the browser in future, you would need to add CORS headers on the backend for your frontend origin.

## Response shape

The app handles the most common NestJS paginated response shapes automatically (see `lib/api.ts` → `normalizeResponse`):

- `{ data: [], pagination: { page, limit, total, totalPages } }` ← primary
- `{ data: [], meta: { page, take, itemCount, pageCount } }` ← nest-paginate
- `{ items: [], total, page, limit, totalPages }` ← flat

If your backend returns something different, adjust `normalizeResponse` in `lib/api.ts`.

## File structure

```
├── app/
│   ├── api/orders/route.ts    # Proxy → backend GET /payment-orders
│   ├── layout.tsx
│   ├── page.tsx               # Main page (client component)
│   └── globals.css
├── components/
│   ├── payment-order-filters.tsx
│   ├── payment-order-table.tsx
│   └── pagination.tsx
├── lib/
│   └── api.ts                 # fetchOrders + response normalizer
├── types/
│   └── payment-order.ts       # TypeScript interfaces
├── .env.local.example
└── api-docs.json              # Source of truth for API contract
```
