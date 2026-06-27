import axios from 'axios';

// Central Axios instance — all API calls go through here.
// Base URL is read from the environment variable so the same
// client can point at either the remote training API or your
// local ASP.NET Core server without changing any component code.
//
// Development default: https://remote-api.summitcode.studio
// Switch to local server: set VITE_API_BASE_URL=http://localhost:5070 in .env.local

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://remote-api.summitcode.studio',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Named helpers matching Exam 6 requirements ──────────────────────────────

export async function pingServer() {
  const response = await apiClient.get('/ping');
  return response.data;
}

export async function getSimpleData() {
  const response = await apiClient.get('/data');
  return response.data;
}

export async function getProjects(searchTerm = '') {
  const url = searchTerm ? `/projects/search?q=${encodeURIComponent(searchTerm)}` : '/projects';
  const response = await apiClient.get(url);
  return response.data;
}

export async function getBusinesses() {
  const response = await apiClient.get('/businesses');
  return response.data;
}

export async function getBusinessProducts(businessId) {
  const response = await apiClient.get(`/businesses/${businessId}/products`);
  return response.data;
}

export async function customGet(endpoint) {
  const response = await apiClient.get(endpoint);
  return response.data;
}

export default apiClient;
