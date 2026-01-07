import React from 'react'
import '../styles/FilterPanel.css'

const FilterPanel = ({ filters, filterOptions, onChange, onClear }) => {
  const handleMultiSelect = (filterName, value, checked) => {
    const currentValues = filters[filterName] || []
    if (checked) {
      onChange(filterName, [...currentValues, value])
    } else {
      onChange(filterName, currentValues.filter(v => v !== value))
    }
  }

  const hasActiveFilters = () => {
    return Object.entries(filters).some(([key, value]) => {
      if (Array.isArray(value)) {
        return value.length > 0
      }
      return value !== ''
    })
  }

  return (
    <div className="filter-panel">
      <div className="filter-panel-header">
        <h3>Filters</h3>
        {hasActiveFilters() && (
          <button className="clear-filters-btn" onClick={onClear}>
            Clear All
          </button>
        )}
      </div>

      <div className="filter-groups">
        {/* Customer Region */}
        <div className="filter-group">
          <label className="filter-label">Customer Region</label>
          <div className="filter-checkboxes">
            {filterOptions.customerRegions.map(region => (
              <label key={region} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.customerRegion.includes(region)}
                  onChange={(e) => handleMultiSelect('customerRegion', region, e.target.checked)}
                />
                <span>{region}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Gender */}
        <div className="filter-group">
          <label className="filter-label">Gender</label>
          <div className="filter-checkboxes">
            {filterOptions.genders.map(gender => (
              <label key={gender} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.gender.includes(gender)}
                  onChange={(e) => handleMultiSelect('gender', gender, e.target.checked)}
                />
                <span>{gender}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Age Range */}
        <div className="filter-group">
          <label className="filter-label">Age Range</label>
          <div className="filter-range">
            <input
              type="number"
              placeholder="Min"
              min={filterOptions.ageRange.min}
              max={filterOptions.ageRange.max}
              value={filters.ageMin}
              onChange={(e) => onChange('ageMin', e.target.value)}
              className="range-input"
            />
            <span>to</span>
            <input
              type="number"
              placeholder="Max"
              min={filterOptions.ageRange.min}
              max={filterOptions.ageRange.max}
              value={filters.ageMax}
              onChange={(e) => onChange('ageMax', e.target.value)}
              className="range-input"
            />
          </div>
        </div>

        {/* Product Category */}
        <div className="filter-group">
          <label className="filter-label">Product Category</label>
          <div className="filter-checkboxes">
            {filterOptions.productCategories.map(category => (
              <label key={category} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.productCategory.includes(category)}
                  onChange={(e) => handleMultiSelect('productCategory', category, e.target.checked)}
                />
                <span>{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="filter-group">
          <label className="filter-label">Tags</label>
          <div className="filter-checkboxes">
            {filterOptions.tags.map(tag => (
              <label key={tag} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.tags.includes(tag)}
                  onChange={(e) => handleMultiSelect('tags', tag, e.target.checked)}
                />
                <span>{tag}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Payment Method */}
        <div className="filter-group">
          <label className="filter-label">Payment Method</label>
          <div className="filter-checkboxes">
            {filterOptions.paymentMethods.map(method => (
              <label key={method} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.paymentMethod.includes(method)}
                  onChange={(e) => handleMultiSelect('paymentMethod', method, e.target.checked)}
                />
                <span>{method}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Date Range */}
        <div className="filter-group">
          <label className="filter-label">Date Range</label>
          <div className="filter-range">
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => onChange('dateFrom', e.target.value)}
              className="range-input"
            />
            <span>to</span>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => onChange('dateTo', e.target.value)}
              className="range-input"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default FilterPanel