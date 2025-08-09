# Server - Cloth Shop API

1. Copy `.env.example` to `.env` and fill secrets
2. Install deps: `npm install`
3. Start dev: `npm run dev`

API endpoints:
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- Products: `GET /api/products`, `GET /api/products/:id` (+ admin: `POST/PUT/DELETE`)
- Payments: `POST /api/payments/intent`
- Orders: `POST /api/orders`, `GET /api/orders/mine`, `GET /api/orders/:id`, `POST /api/orders/mark-paid`