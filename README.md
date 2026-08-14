# MehngaiCheck 🇵🇰

**Crowdsourced Price Intelligence for Pakistan**

MehngaiCheck helps Pakistani consumers determine whether the price they're being charged for everyday products is reasonable compared with recent prices submitted by other users in the same area.

> _"Know the price before you pay."_

---

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Auth**: JWT (HTTP-only cookies), bcryptjs
- **Validation**: Zod

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v7
- **Data Fetching**: TanStack Query v5
- **Forms**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

---

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Clone & Setup

```bash
# Backend
cd server
cp .env.example .env    # Edit with your MongoDB URI & secrets
npm install

# Frontend
cd ../client
npm install
```

### 2. Configure Environment

Edit `server/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/mehngaicheck
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRES_IN=7d
PORT=5000
ADMIN_EMAIL=admin@mehngaicheck.pk
ADMIN_PASSWORD=Admin@123
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### 3. Seed the Database

```bash
cd server
npm run seed
```

This creates:
- Admin account (from env vars)
- 5 demo users
- 6 categories
- 17 products
- 11 locations (Karachi, Lahore, Islamabad)
- 100+ demo price submissions

### 4. Run

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

---

## Default Credentials

| Role  | Email                    | Password   |
|-------|--------------------------|------------|
| Admin | admin@mehngaicheck.pk    | Admin@123  |

---

## API Endpoints

### Auth
| Method | Endpoint             | Auth     | Description         |
|--------|----------------------|----------|---------------------|
| POST   | /api/auth/register   | Public   | Register user       |
| POST   | /api/auth/login      | Public   | Login user          |
| POST   | /api/auth/logout     | Public   | Logout user         |
| GET    | /api/auth/me         | User     | Get current user    |

### Products
| Method | Endpoint              | Auth     | Description                    |
|--------|-----------------------|----------|--------------------------------|
| GET    | /api/products         | Public   | List products (search, filter) |
| GET    | /api/products/:id     | Public   | Get single product             |
| POST   | /api/products         | Admin    | Create product                 |
| PATCH  | /api/products/:id     | Admin    | Update product                 |
| DELETE | /api/products/:id     | Admin    | Delete product                 |

### Categories
| Method | Endpoint               | Auth     | Description       |
|--------|------------------------|----------|-------------------|
| GET    | /api/categories        | Public   | List categories   |
| POST   | /api/categories        | Admin    | Create category   |
| PATCH  | /api/categories/:id    | Admin    | Update category   |
| DELETE | /api/categories/:id    | Admin    | Delete category   |

### Locations
| Method | Endpoint          | Auth     | Description                  |
|--------|-------------------|----------|------------------------------|
| GET    | /api/locations    | Public   | List locations (?grouped=true) |

### Prices
| Method | Endpoint                          | Auth     | Description              |
|--------|-----------------------------------|----------|--------------------------|
| POST   | /api/prices                       | User     | Submit a price           |
| GET    | /api/prices/product/:productId    | Public   | Get approved prices      |
| GET    | /api/prices/compare/:productId    | Public   | Compare price (with verdict) |
| GET    | /api/prices/my-submissions        | User     | Get user's submissions   |

### Admin
| Method | Endpoint                          | Auth     | Description         |
|--------|-----------------------------------|----------|---------------------|
| GET    | /api/admin/stats                  | Admin    | Dashboard stats     |
| GET    | /api/admin/prices                 | Admin    | All submissions     |
| PATCH  | /api/admin/prices/:id/approve     | Admin    | Approve submission  |
| PATCH  | /api/admin/prices/:id/reject      | Admin    | Reject submission   |
| GET    | /api/admin/users                  | Admin    | List users          |

---

## Price Comparison Engine

The core intelligence is in `server/src/services/priceIntelligence.service.js`.

### How It Works
1. Queries approved submissions for the same product, city, and area
2. Requires **≥ 5 submissions** before making a comparison
3. Calculates **median** (not average) — resistant to outliers
4. Compares submitted price against median

### Verdicts
| Verdict         | Condition              | Meaning                                    |
|-----------------|------------------------|--------------------------------------------|
| TYPICAL         | Within ±10% of median  | Price is within the normal range            |
| BELOW_TYPICAL   | >10% below median      | Price is lower than typical — good deal     |
| ABOVE_TYPICAL   | >10% above median      | Price is higher than typical                |
| ANOMALY         | >30% from median       | Price is significantly different from local data |

### Important Notes
- Only **approved** submissions are used for calculations
- The system **never claims prices are official** — all data is crowdsourced
- Language used is always "based on recent approved submissions"

---

## Project Structure

```
MehngaiCheck/
├── server/
│   └── src/
│       ├── config/          # DB connection, env validation
│       ├── controllers/     # Route handlers
│       ├── middleware/       # Auth, admin, error handling
│       ├── models/          # Mongoose schemas
│       ├── routes/          # Express route definitions
│       ├── services/        # Price intelligence engine
│       ├── seed/            # Database seeding
│       └── app.js           # Express app entry point
│
├── client/
│   └── src/
│       ├── api/             # Axios API modules
│       ├── components/      # Reusable UI, layout, price, product
│       ├── context/         # Auth context
│       ├── hooks/           # Custom hooks
│       ├── lib/             # Validators, utils
│       ├── pages/           # Page components
│       ├── routes/          # Route definitions + guards
│       └── App.jsx          # Root component
│
└── README.md
```

---

## Known MVP Limitations

- No GPS or map-based location — uses predefined cities/areas
- No image uploads or receipt scanning
- No AI-powered price normalization
- No real-time notifications (WebSockets)
- No payment integration
- No business accounts
- No advanced analytics dashboard
- No Redis caching
- Seed data is demo data — not verified real-world prices

---

## Disclaimer

MehngaiCheck is a crowdsourced platform. All prices are based on user submissions and may not reflect official or current market rates. We do not guarantee accuracy of any prices shown.

---

**Built for Pakistan 🇵🇰**
