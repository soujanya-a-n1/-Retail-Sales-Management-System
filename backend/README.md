# Retail Sales Management System - Backend

## Overview
Backend API for Retail Sales Management System built with Node.js and Express.

## Tech Stack
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the backend directory:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/retail_sales
   ```

3. **Start MongoDB:**
   Make sure MongoDB is running on your system.

4. **Seed the database:**
   ```bash
   npm run seed
   ```

5. **Start the server:**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

## API Endpoints

### GET `/api/sales`
Get sales data with search, filter, sort, and pagination.

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term for customer name or phone number
- `sortBy` - Sort field: `date`, `quantity`, `customerName` (default: `date`)
- `sortOrder` - Sort order: `asc` or `desc` (default: `desc`)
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

### GET `/health`
Health check endpoint.
