const mongoose = require('mongoose');
const Sales = require('../models/Sales');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/retail_sales';

// Sample data generator if CSV is not available
const generateSampleData = () => {
  const regions = ['North', 'South', 'East', 'West', 'Central'];
  const genders = ['Male', 'Female', 'Other'];
  const categories = ['Electronics', 'Clothing', 'Food', 'Books', 'Toys', 'Home & Garden'];
  const tags = ['Premium', 'Sale', 'New', 'Popular', 'Limited'];
  const paymentMethods = ['Credit Card', 'Debit Card', 'Cash', 'UPI', 'Net Banking'];
  const orderStatuses = ['Completed', 'Pending', 'Cancelled'];
  const deliveryTypes = ['Home Delivery', 'Store Pickup', 'Express'];
  
  const data = [];
  
  for (let i = 1; i <= 1000; i++) {
    const quantity = Math.floor(Math.random() * 10) + 1;
    const pricePerUnit = Math.floor(Math.random() * 5000) + 100;
    const discountPercentage = Math.random() * 30;
    const totalAmount = quantity * pricePerUnit;
    const finalAmount = totalAmount * (1 - discountPercentage / 100);
    
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 365));
    
    data.push({
      customerId: `CUST${String(i).padStart(6, '0')}`,
      customerName: `Customer ${i}`,
      phoneNumber: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      gender: genders[Math.floor(Math.random() * genders.length)],
      age: Math.floor(Math.random() * 50) + 18,
      customerRegion: regions[Math.floor(Math.random() * regions.length)],
      customerType: Math.random() > 0.5 ? 'Regular' : 'VIP',
      
      productId: `PROD${String(i).padStart(6, '0')}`,
      productName: `Product ${i}`,
      brand: `Brand ${Math.floor(Math.random() * 10) + 1}`,
      productCategory: categories[Math.floor(Math.random() * categories.length)],
      tags: [tags[Math.floor(Math.random() * tags.length)]],
      
      quantity,
      pricePerUnit,
      discountPercentage: Math.round(discountPercentage * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
      finalAmount: Math.round(finalAmount * 100) / 100,
      
      date,
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      orderStatus: orderStatuses[Math.floor(Math.random() * orderStatuses.length)],
      deliveryType: deliveryTypes[Math.floor(Math.random() * deliveryTypes.length)],
      storeId: `STORE${Math.floor(Math.random() * 10) + 1}`,
      storeLocation: `${regions[Math.floor(Math.random() * regions.length)]} Store`,
      salespersonId: `EMP${String(Math.floor(Math.random() * 50) + 1).padStart(4, '0')}`,
      employeeName: `Employee ${Math.floor(Math.random() * 50) + 1}`
    });
  }
  
  return data;
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ Connected to MongoDB');
    
    // Check if data already exists
    const count = await Sales.countDocuments();
    if (count > 0) {
      console.log(`⚠️  Database already contains ${count} records. Skipping seed.`);
      console.log('   To reseed, delete existing data first.');
      process.exit(0);
    }
    
    console.log('📦 Generating sample data...');
    const sampleData = generateSampleData();
    
    console.log('💾 Inserting data into database...');
    await Sales.insertMany(sampleData);
    
    console.log(`✅ Successfully seeded ${sampleData.length} records!`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();