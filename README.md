# ⚡ ShopWave — Full-Stack E-Commerce Application

A complete Amazon-like e-commerce platform built with React, Node.js, Express, and MongoDB.

---

## 🗂️ Project Structure

```
ecommerce/
├── backend/
│   ├── server.js                  # Express server entry point
│   ├── .env                       # Environment variables
│   ├── seed.js                    # Database seeder (16 sample products + 2 users)
│   ├── package.json
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── models/
│   │   ├── User.js                # User schema (name, email, password, role)
│   │   ├── Product.js             # Product schema
│   │   └── Order.js               # Order schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   └── orderController.js
│   └── middleware/
│       └── authMiddleware.js      # JWT protect + admin guard
│
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── index.css              # Global styles + CSS variables
        ├── App.js                 # Router + context providers
        ├── context/
        │   ├── AuthContext.js     # JWT auth state
        │   └── CartContext.js     # Cart state (localStorage)
        ├── services/
        │   └── api.js             # Axios instance + all API calls
        ├── components/
        │   ├── Navbar.js / .css
        │   ├── ProductCard.js / .css
        │   ├── Loader.js / .css
        │   ├── Footer.js / .css
        │   └── ProtectedRoute.js
        └── pages/
            ├── Home.js / .css
            ├── Products.js / .css
            ├── ProductDetail.js / .css
            ├── Cart.js / .css
            ├── Checkout.js / .css
            ├── Login.js
            ├── Register.js
            ├── Auth.css           # Shared auth styles
            ├── Orders.js / .css
            ├── OrderDetail.js / .css
            └── Admin.js / .css
```

---

## ⚙️ Prerequisites

- **Node.js** v18+ (https://nodejs.org)
- **MongoDB** running locally on port 27017 (https://www.mongodb.com/try/download/community)
- **npm** v9+

---

## 🚀 Quick Start

### Step 1 — Clone / place the project
Place the `ecommerce/` folder wherever you like.

### Step 2 — Install dependencies

```bash
# Backend
cd ecommerce/backend
npm install

# Frontend (new terminal)
cd ecommerce/frontend
npm install
```

### Step 3 — Configure environment

The `.env` file is already created in `backend/`. Update it if needed:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

### Step 4 — Seed the database

```bash
cd ecommerce/backend
node seed.js
```

This creates:
- **16 sample products** across all categories
- **Admin user**: `admin@shopwave.com` / `admin123`
- **Regular user**: `john@example.com` / `user123`

### Step 5 — Start the backend

```bash
cd ecommerce/backend
npm run dev        # with nodemon (auto-restart)
# or
npm start          # without nodemon
```

Backend runs at: **http://localhost:5000**

### Step 6 — Start the frontend

```bash
cd ecommerce/frontend
npm start
```

Frontend runs at: **http://localhost:3000**

---

## 🔑 API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login, returns JWT |
| GET | `/api/auth/profile` | User | Get logged-in user profile |

### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/products` | Public | List products (supports `?keyword=`, `?category=`, `?page=`, `?limit=`) |
| GET | `/api/products/featured` | Public | Get top-rated products |
| GET | `/api/products/:id` | Public | Get single product |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |

### Orders
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/orders` | User | Place a new order |
| GET | `/api/orders/myorders` | User | Get logged-in user's orders |
| GET | `/api/orders` | Admin | Get all orders |
| GET | `/api/orders/:id` | User/Admin | Get order by ID |
| PUT | `/api/orders/:id/status` | Admin | Update order status |

---

## 🎨 Features

### Frontend
- ✅ **Responsive Navbar** — logo, search, cart icon with badge, user menu
- ✅ **Category bar** — quick filter by category
- ✅ **Home Page** — hero banner, category grid, featured products, promo banner, latest arrivals, trust badges
- ✅ **Product Listing** — sidebar category filter, pagination, search
- ✅ **Product Detail** — image, price, rating, description, quantity selector, add to cart
- ✅ **Shopping Cart** — add/remove/update qty, subtotal, tax, shipping, free shipping threshold
- ✅ **Checkout** — shipping form, order summary, place order
- ✅ **Auth Pages** — login + register with demo credentials autofill
- ✅ **Orders History** — list all user orders with status badges
- ✅ **Order Detail** — progress tracker, item list, shipping address, status
- ✅ **Admin Dashboard** — stats cards, product CRUD (modal), order management with status dropdown
- ✅ **Protected Routes** — user routes redirect to login, admin routes guard non-admins

### Backend
- ✅ ES Module syntax (`import`/`export`) throughout
- ✅ JWT authentication with 30-day expiry
- ✅ bcrypt password hashing (salt rounds: 10)
- ✅ Role-based access control (user / admin)
- ✅ Product search, category filter, pagination
- ✅ Stock management (decremented on order)
- ✅ Order status workflow: Pending → Processing → Shipped → Delivered

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router 6, Axios |
| Styling | CSS3 with custom properties (no UI library) |
| Backend | Node.js, Express.js (ES Modules) |
| Database | MongoDB, Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Dev | nodemon |

---

## 🐛 Troubleshooting

**MongoDB connection error**
- Make sure MongoDB is running: `mongod` or start via MongoDB Compass
- Check `MONGO_URI` in `backend/.env`

**CORS errors**
- Backend allows `http://localhost:3000` and `http://localhost:5173` by default
- Update `backend/server.js` CORS origin if using a different port

**"Module not found" errors**
- Run `npm install` in both `backend/` and `frontend/` directories

**Products not showing**
- Run the seed script: `cd backend && node seed.js`

---

## 🔐 Security Notes for Production

1. Change `JWT_SECRET` to a strong random string (use `openssl rand -hex 64`)
2. Set `NODE_ENV=production`
3. Use a cloud MongoDB URI (MongoDB Atlas)
4. Add rate limiting (`express-rate-limit`)
5. Add input sanitization (`express-mongo-sanitize`)
6. Use HTTPS in production
7. Don't commit `.env` to version control

---

## 📦 Sample Product Data

The seeder adds 16 products across all categories:
- **Electronics**: iPhone 15 Pro Max, Sony WH-1000XM5, MacBook Air M3, Samsung 65" QLED TV
- **Clothing**: Nike Air Max 270, Levi's 501 Jeans, Patagonia Nano Puff Jacket
- **Books**: The Psychology of Money, Atomic Habits
- **Home & Garden**: Dyson V15, Instant Pot, Weber Grill
- **Sports**: Bowflex Dumbbells, Peloton Bike+
- **Beauty**: Charlotte Tilbury Magic Cream
- **Toys**: LEGO Technic Bugatti Chiron

---

Made with ❤️ — ShopWave E-Commerce Platform
