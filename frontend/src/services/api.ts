const BASE_URL = 'http://localhost:8080/api';

// --- THE SECURITY INTERCEPTOR ---
// This function automatically attaches the digital wristband to requests
async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
  // 1. Grab the token from the vault
  const token = localStorage.getItem('nestsync_token');

  // 2. Prepare the headers
  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');

  // 3. If we have a token, attach it using the industry-standard "Bearer" format
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  // 4. Send the request
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  // BONUS: If the server rejects the token (e.g., it expired after 10 hours), 
  // instantly kick the user back to the login screen!
  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem('nestsync_token');
    window.location.href = '/login';
    throw new Error("Session expired. Please log in again.");
  }

  return response;
}

// --- THE API ENDPOINTS ---
export const api = {
  
  // PUBLIC ENDPOINTS (No token needed to knock on the door)
  login: async (credentials: any) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    if (!res.ok) throw new Error('Login failed');
    return res.json();
  },

  signup: async (userData: any) => {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },

  // SECURE ENDPOINTS (Using our new fetchWithAuth helper!)
  getExpenses: async () => {
    const res = await fetchWithAuth('/expenses');
    return res.json();
  },

  createExpense: async (expenseData: any) => {
    const res = await fetchWithAuth('/expenses', {
      method: 'POST',
      body: JSON.stringify(expenseData)
    });
    return res.json();
  },

  getChores: async () => {
    const res = await fetchWithAuth('/chores');
    return res.json();
  },

  getUsers: async () => {
    const res = await fetchWithAuth('/users');
    return res.json();
  }
};