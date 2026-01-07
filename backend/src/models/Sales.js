const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
  customerId: { type: String, required: true, index: true },
  customerName: { type: String, required: true, index: true },
  phoneNumber: { type: String, index: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], index: true },
  age: { type: Number, index: true },
  customerRegion: { type: String, index: true },
  customerType: { type: String },
  
  productId: { type: String, required: true },
  productName: { type: String, required: true },
  brand: { type: String },
  productCategory: { type: String, index: true },
  tags: [{ type: String }],
  
  quantity: { type: Number, required: true },
  pricePerUnit: { type: Number, required: true },
  discountPercentage: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  finalAmount: { type: Number, required: true },
  
  date: { type: Date, required: true, index: true },
  paymentMethod: { type: String, index: true },
  orderStatus: { type: String },
  deliveryType: { type: String },
  storeId: { type: String },
  storeLocation: { type: String },
  salespersonId: { type: String },
  employeeName: { type: String }
}, {
  timestamps: true
});

// Compound indexes for better query performance
salesSchema.index({ customerName: 'text', phoneNumber: 'text' });
salesSchema.index({ date: -1 });
salesSchema.index({ quantity: 1 });
salesSchema.index({ customerName: 1 });

const Sales = mongoose.model('Sales', salesSchema);

module.exports = Sales;