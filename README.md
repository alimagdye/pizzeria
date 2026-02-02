# 🍕 Padre Gino’s Pizzeria — Full-Stack Pizza Ordering App

A modern **full-stack web application** for browsing pizzas, managing a cart, and interacting with a restaurant system.

This project demonstrates **production-style frontend architecture** using advanced React patterns, TanStack tools, API integration, caching, pagination, and testing.

---

## 🚀 Project Overview

This app simulates an online pizzeria where users can:

- View available pizzas  
- See the **Pizza of the Day**  
- Navigate between multiple pages  
- Add pizzas to a cart  
- Browse paginated data  
- Interact with a backend API  
- Experience fast UI due to smart caching  

---

## 🧠 Project Structure

```
pizzeria/
│
├── api/         → Backend (Node.js + SQLite)
└── front-end/   → Frontend (React + TanStack stack)
```

---

# 🎨 Frontend (Built by Me)

The frontend is a **modern React application** built with scalable architecture and real-world tooling.

## ⚛️ Core Stack

- React 18
- Vite (build tool)
- Modular component architecture

---

## 📡 Data Fetching & Caching

The project uses **TanStack Query** for managing server data.

### Features implemented:

- API data fetching  
- Automatic caching of server responses  
- Background refetching  
- Loading & error state management  
- Request deduplication  

### ⏳ Smart Cache Behavior

The app uses **time-limited caching**:

- Data is stored in memory after the first request  
- If the user navigates back to a previous page, **no new request is made**  
- Data is reused from cache  
- After a defined time limit, the cache becomes stale and data refetches automatically  

This improves:

- Performance  
- User experience  
- Network efficiency  

---

## 📄 Pagination (Frontend-Handled)

Pagination is implemented on the frontend using TanStack Query.

### Behavior:

- Each page of data has its **own cache entry**
- Visiting Page 1 → cached  
- Going to Page 2 → cached  
- Returning to Page 1 → **instant load from cache (no request)**  
- After cache expiration → background refetch  

This mimics how real production dashboards and SaaS apps handle large datasets.

---

## 🪟 Modal System (React Portal)

The app includes a **popup modal** that is rendered **outside the main React root (`#root`)** using **React Portals**.

### Why this matters:

- Prevents CSS stacking issues  
- Allows overlays to escape parent layout constraints  
- Used for dialogs, confirmations, and overlays  
- Common in production UI systems  

This demonstrates understanding of advanced React rendering patterns.

---

## 🧭 Routing

The app uses **TanStack Router**.

Features:

- File-based routing
- Lazy-loaded pages
- Type-safe route tree
- Scalable route structure

---

## 🧩 Architecture Patterns Used

- Separation of API logic from UI
- Custom React hooks (`usePizzaOfTheDay`, `useCurrency`)
- Global state with React Context
- Error boundaries for runtime safety
- Lazy loading for performance
- Modular folder structure
- Portal-based modal system  

---

## 🧪 Testing

Testing is done with:

- Vitest
- React Testing Library

Tests cover:

- UI components  
- Custom hooks  
- Route-related behavior  

---

# 🖥 Backend

The backend provides:

- REST API endpoints  
- Pizza data  
- Static assets  
- SQLite database  

Due to the lack of time I had, the backend was initially provided, but I am fully capable of building a similar backend using:

- Node.js  
- Express  
- Database integration  
- API routing  
- Middleware  

---

# 📂 Key Frontend Folders

| Folder | Purpose |
|--------|---------|
| `src/api/` | Backend API communication |
| `src/routes/` | Application pages |
| `src/__tests__/` | Component and hook tests |
| `src/context.jsx` | Global state |
| `src/` | UI components and hooks |

---

# ⚙️ How to Run Locally

### 1️⃣ Start Backend

```bash
cd api
npm install
npm run dev
```

### 2️⃣ Start Frontend

```bash
cd front-end
npm install
npm run dev
```

Open the local development URL shown by Vite.

---

# 🎯 Skills Demonstrated

- Modern React development  
- Server state management  
- API integration  
- Frontend caching strategies  
- Pagination handling  
- Scalable routing  
- Performance optimization
- React Portals for modals  
- Testing frontend applications  
- Clean architecture & project structure  

---

# 📌 Author

**Ali Magdy**  
Backend-focused developer with strong interest in full-stack systems and scalable application architecture.
