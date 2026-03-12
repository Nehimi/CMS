# Troubleshooting Guide

## Quick Diagnosis Flow

1. **Check the issue category** below
2. **Follow the step-by-step solutions**
3. **Verify the fix** with provided test commands
4. **Check logs** for additional clues

---

## Frontend Issues

### "Application Not Loading"

#### Symptoms
- Blank white screen
- Loading spinner never stops
- JavaScript errors in console

#### Solutions
1. **Check Browser Console**
   - Press F12 → Console tab
   - Look for red error messages
   - Note the error details

2. **Verify Environment Variables**
   - Check Vercel dashboard → Environment Variables
   - Ensure `VITE_API_BASE_URL` is set correctly
   - Verify `VITE_CLERK_PUBLISHABLE_KEY` is valid

3. **Clear Browser Cache**
   - Hard refresh: Ctrl+Shift+R
   - Clear cache: Ctrl+Shift+Delete
   - Try incognito mode

4. **Check Network Tab**
   - F12 → Network tab
   - Look for failed API calls
   - Check response codes

### "Authentication Not Working"

#### Symptoms
- Login button doesn't work
- "Not authenticated" errors
- Clerk widgets not loading

#### Solutions
1. **Verify Clerk Configuration**
   ```bash
   # Check frontend .env
   cat client/.env | grep CLERK
   
   # Check backend environment
   # In Vercel dashboard, verify Clerk keys
   ```

2. **Test Clerk Directly**
   - Go to Clerk dashboard
   - Verify application is active
   - Check API keys are valid

3. **Check CORS Issues**
   - Browser console: "CORS error"
   - Network tab: Failed OPTIONS requests
   - Verify backend CORS configuration

### "Data Not Displaying"

#### Symptoms
- "No members found" (but data exists)
- Empty tables/lists
- Loading state stuck

#### Solutions
1. **Check API Response**
   ```bash
   # Test backend directly
   curl -H "Authorization: Bearer {token}" \
        https://your-backend.vercel.app/api/users
   ```

2. **Verify Frontend API Calls**
   - Check Network tab for API requests
   - Verify request headers
   - Check response data

3. **Check State Management**
   - Look for React state issues
   - Check useEffect dependencies
   - Verify data mapping

#### Debug Code
```javascript
// Add to Dashboard.jsx for debugging
console.log('API URL:', import.meta.env.VITE_API_BASE_URL);
console.log('Member filters:', memberFilters);
console.log('Members data:', members);
```

---

## Backend Issues

### "Database Connection Failed"

#### Symptoms
- "MONGO_URI is missing" error
- 500 Internal Server Error
- "Database connection timeout"

#### Solutions
1. **Check Environment Variables**
   ```bash
   # In Vercel dashboard → Environment Variables
   # Verify MONGO_URI is present and correct
   ```

2. **Test MongoDB Connection**
   ```bash
   # Local test with same credentials
   node -e "
   const mongoose = require('mongoose');
   mongoose.connect('your-mongo-uri');
   mongoose.connection.on('connected', () => console.log('Connected!'));
   "
   ```

3. **Check MongoDB Atlas**
   - Verify cluster is active
   - Check IP whitelist (0.0.0.0/0)
   - Validate user permissions

### "CORS Errors"

#### Symptoms
- "Access-Control-Allow-Origin" error
- "Cross-Origin Request Blocked"
- OPTIONS request fails

#### Solutions
1. **Update CORS Configuration**
   ```javascript
   // In server/index.js
   app.use(cors({
       origin: [
           'https://your-frontend-url.vercel.app',
           'http://localhost:5173'
       ],
       credentials: true
   }));
   ```

2. **Verify Frontend URL**
   - Check actual deployed URL
   - Update environment variables
   - Redeploy both services

3. **Test CORS Directly**
   ```bash
   curl -H "Origin: https://your-frontend.vercel.app" \
        -H "Access-Control-Request-Method: GET" \
        -X OPTIONS \
        https://your-backend.vercel.app/api/users
   ```

### "Authentication Middleware Issues"

#### Symptoms
- "requireAuth is not defined"
- Clerk webhook failures
- Token validation errors

#### Solutions
1. **Check Clerk Imports**
   ```javascript
   // Verify these imports in server files
   import { requireAuth } from '@clerk/express';
   import { clerkMiddleware } from '@clerk/express';
   ```

2. **Verify Middleware Order**
   ```javascript
   // Correct order in server/index.js
   app.use(clerkMiddleware());
   app.use('/api', requireAuth()); // If needed
   ```

3. **Test Webhook**
   ```bash
   # Test Clerk webhook endpoint
   curl -X POST \
        -H "Content-Type: application/json" \
        -H "Clerk-Signature: signature" \
        https://your-backend.vercel.app/api/webhooks/clerk
   ```

---

## Deployment Issues

### "Vercel Deployment Failed"

#### Symptoms
- Build errors in dashboard
- "Deployment failed" message
- Website showing old version

#### Solutions
1. **Check Build Logs**
   - Vercel dashboard → Deployments → Click deployment → View logs
   - Look for specific error messages
   - Note the build step that failed

2. **Local Build Test**
   ```bash
   cd client
   npm run build
   
   # Or for backend
   cd server
   npm install
   ```

3. **Verify Dependencies**
   ```bash
   # Check package.json
   cat package.json
   
   # Install missing dependencies
   npm install missing-package
   ```

### "Environment Variables Not Working"

#### Symptoms
- `undefined` values in application
- API calls to wrong URL
- Authentication failures

#### Solutions
1. **Verify Variable Names**
   ```
   # Frontend (must start with VITE_)
   VITE_API_BASE_URL=https://your-backend.vercel.app
   VITE_CLERK_PUBLISHABLE_KEY=your_key
   
   # Backend (no prefix required)
   MONGO_URI=your-mongo-uri
   CLERK_SECRET_KEY=your_secret
   ```

2. **Check Variable Scope**
   - Production vs Preview environments
   - Project-specific vs account-wide variables
   - Environment-specific values

3. **Test Variables**
   ```javascript
   // Add temporary logging
   console.log('API Base:', import.meta.env.VITE_API_BASE_URL);
   console.log('Clerk Key:', import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.substring(0, 10) + '...');
   ```

---

## Performance Issues

### "Slow Loading Times"

#### Symptoms
- Pages take >5 seconds to load
- API calls timeout
- Poor user experience

#### Solutions
1. **Check Database Queries**
   ```javascript
   // Add indexes to models
   userSchema.index({ email: 1 });
   userSchema.index({ role: 1 });
   ```

2. **Optimize API Calls**
   ```javascript
   // Add pagination
   // Limit response size
   // Use lean() for queries
   ```

3. **Monitor Performance**
   - Vercel Analytics
   - Browser DevTools Performance tab
   - MongoDB Atlas performance metrics

### "Memory Issues"

#### Symptoms
- Vercel function timeouts
- Out of memory errors
- Crashes under load

#### Solutions
1. **Optimize Database Queries**
   - Use `.lean()` for read operations
   - Limit response sizes
   - Implement proper indexing

2. **Reduce Bundle Size**
   ```bash
   # Check bundle size
   npm run build
   # Analyze dist folder size
   ```

3. **Enable Caching**
   ```javascript
   // Add response caching
   app.use('/api', rateLimit({
       windowMs: 15 * 60 * 1000, // 15 minutes
       max: 100
   }));
   ```

---

## Debugging Tools

### Browser Developer Tools

1. **Console Tab**
   - JavaScript errors
   - Network failures
   - Authentication issues

2. **Network Tab**
   - API request/response
   - Status codes
   - Response times

3. **Application Tab**
   - React component state
   - Props and context
   - Performance profiling

### Vercel Dashboard

1. **Function Logs**
   - Real-time error tracking
   - Request/response logging
   - Performance metrics

2. **Analytics**
   - User behavior
   - Error rates
   - Geographic distribution

### Database Tools

1. **MongoDB Compass**
   - Visual database browser
   - Query optimization
   - Index analysis

2. **MongoDB Atlas Logs**
   - Connection events
   - Query performance
   - Security alerts

---

## Common Error Codes

### HTTP Status Codes
- `400` - Bad Request (check request body)
- `401` - Unauthorized (check authentication)
- `403` - Forbidden (check permissions)
- `404` - Not Found (check endpoint)
- `429` - Too Many Requests (rate limiting)
- `500` - Server Error (check logs)

### Database Errors
- `ECONNREFUSED` - Connection refused
- `ETIMEDOUT` - Connection timeout
- `ENOTFOUND` - Database not found
- `EACCES` - Permission denied

---

## Emergency Procedures

### Site Down
1. **Check Vercel Status**
   - https://www.vercel-status.com/
   - Check for platform issues

2. **Rollback Deployment**
   - Vercel dashboard → Deployments
   - Promote previous stable version

3. **Communicate**
   - Notify users of issue
   - Provide status updates
   - Estimate resolution time

### Data Corruption
1. **Stop All Operations**
   - Disable writes to database
   - Put up maintenance page

2. **Restore Backup**
   - MongoDB Atlas backup
   - Point-in-time recovery
   - Verify data integrity

3. **Investigate Cause**
   - Check recent deployments
   - Review code changes
   - Analyze access logs

---

## Contact Support

### Before Contacting Support
1. **Check This Guide**
   - Try all relevant solutions
   - Note error messages
   - Document steps taken

2. **Gather Information**
   - Error messages (full text)
   - Browser console logs
   - Network request details
   - Vercel function logs

3. **Reproduction Steps**
   - Clear steps to reproduce issue
   - Note browser and OS
   - Include timing information

### Support Information
- **Documentation**: This guide and API docs
- **Code Repository**: GitHub issues
- **Deployment**: Vercel dashboard logs
- **Community**: Stack Overflow, Discord

---

*Last updated: March 2026*
