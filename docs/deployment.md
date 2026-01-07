# Deployment Guide

## Deployment Options

### Option 1: Deploy Backend and Frontend Separately

#### Backend Deployment (Heroku/Railway/Render)

1. **Prepare Backend:**
   - Ensure MongoDB is set up (MongoDB Atlas recommended)
   - Update `.env` with production MongoDB URI
   - Add `start` script in package.json (already present)

2. **Deploy to Platform:**
   - **Heroku:**
     ```bash
     heroku create retail-sales-backend
     heroku config:set MONGODB_URI=your_mongodb_uri
     git push heroku main
     ```
   
   - **Railway:**
     - Connect GitHub repository
     - Set environment variables
     - Deploy automatically

   - **Render:**
     - Create new Web Service
     - Connect repository
     - Set build command: `npm install`
     - Set start command: `npm start`
     - Add environment variables

#### Frontend Deployment (Vercel/Netlify)

1. **Build Frontend:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy:**
   - **Vercel:**
     ```bash
     npm i -g vercel
     vercel
     ```
     - Set environment variable: `VITE_API_URL=your_backend_url/api`
   
   - **Netlify:**
     - Connect GitHub repository
     - Build command: `cd frontend && npm run build`
     - Publish directory: `frontend/dist`
     - Add environment variable: `VITE_API_URL=your_backend_url/api`

### Option 2: Monorepo Deployment

#### Using Vercel (Recommended for Full-Stack)

1. Configure `vercel.json`:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "backend/src/index.js",
         "use": "@vercel/node"
       },
       {
         "src": "frontend/package.json",
         "use": "@vercel/static-build",
         "config": {
           "distDir": "dist"
         }
       }
     ],
     "routes": [
       {
         "src": "/api/(.*)",
         "dest": "backend/src/index.js"
       },
       {
         "src": "/(.*)",
         "dest": "frontend/$1"
       }
     ]
   }
   ```

2. Deploy:
   ```bash
   vercel
   ```

## Environment Variables

### Backend
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string

### Frontend
- `VITE_API_URL` - Backend API URL

## MongoDB Setup

### MongoDB Atlas (Recommended)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create database user
4. Whitelist IP addresses (0.0.0.0/0 for all)
5. Get connection string
6. Update `MONGODB_URI` in backend environment variables

### Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/retail_sales`

## Post-Deployment Steps

1. **Seed Database:**
   ```bash
   cd backend
   npm run seed
   ```

2. **Verify Health Check:**
   - Backend: `https://your-backend-url/health`
   - Should return: `{ status: 'OK', message: '...' }`

3. **Test API:**
   - `https://your-backend-url/api/sales`
   - Should return paginated sales data

4. **Test Frontend:**
   - Open frontend URL
   - Verify API connection
   - Test search, filters, sorting, pagination

## Troubleshooting

### Backend Issues
- **Connection Error**: Check MongoDB URI and network access
- **Port Error**: Ensure PORT environment variable is set
- **CORS Error**: Update CORS settings in backend

### Frontend Issues
- **API Not Found**: Check `VITE_API_URL` environment variable
- **Build Error**: Ensure all dependencies are installed
- **CORS Error**: Backend CORS must allow frontend origin

## Production Checklist

- [ ] MongoDB database set up and accessible
- [ ] Environment variables configured
- [ ] Database seeded with data
- [ ] Backend health check passing
- [ ] Frontend API connection working
- [ ] All features tested (search, filter, sort, pagination)
- [ ] Error handling verified
- [ ] Loading states working
- [ ] Responsive design tested
- [ ] Performance optimized
