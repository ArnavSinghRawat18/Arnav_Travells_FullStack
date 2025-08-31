import api from "./api";

export const signupHandler = async (username, number, email, password, setAlert) => {
  console.log('[signupHandler] Called with:', { username, number, email, passwordLength: password?.length });
  try {
    console.log('[signupHandler] Making API request to /api/auth/register...');
    const { data } = await api.post(`/api/auth/register`, { username, number, email, password });
    console.log('[signupHandler] API success:', data);
    setAlert({
      open: true,
      message: `Account Created:: username - ${username}`,
      type: "success",
    });
    return data; // contains accessToken and user fields
  } catch (err) {
    console.error('[signupHandler] API error:', err?.response?.data || err.message);
    const status = err?.response?.status;
    const serverMsg = err?.response?.data?.message || (status === 409 ? 'User already exists' : '') || err?.message || 'Signup failed';
    setAlert({ open: true, message: serverMsg, type: "error" });
    return null;
  }
};