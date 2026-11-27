import axios from 'axios';
import { API_BASE_URL } from '@/constants/config';

// Shared Axios instance for talking to the Express API.
// Nothing calls it yet: services read mock data until the backend milestone,
// at which point each service function switches to `apiClient.get(...)` etc.
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});
