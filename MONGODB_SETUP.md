# MongoDB Collection Setup Guide

## 🚀 Quick Setup

Run this command to create all collections and indexes:

```bash
cd backend
node init-db.js
```

## 📊 What Gets Created

### 1. Users Collection
- **Validation Rules:**
  - name: min 2 characters
  - email: valid email format, unique
  - password: min 6 characters (hashed)
  - role: 'user' or 'admin'

- **Indexes:**
  - Unique index on `email`

### 2. Items Collection
- **Validation Rules:**
  - title: max 100 characters
  - description: max 500 characters
  - price: positive number
  - category: electronics, clothing, books, home, other
  - user: reference to Users collection

- **Indexes:**
  - Text search on `title` and `description`
  - Compound index on `user` and `createdAt`

## 📝 Manual Setup (MongoDB Shell)

If you prefer to set up manually, connect to MongoDB and run:

```javascript
use mern-app

// Create Users Collection
db.createCollection("users")
db.users.createIndex({ email: 1 }, { unique: true })

// Create Items Collection
db.createCollection("items")
db.items.createIndex({ title: "text", description: "text" })
db.items.createIndex({ user: 1, createdAt: -1 })
```

## ✅ Verification

After running the script, you should see:

```
✅ Users collection created
✅ Email index created
✅ Items collection created
✅ Text search index created
✅ User-date index created
```

## 🔍 Check Collections

```bash
# Using MongoDB Compass or Shell
use mern-app
show collections
db.users.getIndexes()
db.items.getIndexes()
```

Your database is now ready for use!
