# Retail Sales Management System - Frontend

## Overview
Frontend application for Retail Sales Management System built with React and Vite.

## Tech Stack
- **React** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables (optional):**
   Create a `.env` file in the frontend directory:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

## Features

- **Search**: Full-text search on customer name and phone number
- **Filters**: Multi-select and range filters for various fields
- **Sorting**: Sort by date, quantity, or customer name
- **Pagination**: Navigate through pages of results (10 items per page)
- **Responsive Design**: Works on desktop, tablet, and mobile devices
