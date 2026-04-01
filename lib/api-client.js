// Use relative API URL for proxy through Next.js
const getBackendUrl = () => {
  if (typeof window !== 'undefined') {
    return '/api/backend';
  }
  return process.env.NEXT_PUBLIC_BACKEND_URL || 'https://inh9gcb9l8.execute-api.ap-south-1.amazonaws.com';
};

export const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('adminToken');
  }
  return null;
};

export const apiClient = {
  async get(endpoint) {
    const token = getAuthToken();
    const baseUrl = getBackendUrl();
    const res = await fetch(`${baseUrl}${endpoint}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'Request failed');
    }
    return res.json();
  },

  async post(endpoint, data, isFormData = false) {
    const token = getAuthToken();
    const baseUrl = getBackendUrl();
    const headers = { Authorization: `Bearer ${token}` };
    if (!isFormData) headers['Content-Type'] = 'application/json';

    const res = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST',
      headers,
      body: isFormData ? data : JSON.stringify(data),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'Request failed');
    }
    return res.json();
  },

  async put(endpoint, data, isFormData = false) {
    const token = getAuthToken();
    const baseUrl = getBackendUrl();
    const headers = { Authorization: `Bearer ${token}` };
    if (!isFormData) headers['Content-Type'] = 'application/json';

    const res = await fetch(`${baseUrl}${endpoint}`, {
      method: 'PUT',
      headers,
      body: isFormData ? data : JSON.stringify(data),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'Request failed');
    }
    return res.json();
  },

  async delete(endpoint) {
    const token = getAuthToken();
    const baseUrl = getBackendUrl();
    const res = await fetch(`${baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'Request failed');
    }
    return res.json();
  },

  getImageUrl(path) {
    if (!path) return '';
    // If it's already a full URL (external), return as-is
    if (path.startsWith('http')) return path;
    // If it's already a proper API path, return as-is
    if (path.startsWith('/api/')) return path;
    // Use proxy route for local backend images
    if (path.startsWith('/uploads/')) {
      return `/api${path}`;
    }
    // Default: assume it's a local upload path
    return `/api/uploads${path.startsWith('/') ? '' : '/'}${path}`;
  },
};
