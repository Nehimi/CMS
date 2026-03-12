# CMS Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [API Documentation](#api-documentation)
5. [Deployment](#deployment)
6. [User Guide](#user-guide)
7. [Troubleshooting](#troubleshooting)

---

## Project Overview

This is a Church Content Management System (CMS) built with React, Node.js, and MongoDB. It provides a complete solution for managing church members, testimonies, contacts, and content.

### Tech Stack
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB
- **Authentication**: Clerk
- **Deployment**: Vercel
- **Database**: MongoDB Atlas

### Features
- Member management with roles (admin, editor, member)
- Testimony management and approval system
- Contact form and response system
- Real-time notifications
- Responsive design
- Authentication and authorization

---

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account
- Clerk account for authentication

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Nehimi/CMS.git
   cd CMS
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   cd server
   npm install
   
   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Environment Variables**
   
   **Server (.env)**:
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://your-mongodb-connection-string
   CLERK_PUBLISHABLE_KEY=your-clerk-publishable-key
   CLERK_SECRET_KEY=your-clerk-secret-key
   CLERK_WEBHOOK_SECRET=your-webhook-secret
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```
   
   **Client (.env)**:
   ```
   VITE_CLERK_PUBLISHABLE_KEY=your-clerk-publishable-key
   VITE_API_BASE_URL=http://localhost:5000
   ```

4. **Start the application**
   ```bash
   # Start backend server
   cd server
   npm run dev
   
   # Start frontend (in separate terminal)
   cd ../client
   npm run dev
   ```

---

## Configuration

### Environment Variables

#### Production Environment Variables

**Backend (Vercel)**:
- `MONGO_URI`: MongoDB Atlas connection string
- `CLERK_PUBLISHABLE_KEY`: Clerk publishable key
- `CLERK_SECRET_KEY`: Clerk secret key
- `CLERK_WEBHOOK_SECRET`: Clerk webhook secret
- `EMAIL_USER`: Email for notifications
- `EMAIL_PASS`: Email app password

**Frontend (Vercel)**:
- `VITE_CLERK_PUBLISHABLE_KEY`: Clerk publishable key
- `VITE_API_BASE_URL`: Backend API URL

### CORS Configuration

The backend CORS is configured to allow:
- Local development: `http://localhost:5173`
- Production frontend URLs: 
  - `https://alpha-cms.vercel.app`
  - `https://alpha-backend-psi.vercel.app`

---

## API Documentation

### Authentication
All API endpoints (except `/api/users`) require authentication via Clerk.

### User Management

#### Get Current User
```http
POST /api/users/me
Authorization: Bearer {clerk_token}
```

#### Get All Users
```http
GET /api/users?page=1&limit=10&search=john&role=admin&isActive=true
Authorization: Bearer {clerk_token}
```

#### Update User Role
```http
PATCH /api/users/{id}
Authorization: Bearer {clerk_token}
Content-Type: application/json

{
  "role": "admin",
  "isActive": true
}
```

#### Delete User
```http
DELETE /api/users/{id}
Authorization: Bearer {clerk_token}
```

### Contact Management

#### Get All Contacts
```http
GET /api/contacts?page=1&limit=10&status=new&category=general
```

#### Update Contact Status
```http
PATCH /api/contacts/{id}/status
Content-Type: application/json

{
  "status": "read",
  "notes": ["Processed via admin panel"]
}
```

### Testimony Management

#### Get All Testimonies
```http
GET /api/testimonies/admin/all
Authorization: Bearer {clerk_token}
```

#### Update Testimony Status
```http
PATCH /api/testimonies/{id}/status
Content-Type: application/json

{
  "status": "approved"
}
```

---

## Deployment

### Vercel Deployment

#### Frontend Deployment
1. Connect repository to Vercel
2. Add environment variables:
   - `VITE_CLERK_PUBLISHABLE_KEY`
   - `VITE_API_BASE_URL`
3. Automatic deployment on push to main branch

#### Backend Deployment
1. Connect repository to Vercel
2. Add environment variables:
   - `MONGO_URI`
   - `CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `CLERK_WEBHOOK_SECRET`
   - `EMAIL_USER`
   - `EMAIL_PASS`

### Environment-Specific URLs

- **Local Development**:
  - Frontend: `http://localhost:5173`
  - Backend: `http://localhost:5000`

- **Production**:
  - Frontend: `https://alpha-cms.vercel.app`
  - Backend: `https://alpha-backend-psi.vercel.app`

---

## User Guide

### Admin Dashboard

#### Overview
- View system statistics
- Monitor recent activity
- Access quick actions

#### Member Management
1. Navigate to **Members** tab
2. **View all members** with pagination
3. **Search and filter** by:
   - Name or email
   - Role (admin, editor, member)
   - Active/inactive status
4. **Manage member roles**:
   - Promote to admin/editor
   - Deactivate/reactivate accounts
   - Delete members

#### Testimony Management
1. Navigate to **Testimonies** tab
2. **Review pending testimonies**
3. **Approve or reject** submissions
4. **Delete inappropriate content**

#### Contact Management
1. Navigate to **Interactions** tab
2. **View contact submissions**
3. **Mark as read/unread**
4. **Send email responses**
5. **Add internal notes**

### User Roles

#### Admin
- Full system access
- Manage all users
- View all statistics
- Manage system settings

#### Editor
- Content management
- User management (limited)
- View statistics

#### Member
- View public content
- Submit testimonies
- Contact forms

---

## Troubleshooting

### Common Issues

#### "No members found" on Vercel
**Cause**: Missing environment variables
**Solution**:
1. Check Vercel dashboard → Environment Variables
2. Add `MONGO_URI` and Clerk keys
3. Redeploy application

#### CORS Errors
**Cause**: Frontend URL not in CORS whitelist
**Solution**:
1. Update `server/index.js` CORS configuration
2. Add frontend URL to allowed origins
3. Redeploy backend

#### Authentication Issues
**Cause**: Missing Clerk configuration
**Solution**:
1. Verify Clerk keys in environment variables
2. Check webhook configuration
3. Test with Clerk dev tools

#### Database Connection Issues
**Cause**: Invalid MongoDB connection string
**Solution**:
1. Verify MongoDB Atlas credentials
2. Check IP whitelist in MongoDB
3. Test connection locally

### Debug Steps

1. **Check browser console** for JavaScript errors
2. **Monitor network tab** for API calls
3. **Verify environment variables** in Vercel dashboard
4. **Test API endpoints** directly
5. **Check Vercel function logs**

---

## Development

### Project Structure
```
CMS/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── services/     # API services
│   │   └── context/      # React context
│   ├── public/             # Static assets
│   └── package.json
├── server/                # Node.js backend
│   ├── controllers/         # Route handlers
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middleware/         # Express middleware
│   └── package.json
├── docs/                  # Documentation
└── README.md
```

### Scripts

#### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

#### Database Management
```bash
cd server
node create_test_users.js    # Create test users
node check_contacts.js     # Check contact data
```

---

## Support

For technical support or questions:
1. Check this documentation
2. Review GitHub issues
3. Contact development team

---

*Last updated: March 2026*
