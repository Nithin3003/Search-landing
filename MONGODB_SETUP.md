# MongoDB Setup & Troubleshooting Guide

## 🔧 Current Issue: Authentication Failed

**Error**: `MongoServerError: bad auth : authentication failed`

This means the username or password in your MongoDB connection string is incorrect.

## ✅ Solution: Create New Database User

### Step 1: Go to MongoDB Atlas

1. Visit: https://cloud.mongodb.com
2. Sign in to your account
3. Select your cluster: `Cluster0`

### Step 2: Create Database User

1. Click **"Database Access"** in the left sidebar (under SECURITY)
2. Click **"Add New Database User"** button (top right)
3. Select **"Password"** authentication method
4. Fill in:
   - **Username**: `nithin`
   - **Password**: `nithin` (or choose a secure password)
5. Under **"Database User Privileges"**:
   - Select **"Read and write to any database"**
6. Click **"Add User"**
7. Wait for user to be created (takes ~1 minute)

### Step 3: Whitelist All IPs (For Vercel)

1. Click **"Network Access"** in the left sidebar (under SECURITY)
2. Click **"Add IP Address"** button
3. Click **"Allow Access from Anywhere"**
4. This adds `0.0.0.0/0` to the whitelist
5. Click **"Confirm"**
6. Wait for changes to deploy (~2 minutes)

### Step 4: Get Connection String

1. Go back to **"Database"** in the sidebar
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string (should look like):
   ```
   mongodb+srv://nithin:<password>@cluster0.wob2cfi.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password (e.g., `nithin`)

### Step 5: Update Environment Variables

**Local Development** (`.env.local`):

```env
MONGODB_URI=mongodb+srv://nithin:nithin@cluster0.wob2cfi.mongodb.net/Studeysearch?retryWrites=true&w=majority&appName=Cluster0
```

**Vercel Production**:

1. Go to your Vercel project
2. Settings → Environment Variables
3. Add/Update:
   - Name: `MONGODB_URI`
   - Value: `mongodb+srv://nithin:nithin@cluster0.wob2cfi.mongodb.net/Studeysearch?retryWrites=true&w=majority&appName=Cluster0`
4. Save
5. Redeploy your application

## 🧪 Test Connection Locally

1. Stop your dev server (Ctrl+C)
2. Update `.env.local` with new credentials
3. Start dev server:
   ```bash
   pnpm dev
   ```
4. Go to http://localhost:3000
5. Submit an email in the waitlist form
6. Check for errors in terminal

**If successful**, you should see:

- No MongoDB errors in terminal
- Email sent confirmation
- Data stored in MongoDB Atlas (check Database → Browse Collections)

## 📊 Verify Data in MongoDB

1. Go to MongoDB Atlas → Database
2. Click **"Browse Collections"**
3. Select database: `Studeysearch`
4. Check collections:
   - `waitlist` - Should have email entries
   - `surveys` - Should have survey responses after completion

## 🚨 Common Issues & Fixes

### Issue 1: "Connection timeout"

**Solution**:

- Check Network Access has `0.0.0.0/0` whitelisted
- Wait 2-3 minutes after adding IP

### Issue 2: "Authentication failed" persists

**Solution**:

- Delete old database user
- Create new user with correct username/password
- Double-check no typos in `.env.local`

### Issue 3: "Database not found"

**Solution**:

- Database `Studeysearch` is created automatically on first write
- Just make sure your connection string includes `/Studeysearch` before the `?`

### Issue 4: Works locally, fails on Vercel

**Solution**:

- Verify environment variables in Vercel are exactly the same
- Make sure `0.0.0.0/0` is whitelisted (not just your local IP)
- Redeploy after adding env variables

## 🔐 Security Best Practices

### For Production (After Testing):

1. Create a separate production user with a strong password
2. Use MongoDB IP whitelist with specific Vercel IP ranges:
   ```
   76.76.21.0/24
   76.223.96.0/24
   ```
3. Store credentials in Vercel environment variables only
4. Never commit `.env.local` to Git (already in .gitignore ✅)

## 📝 Current Configuration

**Database**: `Studeysearch`

**Collections**:

- `waitlist` - Stores email signups, referral codes, and referral tracking
- `surveys` - Stores post-signup survey responses

**Indexes** (Create these for better performance):

```javascript
// In MongoDB Atlas → Database → Browse Collections → Select Collection → Indexes

// waitlist collection:
db.waitlist.createIndex({ email: 1 }, { unique: true });
db.waitlist.createIndex({ referralCode: 1 }, { unique: true });
db.waitlist.createIndex({ createdAt: -1 });

// surveys collection:
db.surveys.createIndex({ email: 1 });
db.surveys.createIndex({ submittedAt: -1 });
```

## 🎯 Quick Fix Checklist

- [ ] Created database user `nithin` with password `nithin`
- [ ] Gave user "Read and write to any database" permission
- [ ] Added `0.0.0.0/0` to Network Access whitelist
- [ ] Updated `.env.local` with correct connection string
- [ ] Tested locally - email signup works
- [ ] Added `MONGODB_URI` to Vercel environment variables
- [ ] Redeployed on Vercel
- [ ] Tested production - email signup works
- [ ] Verified data appears in MongoDB Atlas

## 🆘 Still Having Issues?

1. Check MongoDB Atlas status: https://status.mongodb.com
2. Test connection with MongoDB Compass (desktop app)
3. Review MongoDB logs in Atlas → Metrics
4. Check Vercel function logs for detailed errors

---

**Expected Result**: After following this guide, your MongoDB connection should work both locally and on Vercel, and all waitlist signups will be stored successfully! ✅
