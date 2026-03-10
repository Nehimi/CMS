# ⛪ Church Management System (CMS) & Digital Presence

A visually stunning, full-stack digital platform designed to elevate the church's online presence, streamline operations, and deeply engage with the congregation. Built with modern web technologies, this platform serves both as a beautiful public-facing website and an administrative tool.

## ✨ Highlights

- **Ultra-Modern UI/UX:** Crafted with immersive fluid animations (`framer-motion`), glassmorphism, and a high-contrast dark/light mode toggle.
- **Dynamic Content:** Interactive sections including Testimonies, News & Editorial grids, Service schedules, and detailed Ministries pages.
- **Robust Tech Stack:** Powered by the MERN stack (MongoDB, Express, React, Node.js) configured with Vite for lightning-fast performance.
- **Responsive Design:** A fully responsive architecture that looks breathtaking on mobile, tablet, and desktop displays.

---

## 🚀 Key Features

### 🌐 Public Facing Portal
- **Immersive Landing Page:** Captivating hero section with floating elements, live statistics, and service highlights.
- **Ministries Hub:** Dedicated spaces for Youth, Choir, Children, and Prayer ministries with specialized sub-pages.
- **News & Editorial:** A dynamic masonry/grid editorial section featuring the latest church news, complete with detailed article views, galleries, and comments (`/news/:id`).
- **Testimonies:** A beautiful grid of congregant testimonies with an interactive story submission modal and detailed reading pages (`/testimonies/:id`).
- **Offerings & Donations:** A secure interface (Premium/Gold aesthetic) for tithes, offerings, and special pledges.
- **Services & Events:** Detailed breakdown of weekly services and upcoming special events.

### 🔐 Administrative & Member Portals 
- **User Authentication:** Secure login and registration flows for members.
- **Dashboard Overview:** (In progress) Real-time stats on membership, attendance, and finances.
- **Content Management:** Tools for authorized users to publish news, approve testimonies, and manage events.

---

## 🛠️ Technology Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 19, Vite |
| **Styling & Animation** | CSS/Tailwind, Framer Motion, Lucide React (Icons) |
| **Routing** | React Router DOM v7 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose |
| **Authentication** | Clerk (Identity and User Management) |

---

## 📂 Project Structure

```text
church-management-system/
├── client/                # React/Vite Frontend
│   ├── src/
│   │   ├── components/    # Reusable UI (Navbar, Footer, ScrollToTop)
│   │   ├── pages/         # Landing, News, Testimonies, Offerings, etc.
│   │   ├── index.css      # Custom animations, fonts, text utilities
│   │   └── App.jsx        # Routing configuration
│   ├── package.json
│   └── vite.config.js
└── server/                # Node.js Backend API
    ├── controllers/
    ├── models/
    ├── routes/
    └── index.js
```

---

## 🏃‍♂️ Running the Application Locally

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB instance (Local or Atlas)

### 1. Clone & Install
```bash
git clone https://github.com/Nehimi/CMS.git
cd "Church managment system"

# Install Backend Dependencies
cd server
npm install

# Install Frontend Dependencies
cd ../client
npm install
```

### 2. Environment Setup
Create a `.env` file in the `server` folder:
```text
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLERK_SECRET_KEY=your_clerk_secret_key
```

And in the `client` folder:
```text
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

### 3. Start Development Servers
```bash
# Terminal 1: Start Backend Server
cd server
npm run dev

# Terminal 2: Start Frontend Vite Server
cd client
npm run dev
```

The frontend will be available at `http://localhost:5173`.

---

## 🌟 Future Roadmap
- [ ] Complete robust Admin Dashboard for member analytics.
- [ ] Integrate real payment gateway (Stripe/PayPal) into the Offerings page.
- [ ] Add live-streaming integration for remote services.
- [ ] Expand the Digital Library for sermon audio/video archives.

---

*Built with ❤️ for the Church Community to proclaim the work of the Cross in the digital age.*