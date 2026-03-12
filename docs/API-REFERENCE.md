# API Reference Guide

## Base URL
- **Production**: `https://alpha-backend-psi.vercel.app`
- **Development**: `http://localhost:5000`

## Authentication
All API endpoints require `Authorization: Bearer {clerk_token}` header unless otherwise noted.

---

## Users API

### GET /api/users
Get all users with pagination and filtering

**Query Parameters:**
- `page` (number, default: 1) - Page number
- `limit` (number, default: 10) - Items per page
- `search` (string) - Search by name or email
- `role` (string) - Filter by role (member, editor, admin)
- `isActive` (boolean) - Filter by active status

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "user_id",
      "clerkUserId": "clerk_user_id",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "member",
      "isActive": true,
      "createdAt": "2026-03-12T07:41:53.634Z",
      "updatedAt": "2026-03-12T07:41:53.634Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 10,
    "pages": 1
  }
}
```

### POST /api/users/me
Get current authenticated user profile

**Headers:**
```
Authorization: Bearer {clerk_token}
Content-Type: application/json
```

**Body:**
```json
{
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe"
}
```

### PATCH /api/users/:id
Update user role or active status

**Parameters:**
- `id` (string) - User ID

**Headers:**
```
Authorization: Bearer {clerk_token}
Content-Type: application/json
```

**Body:**
```json
{
  "role": "admin",
  "isActive": true
}
```

### DELETE /api/users/:id
Delete a user

**Parameters:**
- `id` (string) - User ID

**Headers:**
```
Authorization: Bearer {clerk_token}
```

---

## Contacts API

### GET /api/contacts
Get all contacts with pagination and filtering

**Query Parameters:**
- `page` (number, default: 1) - Page number
- `limit` (number, default: 10) - Items per page
- `search` (string) - Search by name or subject
- `status` (string) - Filter by status (new, read, responded, archived)
- `category` (string) - Filter by category
- `priority` (string) - Filter by priority (low, medium, high)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "contact_id",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "subject": "Prayer Request",
      "message": "Please pray for...",
      "category": "prayer",
      "priority": "medium",
      "status": "new",
      "response": {
        "emailSent": false
      },
      "notes": [],
      "createdAt": "2026-03-11T18:42:32.878Z",
      "updatedAt": "2026-03-11T18:43:04.048Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  },
  "stats": [
    {"_id": null, "count": 1, "avgResponseTime": null},
    {"_id": "prayer", "count": 15, "avgResponseTime": null}
  ]
}
```

### PATCH /api/contacts/:id/status
Update contact status or add notes

**Parameters:**
- `id` (string) - Contact ID

**Body:**
```json
{
  "status": "read",
  "notes": ["Processed via admin panel"]
}
```

### POST /api/contacts/:id/response
Send email response to contact

**Parameters:**
- `id` (string) - Contact ID

**Body:**
```json
{
  "message": "Thank you for reaching out...",
  "sendEmail": true
}
```

### DELETE /api/contacts/:id
Delete a contact

**Parameters:**
- `id` (string) - Contact ID

---

## Testimonies API

### GET /api/testimonies/admin/all
Get all testimonies (admin only)

**Headers:**
```
Authorization: Bearer {clerk_token}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "testimony_id",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "content": "God has blessed me...",
      "status": "pending",
      "createdAt": "2026-03-10T15:30:00.000Z"
    }
  ]
}
```

### PATCH /api/testimonies/:id/status
Update testimony status

**Parameters:**
- `id` (string) - Testimony ID

**Body:**
```json
{
  "status": "approved"
}
```

### DELETE /api/testimonies/:id
Delete a testimony

**Parameters:**
- `id` (string) - Testimony ID

---

## Admin API

### GET /api/admin/stats
Get system statistics

**Headers:**
```
Authorization: Bearer {clerk_token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "stats": {
      "totalUsers": 150,
      "activeUsers": 120,
      "pendingTestimonies": 5,
      "newContacts": 12,
      "monthlyGrowth": 15.5
    }
  }
}
```

---

## Error Responses

### Standard Error Format
```json
{
  "success": false,
  "message": "Error description"
}
```

### Common HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting
- No explicit rate limiting implemented
- Dependent on Vercel's built-in limits
- Consider implementing for production use

---

## Webhooks

### Clerk User Webhook
**Endpoint**: `POST /api/webhooks/clerk`

**Events Handled:**
- `user.created` - Creates new user in database
- `user.updated` - Updates existing user
- `user.deleted` - Removes user from database

**Security:**
- Verify webhook signature using `CLERK_WEBHOOK_SECRET`
- Process only verified requests
