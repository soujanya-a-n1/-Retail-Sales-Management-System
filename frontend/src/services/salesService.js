import axios from 'axios'

// Default to same-origin /api for deployments; override with VITE_API_URL if needed
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const salesService = {
  async getSales(params) {
    try {
      const response = await api.get('/sales', { params })
      return response.data
    } catch (error) {
      console.error('Error fetching sales:', error)
      throw new Error(error.response?.data?.message || 'Failed to fetch sales data')
    }
  },

  async getFilterOptions() {
    try {
      const response = await api.get('/sales/filters')
      return response.data.data
    } catch (error) {
      console.error('Error fetching filter options:', error)
      throw new Error(error.response?.data?.message || 'Failed to fetch filter options')
    }
  },

  async getSalesStats() {
    try {
      const response = await api.get('/sales/stats')
      return response.data.data
    } catch (error) {
      console.error('Error fetching sales stats:', error)
      throw new Error(error.response?.data?.message || 'Failed to fetch sales statistics')
    }
  }
}