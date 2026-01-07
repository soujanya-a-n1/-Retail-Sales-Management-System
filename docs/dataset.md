# Dataset Information

## Dataset Source

The original dataset is available at:
https://drive.google.com/file/d/1tzbyuxBmrBwMSXbL22r33FUMtO0V_lxb/view?usp=sharing

## Dataset Fields

### Customer Fields
- Customer ID
- Customer Name
- Phone Number
- Gender
- Age
- Customer Region
- Customer Type

### Product Fields
- Product ID
- Product Name
- Brand
- Product Category
- Tags

### Sales Fields
- Quantity
- Price per Unit
- Discount Percentage
- Total Amount
- Final Amount

### Operational Fields
- Date
- Payment Method
- Order Status
- Delivery Type
- Store ID
- Store Location
- Salesperson ID
- Employee Name

## Using the Dataset

### Option 1: Use Sample Data Generator

The backend includes a sample data generator that creates 1000 records with realistic data. This is useful for:
- Development and testing
- Quick setup without downloading the dataset
- Demonstrating all features

To use:
```bash
cd backend
npm run seed
```

### Option 2: Import CSV Data

If you have the CSV file from the Google Drive link:

1. **Convert CSV to JSON:**
   - Use a CSV to JSON converter
   - Ensure date fields are properly formatted

2. **Update seedData.js:**
   - Replace `generateSampleData()` function
   - Load and parse your CSV/JSON file
   - Map fields to match the Sales schema

3. **Run seed:**
   ```bash
   cd backend
   npm run seed
   ```

### Option 3: Direct MongoDB Import

If you have the data in a compatible format:

1. **Convert to MongoDB format:**
   - Ensure all fields match the Sales schema
   - Convert dates to ISO format
   - Ensure numeric fields are numbers

2. **Import using mongoimport:**
   ```bash
   mongoimport --uri="your_mongodb_uri" \
     --db=retail_sales \
     --collection=sales \
     --file=data.json \
     --jsonArray
   ```

## Data Validation

The Sales model includes:
- Required fields validation
- Enum validation for gender
- Indexes for performance
- Type checking

Ensure your data matches the schema before importing.
