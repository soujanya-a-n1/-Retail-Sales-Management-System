# Retail Sales Management System - Architecture Documentation

## Overview

The Retail Sales Management System is a full-stack web application designed to manage and analyze retail sales data. It provides comprehensive search, filtering, sorting, and pagination capabilities for sales transactions.

## System Architecture

### High-Level Architecture

```
┌─────────────────┐
│   Frontend      │
│   (React)       │
│   Port: 3000    │
└────────┬────────┘
         │ HTTP/REST
         │
┌────────▼────────┐
│   Backend       │
│   (Express)     │
│   Port: 5000    │
└────────┬────────┘
         │
┌────────▼────────┐
│   Database      │
│   (MongoDB)     │
└─────────────────┘
```

## Backend Architecture

### Technology Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose

### Folder Structure

```
backend/
├── src/
│   ├── controllers/     # Request handlers
│   │   └── salesController.js
│   ├── services/        # Business logic
│   │   └── salesService.js
│   ├── models/          # Database models
│   │   └── Sales.js
│   ├── routes/          # API routes
│   │   └── salesRoutes.js
│   ├── utils/           # Utility functions
│   │   └── seedData.js
│   └── index.js         # Application entry point
├── package.json
└── README.md
```

### Module Responsibilities

#### 1. Models (`models/Sales.js`)
- Defines the MongoDB schema for sales data
- Creates indexes for optimized queries
- Handles data validation

**Key Fields:**
- Customer information (ID, name, phone, gender, age, region, type)
- Product information (ID, name, brand, category, tags)
- Sales information (quantity, price, discount, amounts)
- Operational information (date, payment, status, delivery, store, employee)

**Indexes:**
- Text index on `customerName` and `phoneNumber` for search
- Single field indexes on frequently filtered fields
- Compound indexes for complex queries

#### 2. Controllers (`controllers/salesController.js`)
- Handles HTTP requests and responses
- Validates request parameters
- Calls service layer for business logic
- Formats responses

**Endpoints:**
- `GET /api/sales` - Get sales with filters, search, sort, pagination
- `GET /api/sales/filters` - Get available filter options
- `GET /api/sales/stats` - Get sales statistics

#### 3. Services (`services/salesService.js`)
- Contains business logic
- Builds complex filter queries
- Handles data aggregation
- Provides reusable functions

**Key Functions:**
- `buildFilters()` - Constructs MongoDB query filters from request parameters
- `buildSort()` - Constructs sort object for queries
- `getFilterOptions()` - Aggregates distinct values for filter dropdowns
- `getSalesStats()` - Calculates sales statistics

#### 4. Routes (`routes/salesRoutes.js`)
- Defines API endpoints
- Maps routes to controllers
- Handles route-level middleware

### Data Flow

1. **Request Reception**: Express receives HTTP request
2. **Route Matching**: Router matches request to appropriate route
3. **Controller Processing**: Controller extracts parameters and calls service
4. **Service Logic**: Service builds query and interacts with database
5. **Database Query**: Mongoose executes query on MongoDB
6. **Response Formation**: Controller formats response and sends to client

### Search Implementation

**Full-Text Search:**
- Uses MongoDB regex with case-insensitive option
- Searches across `customerName` and `phoneNumber` fields
- Combined with other filters using `$or` operator

**Query Example:**
```javascript
{
  $or: [
    { customerName: { $regex: searchTerm, $options: 'i' } },
    { phoneNumber: { $regex: searchTerm, $options: 'i' } }
  ]
}
```

### Filter Implementation

**Multi-Select Filters:**
- Uses MongoDB `$in` operator
- Supports multiple values per filter
- Filters are combined with `$and` logic

**Range Filters:**
- Uses MongoDB comparison operators (`$gte`, `$lte`)
- Supports age range and date range filtering

**Filter Combination:**
- All filters are combined using implicit `$and`
- Search uses `$or` and is combined with filters using `$and`

### Sorting Implementation

**Sort Options:**
- Date (newest first by default)
- Quantity (ascending/descending)
- Customer Name (A-Z / Z-A)

**Implementation:**
- Uses MongoDB `sort()` method
- Supports ascending and descending order
- Applied after filtering and before pagination

### Pagination Implementation

**Pagination Strategy:**
- Uses MongoDB `skip()` and `limit()` methods
- Page size: 10 items per page
- Calculates total pages from total document count

**Performance Considerations:**
- Uses indexes to optimize queries
- Limits result set before returning
- Parallel execution of data and count queries

## Frontend Architecture

### Technology Stack
- **Library**: React 18
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Styling**: CSS Modules

### Folder Structure

```
frontend/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── SearchBar.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── SortDropdown.jsx
│   │   ├── SalesTable.jsx
│   │   └── Pagination.jsx
│   ├── pages/           # Page components
│   │   └── SalesDashboard.jsx
│   ├── services/         # API service layer
│   │   └── salesService.js
│   ├── styles/          # CSS files
│   │   ├── index.css
│   │   ├── SalesDashboard.css
│   │   └── ...
│   ├── App.jsx          # Root component
│   └── main.jsx         # Application entry point
├── public/
├── package.json
└── README.md
```

### Component Architecture

#### 1. SalesDashboard (`pages/SalesDashboard.jsx`)
- Main container component
- Manages all application state
- Coordinates between components
- Handles data fetching

**State Management:**
- Search state
- Filter state (multiple filters)
- Sort state
- Pagination state
- Loading and error states

#### 2. SearchBar (`components/SearchBar.jsx`)
- Input component for search
- Real-time search updates
- Debounced for performance (can be enhanced)

#### 3. FilterPanel (`components/FilterPanel.jsx`)
- Multi-select checkboxes
- Range inputs for age and date
- Clear filters functionality
- Dynamic filter options

#### 4. SortDropdown (`components/SortDropdown.jsx`)
- Dropdown for sort field selection
- Dropdown for sort order
- Updates parent state on change

#### 5. SalesTable (`components/SalesTable.jsx`)
- Displays sales data in tabular format
- Formats dates and currency
- Shows status badges
- Responsive design

#### 6. Pagination (`components/Pagination.jsx`)
- Previous/Next navigation
- Page information display
- Disabled states for boundaries

### Service Layer

**salesService.js:**
- Encapsulates API calls
- Handles error management
- Provides consistent interface
- Uses Axios for HTTP requests

### Data Flow

1. **User Interaction**: User interacts with UI component
2. **State Update**: Component updates local state
3. **Effect Trigger**: useEffect detects state change
4. **API Call**: Service makes HTTP request to backend
5. **State Update**: Response updates component state
6. **UI Re-render**: React re-renders with new data

### State Management Strategy

- **Local State**: Uses React hooks (useState, useEffect)
- **State Lifting**: Shared state in parent component
- **State Synchronization**: useEffect dependencies ensure sync
- **URL State**: Can be enhanced with URL parameters for bookmarking

## Database Schema

### Sales Collection

```javascript
{
  // Customer Fields
  customerId: String (indexed),
  customerName: String (indexed, text search),
  phoneNumber: String (indexed, text search),
  gender: String (indexed),
  age: Number (indexed),
  customerRegion: String (indexed),
  customerType: String,
  
  // Product Fields
  productId: String,
  productName: String,
  brand: String,
  productCategory: String (indexed),
  tags: [String],
  
  // Sales Fields
  quantity: Number,
  pricePerUnit: Number,
  discountPercentage: Number,
  totalAmount: Number,
  finalAmount: Number,
  
  // Operational Fields
  date: Date (indexed),
  paymentMethod: String (indexed),
  orderStatus: String,
  deliveryType: String,
  storeId: String,
  storeLocation: String,
  salespersonId: String,
  employeeName: String,
  
  // Timestamps
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

1. **Text Index**: `customerName`, `phoneNumber` (for search)
2. **Single Field Indexes**: `date`, `gender`, `age`, `customerRegion`, `productCategory`, `paymentMethod`
3. **Compound Indexes**: Can be added for specific query patterns

## API Design

### RESTful Endpoints

#### GET `/api/sales`
Get sales data with filtering, searching, sorting, and pagination.

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)
- `search` (string): Search term
- `sortBy` (string): Sort field
- `sortOrder` (string): Sort order (asc/desc)
- Filter parameters (see backend README)

**Response:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 10,
    "totalItems": 100,
    "itemsPerPage": 10
  }
}
```

#### GET `/api/sales/filters`
Get available filter options.

**Response:**
```json
{
  "success": true,
  "data": {
    "customerRegions": [...],
    "genders": [...],
    "productCategories": [...],
    "tags": [...],
    "paymentMethods": [...],
    "ageRange": { "min": 18, "max": 65 }
  }
}
```

#### GET `/api/sales/stats`
Get sales statistics.

**Response:**
```json
{
  "success": true,
  "data": {
    "totalSales": 1000,
    "totalRevenue": 500000,
    "avgOrderValue": 500
  }
}
```

## Performance Optimizations

### Backend
1. **Database Indexes**: Strategic indexes on frequently queried fields
2. **Query Optimization**: Efficient MongoDB queries
3. **Pagination**: Limits result set size
4. **Parallel Queries**: Uses Promise.all for independent queries

### Frontend
1. **Component Memoization**: Can be enhanced with React.memo
2. **Debounced Search**: Can be implemented for better performance
3. **Lazy Loading**: Can be added for large datasets
4. **Virtual Scrolling**: Can be implemented for very large tables

## Error Handling

### Backend
- Try-catch blocks in controllers
- Error middleware for global error handling
- Meaningful error messages
- HTTP status codes

### Frontend
- Try-catch in service layer
- Error state management
- User-friendly error messages
- Loading states

## Security Considerations

1. **Input Validation**: Should be enhanced with express-validator
2. **CORS**: Configured for development
3. **Environment Variables**: Sensitive data in .env
4. **SQL Injection**: Not applicable (NoSQL)
5. **XSS Protection**: React automatically escapes content

## Deployment Considerations

### Backend
- Environment variables for configuration
- MongoDB connection string
- Port configuration
- Error logging

### Frontend
- API URL configuration
- Build optimization
- Static file serving
- CORS configuration

## Future Enhancements

1. **Authentication & Authorization**: User management
2. **Caching**: Redis for frequently accessed data
3. **Real-time Updates**: WebSocket support
4. **Export Functionality**: CSV/Excel export
5. **Advanced Analytics**: Charts and graphs
6. **Bulk Operations**: Batch updates
7. **Audit Logging**: Track changes
8. **API Rate Limiting**: Prevent abuse

## Testing Strategy

### Backend
- Unit tests for services
- Integration tests for API endpoints
- Database seeding for test data

### Frontend
- Component unit tests
- Integration tests for user flows
- E2E tests for critical paths

## Monitoring & Logging

1. **Application Logging**: Console logs (can be enhanced)
2. **Error Tracking**: Error middleware
3. **Performance Monitoring**: Can add APM tools
4. **Database Monitoring**: MongoDB metrics
