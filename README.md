# ZipLnk — Premium URL Shortener

ZipLnk is a premium, high-performance link management platform. It offers a stunning red-and-black glassmorphic user interface, customizable link aliases, live click analytics, user authentication, and interactive profile avatar selection.

---

## 🚀 Key Features

* **Premium Red & Black Glassmorphism**: High-contrast, dark-mode design with glowing red indicators, frosted-glass cards, and ambient background blurs.
* **Responsive Dashboard Stack**: A vertical-stacked layout providing maximum workspace width for analytics tables, eliminating clipped data.
* **Custom URL Aliases**: Users can generate shortened URLs with custom brand slug keywords (e.g. `localhost:3000/my-promo`).
* **Real-time Metrics**: Tracks and displays click counts instantly with glowing indicator badges.
* **Custom User Avatars**: Choose from 6 pre-loaded high-fidelity profile pictures directly on the dashboard with live global updates (synced with Redux).
* **Link Management (Deletions)**: Securely delete short URLs with immediate UI hot-refresh powered by React Query.
* **Security & Auth**: Protected route navigation using TanStack Router guards, secure HTTP-only cookies, and JWT sessions.

---

## 🛠️ Tech Stack

### Frontend
* **Core**: React 18, Vite
* **State Management**: Redux Toolkit (Auth state), TanStack Query v5 (Data fetching and mutations)
* **Routing**: TanStack Router (Guard protection & redirection)
* **Styling**: TailwindCSS v4.0 (Custom scrollbars, frosted glassmorphic borders, and radial glows)
* **Typography**: *Plus Jakarta Sans* (SaaS/Dashboard geometric font) & *Space Grotesk* (futuristic headings)

### Backend
* **Core**: Node.js, Express.js
* **Database**: MongoDB & Mongoose (Schema validation, indexes, pre-save hook hashing)
* **Auth**: JSON Web Tokens (JWT) & bcrypt.js (Secure passwords)

---

## ⚙️ Project Setup

### 1. Prerequisites
Ensure you have **Node.js** (v18+) and **MongoDB** installed and running locally.

### 2. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd BACKEND
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `BACKEND` directory and configure the environment variables:
   ```env
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/url-shortner
   JWT_SECRET=your_super_secret_jwt_key
   APP_URL=http://localhost:3000
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The backend will run on `http://localhost:3000`.*

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd FRONTEND
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on `http://localhost:5173`.*

---

## 📁 Project Structure

```
├── Avatars/                 # Source directories for profile avatars
├── BACKEND/
│   ├── src/
│   │   ├── config/          # MongoDB configuration
│   │   ├── controller/      # Route controllers (URL shortener, Auth, Users)
│   │   ├── dao/             # Data Access Object database query layer
│   │   ├── middleware/      # Auth verification middlewares
│   │   ├── models/          # Mongoose database schemas (User, ShortUrl)
│   │   ├── routes/          # Express route boundaries
│   │   ├── utils/           # Error handlers, async wrappers, token helpers
│   └── app.js               # Express main application
└── FRONTEND/
    ├── public/              # Static assets (favicons, public avatars)
    ├── src/
    │   ├── api/             # Frontend network request utilities (Axios)
    │   ├── components/      # UI components (NavBar, Forms, UserUrl table)
    │   ├── pages/           # Pages (Dashboard, HomePage, AuthPage)
    │   ├── routing/         # TanStack Router route trees
    │   ├── store/           # Redux Toolkit global store and slices
    │   ├── utils/           # Axios interceptors and route helper functions
    │   ├── index.css        # Tailwind directives and global typography
    │   └── main.jsx         # Application entry point
    └── index.html           # Main HTML index preloading Google Fonts
```

---

## 🔒 Security & Safe Commits
A root `.gitignore` is configured to ensure that local secrets (like `.env`) and dependency folders (`node_modules`) are **never** committed or pushed to your GitHub repository.
