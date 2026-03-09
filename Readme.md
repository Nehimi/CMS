# ⛪ Redeemed by the work of the Cross (Church) - CMS

![Church Management Banner](file:///C:/Users/hp/.gemini/antigravity/brain/8cb0dc7a-6836-4b6f-bca3-5f6dd768b04d/church_management_banner_1773035761467.png)

## 📋 Overview
The **Church Management System** is a comprehensive, full-stack web application designed to empower churches with tools for efficient member management, event scheduling, financial tracking, and streamlined communication. Built using the modern **MERN Stack**, it provides a robust and scalable solution for religious organizations of all sizes.

---e

## 🚀 Key Features

### 👤 User Authentication & Roles
- **Multi-Role Access Control**: 
  - **Admin**: Full system control and configuration.
  - **Pastor**: Management of ministries, announcements, and spiritual oversight.
  - **Member**: Access to personal profiles, events, and announcements.
- **Secure Authentication**: Implementation of JWT (JSON Web Tokens) for secure, stateless sessions.

### 👥 Member Management
- Comprehensive CRUD operations for church members.
- Detailed member profiles and history.
- Advanced search and filtering capabilities to manage large congregations.

### 📅 Event & Attendance Management
- **Event Lifecycle**: Create, update, and manage church-wide or group-specific events.
- **Attendance Tracking**: Digital recording of weekly service attendance with automated reporting.
- **Reporting**: Visualize attendance trends to better understand congregation engagement.

### 💰 Donation & Finance Management
- Precise tracking of tithes, offerings, and special donations.
- Generation of detailed financial reports for transparency and planning.
- Historical data tracking for individual donors.

### 🏢 Ministry & Group Management
- Organize members into specific groups (e.g., Youth, Choir, Prayer Team).
- Assign leadership roles within ministries.

### 📢 Announcement System
- Real-time updates and announcements posted by administration.
- Centralized hub for members to stay informed about church activities.

### 📊 Interactive Dashboard
- Real-time statistics including:
  - Total membership count.
  - Weekly attendance metrics.
  - Recent financial contributions.
  - Interactive "Upcoming Events" calendar.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js, Axios, Modern CSS (Vanilla/Tailwind) |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose ODM |
| **Authentication** | JWT (JSON Web Token), bcrypt.js |
| **Architecture** | MVC (Models, Controllers, Routes) |

---

## 📂 Project Structure

```text
church-management-system/
├── client/                # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Dashboard, Login, Profiles
│   │   └── services/      # API integration (Axios)
└── server/                # Node.js/Express Backend
    ├── models/            # Mongoose Schemas (Users, Members, etc.)
    ├── controllers/       # Business Logic
    ├── routes/            # REST API Endpoints
    └── middleware/        # Auth & Validation
```

---

## 🛠️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/church-management-system.git
   ```

2. **Install Dependencies**:
   ```bash
   # For Backend
   cd server && npm install
   
   # For Frontend
   cd client && npm install
   ```

3. **Environment Configuration**:
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ```

4. **Run the Application**:
   ```bash
   # Run Backend (from /server)
   npm run dev
   
   # Run Frontend (from /client)
   cd ../client && npm start
   ```

---

## 🌟 Future Enhancements
- 📧 **Automated Notifications**: Email and SMS alerts for upcoming events.
- 📄 **Export Functionality**: One-click PDF/CSV reports for financial and attendance data.
- 📱 **Mobile Application**: Dedicated React Native app for congregants.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Built with ❤️ for the Church community.*