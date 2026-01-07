const Sales = require('../models/Sales');

const buildFilters = (params) => {
  const {
    search,
    customerRegion,
    gender,
    ageMin,
    ageMax,
    productCategory,
    tags,
    paymentMethod,
    dateFrom,
    dateTo
  } = params;

  const filters = {};

  // Full-text search on customerName and phoneNumber
  if (search && search.trim()) {
    filters.$or = [
      { customerName: { $regex: search.trim(), $options: 'i' } },
      { phoneNumber: { $regex: search.trim(), $options: 'i' } }
    ];
  }

  // Customer Region filter (multi-select)
  if (customerRegion) {
    const regions = Array.isArray(customerRegion) 
      ? customerRegion 
      : customerRegion.split(',').filter(r => r.trim());
    if (regions.length > 0) {
      filters.customerRegion = { $in: regions };
    }
  }

  // Gender filter (multi-select)
  if (gender) {
    const genders = Array.isArray(gender) 
      ? gender 
      : gender.split(',').filter(g => g.trim());
    if (genders.length > 0) {
      filters.gender = { $in: genders };
    }
  }

  // Age range filter
  if (ageMin || ageMax) {
    filters.age = {};
    if (ageMin) {
      filters.age.$gte = parseInt(ageMin);
    }
    if (ageMax) {
      filters.age.$lte = parseInt(ageMax);
    }
  }

  // Product Category filter (multi-select)
  if (productCategory) {
    const categories = Array.isArray(productCategory) 
      ? productCategory 
      : productCategory.split(',').filter(c => c.trim());
    if (categories.length > 0) {
      filters.productCategory = { $in: categories };
    }
  }

  // Tags filter (multi-select)
  if (tags) {
    const tagArray = Array.isArray(tags) 
      ? tags 
      : tags.split(',').filter(t => t.trim());
    if (tagArray.length > 0) {
      filters.tags = { $in: tagArray };
    }
  }

  // Payment Method filter (multi-select)
  if (paymentMethod) {
    const methods = Array.isArray(paymentMethod) 
      ? paymentMethod 
      : paymentMethod.split(',').filter(m => m.trim());
    if (methods.length > 0) {
      filters.paymentMethod = { $in: methods };
    }
  }

  // Date range filter
  if (dateFrom || dateTo) {
    filters.date = {};
    if (dateFrom) {
      filters.date.$gte = new Date(dateFrom);
    }
    if (dateTo) {
      const endDate = new Date(dateTo);
      endDate.setHours(23, 59, 59, 999);
      filters.date.$lte = endDate;
    }
  }

  return filters;
};

const buildSort = (sortBy, sortOrder) => {
  const sort = {};
  const order = sortOrder === 'asc' ? 1 : -1;

  switch (sortBy) {
    case 'date':
      sort.date = order;
      break;
    case 'quantity':
      sort.quantity = order;
      break;
    case 'customerName':
      sort.customerName = order;
      break;
    default:
      sort.date = -1; // Default: newest first
  }

  return sort;
};

const getFilterOptions = async () => {
  try {
    const [
      regions,
      genders,
      categories,
      tags,
      paymentMethods,
      ageRange
    ] = await Promise.all([
      Sales.distinct('customerRegion').then(r => r.filter(Boolean).sort()),
      Sales.distinct('gender').then(g => g.filter(Boolean).sort()),
      Sales.distinct('productCategory').then(c => c.filter(Boolean).sort()),
      Sales.distinct('tags').then(t => t.filter(Boolean).flat().filter((v, i, a) => a.indexOf(v) === i).sort()),
      Sales.distinct('paymentMethod').then(p => p.filter(Boolean).sort()),
      Sales.aggregate([
        {
          $group: {
            _id: null,
            minAge: { $min: '$age' },
            maxAge: { $max: '$age' }
          }
        }
      ])
    ]);

    return {
      customerRegions: regions,
      genders: genders,
      productCategories: categories,
      tags: tags,
      paymentMethods: paymentMethods,
      ageRange: ageRange[0] ? {
        min: ageRange[0].minAge || 0,
        max: ageRange[0].maxAge || 100
      } : { min: 0, max: 100 }
    };
  } catch (error) {
    console.error('Error getting filter options:', error);
    throw error;
  }
};

const getSalesStats = async () => {
  try {
    const [totalSales, totalRevenue, avgOrderValue] = await Promise.all([
      Sales.countDocuments(),
      Sales.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: '$finalAmount' }
          }
        }
      ]),
      Sales.aggregate([
        {
          $group: {
            _id: null,
            avg: { $avg: '$finalAmount' }
          }
        }
      ])
    ]);

    return {
      totalSales,
      totalRevenue: totalRevenue[0]?.total || 0,
      avgOrderValue: avgOrderValue[0]?.avg || 0
    };
  } catch (error) {
    console.error('Error getting sales stats:', error);
    throw error;
  }
};

module.exports = {
  buildFilters,
  buildSort,
  getFilterOptions,
  getSalesStats
};