// Central API config for frontend
export const API_BASE = process.env.REACT_APP_API_URL || process.env.REACT_APP_API_BASE || 'http://localhost:3500';
export const HOTELS_ENDPOINT = `${API_BASE}/api/hotels`;
