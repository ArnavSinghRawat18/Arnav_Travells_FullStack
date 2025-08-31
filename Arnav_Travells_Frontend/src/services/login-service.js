import api from "./api";

export const loginHandler = async (number, password, setAlert) => {
  console.log('[loginHandler] Called with number:', number, 'password length:', password?.length);
  try {
    console.log('[loginHandler] Making API request to /api/auth/login...');
    const {
      data: { accessToken, username },
    } = await api.post(`/api/auth/login`, {
      number: number,
      password: password,
    });
    console.log('[loginHandler] API success:', { accessToken: !!accessToken, username });
    localStorage.setItem("token", accessToken);
    localStorage.setItem("username", username);
    setAlert({ open: true, message: "Login Successful!", type: "success" });
    return { accessToken, username };
  } catch (err) {
    console.error('[loginHandler] API error:', err?.response?.data || err.message);
    const serverMsg = err?.response?.data?.message || err?.response?.data || 'Login failed';
    setAlert({ open: true, message: serverMsg, type: "error" });
    return null;
  }
};
