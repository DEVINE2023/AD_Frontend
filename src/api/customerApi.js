import axios from 'axios';

// 👇 CHANGE 5036 → 5035
const API_BASE = 'http://localhost:5035/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});

export const registerCustomer = async (data) => {
  console.log('📤 Sending to:', `${API_BASE}/customers`, data);
  try {
    const res = await api.post('/customers', data);
    console.log('✅ SUCCESS! Response:', res.data);
    return res.data;
  } catch (error) {
    console.error('❌ registerCustomer FAILED:', error);
    throw error;
  }
};

export const searchCustomers = async (query) => {
  const res = await api.get('/customers/search', { params: { query } });
  return res.data;
};

export const getCustomerById = async (id) => {
  const res = await api.get(`/customers/${id}`);
  return res.data;
};