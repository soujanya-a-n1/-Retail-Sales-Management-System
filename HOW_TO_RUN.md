# 🚀 How to Run the Project - Step by Step

## Prerequisites Check

First, make sure you have:
- ✅ Node.js installed (check with: `node --version`)
- ✅ MongoDB installed OR MongoDB Atlas account

## Step-by-Step Instructions

### Step 1: Install Dependencies

Open PowerShell or Command Prompt in the project root and run:

```powershell
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies  
cd ..\frontend
npm install
```

**OR** use the root script:
```powershell
npm run install:all
```

---

### Step 2: Set Up MongoDB

You have 2 options:

#### Option A: Use MongoDB Atlas (Cloud - Easiest) ⭐ Recommended

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a free cluster
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
6. Replace `<password>` with your actual password
7. Add database name: `/retail_sales` at the end

#### Option B: Use Local MongoDB

1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install it
3. Start MongoDB service (usually starts automatically)

---

### Step 3: Create Environment Files

#### Backend Environment File

Create a file named `.env` in the `backend` folder:

**For Local MongoDB:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/retail_sales
```

**For MongoDB Atlas:**
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/retail_sales
```

#### Frontend Environment File (Optional)

Create a file named `.env` in the `frontend` folder:
```
VITE_API_URL=http://localhost:5000/api
```

---

### Step 4: Seed the Database (Add Sample Data)

```powershell
cd backend
npm run seed
```

You should see:
```
✅ Connected to MongoDB
📦 Generating sample data...
💾 Inserting data into database...
✅ Successfully seeded 1000 records!
```

---

### Step 5: Start the Backend Server

**Keep this terminal open!**

```powershell
cd backend
npm start
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
```

**OR** for development (auto-reload on changes):
```powershell
npm run dev
```

---

### Step 6: Start the Frontend (New Terminal)

**Open a NEW terminal window** and run:

```powershell
cd frontend
npm run dev
```

You should see:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

---

### Step 7: Open in Browser 🌐

Open your web browser and go to:

**http://localhost:3000**

You should see the Retail Sales Management System dashboard!

---

## ✅ Verify It's Working

1. **Backend Health Check:**
   - Open: http://localhost:5000/health
   - Should show: `{"status":"OK","message":"Retail Sales Management API is running"}`

2. **Frontend:**
   - Should load the dashboard
   - Should show sales data in the table
   - Try searching for "Customer"
   - Try selecting filters
   - Try changing sort options
   - Try pagination (Next/Previous)

---

## 🐛 Troubleshooting

### Problem: "Cannot find module" error
**Solution:** Make sure you ran `npm install` in both backend and frontend folders

### Problem: "MongoDB connection error"
**Solution:** 
- Check MongoDB is running (if local)
- Verify MONGODB_URI in backend/.env is correct
- For Atlas: Make sure IP is whitelisted (0.0.0.0/0 for all)

### Problem: "Port 5000 already in use"
**Solution:** 
- Change PORT in backend/.env to another port (e.g., 5001)
- Update VITE_API_URL in frontend/.env accordingly

### Problem: "No data showing"
**Solution:**
- Run seed script: `cd backend && npm run seed`
- Check MongoDB connection
- Verify database has data

### Problem: Frontend can't connect to backend
**Solution:**
- Make sure backend is running on port 5000
- Check VITE_API_URL in frontend/.env
- Check browser console for errors

---

## 📝 Quick Command Reference

```powershell
# Install all dependencies
npm run install:all

# Seed database
cd backend
npm run seed

# Start backend (Terminal 1)
cd backend
npm start

# Start frontend (Terminal 2)
cd frontend
npm run dev
```

---

## 🎯 What You Should See

When everything is running:

1. **Backend Terminal:**
   ```
   ✅ MongoDB connected successfully
   🚀 Server running on port 5000
   ```

2. **Frontend Terminal:**
   ```
   VITE ready
   Local: http://localhost:3000/
   ```

3. **Browser:**
   - Dashboard with search bar
   - Filter panel on the left
   - Sales table with data
   - Pagination controls at bottom

---

## 🎉 Success!

If you see the dashboard with data, you're all set! Try:
- Searching for customers
- Applying filters
- Sorting data
- Navigating pages

Enjoy exploring the Retail Sales Management System! 🚀
