
import React, { useState, useEffect, useCallback } from 'react'
import SearchBar from '../components/SearchBar'
import FilterPanel from '../components/FilterPanel'
import SortDropdown from '../components/SortDropdown'
import SalesTable from '../components/SalesTable'
import Pagination from '../components/Pagination'
import { salesService } from '../services/salesService'
import '../styles/SalesDashboard.css'

const SalesDashboard = () => {
  const [sales, setSales] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10
  })

  // Search state
  const [search, setSearch] = useState('')

  // Filter states
  const [filters, setFilters] = useState({
    customerRegion: [],
    gender: [],
    ageMin: '',
    ageMax: '',
    productCategory: [],
    tags: [],
    paymentMethod: [],
    dateFrom: '',
    dateTo: ''
  })

  // Sort state
  const [sort, setSort] = useState({
    sortBy: 'date',
    sortOrder: 'desc'
  })

  // Filter options
  const [filterOptions, setFilterOptions] = useState({
    customerRegions: [],
    genders: [],
    productCategories: [],
    tags: [],
    paymentMethods: [],
    ageRange: { min: 0, max: 100 }
  })

  // Fetch filter options on mount
  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const options = await salesService.getFilterOptions()
        setFilterOptions(options)
      } catch (err) {
        console.error('Error fetching filter options:', err)
      }
    }
    fetchFilterOptions()
  }, [])

  // Fetch sales data
  const fetchSales = useCallback(async (page = 1) => {
    setLoading(true)
    setError(null)

    try {
      const params = {
        page,
        limit: 10,
        search: search.trim(),
        sortBy: sort.sortBy,
        sortOrder: sort.sortOrder,
        ...filters
      }

      // Convert arrays to comma-separated strings for API
      const apiParams = {
        ...params,
        customerRegion: filters.customerRegion.join(','),
        gender: filters.gender.join(','),
        productCategory: filters.productCategory.join(','),
        tags: filters.tags.join(','),
        paymentMethod: filters.paymentMethod.join(',')
      }

      const response = await salesService.getSales(apiParams)
      setSales(response.data)
      setPagination(response.pagination)
    } catch (err) {
      setError(err.message || 'Failed to fetch sales data')
      console.error('Error fetching sales:', err)
    } finally {
      setLoading(false)
    }
  }, [search, filters, sort])

  // Fetch sales when dependencies change
  useEffect(() => {
    fetchSales(1)
  }, [fetchSales])

  // Handle search
  const handleSearch = (value) => {
    setSearch(value)
    setPagination(prev => ({ ...prev, currentPage: 1 }))
  }

  // Handle filter change
  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }))
    setPagination(prev => ({ ...prev, currentPage: 1 }))
  }

  // Handle sort change
  const handleSortChange = (sortBy, sortOrder) => {
    setSort({ sortBy, sortOrder })
    setPagination(prev => ({ ...prev, currentPage: 1 }))
  }

  // Handle page change
  const handlePageChange = (page) => {
    fetchSales(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      customerRegion: [],
      gender: [],
      ageMin: '',
      ageMax: '',
      productCategory: [],
      tags: [],
      paymentMethod: [],
      dateFrom: '',
      dateTo: ''
    })
    setSearch('')
    setSort({ sortBy: 'date', sortOrder: 'desc' })
  }

  return (
    <div className="sales-dashboard">
      <header className="dashboard-header">
        <h1>Retail Sales Management System</h1>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-controls">
          <div className="controls-top">
            <SearchBar 
              value={search} 
              onChange={handleSearch}
              placeholder="Search by customer name or phone number..."
            />
            <SortDropdown
              sortBy={sort.sortBy}
              sortOrder={sort.sortOrder}
              onChange={handleSortChange}
            />
          </div>

          <FilterPanel
            filters={filters}
            filterOptions={filterOptions}
            onChange={handleFilterChange}
            onClear={clearFilters}
          />
        </div>

        <div className="dashboard-results">
          {loading && <div className="loading">Loading...</div>}
          {error && <div className="error">Error: {error}</div>}
          
          {!loading && !error && (
            <>
              <div className="results-header">
                <p>
                  Showing {sales.length} of {pagination.totalItems} results
                  {(search || Object.values(filters).some(v => 
                    Array.isArray(v) ? v.length > 0 : v !== ''
                  )) && (
                    <button className="clear-btn" onClick={clearFilters}>
                      Clear Filters
                    </button>
                  )}
                </p>
              </div>

              {sales.length === 0 ? (
                <div className="no-results">
                  <p>No sales data found matching your criteria.</p>
                  <button onClick={clearFilters}>Clear all filters</button>
                </div>
              ) : (
                <>
                  <SalesTable sales={sales} />
                  <Pagination
                    currentPage={pagination.currentPage}
                    totalPages={pagination.totalPages}
                    onPageChange={handlePageChange}
                  />
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default SalesDashboard
