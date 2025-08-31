import api from './api';

export const fetchCurrentUser = async () => {
  try {
    const { data } = await api.get('/api/auth/me');
    return data;
  } catch (err) {
    console.log('fetchCurrentUser error', err?.response?.data || err.message);
    throw err;
  }
};