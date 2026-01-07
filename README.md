# Retail Sales Management System

## Overview

A comprehensive full-stack web application for managing and analyzing retail sales data. The system provides powerful search, filtering, sorting, and pagination capabilities to help businesses efficiently manage their sales transactions.

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client

## Search Implementation

The system implements full-text search on:
- **Customer Name**: Case-insensitive search across customer names
- **Phone Number**: Search by phone number

**Technical Details:**
- Uses MongoDB regex queries with case-insensitive option
- Combined with filters and sorting
- Real-time search as user types
- Optimized with database indexes

## Filter Implementation

Multi-select and range filtering for:

### Multi-Select Filters
- **Customer Region**: Filter by one or more regions
- **Gender**: Filter by gender
- **Product Category**: Filter by product categories
- **Tags**: Filter by product tags
- **Payment Method**: Filter by payment methods

### Range Filters
- **Age Range**: Filter customers by age (min-max)
- **Date Range**: Filter transactions by date range

**Technical Details:**
- Filters work independently and in combination
- Uses MongoDB `$in` operator for multi-select
- Uses `$gte` and `$lte` for range filters
- All filters combined with `$and` logic
- State preserved during navigation

## Sorting Implementation

Sorting options:
- **Date**: Sort by transaction date (newest first by default)
- **Quantity**: Sort by product quantity
- **Customer Name**: Sort alphabetically (A-Z or Z-A)

**Technical Details:**
- Sort order: Ascending or Descending
- Works with active search and filters
- Updates in real-time
- Maintains state during pagination

## Pagination Implementation

**Features:**
- **Page Size**: 10 items per page
- **Navigation**: Previous/Next buttons
- **Page Information**: Current page and total pages
- **State Preservation**: Search, filter, and sort state maintained

**Technical Details:**
- Uses MongoDB `skip()` and `limit()` methods
- Calculates total pages from document count
- Optimized with database indexes
- Smooth scrolling to top on page change

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/retail_sales
   ```

4. Start MongoDB (if running locally)

5. Seed the database:
   ```bash
   npm run seed
   ```

6. Start the server:
   ```bash
   npm start
   ```
   Or for development:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Create `.env` file:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

5. Open browser to `http://localhost:3000`

### Production Build

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## Project Structure

```
retail-sales-management/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── routes/
│   │   ├── models/
│   │   └── index.js
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── hooks/
│   │   ├── styles/
│   │   └── App.jsx
│   ├── public/
│   ├── package.json
│   └── README.md
├── docs/
│   └── architecture.md
└── README.md
```

## API Endpoints

### GET `/api/sales`
Get sales data with search, filter, sort, and pagination.

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term
- `sortBy` - Sort field (date, quantity, customerName)
- `sortOrder` - Sort order (asc, desc)
- `customerRegion` - Comma-separated regions
- `gender` - Comma-separated genders
- `ageMin` - Minimum age
- `ageMax` - Maximum age
- `productCategory` - Comma-separated categories
- `tags` - Comma-separated tags
- `paymentMethod` - Comma-separated payment methods
- `dateFrom` - Start date (YYYY-MM-DD)
- `dateTo` - End date (YYYY-MM-DD)

### GET `/api/sales/filters`
Get available filter options.

### GET `/api/sales/stats`
Get sales statistics.

## Features

✅ Full-text search on customer name and phone number  
✅ Multi-select filters for regions, gender, categories, tags, payment methods  
✅ Range filters for age and date  
✅ Sorting by date, quantity, or customer name  
✅ Pagination with 10 items per page  
✅ Responsive design  
✅ Clean, modular code architecture  
✅ Error handling  
✅ Loading states  

## Edge Cases Handled

- No search results
- No matching filter results
- Invalid age range
- Invalid date range
- Conflicting filters
- Missing optional fields
- Large data combinations
- Empty database

## Development

### Backend Development
- Uses nodemon for auto-reload
- Environment variables for configuration
- MongoDB connection with error handling

### Frontend Development
- Hot module replacement with Vite
- Proxy configuration for API calls
- Component-based architecture

## License

ISC