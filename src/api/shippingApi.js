import axios from 'axios';

const API_BASE_URL = 'https://shipping.ifrstech.com';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch shipping records with stats, pagination, and optional search.
 * @param {number} page - Page number (1-based)
 * @param {number} pageSize - Records per page
 * @param {string} query - Optional search query
 * @returns {Promise<{stats, shipping_data}>}
 */
export const fetchShipments = async (page = 1, pageSize = 8, query = '') => {
  const params = { page, pageSize };
  if (query && query.trim()) {
    params.q = query.trim();
  }
  const response = await apiClient.get('/api/rows', { params });
  return response.data;
};

/**
 * Health check endpoint
 */
export const healthCheck = async () => {
  const response = await apiClient.get('/health');
  return response.data;
};

export default apiClient;
