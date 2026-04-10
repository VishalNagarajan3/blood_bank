const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('blood_bank_token');
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

export const api = {
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  summary: () => request('/dashboard/summary'),
  donors: () => request('/donors'),
  createDonor: (payload) => request('/donors', { method: 'POST', body: JSON.stringify(payload) }),
  requests: () => request('/requests'),
  createRequest: (payload) => request('/requests', { method: 'POST', body: JSON.stringify(payload) }),
  updateRequest: (id, payload) => request(`/requests/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  inventory: () => request('/inventory'),
  saveInventory: (payload) => request('/inventory', { method: 'POST', body: JSON.stringify(payload) })
};
