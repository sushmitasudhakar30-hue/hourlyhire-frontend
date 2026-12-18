// API integration layer. Use mock data until backend endpoints are provided.
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}
