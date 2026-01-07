# Quick Start Guide

Get the Retail Sales Management System up and running in 5 minutes!

## Prerequisites

- Node.js (v16 or higher) - [Download](https://nodejs.org/)
- MongoDB (local or MongoDB Atlas account) - [Download](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas)

## Step 1: Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

Or install all at once:
```bash
npm run install:all
```

## Step 2: Set Up MongoDB

### Option A: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. MongoDB will run on `mongodb://localhost:27017`

### Option B: MongoDB Atlas (Cloud)
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `.env` file (see Step 3)

## Step 3: Configure Environment

### Backend
Create `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/retail_sales
```

For MongoDB Atlas, use:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/retail_sales
```

### Frontend (Optional)
Create `frontend/.env`:
```
VITE_API_URL=http://localhost:5000/api
```

## Step 4: Seed Database

```bash
cd backend
npm run seed
```

This will create 1000 sample sales records.

## Step 5: Start Backend

```bash
cd backend
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

## Step 6: Start Frontend

Open a new terminal:
```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:3000`

## Step 7: Open in Browser

Navigate to: `http://localhost:3000`

## Verify Everything Works

1. ✅ Backend health check: `http://localhost:5000/health`
2. ✅ Frontend loads without errors
3. ✅ Search works (try searching for "Customer")
4. ✅ Filters work (select a region or category)
5. ✅ Sorting works (change sort dropdown)
6. ✅ Pagination works (click Next/Previous)

## Troubleshooting

### Backend won't start
- Check MongoDB is running
- Verify MONGODB_URI in `.env`
- Check port 5000 is not in use

### Frontend can't connect to API
- Verify backend is running
- Check `VITE_API_URL` in frontend `.env`
- Check browser console for CORS errors

### No data showing
- Run seed script: `cd backend && npm run seed`
- Check MongoDB connection
- Verify database has data

### Port already in use
- Change PORT in backend `.env`
- Update VITE_API_URL in frontend `.env` accordingly

## Next Steps

- Read [README.md](README.md) for detailed documentation
- Check [docs/architecture.md](docs/architecture.md) for system architecture
- See [docs/deployment.md](docs/deployment.md) for deployment instructions

## Need Help?

- Check the main [README.md](README.md)
- Review [docs/architecture.md](docs/architecture.md)
- Verify all environment variables are set correctly
