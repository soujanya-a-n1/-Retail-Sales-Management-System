const Sales = require('../models/Sales');
const salesService = require('../services/salesService');

const getSales = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      sortBy = 'date',
      sortOrder = 'desc',
      customerRegion = '',
      gender = '',
      ageMin = '',
      ageMax = '',
      productCategory = '',
      tags = '',
      paymentMethod = '',
      dateFrom = '',
      dateTo = ''
    } = req.query;

    // Build filter object
    const filters = salesService.buildFilters({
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
    });

    // Build sort object
    const sort = salesService.buildSort(sortBy, sortOrder);

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const [sales, total] = await Promise.all([
      Sales.find(filters)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Sales.countDocuments(filters)
    ]);

    res.json({
      success: true,
      data: sales,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Error fetching sales:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch sales data',
      message: error.message
    });
  }
};

const getFilterOptions = async (req, res) => {
  try {
    const options = await salesService.getFilterOptions();
    res.json({
      success: true,
      data: options
    });
  } catch (error) {
    console.error('Error fetching filter options:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch filter options',
      message: error.message
    });
  }
};

const getSalesStats = async (req, res) => {
  try {
    const stats = await salesService.getSalesStats();
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching sales stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch sales statistics',
      message: error.message
    });
  }
};

module.exports = {
  getSales,
  getFilterOptions,
  getSalesStats
};