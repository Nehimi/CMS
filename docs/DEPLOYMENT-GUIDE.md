# Deployment Guide

## Overview

This CMS is designed for deployment on Vercel with separate frontend and backend deployments.

---

## Prerequisites

### Required Accounts
- **GitHub Repository**: Code must be pushed to GitHub
- **Vercel Account**: For deployment
- **MongoDB Atlas**: Database hosting
- **Clerk Account**: Authentication service

### Environment Variables Preparation

#### Backend Variables
```bash
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_key
CLERK_SECRET_KEY=sk_test_your_clerk_secret
CLERK_WEBHOOK_SECRET=whsec_your_webhook_secret
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

#### Frontend Variables
```bash
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_key
VITE_API_BASE_URL=https://your-backend-url.vercel.app
```

---

## Frontend Deployment

### Step 1: Connect to Vercel

1. **Login to Vercel Dashboard**
   - Visit: https://vercel.com/dashboard

2. **Import Project**
   - Click "Add New Project"
   - Select "Import Git Repository"
   - Choose your GitHub repository
   - Select the `client` folder as root directory

3. **Configure Build Settings**
   - **Framework Preset**: Vite
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### Step 2: Add Environment Variables

1. **Go to Project Settings**
   - Click on your project → Settings
   - Select "Environment Variables"

2. **Add Required Variables**:
   ```
   VITE_CLERK_PUBLISHABLE_KEY=pk_test_dXB3YXJkLXNhaWxmaXNoLTkuY2xlcmsuYWNjb3VudHMuZGV2JA
   VITE_API_BASE_URL=https://alpha-backend-psi.vercel.app
   ```

3. **Environment Selection**
   - Production: Use production variables
   - Preview: Can use test variables

### Step 3: Deploy

1. **Automatic Deployment**
   - Vercel automatically deploys on push to main branch
   - Monitor deployment in dashboard

2. **Manual Deployment**
   - Click "Deployments" tab
   - Click "Redeploy" for latest deployment

---

## Backend Deployment

### Step 1: Connect to Vercel

1. **Import Backend Repository**
   - Click "Add New Project"
   - Select same GitHub repository
   - Select the `server` folder as root directory

2. **Configure Serverless Settings**
   - **Framework Preset**: Other
   - **Root Directory**: `server`
   - **Build Command**: Leave empty (Node.js)
   - **Output Directory**: Leave empty
   - **Install Command**: `npm install`

### Step 2: Add Environment Variables

1. **Critical Variables**:
   ```
   MONGO_URI=mongodb+srv://nehimiagulufa748_db_user:azmDH1TMKSgpApj5@cluster0.4mjc2du.mongodb.net/church_cms
   CLERK_PUBLISHABLE_KEY=pk_test_dXB3YXJkLXNhaWxmaXNoLTkuY2xlcmsuYWNjb3VudHMuZGV2JA
   CLERK_SECRET_KEY=sk_test_ZorCqC75wF9NMcdvO6ei3zBKHzfgfBDYnzGewRhp3v
   CLERK_WEBHOOK_SECRET=whsec_mILKyasdckPdKsEhna+V89zELh1v1q2j
   EMAIL_USER=nehimiagulufa@gmail.com
   EMAIL_PASS=Sumaso4060
   ```

2. **Optional Variables**:
   ```
   NODE_ENV=production
   PORT=5000
   ```

### Step 3: Configure Domain

1. **Default Domain**
   - Vercel provides: `your-project-name.vercel.app`
   - Can add custom domain later

2. **API Routes**
   - All routes prefixed with `/api`
   - Example: `https://your-project.vercel.app/api/users`

---

## CORS Configuration

### Frontend URLs to Allow
```javascript
// In server/index.js
app.use(cors({
    origin: [
        process.env.FRONTEND_URL || 'http://localhost:5173',
        'https://alpha-cms.vercel.app',      // Your frontend
        'https://alpha-backend-psi.vercel.app'  // Your backend (for testing)
    ],
    credentials: true
}));
```

### Update CORS for New Domains
1. **Add new frontend URL** to the origin array
2. **Redeploy backend**
3. **Test connection** between frontend and backend

---

## Database Setup

### MongoDB Atlas Configuration

1. **Create Cluster**
   - Go to MongoDB Atlas
   - Create new cluster (M0 free tier is sufficient)

2. **Configure Network Access**
   - Add IP: `0.0.0.0/0` (allows all access)
   - Or add Vercel's IP ranges

3. **Create Database User**
   - Username: `nehimiagulufa748_db_user`
   - Password: Generate strong password
   - Grant read/write permissions

4. **Get Connection String**
   - Click "Connect" → "Drivers"
   - Copy MongoDB URI
   - Include username/password in URI

---

## Production URLs

### Current Deployment
- **Frontend**: https://alpha-cms.vercel.app
- **Backend**: https://alpha-backend-psi.vercel.app

### URL Structure
```
Frontend:
├── /                    # Dashboard home
├── /admin              # Admin dashboard
├── /members            # Member management
├── /testimonies        # Testimony management
└── /contacts           # Contact management

Backend:
├── /api/users          # User CRUD operations
├── /api/contacts       # Contact management
├── /api/testimonies    # Testimony management
├── /api/admin          # Admin statistics
└── /api/webhooks/clerk  # Clerk webhooks
```

---

## Testing Deployment

### Pre-Deployment Checklist

#### Frontend
- [ ] Environment variables set in Vercel
- [ ] API base URL points to production backend
- [ ] Clerk keys are production ready
- [ ] Build completes successfully
- [ ] Routes work correctly

#### Backend
- [ ] MongoDB connection string is valid
- [ ] All Clerk keys configured
- [ ] CORS allows frontend URL
- [ ] Email service configured
- [ ] Health endpoint responds

### Post-Deployment Testing

1. **Health Check**
   ```bash
   curl https://your-backend.vercel.app/api/health
   ```

2. **Authentication Test**
   - Login to frontend
   - Check Clerk authentication
   - Verify token generation

3. **API Testing**
   ```bash
   # Test users endpoint
   curl -H "Authorization: Bearer {token}" \
        https://your-backend.vercel.app/api/users
   
   # Test contacts endpoint
   curl https://your-backend.vercel.app/api/contacts
   ```

4. **Database Connection**
   - Check Vercel function logs
   - Verify MongoDB connection success
   - Test data retrieval

---

## Monitoring

### Vercel Dashboard

1. **Function Logs**
   - Monitor API errors
   - Check performance metrics
   - View request/response logs

2. **Analytics**
   - Track visitor statistics
   - Monitor error rates
   - Performance optimization

3. **Usage Metrics**
   - Function execution time
   - Bandwidth consumption
   - Build time analysis

### MongoDB Atlas

1. **Performance Metrics**
   - Query performance
   - Index optimization
   - Connection pooling

2. **Security Monitoring**
   - Access logs
   - Failed login attempts
   - Suspicious activity

---

## Troubleshooting

### Common Deployment Issues

#### "Deployment Failed"
**Causes:**
- Build errors
- Missing dependencies
- Incorrect build command

**Solutions:**
- Check build logs in Vercel
- Verify package.json scripts
- Test build locally

#### "Environment Variables Not Working"
**Causes:**
- Variables not added to Vercel
- Incorrect variable names
- Missing required variables

**Solutions:**
- Double-check variable names
- Verify Vercel project settings
- Redeploy after changes

#### "CORS Errors"
**Causes:**
- Frontend URL not whitelisted
- Backend CORS misconfiguration
- Development vs production URLs

**Solutions:**
- Update CORS origin array
- Include all frontend URLs
- Test with different browsers

#### "Database Connection Failed"
**Causes:**
- Invalid MongoDB URI
- Network access issues
- Authentication problems

**Solutions:**
- Verify connection string
- Check IP whitelist
- Test with MongoDB Compass

---

## Rollback Procedures

### Emergency Rollback

1. **Vercel Rollback**
   - Go to Deployments tab
   - Click on previous successful deployment
   - Promote to production

2. **Database Rollback**
   - Use MongoDB Atlas backup
   - Restore from snapshot
   - Verify data integrity

### Hotfix Deployment

1. **Create Hotfix Branch**
   ```bash
   git checkout -b hotfix/issue-description
   ```

2. **Apply Fix**
   ```bash
   # Make changes
   git add .
   git commit -m "Hotfix: description"
   git push origin hotfix/issue-description
   ```

3. **Merge and Deploy**
   ```bash
   git checkout main
   git merge hotfix/issue-description
   git push origin main
   ```

---

## Security Considerations

### Production Security
- Use HTTPS everywhere
- Enable security headers
- Implement rate limiting
- Sanitize all inputs
- Use environment variables for secrets

### API Security
- Require authentication for sensitive endpoints
- Implement proper CORS policies
- Validate all request data
- Log security events

### Database Security
- Use MongoDB Atlas security features
- Implement proper indexing
- Regular backups
- Monitor access logs

---

*Last updated: March 2026*
